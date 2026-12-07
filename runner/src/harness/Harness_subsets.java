import java.util.*;
public class Harness_subsets extends HarnessBase {
    public static void main(String[] a) { new Harness_subsets().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "subsets"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class}; }
    protected String signature() { return "fun subsets(a: IntArray): List<List<Int>>"; }
    protected Object normalize(Object o) { return ListsNorm.norm(o, true); }
    protected Object reference(Object[] x) { int[] a = (int[]) x[0]; List<List<Integer>> out = new ArrayList<>(); for (int m = 0; m < (1 << a.length); m++) { List<Integer> s = new ArrayList<>(); for (int i = 0; i < a.length; i++) if ((m >> i & 1) == 1) s.add(a[i]); out.add(s); } return out; }
    protected void build() {
        add("example 1", true, null, (Object) new int[]{1,2,3});
        add("example 2", true, null, (Object) new int[]{0});
        add("negatives", false, null, (Object) new int[]{-1,5});
        int[] big = new int[16]; for (int i = 0; i < 16; i++) big[i] = i * 3 - 20;
        add("n=16 (65,536 subsets)", false, null, (Object) big);
    }
}
