import java.util.*;
public class Harness_searchrange extends HarnessBase {
    public static void main(String[] a) { new Harness_searchrange().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "searchRange"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class, int.class}; }
    protected String signature() { return "fun searchRange(a: IntArray, x: Int): IntArray"; }
    protected Object normalize(Object o) { return (o instanceof int[] a) ? Arrays.toString(a) : o; }
    protected Object reference(Object[] v) { int[] a = (int[]) v[0]; int x = (Integer) v[1], f = -1, l = -1; for (int i = 0; i < a.length; i++) if (a[i] == x) { if (f < 0) f = i; l = i; } return new int[]{f, l}; }
    protected void build() {
        add("example 1", true, new int[]{3,4}, new int[]{5,7,7,8,8,10}, 8);
        add("example 2", true, new int[]{-1,-1}, new int[]{5,7,7,8,8,10}, 6);
        add("empty", false, new int[]{-1,-1}, new int[]{}, 0);
        add("all equal", false, new int[]{0,4}, new int[]{2,2,2,2,2}, 2);
        add("smaller than all", false, new int[]{-1,-1}, new int[]{1,2,3}, 0);
        add("larger than all", false, new int[]{-1,-1}, new int[]{1,2,3}, 9);
        add("extremes", false, new int[]{2,2}, new int[]{Integer.MIN_VALUE, 0, Integer.MAX_VALUE}, Integer.MAX_VALUE);
        int n = 200_000; int[] big = new int[n]; for (int i = 0; i < n; i++) big[i] = i / 1000;
        add("n=2e5, long runs", false, new int[]{50_000, 50_999}, big, 50);
        int[] same = new int[n]; Arrays.fill(same, 3);
        add("n=2e5, one value (linear-scan-from-middle trap)", false, new int[]{0, n - 1}, same, 3);
    }
}
