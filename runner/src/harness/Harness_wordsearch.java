public class Harness_wordsearch extends HarnessBase {
    public static void main(String[] a) { new Harness_wordsearch().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "exist"; }
    protected Class<?>[] params() { return new Class<?>[]{String[].class, String.class}; }
    protected String signature() { return "fun exist(board: Array<String>, word: String): Boolean"; }
    static boolean go(String[] b, boolean[][] u, String w, int k, int r, int c) { if (k == w.length()) return true; if (r < 0 || c < 0 || r >= b.length || c >= b[0].length() || u[r][c] || b[r].charAt(c) != w.charAt(k)) return false; u[r][c] = true; boolean ok = go(b, u, w, k + 1, r + 1, c) || go(b, u, w, k + 1, r - 1, c) || go(b, u, w, k + 1, r, c + 1) || go(b, u, w, k + 1, r, c - 1); u[r][c] = false; return ok; }
    protected Object reference(Object[] x) { String[] b = (String[]) x[0]; String w = (String) x[1]; boolean[][] u = new boolean[b.length][b[0].length()]; for (int r = 0; r < b.length; r++) for (int c = 0; c < b[0].length(); c++) if (go(b, u, w, 0, r, c)) return true; return false; }
    protected void build() {
        String[] ex = {"ABCE", "SFCS", "ADEE"};
        add("example 1", true, true, ex, "ABCCED");
        add("example 2", true, true, ex, "SEE");
        add("can't reuse a cell", false, false, ex, "ABCB");
        add("single cell", false, true, new String[]{"A"}, "A");
        add("longer than the board", false, false, new String[]{"AB"}, "ABA");
        add("snake path", false, true, new String[]{"ABCD", "HGFE", "IJKL"}, "ABCDEFGHIJKL");
        String[] aa = {"AAAAAA", "AAAAAA", "AAAAAA", "AAAAAA", "AAAAAA", "AAAAAA"};
        add("all A, word ends in B (prune or time out)", false, false, aa, "AAAAAAAAAAAAB");
    }
}
