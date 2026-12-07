import java.lang.reflect.*;
import java.util.*;
public class Harness_trie extends OpsHarness {
    public static void main(String[] a) { new Harness_trie().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "Trie"; }
    protected Class<?>[] params() { return new Class<?>[]{String.class}; }
    protected String signature() { return "class Trie { fun insert(word: String); fun search(word: String): Boolean; fun startsWith(prefix: String): Boolean }"; }
    protected String cls() { return "Trie"; }
    protected Class<?>[] ctor() { return new Class<?>[0]; }
    protected Object[] ctorArgs(Object[] a) { return new Object[0]; }
    protected String opsOf(Object[] a) { return (String) a[0]; }
    protected String[] opNames() { return new String[]{"insert", "search", "startsWith"}; }
    protected Method[] methods(Class<?> c) throws NoSuchMethodException { return new Method[]{c.getMethod("insert", String.class), c.getMethod("search", String.class), c.getMethod("startsWith", String.class)}; }
    protected Object reference(Object[] a) { TreeSet<String> s = new TreeSet<>(); StringBuilder out = new StringBuilder();
        for (String op : ((String) a[0]).split(";")) { String[] p = op.trim().split(" ", -1); if (p[0].equals("insert")) { s.add(p[1]); continue; } boolean r; if (p[0].equals("search")) r = s.contains(p[1]); else { String c = s.ceiling(p[1]); r = c != null && c.startsWith(p[1]); } if (out.length() > 0) out.append(','); out.append(r); }
        return out.toString(); }
    static String gen(long seed, int n) { Random r = new Random(seed); StringBuilder b = new StringBuilder(); String[] op = {"insert", "search", "startsWith"};
        for (int i = 0; i < n; i++) { if (i > 0) b.append(';'); int k = r.nextInt(3); int len = 1 + r.nextInt(8); StringBuilder w = new StringBuilder(); for (int j = 0; j < len; j++) w.append((char) ('a' + r.nextInt(4))); b.append(op[k]).append(' ').append(w); } return b.toString(); }
    protected void build() {
        add("example 1", true, "true,false,true,true", "insert apple;search apple;search app;startsWith app;insert app;search app");
        add("prefix is not a word", true, "false,true", "insert hello;search hell;startsWith hell");
        add("empty trie", false, null, "search a;startsWith a");
        add("word is its own prefix", false, null, "insert abc;startsWith abc;search abc;startsWith abcd");
        add("shared branches", false, null, "insert car;insert cart;insert care;search car;search ca;startsWith carte;startsWith care;search cart");
        add("2·10^5 random ops (O(length) per op)", false, null, gen(12, 200_000));
    }
}
