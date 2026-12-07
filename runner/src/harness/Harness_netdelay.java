import java.util.*;
public class Harness_netdelay extends HarnessBase {
    public static void main(String[] a) { new Harness_netdelay().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "networkDelayTime"; }
    protected Class<?>[] params() { return new Class<?>[]{int[][].class, int.class, int.class}; }
    protected String signature() { return "fun networkDelayTime(times: Array<IntArray>, n: Int, k: Int): Long"; }
    protected Object reference(Object[] x) { int[][] t = (int[][]) x[0]; int n = (Integer) x[1], k = (Integer) x[2]; List<List<int[]>> g = new ArrayList<>(); for (int i = 0; i <= n; i++) g.add(new ArrayList<>()); for (int[] e : t) g.get(e[0]).add(new int[]{e[1], e[2]});
        long[] d = new long[n + 1]; Arrays.fill(d, Long.MAX_VALUE); d[k] = 0; PriorityQueue<long[]> pq = new PriorityQueue<>(Comparator.comparingLong(a -> a[0])); pq.add(new long[]{0, k});
        while (!pq.isEmpty()) { long[] c = pq.poll(); int v = (int) c[1]; if (c[0] > d[v]) continue; for (int[] e : g.get(v)) if (d[v] + e[1] < d[e[0]]) { d[e[0]] = d[v] + e[1]; pq.add(new long[]{d[e[0]], e[0]}); } }
        long best = 0; for (int i = 1; i <= n; i++) { if (d[i] == Long.MAX_VALUE) return -1L; best = Math.max(best, d[i]); } return best; }
    protected void build() {
        add("example 1", true, 2L, new int[][]{{2,1,1},{2,3,1},{3,4,1}}, 4, 2);
        add("example 2", true, 1L, new int[][]{{1,2,1}}, 2, 1);
        add("unreachable", true, -1L, new int[][]{{1,2,1}}, 2, 2);
        add("longer path is faster", false, 3L, new int[][]{{1,2,10},{1,3,1},{3,4,1},{4,2,1}}, 4, 1);
        add("single node", false, 0L, new int[][]{}, 1, 1);
        Random r = new Random(4); int n = 20_000; int[][] e = new int[200_000][]; for (int i = 0; i < n - 1; i++) e[i] = new int[]{i + 1, i + 2, 1 + r.nextInt(1000)}; for (int i = n - 1; i < e.length; i++) e[i] = new int[]{1 + r.nextInt(n), 1 + r.nextInt(n), 1 + r.nextInt(1_000_000)};
        add("n=2·10^4, 2·10^5 edges", false, null, e, n, 1);
        int[][] big = new int[n - 1][]; for (int i = 0; i < n - 1; i++) big[i] = new int[]{i + 1, i + 2, 1_000_000}; 
        add("long chain of heavy edges (needs Long)", false, (long) (n - 1) * 1_000_000L, big, n, 1);
    }
}
