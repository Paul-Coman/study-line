import java.util.*;
public class Harness_dailytemps extends HarnessBase {
    public static void main(String[] a) { new Harness_dailytemps().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "dailyTemperatures"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class}; }
    protected String signature() { return "fun dailyTemperatures(t: IntArray): IntArray"; }
    protected Object normalize(Object o) { return (o instanceof int[] a) ? Arrays.toString(a) : o; }
    protected Object reference(Object[] x) {
        int[] t = (int[]) x[0]; int[] r = new int[t.length]; int[] st = new int[t.length]; int top = 0;
        for (int i = 0; i < t.length; i++) { while (top > 0 && t[st[top - 1]] < t[i]) { int j = st[--top]; r[j] = i - j; } st[top++] = i; }
        return r;
    }
    protected void build() {
        add("example 1", true, new int[]{1,1,4,2,1,1,0,0}, (Object) new int[]{73,74,75,71,69,72,76,73});
        add("example 2", true, new int[]{1,1,1,0}, (Object) new int[]{30,40,50,60});
        add("example 3", true, new int[]{0,0,0}, (Object) new int[]{60,50,40});
        add("equal is not warmer", false, new int[]{0,0,0}, (Object) new int[]{50,50,50});
        add("single day", false, new int[]{0}, (Object) new int[]{42});
        int n = 100_000; int[] down = new int[n]; for (int i = 0; i < n; i++) down[i] = 100 - (int) ((long) i * 70 / n);
        add("n=1e5, cooling, then one hot day (O(n²) trap)", false, null, (Object) withLast(down, 101));
        Random r = new Random(6); int[] w = new int[n]; for (int i = 0; i < n; i++) w[i] = 30 + r.nextInt(71);
        add("n=1e5, random", false, null, (Object) w);
    }
    static int[] withLast(int[] a, int v) { int[] b = Arrays.copyOf(a, a.length); b[b.length - 1] = v; return b; }
}
