import java.util.Random;
public class Harness_minwin extends HarnessBase {
    public static void main(String[] a) { new Harness_minwin().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "minWindow"; }
    protected Class<?>[] params() { return new Class<?>[]{String.class, String.class}; }
    protected String signature() { return "fun minWindow(s: String, t: String): String"; }
    protected Object reference(Object[] x) {
        String s = (String) x[0], t = (String) x[1];
        int[] need = new int[128]; for (char c : t.toCharArray()) need[c]++;
        int missing = t.length(), l = 0, bestL = 0, bestLen = Integer.MAX_VALUE;
        for (int r = 0; r < s.length(); r++) {
            if (need[s.charAt(r)]-- > 0) missing--;
            while (missing == 0) {
                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
                if (++need[s.charAt(l)] > 0) missing++;
                l++;
            }
        }
        return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestL, bestL + bestLen);
    }
    static String rand(Random r, int n) { String al = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"; StringBuilder b = new StringBuilder(n); for (int i = 0; i < n; i++) b.append(al.charAt(r.nextInt(al.length()))); return b.toString(); }
    protected void build() {
        add("example 1", true, "BANC", "ADOBECODEBANC", "ABC");
        add("example 2", true, "", "a", "aa");
        add("identical", false, "a", "a", "a");
        add("single target", false, "b", "ab", "b");
        add("duplicates needed", false, "aa", "aa", "aa");
        add("order doesn't matter", false, "ba", "bba", "ab");
        add("case-sensitive", false, "A", "aA", "A");
        add("leftmost of equal length", false, null, "abcab", "ab");
        add("classic", false, null, "cabwefgewcwaefgcf", "cae");
        Random r = new Random(5);
        String big = rand(r, 100_000);
        add("|s|=1e5, |t|=3", false, null, big, big.substring(50_000, 50_003));
        add("|s|=1e5, |t|=60", false, null, big, rand(r, 60));
        add("|s|=1e5, |t|=1e5 (whole string)", false, big, big, new StringBuilder(big).reverse().toString());
    }
}
