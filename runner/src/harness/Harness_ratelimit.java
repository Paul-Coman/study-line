import java.lang.reflect.*;
import java.util.*;
public class Harness_ratelimit extends OpsHarness {
    public static void main(String[] a) { new Harness_ratelimit().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "RateLimiter"; }
    protected Class<?>[] params() { return new Class<?>[]{int.class, int.class, String.class}; }
    protected String signature() { return "class RateLimiter(limit: Int, windowMs: Int) { fun allow(t: Int): Boolean }"; }
    protected String cls() { return "RateLimiter"; }
    protected Class<?>[] ctor() { return new Class<?>[]{int.class, int.class}; }
    protected Object[] ctorArgs(Object[] a) { return new Object[]{a[0], a[1]}; }
    protected String opsOf(Object[] a) { return (String) a[2]; }
    protected String[] opNames() { return new String[]{"allow"}; }
    protected Method[] methods(Class<?> c) throws NoSuchMethodException { return new Method[]{c.getMethod("allow", int.class)}; }
    protected Object reference(Object[] a) { int limit = (Integer) a[0], w = (Integer) a[1]; ArrayDeque<Integer> q = new ArrayDeque<>(); StringBuilder out = new StringBuilder();
        for (String op : ((String) a[2]).split(";")) { int t = Integer.parseInt(op.trim().split(" ")[1]); while (!q.isEmpty() && q.peekFirst() <= t - w) q.pollFirst(); boolean ok = q.size() < limit; if (ok) q.addLast(t); if (out.length() > 0) out.append(','); out.append(ok); }
        return out.toString(); }
    static String gen(long seed, int n) { Random r = new Random(seed); StringBuilder b = new StringBuilder(); int t = 0; for (int i = 0; i < n; i++) { if (i > 0) b.append(';'); t += r.nextInt(5); b.append("allow ").append(t); } return b.toString(); }
    protected void build() {
        add("example 1", true, "true,true,true,false,true", 3, 1000, "allow 0;allow 100;allow 200;allow 300;allow 1000");
        add("window boundary is exclusive of the old edge", true, null, 1, 10, "allow 5;allow 14;allow 15;allow 15");
        add("same timestamp burst", false, null, 2, 100, "allow 7;allow 7;allow 7;allow 106;allow 107");
        add("rejected calls don't count", false, null, 2, 10, "allow 0;allow 1;allow 2;allow 3;allow 9;allow 10;allow 11");
        add("limit 1", false, null, 1, 1, "allow 0;allow 0;allow 1;allow 1;allow 2");
        add("10^5 calls, limit 1000 (O(n·limit) times out)", false, null, 1000, 2000, gen(4, 100_000));
    }
}
