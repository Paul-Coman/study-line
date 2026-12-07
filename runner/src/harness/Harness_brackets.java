import java.util.*;
public class Harness_brackets extends HarnessBase {
    public static void main(String[] a) { new Harness_brackets().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "isValid"; }
    protected Class<?>[] params() { return new Class<?>[]{String.class}; }
    protected String signature() { return "fun isValid(s: String): Boolean"; }
    protected Object reference(Object[] x) {
        String s = (String) x[0]; ArrayDeque<Character> st = new ArrayDeque<>();
        for (char c : s.toCharArray()) { if (c == '(' || c == '[' || c == '{') st.push(c); else { if (st.isEmpty()) return false; char o = st.pop(); if ((c == ')' && o != '(') || (c == ']' && o != '[') || (c == '}' && o != '{')) return false; } }
        return st.isEmpty();
    }
    protected void build() {
        add("example 1", true, true, "()[]{}");
        add("example 2", true, false, "(]");
        add("example 3", true, true, "{[()()]}");
        add("closing first", false, false, ")(");
        add("unclosed", false, false, "((");
        add("interleaved", false, false, "([)]");
        add("single", false, false, "{");
        StringBuilder deep = new StringBuilder(); for (int i = 0; i < 100_000; i++) deep.append("([{"); for (int i = 0; i < 100_000; i++) deep.append("}])");
        add("|s|=6·10^5, deeply nested", false, true, deep.toString());
        add("|s|=6·10^5, broken at the very end", false, false, deep.substring(0, deep.length() - 1) + "]");
    }
}
