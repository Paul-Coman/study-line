import java.util.*;
public class Harness_splitarray extends HarnessBase {
    public static void main(String[] a) { new Harness_splitarray().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "splitArray"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class, int.class}; }
    protected String signature() { return "fun splitArray(a: IntArray, k: Int): Long"; }
    static int parts(int[] a, long cap) { int p = 1; long s = 0; for (int x : a) { if (s + x > cap) { p++; s = 0; } s += x; } return p; }
    protected Object reference(Object[] v) { int[] a = (int[]) v[0]; int k = (Integer) v[1]; long lo = 0, hi = 0; for (int x : a) { lo = Math.max(lo, x); hi += x; } while (lo < hi) { long m = lo + (hi - lo) / 2; if (parts(a, m) <= k) hi = m; else lo = m + 1; } return lo; }
    protected void build() {
        add("example 1", true, 18L, new int[]{7,2,5,10,8}, 2);
        add("example 2", true, 9L, new int[]{1,2,3,4,5}, 2);
        add("k = n", false, 10L, new int[]{7,2,5,10,8}, 5);
        add("k = 1", false, 32L, new int[]{7,2,5,10,8}, 1);
        add("zeros", false, 0L, new int[]{0,0,0}, 2);
        add("one big element", false, 100L, new int[]{1,1,100,1,1}, 3);
        int n = 100_000; Random r = new Random(1); int[] w = new int[n]; for (int i = 0; i < n; i++) w[i] = r.nextInt(1_000_001);
        add("n=1e5, values to 10^6, k=50 (needs Long)", false, null, w, 50);
        add("n=1e5, k=1 (total ~5·10^10)", false, null, w, 1);
        add("n=1e5, k=n", false, null, w, n);
    }
}
