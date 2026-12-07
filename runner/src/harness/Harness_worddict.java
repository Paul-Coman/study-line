import java.lang.reflect.*;
import java.util.*;
public class Harness_worddict extends OpsHarness {
    public static void main(String[] a) { new Harness_worddict().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "WordDictionary"; }
    protected Class<?>[] params() { return new Class<?>[]{String.class}; }
    protected String signature() { return "class WordDictionary { fun addWord(word: String); fun search(word: String): Boolean }"; }
    protected String cls() { return "WordDictionary"; }
    protected Class<?>[] ctor() { return new Class<?>[0]; }
    protected Object[] ctorArgs(Object[] a) { return new Object[0]; }
    protected String opsOf(Object[] a) { return (String) a[0]; }
    protected String[] opNames() { return new String[]{"add", "search"}; }
    protected Method[] methods(Class<?> c) throws NoSuchMethodException { return new Method[]{c.getMethod("addWord", String.class), c.getMethod("search", String.class)}; }
    protected Object reference(Object[] a) { Map<Integer, List<String>> byLen = new HashMap<>(); Set<String> seen = new HashSet<>(); StringBuilder out = new StringBuilder();
        for (String op : ((String) a[0]).split(";")) { String[] p = op.trim().split(" ", -1); String w = p[1];
            if (p[0].equals("add")) { if (seen.add(w)) byLen.computeIfAbsent(w.length(), k -> new ArrayList<>()).add(w); continue; }
            boolean r = false; if (w.indexOf('.') < 0) r = seen.contains(w); else for (String c : byLen.getOrDefault(w.length(), List.of())) { boolean ok = true; for (int i = 0; i < w.length() && ok; i++) ok = w.charAt(i) == '.' || w.charAt(i) == c.charAt(i); if (ok) { r = true; break; } }
            if (out.length() > 0) out.append(','); out.append(r); }
        return out.toString(); }
    static String gen(long seed, int n) { Random r = new Random(seed); StringBuilder b = new StringBuilder();
        for (int i = 0; i < n; i++) { if (i > 0) b.append(';'); boolean add = r.nextInt(3) == 0; int len = 3 + r.nextInt(6); StringBuilder w = new StringBuilder(); for (int j = 0; j < len; j++) { int c = r.nextInt(add ? 5 : 7); w.append(c >= 5 ? '.' : (char) ('a' + c)); } b.append(add ? "add " : "search ").append(w); } return b.toString(); }
    protected void build() {
        add("example 1", true, "false,true,true,true", "add bad;add dad;add mad;search pad;search bad;search .ad;search b..");
        add("dots must match a letter", true, "false,true", "add a;search ..;search .");
        add("empty dictionary", false, null, "search a;search .");
        add("different lengths", false, null, "add ab;add abc;search a.;search a..;search ...;search ....");
        add("all dots", false, null, "add xyz;add abcd;search ...;search ....;search .....");
        add("10^5 random ops (trie needed)", false, null, gen(21, 100_000));
    }
}
