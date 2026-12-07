import java.util.*;
public class Harness_components extends HarnessBase {
    public static void main(String[] a) { new Harness_components().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "countComponents"; }
    protected Class<?>[] params() { return new Class<?>[]{int.class, int[][].class}; }
    protected String signature() { return "fun countComponents(n: Int, edges: Array<IntArray>): Int"; }
    static int find(int[] p, int x) { while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; } return x; }
    protected Object reference(Object[] x) { int n = (Integer) x[0]; int[] p = new int[n]; for (int i = 0; i < n; i++) p[i] = i; int c = n; for (int[] e : (int[][]) x[1]) { int a = find(p, e[0]), b = find(p, e[1]); if (a != b) { p[a] = b; c--; } } return c; }
    protected void build() {
        add("example 1", true, 2, 5, new int[][]{{0,1},{1,2},{3,4}});
        add("example 2", true, 1, 5, new int[][]{{0,1},{1,2},{2,3},{3,4}});
        add("no edges", false, 4, 4, new int[][]{});
        add("duplicate edges", false, 2, 3, new int[][]{{0,1},{1,0},{0,1}});
        int n = 200_000; int[][] chain = new int[n - 1][]; for (int i = 0; i < n - 1; i++) chain[i] = new int[]{i, i + 1};
        add("n=2·10^5 path (naive union-find degrades)", false, 1, n, chain);
        Random r = new Random(3); int[][] e = new int[150_000][]; for (int i = 0; i < e.length; i++) e[i] = new int[]{r.nextInt(n), r.nextInt(n)};
        add("n=2·10^5 random edges", false, null, n, e);
    }
}
