import java.util.*;
public class Harness_rotated extends HarnessBase {
    public static void main(String[] a) { new Harness_rotated().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "search"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class, int.class}; }
    protected String signature() { return "fun search(a: IntArray, target: Int): Int"; }
    protected Object reference(Object[] v) { int[] a = (int[]) v[0]; int t = (Integer) v[1]; for (int i = 0; i < a.length; i++) if (a[i] == t) return i; return -1; }
    static int[] rot(int n, int k) { int[] a = new int[n]; for (int i = 0; i < n; i++) a[i] = 2 * ((i + k) % n); return a; }
    protected void build() {
        add("example 1", true, 4, new int[]{4,5,6,7,0,1,2}, 0);
        add("example 2", true, -1, new int[]{4,5,6,7,0,1,2}, 3);
        add("not rotated", false, 2, new int[]{1,3,5,7}, 5);
        add("single, found", false, 0, new int[]{1}, 1);
        add("single, missing", false, -1, new int[]{1}, 0);
        add("two elements", false, 0, new int[]{3,1}, 3);
        add("target is the pivot", false, 3, new int[]{5,6,7,1,2,3}, 1);
        int n = 200_000;
        add("n=2e5, rotated by 1", false, null, rot(n, 1), 0);
        add("n=2e5, rotated near the end, missing (odd)", false, -1, rot(n, n - 3), 12_345);
        add("n=2e5, rotated in the middle", false, null, rot(n, n / 2), 2 * 77_777);
    }
}
