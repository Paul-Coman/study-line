import java.util.*;
public class Harness_lca extends TreeHarness {
    public static void main(String[] a) { new Harness_lca().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "lowestCommonAncestor"; }
    protected Class<?>[] params() { try { return new Class<?>[]{node(), int.class, int.class}; } catch (ClassNotFoundException e) { return new Class<?>[0]; } }
    protected String signature() { return "fun lowestCommonAncestor(root: TreeNode?, p: Int, q: Int): Int"; }
    static T lca(T t, int p, int q) { if (t == null || t.v == p || t.v == q) return t; T l = lca(t.l, p, q), r = lca(t.r, p, q); return l != null && r != null ? t : l != null ? l : r; }
    protected Object reference(Object[] x) { return lca(jbuild((Integer[]) x[0]), (Integer) x[1], (Integer) x[2]).v; }
    static Integer[] distinct(Integer[] t) { Integer[] o = t.clone(); int k = 0; for (int i = 0; i < o.length; i++) if (o[i] != null) o[i] = k++; return o; }
    protected void build() {
        Integer[] ex = {3,5,1,6,2,0,8,null,null,7,4};
        add("example 1", true, 3, ex, 5, 1);
        add("example 2 (a node is its own ancestor)", true, 5, ex, 5, 4);
        add("deep pair", false, 2, ex, 7, 4);
        add("root and leaf", false, 3, ex, 3, 8);
        add("two nodes", false, 1, new Integer[]{1,2}, 1, 2);
        Integer[] big = distinct(randomTree(new Random(3), 100_000, 0, 1));
        add("n=10^5 random, far apart", false, null, big, 99_990, 99_999);
        add("n=10^5 random, close", false, null, big, 50_000, 50_001);
    }
}
