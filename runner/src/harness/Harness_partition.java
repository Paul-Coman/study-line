public class Harness_partition extends HarnessBase {
    public static void main(String[] a) { new Harness_partition().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "canPartition"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class}; }
    protected String signature() { return "fun canPartition(a: IntArray): Boolean"; }
    protected Object reference(Object[] x) { int[] a = (int[]) x[0]; int s = 0; for (int v : a) s += v; if (s % 2 == 1) return false; boolean[] d = new boolean[s / 2 + 1]; d[0] = true; for (int v : a) for (int t = s / 2; t >= v; t--) d[t] |= d[t - v]; return d[s / 2]; }
    protected void build() {
        add("example 1", true, true, (Object) new int[]{1,5,11,5});
        add("example 2", true, false, (Object) new int[]{1,2,3,5});
        add("odd total", false, false, (Object) new int[]{1,2,4});
        add("each item once", false, false, (Object) new int[]{2,6});
        add("two equal", false, true, (Object) new int[]{7,7});
        int[] big = new int[200]; for (int i = 0; i < 200; i++) big[i] = 1 + (i * 37) % 100;
        add("n=200, values ≤ 100 (2^200 subsets)", false, null, (Object) big);
        int[] big2 = new int[200]; for (int i = 0; i < 200; i++) big2[i] = 2 * (1 + (i * 53) % 50); big2[0] = 1;
        add("n=200, one odd value", false, null, (Object) big2);
    }
}
