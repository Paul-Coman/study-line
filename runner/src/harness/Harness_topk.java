import java.util.*;
public class Harness_topk extends HarnessBase {
    public static void main(String[] a) { new Harness_topk().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "topKFrequent"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class, int.class}; }
    protected String signature() { return "fun topKFrequent(a: IntArray, k: Int): IntArray"; }
    protected Object normalize(Object o) { if (o instanceof int[] a) { int[] b = a.clone(); Arrays.sort(b); return Arrays.toString(b); } return o; }
    protected Object reference(Object[] x) { int[] a = (int[]) x[0]; int k = (Integer) x[1]; HashMap<Integer, Integer> c = new HashMap<>(); for (int v : a) c.merge(v, 1, Integer::sum);
        return c.entrySet().stream().sorted((p, q) -> q.getValue() - p.getValue()).limit(k).mapToInt(Map.Entry::getKey).toArray(); }
    static int[] gen(Random r, int distinct, int n) { int[] a = new int[n]; int p = 0; for (int d = 0; d < distinct && p < n; d++) { int cnt = Math.max(1, (distinct - d)); for (int j = 0; j < cnt && p < n; j++) a[p++] = d * 7919 - 500_000; } while (p < n) a[p++] = 999_999; for (int i = n - 1; i > 0; i--) { int j = r.nextInt(i + 1); int t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    protected void build() {
        add("example 1", true, new int[]{1,2}, new int[]{1,1,1,2,2,3}, 2);
        add("example 2", true, new int[]{1}, new int[]{1}, 1);
        add("negatives", false, new int[]{-1,-2}, new int[]{-1,-1,-2,-2,-2,4}, 2);
        add("k = number of distinct", false, new int[]{5,6,7}, new int[]{5,6,7,5}, 3);
        Random r = new Random(4);
        int[] big = new int[100_000]; for (int i = 0; i < big.length; i++) big[i] = i < 40_000 ? 1 : i < 70_000 ? 2 : i < 90_000 ? 3 : 4 + (i % 9_000);
        for (int i = big.length - 1; i > 0; i--) { int j = r.nextInt(i + 1); int t = big[i]; big[i] = big[j]; big[j] = t; }
        add("n=10^5, few heavy values", false, new int[]{1,2,3}, big, 3);
        int[] spread = new int[100_000]; int p = 0; for (int v = 0; p < spread.length; v++) for (int c = 0; c <= v % 400 && p < spread.length; c++) spread[p++] = v;
        add("n=10^5, ~2000 distinct with distinct counts", false, null, gen(r, 440, 97_020), 40);
    }
}
