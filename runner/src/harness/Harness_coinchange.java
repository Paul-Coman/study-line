import java.util.*;
public class Harness_coinchange extends HarnessBase {
    public static void main(String[] a) { new Harness_coinchange().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "coinChange"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class, int.class}; }
    protected String signature() { return "fun coinChange(coins: IntArray, amount: Int): Int"; }
    protected Object reference(Object[] x) { int[] c = (int[]) x[0]; int n = (Integer) x[1]; int[] d = new int[n + 1]; Arrays.fill(d, Integer.MAX_VALUE); d[0] = 0; for (int s = 1; s <= n; s++) for (int v : c) if (v <= s && d[s - v] != Integer.MAX_VALUE) d[s] = Math.min(d[s], d[s - v] + 1); return d[n] == Integer.MAX_VALUE ? -1 : d[n]; }
    protected void build() {
        add("example 1", true, 3, new int[]{1,2,5}, 11);
        add("example 2", true, -1, new int[]{2}, 3);
        add("amount 0", false, 0, new int[]{1}, 0);
        add("greedy fails", false, 2, new int[]{1,3,4}, 6);
        add("unreachable odd", false, -1, new int[]{4,6,10}, 13);
        add("amount 1e4", false, null, new int[]{186,419,83,408}, 6249);
        add("amount 1e4, many coins", false, null, new int[]{3,7,11,13,17,19,23,29,31,37,41,43}, 10000);
    }
}
