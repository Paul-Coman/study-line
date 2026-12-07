import java.util.*;
public class Harness_kth extends HarnessBase {
    public static void main(String[] a) { new Harness_kth().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "findKthLargest"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class, int.class}; }
    protected String signature() { return "fun findKthLargest(a: IntArray, k: Int): Int"; }
    protected Object reference(Object[] x) { int[] a = ((int[]) x[0]).clone(); Arrays.sort(a); return a[a.length - (Integer) x[1]]; }
    protected void build() {
        add("example 1", true, 5, new int[]{3,2,1,5,6,4}, 2);
        add("example 2", true, 4, new int[]{3,2,3,1,2,4,5,5,6}, 4);
        add("k = n (smallest)", false, 1, new int[]{2,1,3}, 3);
        add("single", false, -7, new int[]{-7}, 1);
        int n = 100_000; int[] sorted = new int[n]; for (int i = 0; i < n; i++) sorted[i] = i;
        add("n=1e5, already sorted (bad-pivot trap)", false, null, sorted, n / 2);
        int[] eq = new int[n]; Arrays.fill(eq, 7);
        add("n=1e5, all equal (partition trap)", false, 7, eq, 12_345);
        Random r = new Random(5); int[] w = new int[n]; for (int i = 0; i < n; i++) w[i] = r.nextInt(2_000_001) - 1_000_000;
        add("n=1e5, random", false, null, w, 777);
    }
}
