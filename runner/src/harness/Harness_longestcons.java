import java.util.*;
public class Harness_longestcons extends HarnessBase {
    public static void main(String[] a) { new Harness_longestcons().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "longestConsecutive"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class}; }
    protected String signature() { return "fun longestConsecutive(a: IntArray): Int"; }
    protected Object reference(Object[] x) {
        int[] a = (int[]) x[0]; HashSet<Integer> s = new HashSet<>(); for (int v : a) s.add(v); int best = 0;
        for (int v : s) if (v == Integer.MIN_VALUE || !s.contains(v - 1)) { int len = 1; while ((long) v + len <= Integer.MAX_VALUE && s.contains(v + len)) len++; best = Math.max(best, len); }
        return best;
    }
    protected void build() {
        add("example 1", true, 4, (Object) new int[]{100,4,200,1,3,2});
        add("example 2", true, 9, (Object) new int[]{0,3,7,2,5,8,4,6,0,1});
        add("empty", false, 0, (Object) new int[]{});
        add("duplicates", false, 3, (Object) new int[]{1,2,2,3});
        add("negatives", false, 4, (Object) new int[]{-1,-2,-3,-4,10});
        add("extremes", false, 2, (Object) new int[]{Integer.MAX_VALUE, Integer.MIN_VALUE, Integer.MAX_VALUE - 1});
        int n = 100_000;
        int[] run = new int[n]; for (int i = 0; i < n; i++) run[i] = n - i;
        add("n=1e5, one long run (descending)", false, n, (Object) run);
        Random r = new Random(9); int[] w = new int[n]; for (int i = 0; i < n; i++) w[i] = r.nextInt(200_000) - 100_000;
        add("n=1e5, random", false, null, (Object) w);
        int[] ev = new int[n]; for (int i = 0; i < n; i++) ev[i] = 2 * i;
        add("n=1e5, no neighbours (O(n²) trap)", false, 1, (Object) ev);
    }
}
