import java.util.*;
public class Harness_mergeint extends HarnessBase {
    public static void main(String[] a) { new Harness_mergeint().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "merge"; }
    protected Class<?>[] params() { return new Class<?>[]{int[][].class}; }
    protected String signature() { return "fun merge(iv: Array<IntArray>): Array<IntArray>"; }
    protected Object normalize(Object o) { if (o instanceof int[][] a) { int[][] b = a.clone(); Arrays.sort(b, (p, q) -> Integer.compare(p[0], q[0])); String s = Arrays.deepToString(b); return s.length() > 200 ? s.hashCode() + ":" + b.length : s; } return o; }
    static Object copy2(int[][] a) { int[][] b = new int[a.length][]; for (int i = 0; i < a.length; i++) b[i] = a[i].clone(); return b; }
    protected Object[] prepare(Object[] a) { return new Object[]{copy2((int[][]) a[0])}; }
    protected Object reference(Object[] x) { int[][] a = (int[][]) copy2((int[][]) x[0]); Arrays.sort(a, (p, q) -> Integer.compare(p[0], q[0])); ArrayList<int[]> out = new ArrayList<>();
        for (int[] v : a) { if (!out.isEmpty() && out.get(out.size() - 1)[1] >= v[0]) out.get(out.size() - 1)[1] = Math.max(out.get(out.size() - 1)[1], v[1]); else out.add(v.clone()); } return out.toArray(new int[0][]); }
    protected void build() {
        add("example 1", true, null, (Object) new int[][]{{1,3},{2,6},{8,10},{15,18}});
        add("example 2 (touching merges)", true, null, (Object) new int[][]{{1,4},{4,5}});
        add("unsorted input", false, null, (Object) new int[][]{{8,10},{1,3},{2,6}});
        add("one contains another", false, null, (Object) new int[][]{{1,10},{2,3},{4,5}});
        add("single", false, null, (Object) new int[][]{{0,0}});
        Random r = new Random(2); int n = 100_000; int[][] big = new int[n][]; for (int i = 0; i < n; i++) { int s = r.nextInt(10_000_000); big[i] = new int[]{s, s + r.nextInt(100)}; }
        add("n=10^5 random", false, null, (Object) big);
        int[][] chain = new int[n][]; for (int i = 0; i < n; i++) chain[i] = new int[]{i, i + 1}; for (int i = n - 1; i > 0; i--) { int j = r.nextInt(i + 1); int[] t = chain[i]; chain[i] = chain[j]; chain[j] = t; }
        add("n=10^5 shuffled chain (merges into one)", false, null, (Object) chain);
    }
}
