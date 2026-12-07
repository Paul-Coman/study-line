import java.util.*;
public class Harness_findanagrams extends HarnessBase {
    public static void main(String[] a) { new Harness_findanagrams().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "findAnagrams"; }
    protected Class<?>[] params() { return new Class<?>[]{String.class, String.class}; }
    protected String signature() { return "fun findAnagrams(s: String, p: String): List<Int>"; }
    protected Object reference(Object[] x) {
        String s = (String) x[0], p = (String) x[1]; List<Integer> out = new ArrayList<>(); int m = p.length();
        if (m > s.length()) return out; int[] need = new int[26]; for (char c : p.toCharArray()) need[c - 'a']++;
        int[] have = new int[26];
        for (int i = 0; i < s.length(); i++) { have[s.charAt(i) - 'a']++; if (i >= m) have[s.charAt(i - m) - 'a']--; if (i >= m - 1 && Arrays.equals(need, have)) out.add(i - m + 1); }
        return out;
    }
    static String rand(Random r, int n, int a) { StringBuilder b = new StringBuilder(n); for (int i = 0; i < n; i++) b.append((char) ('a' + r.nextInt(a))); return b.toString(); }
    protected void build() {
        add("example 1", true, List.of(0, 6), "cbaebabacd", "abc");
        add("example 2", true, List.of(0, 1, 2), "abab", "ab");
        add("p longer than s", false, List.of(), "a", "ab");
        add("whole string", false, List.of(0), "abc", "cba");
        add("repeated letters", false, null, "aaaaa", "aa");
        add("no match", false, List.of(), "abcdef", "zz");
        Random r = new Random(4);
        add("|s|=2e5, |p|=3, alphabet 3", false, null, rand(r, 200_000, 3), "abc");
        add("|s|=2e5, |p|=1e4 (O(n·m) trap)", false, null, rand(r, 200_000, 2), rand(r, 10_000, 2));
    }
}
