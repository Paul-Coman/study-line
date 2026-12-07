import java.util.*;
public class Harness_combsum extends HarnessBase {
    public static void main(String[] a) { new Harness_combsum().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "combinationSum"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class, int.class}; }
    protected String signature() { return "fun combinationSum(c: IntArray, target: Int): List<List<Int>>"; }
    protected Object normalize(Object o) { return ListsNorm.norm(o, true); }
    static void go(int[] c, int start, int left, ArrayList<Integer> cur, List<List<Integer>> out) { if (left == 0) { out.add(new ArrayList<>(cur)); return; } for (int i = start; i < c.length && c[i] <= left; i++) { cur.add(c[i]); go(c, i, left - c[i], cur, out); cur.remove(cur.size() - 1); } }
    protected Object reference(Object[] x) { int[] c = ((int[]) x[0]).clone(); Arrays.sort(c); List<List<Integer>> out = new ArrayList<>(); go(c, 0, (Integer) x[1], new ArrayList<>(), out); return out; }
    protected void build() {
        add("example 1", true, null, new int[]{2,3,6,7}, 7);
        add("example 2", true, null, new int[]{2,3,5}, 8);
        add("impossible", false, null, new int[]{2}, 1);
        add("unsorted candidates", false, null, new int[]{8,4,2}, 8);
        add("many combinations", false, null, new int[]{2,3,5,7,11,13}, 60);
        add("pruning needed", false, null, new int[]{3,5,7,9,11,13,15,17,19}, 80);
    }
}
