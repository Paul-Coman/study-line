public class Harness_nqueens extends HarnessBase {
    public static void main(String[] a) { new Harness_nqueens().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "totalNQueens"; }
    protected Class<?>[] params() { return new Class<?>[]{int.class}; }
    protected String signature() { return "fun totalNQueens(n: Int): Int"; }
    static final int[] ANS = {0, 1, 0, 0, 2, 10, 4, 40, 92, 352, 724, 2680, 14200, 73712};
    protected Object reference(Object[] x) { return ANS[(Integer) x[0]]; }
    protected void build() {
        add("n = 4", true, 2, 4);
        add("n = 1", true, 1, 1);
        add("n = 2", false, 0, 2);
        add("n = 3", false, 0, 3);
        add("n = 8", false, 92, 8);
        add("n = 12 (pruning needed)", false, 14200, 12);
        add("n = 13", false, 73712, 13);
    }
}
