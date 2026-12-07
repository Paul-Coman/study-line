import java.util.*;
public class Harness_effort extends HarnessBase {
    public static void main(String[] a) { new Harness_effort().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "minimumEffortPath"; }
    protected Class<?>[] params() { return new Class<?>[]{int[][].class}; }
    protected String signature() { return "fun minimumEffortPath(h: Array<IntArray>): Int"; }
    protected Object reference(Object[] x) { int[][] h = (int[][]) x[0]; int R = h.length, C = h[0].length; int[] d = new int[R * C]; Arrays.fill(d, Integer.MAX_VALUE); d[0] = 0; PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0])); pq.add(new int[]{0, 0});
        int[][] dir = {{1,0},{-1,0},{0,1},{0,-1}}; while (!pq.isEmpty()) { int[] c = pq.poll(); int v = c[1]; if (c[0] > d[v]) continue; if (v == R * C - 1) return c[0]; int r = v / C, cc = v % C;
            for (int[] dd : dir) { int nr = r + dd[0], nc = cc + dd[1]; if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue; int w = Math.max(c[0], Math.abs(h[nr][nc] - h[r][cc])); int u = nr * C + nc; if (w < d[u]) { d[u] = w; pq.add(new int[]{w, u}); } } } return d[R * C - 1]; }
    protected void build() {
        add("example 1", true, 2, (Object) new int[][]{{1,2,2},{3,8,2},{5,3,5}});
        add("example 2", true, 1, (Object) new int[][]{{1,2,3},{3,8,4},{5,3,5}});
        add("flat", true, 0, (Object) new int[][]{{1,2,1,1,1},{1,2,1,2,1},{1,2,1,2,1},{1,2,1,2,1},{1,1,1,2,1}});
        add("single cell", false, 0, (Object) new int[][]{{7}});
        add("must detour around the wall", false, 0, (Object) new int[][]{{1,100,1},{1,100,1},{1,1,1}});
        Random r = new Random(5); int[][] big = new int[300][300]; for (int[] row : big) for (int j = 0; j < 300; j++) row[j] = 1 + r.nextInt(1_000_000);
        add("300×300 random heights", false, null, (Object) big);
        int[][] ramp = new int[300][300]; for (int i = 0; i < 300; i++) for (int j = 0; j < 300; j++) ramp[i][j] = (i + j) * 3;
        add("300×300 ramp", false, 3, (Object) ramp);
    }
}
