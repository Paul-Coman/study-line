public class Harness_rob extends HarnessBase {
    public static void main(String[] a) { new Harness_rob().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "rob"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class}; }
    protected String signature() { return "fun rob(a: IntArray): Int"; }
    protected Object reference(Object[] x) { int[] a = (int[]) x[0]; int take = 0, skip = 0; for (int v : a) { int t = skip + v; skip = Math.max(skip, take); take = t; } return Math.max(take, skip); }
    protected void build() {
        add("example 1", true, 4, (Object) new int[]{1,2,3,1});
        add("example 2", true, 12, (Object) new int[]{2,7,9,3,1});
        add("single house", false, 5, (Object) new int[]{5});
        add("skip two in a row", false, 8, (Object) new int[]{4,1,1,4});
        add("all zero", false, 0, (Object) new int[]{0,0,0});
        int[] big = new int[100_000]; for (int i = 0; i < big.length; i++) big[i] = (int) ((i * 7919L) % 400);
        add("n=1e5 (exponential recursion times out)", false, null, (Object) big);
    }
}
