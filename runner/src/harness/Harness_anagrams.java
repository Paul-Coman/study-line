import java.util.*;
public class Harness_anagrams extends HarnessBase {
    public static void main(String[] a) { new Harness_anagrams().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "groupAnagrams"; }
    protected Class<?>[] params() { return new Class<?>[]{String[].class}; }
    protected String signature() { return "fun groupAnagrams(words: Array<String>): List<List<String>>"; }
    protected Object reference(Object[] x) {
        String[] w = (String[]) x[0]; Map<String, List<String>> m = new LinkedHashMap<>();
        for (String s : w) { char[] c = s.toCharArray(); Arrays.sort(c); m.computeIfAbsent(new String(c), k -> new ArrayList<>()).add(s); }
        return new ArrayList<>(m.values());
    }
    @SuppressWarnings("unchecked")
    protected Object normalize(Object o) {
        if (!(o instanceof List<?> outer)) return o;
        List<String> groups = new ArrayList<>();
        for (Object g : outer) { if (!(g instanceof List<?> in)) return o; List<String> s = new ArrayList<>(); for (Object x : in) s.add(String.valueOf(x)); Collections.sort(s); groups.add(String.join(",", s)); }
        Collections.sort(groups); return String.join(" | ", groups);
    }
    static String[] rand(Random r, int n, int len) { String[] w = new String[n]; for (int i = 0; i < n; i++) { StringBuilder b = new StringBuilder(); for (int j = 0; j < 1 + r.nextInt(len); j++) b.append((char) ('a' + r.nextInt(4))); w[i] = b.toString(); } return w; }
    protected void build() {
        add("example 1", true, null, (Object) new String[]{"eat","tea","tan","ate","nat","bat"});
        add("example 2", true, null, (Object) new String[]{""});
        add("single", false, null, (Object) new String[]{"a"});
        add("duplicates stay", false, null, (Object) new String[]{"ab","ba","ab"});
        add("same letters, different counts", false, null, (Object) new String[]{"aab","abb","bab"});
        Random r = new Random(3);
        add("n=10^4, short words", false, null, (Object) rand(r, 10_000, 5));
        add("n=10^4, longer words", false, null, (Object) rand(r, 10_000, 30));
    }
}
