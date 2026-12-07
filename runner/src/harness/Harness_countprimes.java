public class Harness_countprimes extends HarnessBase {
    public static void main(String[] a) { new Harness_countprimes().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "countPrimes"; }
    protected Class<?>[] params() { return new Class<?>[]{int.class}; }
    protected String signature() { return "fun countPrimes(n: Int): Int"; }
    protected Object reference(Object[] x) { int n = (Integer) x[0]; if (n < 3) return 0; boolean[] c = new boolean[n]; int k = 0; for (int i = 2; i < n; i++) { if (c[i]) continue; k++; for (long j = (long) i * i; j < n; j += i) c[(int) j] = true; } return k; }
    protected void build() {
        add("n = 10", true, 4, 10);
        add("n = 0", true, 0, 0);
        add("n = 2 (strictly less)", false, 0, 2);
        add("n = 3", false, 1, 3);
        add("n = 100", false, 25, 100);
        add("n = 5·10^6 (sieve needed)", false, 348_513, 5_000_000);
    }
}
