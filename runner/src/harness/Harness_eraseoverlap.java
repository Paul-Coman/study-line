import java.util.*;
public class Harness_eraseoverlap extends HarnessBase {
    public static void main(String[] a) { new Harness_eraseoverlap().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "eraseOverlapIntervals"; }
    protected Class<?>[] params() { return new Class<?>[]{int[][].class}; }
    protected String signature() { return "fun eraseOverlapIntervals(iv: Array<IntArray>): Int"; }
    static int[][] copy2(int[][] a) { int[][] b = new int[a.length][]; for (int i = 0; i < a.length; i++) b[i] = a[i].clone(); return b; }
    protected Object[] prepare(Object[] a) { return new Object[]{copy2((int[][]) a[0])}; }
    protected Object reference(Object[] x) { int[][] a = copy2((int[][]) x[0]); Arrays.sort(a, (p, q) -> Integer.compare(p[1], q[1])); int keep = 0; long end = Long.MIN_VALUE; for (int[] v : a) if (v[0] >= end) { keep++; end = v[1]; } return a.length - keep; }
    static int[][] gen(int n, int seed) { int[][] a = new int[n][]; long s = seed; for (int i = 0; i < n; i++) { s = (s * 1103515245L + 12345) & 0x7fffffffL; int st = (int) (s % 1_000_000); s = (s * 1103515245L + 12345) & 0x7fffffffL; a[i] = new int[]{st, st + 1 + (int) (s % 50)}; } return a; }
    protected void build() {
        add("example 1", true, 1, (Object) new int[][]{{1,2},{2,3},{3,4},{1,3}});
        add("example 2", true, 2, (Object) new int[][]{{1,2},{1,2},{1,2}});
        add("touching is fine", false, 0, (Object) new int[][]{{1,2},{2,3}});
        add("one long blocks many", false, 2, (Object) new int[][]{{1,100},{11,22},{1,11},{2,12}});
        add("negative coordinates", false, 2, (Object) new int[][]{{-5,-1},{-3,0},{-2,4},{0,3}});
        add("n=1e5 random", false, null, (Object) gen(100_000, 7));
    }
}
