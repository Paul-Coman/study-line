import java.util.*;
public class Harness_koko extends HarnessBase {
    public static void main(String[] a) { new Harness_koko().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "minEatingSpeed"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class, int.class}; }
    protected String signature() { return "fun minEatingSpeed(piles: IntArray, h: Int): Int"; }
    static long hours(int[] p, long k) { long t = 0; for (int x : p) t += (x + k - 1) / k; return t; }
    protected Object reference(Object[] v) { int[] p = (int[]) v[0]; int h = (Integer) v[1]; long lo = 1, hi = 0; for (int x : p) hi = Math.max(hi, x); while (lo < hi) { long m = lo + (hi - lo) / 2; if (hours(p, m) <= h) hi = m; else lo = m + 1; } return (int) lo; }
    protected void build() {
        add("example 1", true, 4, new int[]{3,6,7,11}, 8);
        add("example 2", true, 30, new int[]{30,11,23,4,20}, 5);
        add("example 3", true, 23, new int[]{30,11,23,4,20}, 6);
        add("one pile, plenty of time", false, 1, new int[]{5}, 10);
        add("h equals the number of piles", false, 9, new int[]{9,8,7}, 3);
        int n = 100_000; int[] big = new int[n]; Arrays.fill(big, 1_000_000_000);
        add("n=1e5 piles of 10^9, h=10^9 (overflow trap)", false, null, big, 1_000_000_000);
        Random r = new Random(3); int[] w = new int[n]; for (int i = 0; i < n; i++) w[i] = 1 + r.nextInt(1_000_000_000);
        add("n=1e5 random, h=2·10^5", false, null, w, 200_000);
        add("n=1e5 random, h=10^9", false, null, w, 1_000_000_000);
    }
}
