public class Harness_countbits extends HarnessBase {
    public static void main(String[] a) { new Harness_countbits().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "countBits"; }
    protected Class<?>[] params() { return new Class<?>[]{int.class}; }
    protected String signature() { return "fun countBits(n: Int): IntArray"; }
    protected Object normalize(Object o) { if (o instanceof int[] r) { String s = java.util.Arrays.toString(r); return s.length() > 200 ? "hash " + s.hashCode() + " (size " + r.length + ")" : s; } return o; }
    protected Object reference(Object[] x) { int n = (Integer) x[0]; int[] r = new int[n + 1]; for (int i = 1; i <= n; i++) r[i] = r[i >> 1] + (i & 1); return r; }
    protected void build() {
        add("n = 2", true, null, 2);
        add("n = 5", true, null, 5);
        add("n = 0", false, null, 0);
        add("powers of two", false, null, 64);
        add("n = 10^6 (O(n) needed)", false, null, 1_000_000);
    }
}
