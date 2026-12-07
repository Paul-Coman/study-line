import java.util.*;
public class Harness_lis extends HarnessBase {
    public static void main(String[] a) { new Harness_lis().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "lengthOfLIS"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class}; }
    protected String signature() { return "fun lengthOfLIS(a: IntArray): Int"; }
    protected Object reference(Object[] x) { int[] a = (int[]) x[0]; int[] t = new int[a.length]; int n = 0; for (int v : a) { int i = Arrays.binarySearch(t, 0, n, v); if (i < 0) i = -i - 1; t[i] = v; if (i == n) n++; } return n; }
    protected void build() {
        add("example 1", true, 4, (Object) new int[]{10,9,2,5,3,7,101,18});
        add("example 2", true, 1, (Object) new int[]{7,7,7,7});
        add("strictly increasing needed", false, 3, (Object) new int[]{1,3,3,5});
        add("decreasing", false, 1, (Object) new int[]{5,4,3,2,1});
        add("single", false, 1, (Object) new int[]{42});
        int[] big = new int[100_000]; for (int i = 0; i < big.length; i++) big[i] = (int) ((i * 2654435761L) % 1_000_000);
        add("n=1e5 (O(n²) times out)", false, null, (Object) big);
    }
}
