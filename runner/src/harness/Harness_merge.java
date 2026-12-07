import java.util.*;
public class Harness_merge extends LinkedHarness {
    public static void main(String[] a) { new Harness_merge().run(a.length > 0 ? a[0] : "run"); }
    protected int nodeArgs() { return 2; }
    protected String fn() { return "mergeTwoLists"; }
    protected String signature() { return "fun mergeTwoLists(a: ListNode?, b: ListNode?): ListNode?"; }
    protected Object[] prepare(Object[] a) throws Exception { return new Object[]{head(build((int[]) a[0], -1)), head(build((int[]) a[1], -1))}; }
    protected Object post(Object r, Object[] c) throws Exception { return read(r, 2_000_000); }
    protected Object reference(Object[] x) { int[] a = (int[]) x[0], b = (int[]) x[1]; int[] r = new int[a.length + b.length]; System.arraycopy(a, 0, r, 0, a.length); System.arraycopy(b, 0, r, a.length, b.length); Arrays.sort(r); return r; }
    protected void build() {
        add("example 1", true, null, new int[]{1,2,4}, new int[]{1,3,4});
        add("example 2", true, null, new int[]{}, new int[]{0});
        add("both empty", false, null, new int[]{}, new int[]{});
        add("one long, one short", false, null, new int[]{5}, new int[]{1,2,3,4,6,7});
        add("negatives and duplicates", false, null, new int[]{-3,-3,0,2}, new int[]{-5,-3,2,2});
        int n = 100_000; int[] a = new int[n], b = new int[n]; for (int i = 0; i < n; i++) { a[i] = 2 * i; b[i] = 2 * i + 1; }
        add("n=1e5 each, interleaved", false, null, a, b);
    }
}
