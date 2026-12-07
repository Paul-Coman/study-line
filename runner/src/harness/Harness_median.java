import java.lang.reflect.*;
import java.util.*;
public class Harness_median extends HarnessBase {
    public static void main(String[] a) { new Harness_median().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "MedianFinder"; }
    protected Class<?>[] params() { return new Class<?>[]{String.class}; }
    protected String signature() { return "class MedianFinder { fun addNum(x: Int); fun findMedian(): Double }"; }
    protected Call target() throws ReflectiveOperationException {
        Class<?> c; try { c = Class.forName("MedianFinder"); } catch (ClassNotFoundException e) { throw new NoSuchMethodException("MedianFinder"); }
        Constructor<?> k = c.getConstructor(); Method add = c.getMethod("addNum", int.class), med = c.getMethod("findMedian");
        return a -> { Object m = k.newInstance(); StringBuilder out = new StringBuilder();
            for (String op : ((String) a[0]).split(";")) { String[] p = op.trim().split(" "); if (p[0].equals("add")) add.invoke(m, Integer.parseInt(p[1])); else { if (out.length() > 0) out.append(','); out.append(med.invoke(m)); } }
            return out.toString(); };
    }
    protected Object reference(Object[] a) {
        PriorityQueue<Integer> lo = new PriorityQueue<>(Collections.reverseOrder()), hi = new PriorityQueue<>(); StringBuilder out = new StringBuilder();
        for (String op : ((String) a[0]).split(";")) { String[] p = op.trim().split(" ");
            if (p[0].equals("add")) { lo.add(Integer.parseInt(p[1])); hi.add(lo.poll()); if (hi.size() > lo.size()) lo.add(hi.poll()); }
            else { if (out.length() > 0) out.append(','); double m = lo.size() > hi.size() ? lo.peek() : ((long) lo.peek() + hi.peek()) / 2.0; out.append(m); } }
        return out.toString();
    }
    static String ops(Random r, int n, int every) { StringBuilder b = new StringBuilder(); for (int i = 0; i < n; i++) { if (i > 0) b.append(';'); b.append("add ").append(r.nextInt(2_000_000_001) - 1_000_000_000); if (i % every == every - 1) b.append(";median"); } return b.toString(); }
    protected void build() {
        add("example 1", true, "1.5,2.0", "add 1;add 2;median;add 3;median");
        add("negatives", true, null, "add -5;median;add -1;median;add -3;median");
        add("duplicates", false, null, "add 2;add 2;add 2;median;add 1;median");
        add("extremes (sum overflows Int)", false, null, "add 2147483647;add 2147483647;median;add -2147483648;median");
        Random r = new Random(6);
        add("10^5 adds, median every 10 (O(n) per add is too slow)", false, null, ops(r, 100_000, 10));
        StringBuilder asc = new StringBuilder(); for (int i = 0; i < 100_000; i++) { if (i > 0) asc.append(';'); asc.append("add ").append(i).append(";median"); }
        add("10^5 increasing adds, median after each", false, null, asc.toString());
    }
}
