public class Harness_cycle extends LinkedHarness {
    public static void main(String[] a) { new Harness_cycle().run(a.length > 0 ? a[0] : "run"); }
    private Object[] nodes;
    protected String fn() { return "detectCycle"; }
    protected String signature() { return "fun detectCycle(head: ListNode?): ListNode?"; }
    protected Object[] prepare(Object[] a) throws Exception { nodes = build((int[]) a[0], (Integer) a[1]); return new Object[]{head(nodes)}; }
    protected Object post(Object r, Object[] c) { if (r == null) return -1; for (int i = 0; i < nodes.length; i++) if (nodes[i] == r) return i; return -2; }
    protected Object reference(Object[] x) { return x[1]; }
    protected Object normalize(Object o) { return o; }
    protected void build() {
        add("example 1 (tail → index 1)", true, 1, new int[]{3,2,0,-4}, 1);
        add("example 2 (tail → index 0)", true, 0, new int[]{1,2}, 0);
        add("no cycle", true, -1, new int[]{1}, -1);
        add("empty list", false, -1, new int[]{}, -1);
        add("self loop", false, 0, new int[]{9}, 0);
        add("duplicate values", false, 2, new int[]{1,1,1,1,1}, 2);
        int n = 100_000; int[] v = new int[n]; for (int i = 0; i < n; i++) v[i] = i % 7;
        add("n=1e5, cycle near the end", false, n - 3, v, n - 3);
        add("n=1e5, cycle to the head", false, 0, v, 0);
        add("n=1e5, no cycle", false, -1, v, -1);
    }
}
