public class Harness_reorder extends LinkedHarness {
    public static void main(String[] a) { new Harness_reorder().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "reorderList"; }
    protected String signature() { return "fun reorderList(head: ListNode?)"; }
    protected Object[] prepare(Object[] a) throws Exception { return new Object[]{head(build((int[]) a[0], -1))}; }
    protected Object post(Object r, Object[] c) throws Exception { return read(c[0], 2_000_000); }
    protected Object reference(Object[] x) { int[] v = (int[]) x[0]; int[] r = new int[v.length]; int i = 0, j = v.length - 1, k = 0; while (i <= j) { r[k++] = v[i++]; if (i <= j) r[k++] = v[j--]; } return r; }
    protected void build() {
        add("example 1", true, new int[]{1,4,2,3}, (Object) new int[]{1,2,3,4});
        add("example 2", true, new int[]{1,5,2,4,3}, (Object) new int[]{1,2,3,4,5});
        add("empty", false, new int[]{}, (Object) new int[]{});
        add("one node", false, new int[]{1}, (Object) new int[]{1});
        add("two nodes", false, new int[]{1,2}, (Object) new int[]{1,2});
        add("three nodes", false, new int[]{1,3,2}, (Object) new int[]{1,2,3});
        int[] big = new int[100_000]; for (int i = 0; i < big.length; i++) big[i] = i;
        add("n=1e5 (O(n²) and recursion traps)", false, null, (Object) big);
    }
}
