import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Method;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Objects;
import java.util.concurrent.*;

/**
 * Runs the student's compiled Kotlin (class SolutionKt) against a problem's tests.
 * Prints exactly one line starting with RESULT_MARK, holding a JSON object.
 * Anything else on stdout is the student's own println output.
 */
public abstract class HarnessBase {
    public static final String RESULT_MARK = "@@RESULT@@";

    protected static final class T {
        final String name; final boolean visible; final String show; Object expected; final Object[] args;
        T(String name, boolean visible, String show, Object expected, Object[] args) {
            this.name = name; this.visible = visible; this.show = show; this.expected = expected; this.args = args;
        }
    }

    protected final List<T> tests = new ArrayList<>();
    protected long timeLimitMs = 3000;

    protected abstract String fn();
    protected abstract Class<?>[] params();
    protected abstract String signature();
    /** Fill `tests`. A null expected value means: compute it with reference(). */
    protected abstract void build();
    protected abstract Object reference(Object[] args);

    protected void add(String name, boolean visible, Object expected, Object... args) {
        tests.add(new T(name, visible, describe(args), expected, args));
    }

    /* ---------- formatting ---------- */
    protected String describe(Object[] args) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < args.length; i++) {
            if (i > 0) sb.append(", ");
            sb.append(show(args[i]));
        }
        return sb.toString();
    }
    protected static String show(Object o) {
        if (o == null) return "null";
        if (o instanceof int[] a) {
            if (a.length <= 30) return Arrays.toString(a);
            return "[" + a[0] + ", " + a[1] + ", " + a[2] + ", … " + a[a.length - 1] + "] (n=" + a.length + ")";
        }
        if (o instanceof Integer[] t) return TreeHarness.showLvl(t);
        if (o instanceof int[][] g) { String d = Arrays.deepToString(g); return d.length() <= 80 ? d : g.length + " rows"; }
        if (o instanceof String[] w) {
            if (w.length <= 12) return Arrays.toString(w);
            return "[" + w[0] + ", " + w[1] + ", … " + w[w.length - 1] + "] (n=" + w.length + ")";
        }
        if (o instanceof java.util.List<?> l && l.size() > 30) return "[" + l.get(0) + ", " + l.get(1) + ", … " + l.get(l.size() - 1) + "] (size " + l.size() + ")";
        if (o instanceof String s) {
            if (s.length() <= 60) return "\"" + s + "\"";
            return "\"" + s.substring(0, 40) + "…\" (length " + s.length() + ")";
        }
        return String.valueOf(o);
    }
    static String json(String s) {
        if (s == null) return "null";
        StringBuilder b = new StringBuilder("\"");
        for (char c : s.toCharArray()) {
            switch (c) {
                case '"' -> b.append("\\\"");
                case '\\' -> b.append("\\\\");
                case '\n' -> b.append("\\n");
                case '\r' -> b.append("\\r");
                case '\t' -> b.append("\\t");
                default -> { if (c < 0x20) b.append(String.format("\\u%04x", (int) c)); else b.append(c); }
            }
        }
        return b.append('"').toString();
    }
    static Object copyArg(Object o) { return (o instanceof int[] a) ? a.clone() : (o instanceof Object[] b) ? b.clone() : o; }
    /** Override to compare answers whose order doesn't matter. Applied to both expected and actual. */
    protected Object normalize(Object o) { return o; }
    /** Turn stored test args into what the student's function receives (e.g. int[] -> linked list). */
    protected Object[] prepare(Object[] args) throws Exception { return args; }
    /** Turn the student's return value into something comparable; callArgs are the prepared args after the call. */
    protected Object post(Object result, Object[] callArgs) throws Exception { return result; }
    protected interface Call { Object call(Object[] a) throws Exception; }
    /** How to call the student's code. Default: a top-level function in Solution.kt. */
    protected Call target() throws ReflectiveOperationException {
        Class<?> c = Class.forName("SolutionKt");
        Method m = c.getMethod(fn(), params());
        return a -> m.invoke(null, a);
    }

    /* ---------- run ---------- */
    public void run(String mode) {
        build();
        for (T t : tests) if (t.expected == null) {
            Object[] c = new Object[t.args.length];
            for (int i = 0; i < c.length; i++) c[i] = copyArg(t.args[i]);
            t.expected = reference(c);
        }
        Call m;
        try {
            m = target();
        } catch (ClassNotFoundException e) {
            finish("{\"status\":\"signature_error\",\"message\":" + json("No top-level functions found. Keep the starter signature at the top level of the file (not inside a class or object) and don't add a package line.") + "}");
            return;
        } catch (NoSuchMethodException e) {
            finish("{\"status\":\"signature_error\",\"message\":" + json("Couldn't find the expected function. Keep this exact signature: " + signature()) + "}");
            return;        } catch (ReflectiveOperationException e) {
            finish("{\"status\":\"signature_error\",\"message\":" + json("Couldn't set up the expected code. Keep this exact signature: " + signature()) + "}");
            return;
        }
        boolean all = "submit".equals(mode);
        ExecutorService ex = Executors.newSingleThreadExecutor(r -> { Thread th = new Thread(null, r, "solution", 256L << 20); th.setDaemon(true); return th; });
        StringBuilder out = new StringBuilder();
        int passed = 0, total = 0; boolean stopped = false;
        String firstFail = null;
        for (T t : tests) {
            if (!all && !t.visible) continue;
            total++;
            if (stopped) { out.append(out.length() > 0 ? "," : "").append("{\"name\":").append(json(t.name)).append(",\"visible\":").append(t.visible).append(",\"status\":\"skipped\"}"); continue; }
            Object[] raw = new Object[t.args.length];
            for (int i = 0; i < raw.length; i++) raw[i] = copyArg(t.args[i]);
            Object[] args;
            try { args = prepare(raw); } catch (Exception e) { throw new RuntimeException(e); }
            long t0 = System.nanoTime();
            String status; String got = null; String err = null;
            Future<Object> f = ex.submit(() -> post(m.call(args), args));
            try {
                Object r = f.get(timeLimitMs, TimeUnit.MILLISECONDS);
                got = show(r);
                status = Objects.equals(normalize(r), normalize(t.expected)) ? "pass" : "fail";
            } catch (TimeoutException e) {
                f.cancel(true); status = "timeout"; stopped = true;
                err = "Took longer than " + timeLimitMs + " ms. Probably too slow for this input size (or an infinite loop).";
            } catch (ExecutionException e) {
                Throwable c = e.getCause();
                if (c instanceof InvocationTargetException ite && ite.getCause() != null) c = ite.getCause();
                if (c instanceof NoSuchMethodException || c instanceof ClassNotFoundException) c = new RuntimeException("Couldn't find the expected code. Keep this exact signature: " + signature());
                status = "error";
                if (c instanceof StackOverflowError) err = "StackOverflowError: recursion too deep.";
                else if (c instanceof OutOfMemoryError) { err = "OutOfMemoryError: used too much memory."; stopped = true; }
                else {
                    StackTraceElement at = null;
                    for (StackTraceElement el : c.getStackTrace()) if ("Solution.kt".equals(el.getFileName())) { at = el; break; }
                    err = c.getClass().getName() + (c.getMessage() != null ? ": " + c.getMessage() : "") + (at != null ? " (Solution.kt line " + at.getLineNumber() + ")" : "");
                }
            } catch (InterruptedException e) {
                status = "error"; err = "Interrupted";
            }
            long ms = (System.nanoTime() - t0) / 1_000_000;
            if ("pass".equals(status)) passed++;
            String item = "{\"name\":" + json(t.name) + ",\"visible\":" + t.visible + ",\"status\":\"" + status + "\",\"input\":" + json(t.show)
                + ",\"expected\":" + json(show(t.expected)) + ",\"got\":" + json(got) + ",\"error\":" + json(err) + ",\"ms\":" + ms + "}";
            if (!"pass".equals(status) && firstFail == null) firstFail = item;
            out.append(out.length() > 0 ? "," : "").append(item);
        }
        finish("{\"status\":\"ok\",\"mode\":\"" + (all ? "submit" : "run") + "\",\"passed\":" + passed + ",\"total\":" + total
            + ",\"firstFail\":" + (firstFail == null ? "null" : firstFail) + ",\"tests\":[" + out + "]}");
    }

    private static void finish(String jsonLine) {
        System.out.flush();
        System.out.println(RESULT_MARK + jsonLine);
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }
}
