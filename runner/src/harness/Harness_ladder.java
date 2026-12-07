import java.util.*;
public class Harness_ladder extends HarnessBase {
    public static void main(String[] a) { new Harness_ladder().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "ladderLength"; }
    protected Class<?>[] params() { return new Class<?>[]{String.class, String.class, String[].class}; }
    protected String signature() { return "fun ladderLength(begin: String, end: String, words: Array<String>): Int"; }
    protected Object[] prepare(Object[] a) { return new Object[]{a[0], a[1], ((String[]) a[2]).clone()}; }
    protected Object reference(Object[] x) { String b = (String) x[0], e = (String) x[1]; Set<String> dict = new HashSet<>(Arrays.asList((String[]) x[2])); if (!dict.contains(e)) return 0;
        ArrayDeque<String> q = new ArrayDeque<>(); q.add(b); Set<String> seen = new HashSet<>(); seen.add(b); int steps = 1;
        while (!q.isEmpty()) { for (int s = q.size(); s > 0; s--) { String w = q.poll(); if (w.equals(e)) return steps; char[] c = w.toCharArray();
            for (int i = 0; i < c.length; i++) { char o = c[i]; for (char ch = 'a'; ch <= 'z'; ch++) { if (ch == o) continue; c[i] = ch; String n = new String(c); if (dict.contains(n) && seen.add(n)) q.add(n); } c[i] = o; } } steps++; }
        return 0; }
    static String[] gen(int n, int len, long seed) { Random r = new Random(seed); LinkedHashSet<String> s = new LinkedHashSet<>(); char[] c = new char[len]; Arrays.fill(c, 'a'); s.add(new String(c));
        while (s.size() < n) { int i = r.nextInt(len); c[i] = (char) ('a' + r.nextInt(6)); s.add(new String(c)); } return s.toArray(new String[0]); }
    protected void build() {
        add("example 1", true, 5, "hit", "cog", new String[]{"hot","dot","dog","lot","log","cog"});
        add("example 2", true, 0, "hit", "cog", new String[]{"hot","dot","dog","lot","log"});
        add("one step", false, 2, "a", "c", new String[]{"a","b","c"});
        add("begin not in list", false, 3, "abc", "xbz", new String[]{"xbc","xbz"});
        add("unreachable", false, 0, "aaa", "zzz", new String[]{"aab","zzz"});
        String[] w = gen(20_000, 6, 3);
        add("20,000 words (pairwise comparison times out)", false, null, "aaaaaa", w[w.length - 1], w);
    }
}
