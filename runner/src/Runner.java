import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.*;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.TimeUnit;
import java.util.regex.Pattern;

/**
 * Tiny HTTP service: compiles a Kotlin solution with kotlinc and runs it against a problem harness.
 * POST /run?problem=water&mode=run|submit   body = Kotlin source (UTF-8)
 * Runs one submission at a time. Lives on an internal-only Docker network.
 */
public class Runner {
    static final String KOTLINC = env("KOTLINC", "/opt/kotlinc/bin/kotlinc");
    static final String STDLIB = env("KOTLIN_STDLIB", "/opt/kotlinc/lib/kotlin-stdlib.jar");
    static final String HARNESS = env("HARNESS_DIR", "/opt/harness");
    static final String SUPPORT = env("SUPPORT_DIR", "/opt/support");
    static final String JAVA = env("JAVA_BIN", "java");
    static final int COMPILE_TIMEOUT_S = Integer.parseInt(env("COMPILE_TIMEOUT_S", "90"));
    static final int RUN_TIMEOUT_S = Integer.parseInt(env("RUN_TIMEOUT_S", "40"));
    static final Pattern PROBLEM = Pattern.compile("[a-z0-9]{1,32}");
    static final String MARK = "@@RESULT@@";

    static String env(String k, String d) { String v = System.getenv(k); return v == null || v.isBlank() ? d : v; }

    public static void main(String[] args) throws IOException {
        int port = Integer.parseInt(env("PORT", "8080"));
        HttpServer s = HttpServer.create(new InetSocketAddress(port), 16);
        s.createContext("/health", ex -> send(ex, 200, "{\"ok\":true}"));
        s.createContext("/run", Runner::handle);
        s.setExecutor(java.util.concurrent.Executors.newFixedThreadPool(4));
        s.start();
        System.out.println("runner listening on " + port);
    }

    static void handle(HttpExchange ex) throws IOException {
        try {
            if (!"POST".equals(ex.getRequestMethod())) { send(ex, 405, err("error", "POST only")); return; }
            Map<String, String> q = query(ex.getRequestURI().getRawQuery());
            String problem = q.getOrDefault("problem", ""), mode = "submit".equals(q.get("mode")) ? "submit" : "run";
            if (!PROBLEM.matcher(problem).matches() || !Files.exists(Path.of(HARNESS, "Harness_" + problem + ".class"))) { send(ex, 404, err("error", "Unknown problem")); return; }
            byte[] body = ex.getRequestBody().readNBytes(65_537);
            if (body.length > 65_536) { send(ex, 413, err("error", "Code is too long (64 KB max)")); return; }
            String code = new String(body, StandardCharsets.UTF_8);
            send(ex, 200, runOne(problem, mode, code));
        } catch (Exception e) {
            send(ex, 500, err("error", "Runner failure: " + e));
        }
    }

    /** One submission at a time keeps memory predictable on a small VPS. */
    static synchronized String runOne(String problem, String mode, String code) throws IOException, InterruptedException {
        Path dir = Files.createTempDirectory(Path.of(System.getProperty("java.io.tmpdir")), "sub");
        try {
            Path src = dir.resolve("Solution.kt"), out = dir.resolve("out");
            Files.writeString(src, code);
            Path support = Path.of(SUPPORT, problem + ".kt"), sup = dir.resolve("Support.kt");
            boolean hasSupport = Files.exists(support);
            if (hasSupport) Files.copy(support, sup);
            Files.createDirectories(out);
            long t0 = System.currentTimeMillis();
            java.util.List<String> kc = new java.util.ArrayList<>(java.util.List.of(KOTLINC, "-J-XX:+UseSerialGC", "-J-XX:TieredStopAtLevel=1", "-J-Xshare:auto", "-nowarn", "-d", out.toString(), src.toString()));
            if (hasSupport) kc.add(sup.toString());
            Proc c = exec(dir, COMPILE_TIMEOUT_S, kc.toArray(new String[0]));
            long compileMs = System.currentTimeMillis() - t0;
            if (c.timedOut) return err("compile_error", "Compilation timed out.");
            if (c.code != 0) return "{\"status\":\"compile_error\",\"message\":" + HJ.json(cleanCompiler(c.err + c.out, dir)) + ",\"compileMs\":" + compileMs + "}";
            long t1 = System.currentTimeMillis();
            String cp = out + File.pathSeparator + HARNESS + File.pathSeparator + STDLIB;
            Proc r = exec(dir, RUN_TIMEOUT_S, JAVA, "-XX:+UseSerialGC", "-XX:-UsePerfData", "-Xss64m", "-Xmx384m",
                "-cp", cp, "Harness_" + problem, mode);
            long runMs = System.currentTimeMillis() - t1;
            StringBuilder user = new StringBuilder(); String result = null;
            for (String line : r.out.split("\n", -1)) {
                if (line.startsWith(MARK)) result = line.substring(MARK.length());
                else if (user.length() < 8000) user.append(line).append('\n');
            }
            String stdout = user.toString().strip();
            if (stdout.length() > 8000) stdout = stdout.substring(0, 8000) + "\n…(truncated)";
            if (result == null) {
                String why = r.timedOut ? "The whole run took longer than " + RUN_TIMEOUT_S + " s."
                    : r.err.contains("OutOfMemoryError") ? "Out of memory (384 MB heap)."
                    : "Your program exited before the tests finished (exit code " + r.code + "). Did you call exitProcess() or System.exit()?";
                return "{\"status\":\"error\",\"message\":" + HJ.json(why) + ",\"stdout\":" + HJ.json(stdout) + ",\"stderr\":" + HJ.json(tail(r.err, 3000)) + ",\"compileMs\":" + compileMs + ",\"runMs\":" + runMs + "}";
            }
            return "{\"status\":\"done\",\"result\":" + result + ",\"stdout\":" + HJ.json(stdout) + ",\"compileMs\":" + compileMs + ",\"runMs\":" + runMs + "}";
        } finally {
            deleteTree(dir);
        }
    }

