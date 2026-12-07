import java.util.*;
public class Harness_maxpathsum extends TreeHarness {
    public static void main(String[] a) { new Harness_maxpathsum().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "maxPathSum"; }
    protected String signature() { return "fun maxPathSum(root: TreeNode?): Long"; }
    static long best;
    static long down(T t) { if (t == null) return 0; long l = Math.max(0, down(t.l)), r = Math.max(0, down(t.r)); best = Math.max(best, t.v + l + r); return t.v + Math.max(l, r); }
    protected Object reference(Object[] x) { best = Long.MIN_VALUE; down(jbuild((Integer[]) x[0])); return best; }
    protected void build() {
        add("example 1", true, 6L, (Object) new Integer[]{1,2,3});
        add("example 2", true, 42L, (Object) new Integer[]{-10,9,20,null,null,15,7});
        add("all negative", false, -3L, (Object) new Integer[]{-3});
        add("all negative, pick the best single node", false, -1L, (Object) new Integer[]{-2,-1,-5});
        add("path through a negative root", false, null, (Object) new Integer[]{-1,5,5,4,null,null,4});
        add("path not through the root", false, null, (Object) new Integer[]{-100,10,-100,5,6});
        Random r = new Random(9);
        add("n=10^5 random values ±10^4", false, null, (Object) randomTree(r, 100_000, -10_000, 10_000));
        add("n=10^5 positive values (needs Long)", false, null, (Object) randomTree(r, 100_000, 50_000, 100_000));
    }
}
