import java.lang.reflect.*;
import java.util.*;
public class Harness_fenwick extends OpsHarness {
    public static void main(String[] a) { new Harness_fenwick().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "NumArray"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class, String.class}; }
    protected String signature() { return "class NumArray(a: IntArray) { fun update(i: Int, v: Int); fun sumRange(l: Int, r: Int): Int }"; }
    protected Object[] prepare(Object[] a) { return new Object[]{((int[]) a[0]).clone(), a[1]}; }
    protected String cls() { return "NumArray"; }
    protected Class<?>[] ctor() { return new Class<?>[]{int[].class}; }
    protected Object[] ctorArgs(Object[] a) { return new Object[]{a[0]}; }
    protected String opsOf(Object[] a) { return (String) a[1]; }
    protected String[] opNames() { return new String[]{"update", "sum"}; }
    protected Method[] methods(Class<?> c) throws NoSuchMethodException { return new Method[]{c.getMethod("update", int.class, int.class), c.getMethod("sumRange", int.class, int.class)}; }
    protected Object reference(Object[] x) { int[] a = ((int[]) x[0]).clone(); int n = a.length; long[] t = new long[n + 1]; for (int i = 0; i < n; i++) for (int j = i + 1; j <= n; j += j & -j) t[j] += a[i];
        StringBuilder out = new StringBuilder();
        for (String op : ((String) x[1]).split(";")) { String[] p = op.trim().split(" "); int i = Integer.parseInt(p[1]), v = Integer.parseInt(p[2]);
            if (p[0].equals("update")) { long d = v - a[i]; a[i] = v; for (int j = i + 1; j <= n; j += j & -j) t[j] += d; }
            else { long s = 0; for (int j = v + 1; j > 0; j -= j & -j) s += t[j]; for (int j = i; j > 0; j -= j & -j) s -= t[j]; if (out.length() > 0) out.append(','); out.append((int) s); } }
        return out.toString(); }
    static String gen(long seed, int n, int q) { Random r = new Random(seed); StringBuilder b = new StringBuilder();
        for (int i = 0; i < q; i++) { if (i > 0) b.append(';'); if (r.nextBoolean()) b.append("update ").append(r.nextInt(n)).append(' ').append(r.nextInt(2001) - 1000); else { int l = r.nextInt(n), h = r.nextInt(n); b.append("sum ").append(Math.min(l, h)).append(' ').append(Math.max(l, h)); } } return b.toString(); }
    protected void build() {
        add("example 1", true, "9,8", new int[]{1,3,5}, "sum 0 2;update 1 2;sum 0 2");
        add("single element", true, null, new int[]{-4}, "sum 0 0;update 0 7;sum 0 0");
        add("update to same value", false, null, new int[]{2,2,2,2}, "update 2 2;sum 1 3;sum 0 0");
        add("negatives", false, null, new int[]{-1,-2,3,4,-5}, "sum 0 4;update 4 5;sum 3 4;sum 0 1");
        int[] big = new int[100_000]; for (int i = 0; i < big.length; i++) big[i] = (int) ((i * 7919L) % 2001) - 1000;
        add("n=1e5, 1e5 mixed ops (O(n) per op times out)", false, null, big, gen(5, 100_000, 100_000));
    }
}
