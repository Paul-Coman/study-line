import java.lang.reflect.*;
import java.util.*;
public class Harness_minstack extends HarnessBase {
    public static void main(String[] a) { new Harness_minstack().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "MinStack"; }
    protected Class<?>[] params() { return new Class<?>[]{String.class}; }
    protected String signature() { return "class MinStack { fun push(x: Int); fun pop(); fun top(): Int; fun getMin(): Int }"; }
    protected Call target() throws ReflectiveOperationException {
        Class<?> c;
        try { c = Class.forName("MinStack"); } catch (ClassNotFoundException e) { throw new NoSuchMethodException("MinStack"); }
        Constructor<?> k = c.getConstructor(); Method push = c.getMethod("push", int.class), pop = c.getMethod("pop"), top = c.getMethod("top"), min = c.getMethod("getMin");
        return a -> {
            Object s = k.newInstance(); StringBuilder out = new StringBuilder();
            for (String op : ((String) a[0]).split(";")) {
                String[] p = op.trim().split(" ");
                switch (p[0]) {
                    case "push" -> push.invoke(s, Integer.parseInt(p[1]));
                    case "pop" -> pop.invoke(s);
                    case "top" -> { if (out.length() > 0) out.append(','); out.append(top.invoke(s)); }
                    default -> { if (out.length() > 0) out.append(','); out.append(min.invoke(s)); }
                }
            }
            return out.toString();
        };
    }
    protected Object reference(Object[] a) {
        ArrayDeque<int[]> st = new ArrayDeque<>(); StringBuilder out = new StringBuilder();
        for (String op : ((String) a[0]).split(";")) {
            String[] p = op.trim().split(" ");
            switch (p[0]) {
                case "push" -> { int x = Integer.parseInt(p[1]); st.push(new int[]{x, st.isEmpty() ? x : Math.min(x, st.peek()[1])}); }
                case "pop" -> st.pop();
                case "top" -> { if (out.length() > 0) out.append(','); out.append(st.peek()[0]); }
                default -> { if (out.length() > 0) out.append(','); out.append(st.peek()[1]); }
            }
        }
        return out.toString();
    }
    static String ops(Random r, int n) {
        StringBuilder b = new StringBuilder(); int size = 0;
        for (int i = 0; i < n; i++) { if (i > 0) b.append(';'); int k = size == 0 ? 0 : r.nextInt(4);
            if (k == 0) { b.append("push ").append(r.nextInt(2_000_001) - 1_000_000); size++; } else if (k == 1) { b.append("pop"); size--; } else if (k == 2) b.append("top"); else b.append("getMin"); }
        return b.toString();
    }
    protected void build() {
        add("example 1", true, "-3,0,-2", "push -2;push 0;push -3;getMin;pop;top;getMin");
        add("duplicate minimums", true, null, "push 1;push 1;push 2;pop;pop;getMin");
        add("min returns after pop", false, null, "push 5;push 3;push 7;push 2;getMin;pop;getMin;pop;getMin;top");
        add("extremes", false, null, "push 2147483647;push -2147483648;getMin;pop;getMin;top");
        Random r = new Random(4);
        add("2·10^5 ops (getMin must be O(1))", false, null, ops(r, 200_000));
        StringBuilder down = new StringBuilder(); for (int i = 0; i < 100_000; i++) { if (i > 0) down.append(';'); down.append("push ").append(100_000 - i); } for (int i = 0; i < 100_000; i++) down.append(";getMin;pop");
        add("10^5 pushes then getMin+pop each", false, null, down.toString());
    }
}
