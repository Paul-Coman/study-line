public class Harness_gas extends HarnessBase {
    public static void main(String[] a) { new Harness_gas().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "canCompleteCircuit"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class, int[].class}; }
    protected String signature() { return "fun canCompleteCircuit(gas: IntArray, cost: IntArray): Int"; }
    protected Object reference(Object[] x) { int[] g = (int[]) x[0], c = (int[]) x[1]; long total = 0, tank = 0; int start = 0; for (int i = 0; i < g.length; i++) { total += g[i] - c[i]; tank += g[i] - c[i]; if (tank < 0) { start = i + 1; tank = 0; } } return total < 0 ? -1 : start; }
    protected void build() {
        add("example 1", true, 3, new int[]{1,2,3,4,5}, new int[]{3,4,5,1,2});
        add("example 2", true, -1, new int[]{2,3,4}, new int[]{3,4,3});
        add("single station", false, 0, new int[]{5}, new int[]{4});
        add("exactly enough", false, 1, new int[]{1,4}, new int[]{3,2});
        int n = 100_000; int[] g = new int[n], c = new int[n]; for (int i = 0; i < n; i++) { g[i] = 1 + (int) ((i * 7919L) % 100); c[i] = 1 + (int) ((i * 104729L) % 100); }
        long sg = 0, sc = 0; for (int i = 0; i < n; i++) { sg += g[i]; sc += c[i]; } if (sg < sc) g[n - 3] += (int) (sc - sg);
        add("n=1e5 (O(n²) times out)", false, null, g, c);
    }
}
