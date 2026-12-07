public class Harness_editdist extends HarnessBase {
    public static void main(String[] a) { new Harness_editdist().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "minDistance"; }
    protected Class<?>[] params() { return new Class<?>[]{String.class, String.class}; }
    protected String signature() { return "fun minDistance(a: String, b: String): Int"; }
    protected Object reference(Object[] x) { String a = (String) x[0], b = (String) x[1]; int[] p = new int[b.length() + 1]; for (int j = 0; j <= b.length(); j++) p[j] = j; for (int i = 1; i <= a.length(); i++) { int[] c = new int[b.length() + 1]; c[0] = i; for (int j = 1; j <= b.length(); j++) c[j] = a.charAt(i - 1) == b.charAt(j - 1) ? p[j - 1] : 1 + Math.min(p[j - 1], Math.min(p[j], c[j - 1])); p = c; } return p[b.length()]; }
    static String gen(int n, int k) { StringBuilder s = new StringBuilder(); for (int i = 0; i < n; i++) s.append((char) ('a' + (int) ((i * 31L + k) * 17 % 5))); return s.toString(); }
    protected void build() {
        add("example 1", true, 3, "horse", "ros");
        add("example 2", true, 5, "intention", "execution");
        add("empty to word", false, 3, "", "abc");
        add("identical", false, 0, "kotlin", "kotlin");
        add("one replace", false, 1, "cat", "cut");
        add("2000 × 2000 (recursion without memo times out)", false, null, gen(2000, 1), gen(2000, 3));
    }
}
