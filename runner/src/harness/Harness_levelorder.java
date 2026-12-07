import java.util.*;
public class Harness_levelorder extends TreeHarness {
    public static void main(String[] a) { new Harness_levelorder().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "levelOrder"; }
    protected String signature() { return "fun levelOrder(root: TreeNode?): List<List<Int>>"; }
    protected Object normalize(Object o) { return String.valueOf(o); }
    protected Object reference(Object[] x) { T r = jbuild((Integer[]) x[0]); List<List<Integer>> out = new ArrayList<>(); if (r == null) return out; ArrayDeque<T> q = new ArrayDeque<>(); q.add(r);
        while (!q.isEmpty()) { int n = q.size(); List<Integer> lv = new ArrayList<>(); for (int i = 0; i < n; i++) { T t = q.poll(); lv.add(t.v); if (t.l != null) q.add(t.l); if (t.r != null) q.add(t.r); } out.add(lv); } return out; }
    protected void build() {
        add("example 1", true, null, (Object) new Integer[]{3,9,20,null,null,15,7});
        add("single", true, null, (Object) new Integer[]{1});
        add("empty", false, null, (Object) new Integer[]{});
        add("left chain", false, null, (Object) new Integer[]{1,2,null,3,null,4});
        add("full", false, null, (Object) new Integer[]{1,2,3,4,5,6,7});
        add("n=10^5 random", false, null, (Object) randomTree(new Random(1), 100_000, -1000, 1000));
    }
}
