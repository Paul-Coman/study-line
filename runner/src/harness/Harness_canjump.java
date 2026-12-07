public class Harness_canjump extends HarnessBase {
    public static void main(String[] a) { new Harness_canjump().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "canJump"; }
    protected Class<?>[] params() { return new Class<?>[]{int[].class}; }
    protected String signature() { return "fun canJump(a: IntArray): Boolean"; }
    protected Object reference(Object[] x) { int[] a = (int[]) x[0]; int far = 0; for (int i = 0; i < a.length; i++) { if (i > far) return false; far = Math.max(far, i + a[i]); } return true; }
    protected void build() {
        add("example 1", true, true, (Object) new int[]{2,3,1,1,4});
        add("example 2", true, false, (Object) new int[]{3,2,1,0,4});
        add("single", false, true, (Object) new int[]{0});
        add("zero at start", false, false, (Object) new int[]{0,1});
        add("zero at the end is fine", false, true, (Object) new int[]{1,1,0});
        int[] big = new int[100_000]; java.util.Arrays.fill(big, 1); big[50_000] = 0;
        add("n=1e5, one blocking zero", false, false, (Object) big);
        int[] big2 = new int[100_000]; for (int i = 0; i < big2.length; i++) big2[i] = (i % 1000 == 999) ? 0 : 2;
        add("n=1e5, zeros you can jump over", false, true, (Object) big2);
    }
}
