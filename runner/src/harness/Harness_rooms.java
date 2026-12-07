import java.util.*;
public class Harness_rooms extends HarnessBase {
    public static void main(String[] a) { new Harness_rooms().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "minMeetingRooms"; }
    protected Class<?>[] params() { return new Class<?>[]{int[][].class}; }
    protected String signature() { return "fun minMeetingRooms(iv: Array<IntArray>): Int"; }
    protected Object[] prepare(Object[] a) { return new Object[]{Harness_mergeint.copy2((int[][]) a[0])}; }
    protected Object reference(Object[] x) { int[][] a = (int[][]) x[0]; int n = a.length; int[] s = new int[n], e = new int[n]; for (int i = 0; i < n; i++) { s[i] = a[i][0]; e[i] = a[i][1]; } Arrays.sort(s); Arrays.sort(e);
        int rooms = 0, best = 0, j = 0; for (int i = 0; i < n; i++) { while (j < n && e[j] <= s[i]) { j++; rooms--; } rooms++; best = Math.max(best, rooms); } return best; }
    protected void build() {
        add("example 1", true, 2, (Object) new int[][]{{0,30},{5,10},{15,20}});
        add("example 2", true, 1, (Object) new int[][]{{7,10},{2,4}});
        add("back to back needs one room", false, 1, (Object) new int[][]{{1,5},{5,10},{10,15}});
        add("all overlap", false, 4, (Object) new int[][]{{1,10},{2,9},{3,8},{4,7}});
        add("single", false, 1, (Object) new int[][]{{0,1}});
        Random r = new Random(5); int n = 100_000; int[][] big = new int[n][]; for (int i = 0; i < n; i++) { int s = r.nextInt(1_000_000); big[i] = new int[]{s, s + 1 + r.nextInt(5_000)}; }
        add("n=10^5 random", false, null, (Object) big);
        int[][] same = new int[n][]; for (int i = 0; i < n; i++) same[i] = new int[]{0, 1_000_000_000};
        add("n=10^5 identical (O(n²) trap)", false, n, (Object) same);
    }
}
