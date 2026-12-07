import java.util.*;
public class Harness_labels extends HarnessBase {
    public static void main(String[] a) { new Harness_labels().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "partitionLabels"; }
    protected Class<?>[] params() { return new Class<?>[]{String.class}; }
    protected String signature() { return "fun partitionLabels(s: String): List<Int>"; }
    protected Object normalize(Object o) { if (o instanceof List<?> l) { String s = l.toString(); return s.length() > 200 ? l.size() + " parts, hash " + s.hashCode() : s; } return o; }
    protected Object reference(Object[] x) { String s = (String) x[0]; int[] last = new int[26]; for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i; List<Integer> out = new ArrayList<>(); int st = 0, end = 0; for (int i = 0; i < s.length(); i++) { end = Math.max(end, last[s.charAt(i) - 'a']); if (i == end) { out.add(end - st + 1); st = i + 1; } } return out; }
    protected void build() {
        add("example 1", true, null, "ababcbacadefegdehijhklij");
        add("example 2", true, null, "eccbbbbdec");
        add("all distinct", false, null, "abc");
        add("one letter", false, null, "a");
        StringBuilder b = new StringBuilder(); for (int i = 0; i < 500_000; i++) b.append((char) ('a' + (i / 20_000) % 26));
        add("|s|=5e5 blocks", false, null, b.toString());
        StringBuilder b2 = new StringBuilder(); for (int i = 0; i < 500_000; i++) b2.append((char) ('a' + (int) ((i * 7L) % 26)));
        add("|s|=5e5 interleaved (one part)", false, null, b2.toString());
    }
}
