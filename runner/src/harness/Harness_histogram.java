import java.util.*;
public class Harness_histogram extends HarnessBase {
    public static void main(String[] a) { new Harness_histogram().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "largestRectangle"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class}; }
    protected String signature() { return "fun largestRectangle(h: IntArray): Long"; }
    protected Object reference(Object[] x) {
        int[] h = (int[]) x[0]; int n = h.length; int[] st = new int[n + 1]; int top = 0; long best = 0;
        for (int i = 0; i <= n; i++) { int cur = i == n ? 0 : h[i]; while (top > 0 && h[st[top - 1]] >= cur) { int hh = h[st[--top]]; int left = top == 0 ? -1 : st[top - 1]; best = Math.max(best, (long) hh * (i - left - 1)); } st[top++] = i; }
        return best;
    }
    protected void build() {
        add("example 1", true, 10L, (Object) new int[]{2,1,5,6,2,3});
        add("example 2", true, 4L, (Object) new int[]{2,4});
        add("single bar", false, 7L, (Object) new int[]{7});
        add("all equal", false, 15L, (Object) new int[]{3,3,3,3,3});
        add("valley", false, 6L, (Object) new int[]{6,1,6});
        add("zeros", false, 0L, (Object) new int[]{0,0});
        int n = 100_000; int[] up = new int[n]; for (int i = 0; i < n; i++) up[i] = i + 1;
        add("n=1e5, increasing (O(n²) trap)", false, null, (Object) up);
        int[] big = new int[n]; Arrays.fill(big, 1_000_000_000);
        add("n=1e5, all 10^9 (needs Long)", false, 100_000L * 1_000_000_000L, (Object) big);
        Random r = new Random(2); int[] w = new int[n]; for (int i = 0; i < n; i++) w[i] = r.nextInt(10_001);
        add("n=1e5, random", false, null, (Object) w);
    }
}
