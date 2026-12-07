import java.util.*;
public class Harness_slidingmax extends HarnessBase {
    public static void main(String[] a) { new Harness_slidingmax().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "maxSlidingWindow"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class, int.class}; }
    protected String signature() { return "fun maxSlidingWindow(a: IntArray, k: Int): IntArray"; }
    protected Object normalize(Object o) { if (o instanceof int[] r) { String s = Arrays.toString(r); return s.length() > 200 ? "hash " + s.hashCode() + " (size " + r.length + ")" : s; } return o; }
    protected Object reference(Object[] x) { int[] a = (int[]) x[0]; int k = (Integer) x[1]; int[] r = new int[a.length - k + 1]; ArrayDeque<Integer> d = new ArrayDeque<>();
        for (int i = 0; i < a.length; i++) { while (!d.isEmpty() && d.peekFirst() <= i - k) d.pollFirst(); while (!d.isEmpty() && a[d.peekLast()] <= a[i]) d.pollLast(); d.addLast(i); if (i >= k - 1) r[i - k + 1] = a[d.peekFirst()]; } return r; }
    protected void build() {
        add("example 1", true, null, new int[]{1,3,-1,-3,5,3,6,7}, 3);
        add("example 2", true, null, new int[]{1}, 1);
        add("k = n", false, null, new int[]{4,-2,9,1}, 4);
        add("decreasing", false, null, new int[]{9,8,7,6,5,4}, 2);
        add("duplicates", false, null, new int[]{2,2,2,1,2}, 3);
        int[] big = new int[200_000]; for (int i = 0; i < big.length; i++) big[i] = (int) ((i * 2654435761L) % 20001) - 10000;
        add("n=2·10^5, k=50,000 (O(n·k) times out)", false, null, big, 50_000);
        int[] dec = new int[200_000]; for (int i = 0; i < dec.length; i++) dec[i] = 200_000 - i;
        add("n=2·10^5 decreasing, k=1,000", false, null, dec, 1000);
    }
}
