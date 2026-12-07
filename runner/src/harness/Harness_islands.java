import java.util.*;
public class Harness_islands extends HarnessBase {
    public static void main(String[] a) { new Harness_islands().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "numIslands"; }
    protected Class<?>[] params() { return new Class<?>[]{String[].class}; }
    protected String signature() { return "fun numIslands(grid: Array<String>): Int"; }
    protected Object reference(Object[] x) { String[] g = (String[]) x[0]; int R = g.length, C = R == 0 ? 0 : g[0].length(); boolean[][] seen = new boolean[R][C]; int cnt = 0; int[] q = new int[R * C + 1];
        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (g[r].charAt(c) == '1' && !seen[r][c]) { cnt++; int h = 0, t = 0; q[t++] = r * C + c; seen[r][c] = true;
            while (h < t) { int v = q[h++], vr = v / C, vc = v % C; int[][] d = {{1,0},{-1,0},{0,1},{0,-1}}; for (int[] dd : d) { int nr = vr + dd[0], nc = vc + dd[1]; if (nr >= 0 && nr < R && nc >= 0 && nc < C && !seen[nr][nc] && g[nr].charAt(nc) == '1') { seen[nr][nc] = true; q[t++] = nr * C + nc; } } } }
        return cnt; }
    static String[] grid(Random r, int R, int C, double p) { String[] g = new String[R]; for (int i = 0; i < R; i++) { StringBuilder b = new StringBuilder(C); for (int j = 0; j < C; j++) b.append(r.nextDouble() < p ? '1' : '0'); g[i] = b.toString(); } return g; }
    protected void build() {
        add("example 1", true, 1, (Object) new String[]{"11110","11010","11000","00000"});
        add("example 2", true, 3, (Object) new String[]{"11000","11000","00100","00011"});
        add("diagonals don't connect", false, 2, (Object) new String[]{"10","01"});
        add("all water", false, 0, (Object) new String[]{"000"});
        add("one row", false, 3, (Object) new String[]{"1011001"});
        Random r = new Random(1);
        add("500×500 random", false, null, (Object) grid(r, 500, 500, 0.45));
        String[] full = new String[600]; Arrays.fill(full, "1".repeat(600));
        add("600×600 all land (recursion depth trap)", false, 1, (Object) full);
        String[] snake = new String[401]; for (int i = 0; i < 401; i++) { StringBuilder b = new StringBuilder(); for (int j = 0; j < 401; j++) b.append(i % 2 == 0 || (i % 4 == 1 ? j == 400 : j == 0) ? '1' : '0'); snake[i] = b.toString(); }
        add("401×401 snake (one long island)", false, 1, (Object) snake);
    }
}
