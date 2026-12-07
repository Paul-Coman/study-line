import java.util.*;
public class Harness_compress extends HarnessBase {
    public static void main(String[] a) { new Harness_compress().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "compress"; }
    protected Class<?>[] params() { return new Class<?>[]{String.class}; }
    protected String signature() { return "fun compress(s: String): String"; }
    protected Object reference(Object[] x) {
        String s = (String) x[0]; StringBuilder b = new StringBuilder();
        for (int i = 0; i < s.length(); ) { int j = i; while (j < s.length() && s.charAt(j) == s.charAt(i)) j++; b.append(s.charAt(i)).append(j - i); i = j; }
        return b.length() < s.length() ? b.toString() : s;
    }
    protected void build() {
        add("example 1", true, "a2b1c5a3", "aabcccccaaa");
        add("example 2", true, "abc", "abc");
        add("empty", false, "", "");
        add("equal length keeps original", false, "aabb", "aabb");
        add("counts above 9", false, "a12", "aaaaaaaaaaaa");
        add("case-sensitive", false, "aAaA", "aAaA");
        StringBuilder big = new StringBuilder(); Random r = new Random(1); while (big.length() < 200_000) { char c = (char) ('a' + r.nextInt(3)); int k = 1 + r.nextInt(20); for (int i = 0; i < k; i++) big.append(c); }
        add("|s|=2e5 (string building must be linear)", false, null, big.toString());
        StringBuilder alt = new StringBuilder(); for (int i = 0; i < 200_000; i++) alt.append(i % 2 == 0 ? 'x' : 'y');
        add("|s|=2e5, nothing repeats", false, null, alt.toString());
    }
}
