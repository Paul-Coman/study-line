import java.util.*;
public class Harness_courses extends HarnessBase {
    public static void main(String[] a) { new Harness_courses().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "canFinish"; }
    protected Class<?>[] params() { return new Class<?>[]{int.class, int[][].class}; }
    protected String signature() { return "fun canFinish(n: Int, prereq: Array<IntArray>): Boolean"; }
    protected Object reference(Object[] x) { int n = (Integer) x[0]; int[][] e = (int[][]) x[1]; List<List<Integer>> g = new ArrayList<>(); for (int i = 0; i < n; i++) g.add(new ArrayList<>()); int[] in = new int[n];
        for (int[] p : e) { g.get(p[1]).add(p[0]); in[p[0]]++; } ArrayDeque<Integer> q = new ArrayDeque<>(); for (int i = 0; i < n; i++) if (in[i] == 0) q.add(i); int done = 0;
        while (!q.isEmpty()) { int v = q.poll(); done++; for (int w : g.get(v)) if (--in[w] == 0) q.add(w); } return done == n; }
    protected void build() {
        add("example 1", true, true, 2, new int[][]{{1,0}});
        add("example 2 (cycle)", true, false, 2, new int[][]{{1,0},{0,1}});
        add("no prerequisites", false, true, 3, new int[][]{});
        add("self loop", false, false, 1, new int[][]{{0,0}});
        add("diamond", false, true, 4, new int[][]{{1,0},{2,0},{3,1},{3,2}});
        add("cycle hidden at the end", false, false, 5, new int[][]{{1,0},{2,1},{3,2},{4,3},{2,4}});
        int n = 100_000; int[][] chain = new int[n - 1][]; for (int i = 0; i < n - 1; i++) chain[i] = new int[]{i + 1, i};
        add("n=10^5 chain (recursion depth trap)", false, true, n, chain);
        int[][] cyc = Arrays.copyOf(chain, n); cyc[n - 1] = new int[]{0, n - 1};
        add("n=10^5 one big cycle", false, false, n, cyc);
        Random r = new Random(2); int[][] dag = new int[200_000][]; for (int i = 0; i < dag.length; i++) { int a = r.nextInt(n - 1); int b = a + 1 + r.nextInt(Math.min(50, n - 1 - a)); dag[i] = new int[]{b, a}; }
        add("n=10^5, 2·10^5 edges, acyclic", false, true, n, dag);
    }
}
