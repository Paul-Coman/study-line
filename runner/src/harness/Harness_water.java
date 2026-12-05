import java.util.Random;
public class Harness_water extends HarnessBase {
    public static void main(String[] a) { new Harness_water().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "maxArea"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class}; }
    protected String signature() { return "fun maxArea(h: IntArray): Int"; }
    protected Object reference(Object[] x) {
        int[] h = (int[]) x[0]; int l = 0, r = h.length - 1, best = 0;
        while (l < r) { best = Math.max(best, (r - l) * Math.min(h[l], h[r])); if (h[l] < h[r]) l++; else r--; }
        return best;
    }
    protected void build() {
        add("example 1", true, 49, (Object) new int[]{1,8,6,2,5,4,8,3,7});
        add("example 2", true, 1, (Object) new int[]{1,1});
        add("ends are not always best", false, null, (Object) new int[]{2,3,4,5,18,17,6});
        add("zeros", false, 0, (Object) new int[]{0,0});
        add("symmetric", false, 16, (Object) new int[]{4,3,2,1,4});
        add("small middle", false, 2, (Object) new int[]{1,2,1});
        Random rnd = new Random(42);
        int n = 100_000;
        int[] same = new int[n]; java.util.Arrays.fill(same, 10_000);
        add("n=1e5, all equal", false, null, (Object) same);
        int[] ramp = new int[n]; for (int i = 0; i < n; i++) ramp[i] = i % 10_001;
        add("n=1e5, ramps", false, null, (Object) ramp);
        for (int k = 0; k < 3; k++) { int[] a = new int[n]; for (int i = 0; i < n; i++) a[i] = rnd.nextInt(10_001); add("n=1e5, random #" + (k + 1), false, null, (Object) a); }
    }
}
