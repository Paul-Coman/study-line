public class Harness_singlenum extends HarnessBase {
    public static void main(String[] a) { new Harness_singlenum().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "singleNumber"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class}; }
    protected String signature() { return "fun singleNumber(a: IntArray): Int"; }
    protected Object reference(Object[] x) { int r = 0; for (int v : (int[]) x[0]) r ^= v; return r; }
    protected void build() {
        add("example 1", true, 1, (Object) new int[]{2,2,1});
        add("example 2", true, 4, (Object) new int[]{4,1,2,1,2});
        add("single element", false, -7, (Object) new int[]{-7});
        add("extremes", false, Integer.MIN_VALUE, (Object) new int[]{Integer.MAX_VALUE, Integer.MIN_VALUE, Integer.MAX_VALUE});
        int n = 300_001; int[] big = new int[n]; for (int i = 0; i < n / 2; i++) { big[2 * i] = i * 13 - 900_000; big[2 * i + 1] = i * 13 - 900_000; } big[n - 1] = 123_457;
        add("n=3·10^5", false, 123_457, (Object) big);
    }
}
