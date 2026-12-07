import java.util.*;
public class Harness_validbst extends TreeHarness {
    public static void main(String[] a) { new Harness_validbst().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "isValidBST"; }
    protected String signature() { return "fun isValidBST(root: TreeNode?): Boolean"; }
    static boolean ok(T t, long lo, long hi) { return t == null || (t.v > lo && t.v < hi && ok(t.l, lo, t.v) && ok(t.r, t.v, hi)); }
    protected Object reference(Object[] x) { return ok(jbuild((Integer[]) x[0]), Long.MIN_VALUE, Long.MAX_VALUE); }
    static Integer[] bst(int n, Random r) { int[] keys = new int[n]; for (int i = 0; i < n; i++) keys[i] = i * 2; for (int i = n - 1; i > 0; i--) { int j = r.nextInt(i + 1); int t = keys[i]; keys[i] = keys[j]; keys[j] = t; }
        int[] left = new int[n], right = new int[n]; Arrays.fill(left, -1); Arrays.fill(right, -1);
        for (int i = 1; i < n; i++) { int p = 0; while (true) { if (keys[i] < keys[p]) { if (left[p] < 0) { left[p] = i; break; } p = left[p]; } else { if (right[p] < 0) { right[p] = i; break; } p = right[p]; } } }
        ArrayList<Integer> out = new ArrayList<>(); ArrayDeque<Integer> q = new ArrayDeque<>(); q.add(0);
        while (!q.isEmpty()) { int x = q.poll(); if (x < 0) { out.add(null); continue; } out.add(keys[x]); q.add(left[x]); q.add(right[x]); }
        while (out.get(out.size() - 1) == null) out.remove(out.size() - 1); return out.toArray(new Integer[0]); }
    protected void build() {
        add("example 1", true, true, (Object) new Integer[]{2,1,3});
        add("example 2", true, false, (Object) new Integer[]{5,1,4,null,null,3,6});
        add("grandchild breaks it", false, false, (Object) new Integer[]{5,4,6,null,null,3,7});
        add("duplicates are invalid", false, false, (Object) new Integer[]{2,2,2});
        add("Int extremes", false, true, (Object) new Integer[]{Integer.MIN_VALUE, null, Integer.MAX_VALUE});
        add("single", false, true, (Object) new Integer[]{0});
        Random r = new Random(7); Integer[] good = bst(100_000, r);
        add("n=10^5 valid BST", false, true, (Object) good);
        Integer[] bad = good.clone(); for (int i = bad.length - 1; i >= 0; i--) if (bad[i] != null) { bad[i] = bad[i] + 1_000_000; break; }
        add("n=10^5, one deep node wrong", false, false, (Object) bad);
    }
}
