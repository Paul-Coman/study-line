import java.util.Random;
public class Harness_kdistinct extends HarnessBase {
    public static void main(String[] a) { new Harness_kdistinct().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "longestAtMostK"; }
    protected Class<?>[] params() { return new Class<?>[]{String.class, int.class}; }
    protected String signature() { return "fun longestAtMostK(s: String, k: Int): Int"; }
    protected Object reference(Object[] x) {
        String s = (String) x[0]; int k = (Integer) x[1];
        int[] cnt = new int[26]; int l = 0, distinct = 0, best = 0;
        for (int r = 0; r < s.length(); r++) {
            if (cnt[s.charAt(r) - 'a']++ == 0) distinct++;
            while (distinct > k) { if (--cnt[s.charAt(l) - 'a'] == 0) distinct--; l++; }
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
    static String rand(Random r, int n, int alpha) { StringBuilder b = new StringBuilder(n); for (int i = 0; i < n; i++) b.append((char) ('a' + r.nextInt(alpha))); return b.toString(); }
    protected void build() {
        add("example 1", true, 3, "eceba", 2);
        add("example 2", true, 4, "abaccc", 2);
        add("example 3", true, 2, "aa", 1);
        add("single char", false, 1, "a", 1);
        add("k larger than alphabet used", false, 3, "abc", 26);
        add("k=1 alternating", false, 1, "abcabc", 1);
        add("best window at the end", false, null, "abcdeffffgg", 2);
        Random r = new Random(11);
        int n = 200_000;
        add("n=2e5, alphabet 3, k=2", false, null, rand(r, n, 3), 2);
        add("n=2e5, alphabet 26, k=26", false, n, rand(r, n, 26), 26);
        StringBuilder runs = new StringBuilder(); while (runs.length() < n) { char c = (char) ('a' + r.nextInt(26)); int len = 1 + r.nextInt(500); for (int i = 0; i < len && runs.length() < n; i++) runs.append(c); }
        add("n=2e5, long runs, k=1", false, null, runs.toString(), 1);
        add("n=2e5, alphabet 26, k=5", false, null, rand(r, n, 26), 5);
    }
}
