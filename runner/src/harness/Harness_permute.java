import java.util.*;
public class Harness_permute extends HarnessBase {
    public static void main(String[] a) { new Harness_permute().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "permute"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class}; }
    protected String signature() { return "fun permute(a: IntArray): List<List<Int>>"; }
    protected Object normalize(Object o) { return ListsNorm.norm(o, false); }
    static void go(int[] a, boolean[] used, ArrayList<Integer> cur, List<List<Integer>> out) { if (cur.size() == a.length) { out.add(new ArrayList<>(cur)); return; } for (int i = 0; i < a.length; i++) if (!used[i]) { used[i] = true; cur.add(a[i]); go(a, used, cur, out); cur.remove(cur.size() - 1); used[i] = false; } }
    protected Object reference(Object[] x) { int[] a = (int[]) x[0]; List<List<Integer>> out = new ArrayList<>(); go(a, new boolean[a.length], new ArrayList<>(), out); return out; }
    protected void build() {
        add("example 1", true, null, (Object) new int[]{1,2,3});
        add("example 2", true, null, (Object) new int[]{0,1});
        add("single", false, null, (Object) new int[]{1});
        add("n=8 (40,320 permutations)", false, null, (Object) new int[]{5,-2,9,0,7,3,-8,1});
    }
}
