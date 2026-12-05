import java.util.HashMap;
import java.util.Random;
public class Harness_subk extends HarnessBase {
    public static void main(String[] a) { new Harness_subk().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "countSubarrays"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class, int.class}; }
    protected String signature() { return "fun countSubarrays(a: IntArray, k: Int): Long"; }
    protected Object reference(Object[] x) {
        int[] a = (int[]) x[0]; long k = (Integer) x[1];
        HashMap<Long, Integer> seen = new HashMap<>(); seen.put(0L, 1);
        long p = 0, cnt = 0;
        for (int v : a) { p += v; cnt += seen.getOrDefault(p - k, 0); seen.merge(p, 1, Integer::sum); }
        return cnt;
    }
    protected void build() {
        add("example 1", true, 2L, new int[]{1,1,1}, 2);
        add("example 2", true, 4L, new int[]{3,4,7,2,-3,1,4,2}, 7);
        add("single, no match", false, 0L, new int[]{1}, 0);
        add("zeros", false, 6L, new int[]{0,0,0}, 0);
        add("negatives cancel", false, null, new int[]{-1,-1,1,1,-1}, 0);
        add("whole array only", false, null, new int[]{5,-5,5}, 5);
        int n = 200_000;
        add("n=2e5 zeros, k=0 (answer > Int.MAX_VALUE)", false, null, new int[n], 0);
        int[] big = new int[n]; java.util.Arrays.fill(big, 10_000);
        add("n=2e5 all 10^4, k=2·10^9 (prefix > Int.MAX_VALUE)", false, null, big, 2_000_000_000);
        Random rnd = new Random(7);
        for (int t = 0; t < 2; t++) { int[] a = new int[n]; for (int i = 0; i < n; i++) a[i] = rnd.nextInt(21) - 10; add("n=2e5, random small values #" + (t + 1), false, null, a, rnd.nextInt(11) - 5); }
        int[] w = new int[n]; for (int i = 0; i < n; i++) w[i] = rnd.nextInt(20_001) - 10_000;
        add("n=2e5, random full range", false, null, w, 0);
    }
}