    static final class Proc { int code; boolean timedOut; String out = "", err = ""; }

    static Proc exec(Path dir, int timeoutS, String... cmd) throws IOException, InterruptedException {
        ProcessBuilder pb = new ProcessBuilder(cmd).directory(dir.toFile());
        pb.environment().remove("JAVA_TOOL_OPTIONS");
        pb.environment().remove("_JAVA_OPTIONS");
        Path o = dir.resolve("stdout.txt"), e = dir.resolve("stderr.txt");
        pb.redirectOutput(o.toFile()); pb.redirectError(e.toFile());
        Process p = pb.start();
        Proc r = new Proc();
        if (!p.waitFor(timeoutS, TimeUnit.SECONDS)) { r.timedOut = true; p.descendants().forEach(ProcessHandle::destroyForcibly); p.destroyForcibly(); p.waitFor(5, TimeUnit.SECONDS); }
        r.code = r.timedOut ? -1 : p.exitValue();
        r.out = read(o, 200_000); r.err = read(e, 50_000);
        return r;
    }

    static String read(Path p, int max) throws IOException {
        if (!Files.exists(p)) return "";
        byte[] b = Files.readAllBytes(p);
        return new String(b, 0, Math.min(b.length, max), StandardCharsets.UTF_8);
    }
    static String tail(String s, int n) { return s.length() <= n ? s : "…" + s.substring(s.length() - n); }
    static String cleanCompiler(String s, Path dir) {
        String t = s.replace(dir.toString() + File.separator, "").replace(dir.toString(), "");
        StringBuilder b = new StringBuilder();
        for (String line : t.split("\n")) {
            if (line.startsWith("Picked up ") || line.contains("warning: unable to find kotlin-stdlib") || line.isBlank()) continue;
            b.append(line).append('\n');
        }
        return tail(b.toString().strip(), 4000);
    }
    static void deleteTree(Path d) {
        try (var w = Files.walk(d)) { w.sorted(Comparator.reverseOrder()).forEach(p -> { try { Files.deleteIfExists(p); } catch (IOException ignored) {} }); }
        catch (IOException ignored) {}
    }
    static Map<String, String> query(String raw) {
        Map<String, String> m = new HashMap<>();
        if (raw == null) return m;
        for (String kv : raw.split("&")) {
            int i = kv.indexOf('=');
            if (i > 0) m.put(URLDecoder.decode(kv.substring(0, i), StandardCharsets.UTF_8), URLDecoder.decode(kv.substring(i + 1), StandardCharsets.UTF_8));
        }
        return m;
    }
    static String err(String status, String msg) { return "{\"status\":\"" + status + "\",\"message\":" + HJ.json(msg) + "}"; }
    static void send(HttpExchange ex, int code, String body) throws IOException {
        byte[] b = body.getBytes(StandardCharsets.UTF_8);
        ex.getResponseHeaders().set("Content-Type", "application/json; charset=utf-8");
        ex.sendResponseHeaders(code, b.length);
        try (OutputStream os = ex.getResponseBody()) { os.write(b); }
    }

    /** JSON string escaping (kept here so the runner doesn't depend on the harness classes). */
    static final class HJ {
        static String json(String s) {
            if (s == null) return "null";
            StringBuilder b = new StringBuilder("\"");
            for (char c : s.toCharArray()) {
                switch (c) {
                    case '"' -> b.append("\\\""); case '\\' -> b.append("\\\\"); case '\n' -> b.append("\\n");
                    case '\r' -> b.append("\\r"); case '\t' -> b.append("\\t");
                    default -> { if (c < 0x20) b.append(String.format("\\u%04x", (int) c)); else b.append(c); }
                }
            }
            return b.append('"').toString();
        }
    }
}
