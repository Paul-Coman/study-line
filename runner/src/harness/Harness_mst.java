public class Harness_mst extends HarnessBase {
    public static void main(String[] a) { new Harness_mst().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "minCostConnectPoints"; }
    protected Class<?>[] params() { return new Class<?>[]{int[][].class}; }
    protected String signature() { return "fun minCostConnectPoints(p: Array<IntArray>): Long"; }
    protected Object reference(Object[] x) { int[][] p = (int[][]) x[0]; int n = p.length; long[] d = new long[n]; boolean[] in = new boolean[n]; java.util.Arrays.fill(d, Long.MAX_VALUE); d[0] = 0; long total = 0;
        for (int it = 0; it < n; it++) { int u = -1; for (int i = 0; i < n; i++) if (!in[i] && (u < 0 || d[i] < d[u])) u = i; in[u] = true; total += d[u];
            for (int v = 0; v < n; v++) if (!in[v]) { long w = (long) Math.abs(p[u][0] - p[v][0]) + Math.abs(p[u][1] - p[v][1]); if (w < d[v]) d[v] = w; } }
        return total; }
    protected void build() {
        add("example 1", true, 20L, (Object) new int[][]{{0,0},{2,2},{3,10},{5,2},{7,0}});
        add("example 2", true, 18L, (Object) new int[][]{{3,12},{-2,5},{-4,1}});
        add("single point", false, 0L, (Object) new int[][]{{1,1}});
        add("far apart (needs Long)", false, 4_000_000_000L, (Object) new int[][]{{-1_000_000_000, -1_000_000_000}, {1_000_000_000, 1_000_000_000}});
        int n = 2000; int[][] big = new int[n][]; for (int i = 0; i < n; i++) big[i] = new int[]{(int) ((i * 7919L) % 100_000) - 50_000, (int) ((i * 104729L) % 100_000) - 50_000};
        add("n=2000 (all 2·10^6 edges sorted is slow; O(n²) Prim is fine)", false, null, (Object) big);
    }
}
