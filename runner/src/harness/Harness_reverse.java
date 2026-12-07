import java.util.*;
public class Harness_reverse extends LinkedHarness {
    public static void main(String[] a) { new Harness_reverse().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "reverseList"; }
    protected String signature() { return "fun reverseList(head: ListNode?): ListNode?"; }
    protected Object[] prepare(Object[] a) throws Exception { return new Object[]{head(build((int[]) a[0], -1))}; }
    protected Object post(Object r, Object[] c) throws Exception { return read(r, 2_000_000); }
    protected Object reference(Object[] x) { int[] v = ((int[]) x[0]).clone(); for (int i = 0, j = v.length - 1; i < j; i++, j--) { int t = v[i]; v[i] = v[j]; v[j] = t; } return v; }
    protected void build() {
        add("example 1", true, new int[]{5,4,3,2,1}, (Object) new int[]{1,2,3,4,5});
        add("example 2", true, new int[]{2,1}, (Object) new int[]{1,2});
        add("empty list", false, new int[]{}, (Object) new int[]{});
        add("single node", false, new int[]{7}, (Object) new int[]{7});
        int[] big = new int[200_000]; for (int i = 0; i < big.length; i++) big[i] = i;
        add("n=2e5 (recursion depth trap)", false, null, (Object) big);
    }
}
