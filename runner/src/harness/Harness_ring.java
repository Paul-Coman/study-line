import java.lang.reflect.*;
import java.util.*;
public class Harness_ring extends OpsHarness {
    public static void main(String[] a) { new Harness_ring().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "HashRing"; }
    protected Class<?>[] params() { return new Class<?>[]{int.class, String.class}; }
    protected String signature() { return "class HashRing(replicas: Int) { fun addNode(id: String); fun removeNode(id: String); fun nodeFor(key: String): String }"; }
    protected String cls() { return "HashRing"; }
    protected Class<?>[] ctor() { return new Class<?>[]{int.class}; }
    protected Object[] ctorArgs(Object[] a) { return new Object[]{a[0]}; }
    protected String opsOf(Object[] a) { return (String) a[1]; }
    protected String[] opNames() { return new String[]{"add", "remove", "get"}; }
    protected Method[] methods(Class<?> c) throws NoSuchMethodException { return new Method[]{c.getMethod("addNode", String.class), c.getMethod("removeNode", String.class), c.getMethod("nodeFor", String.class)}; }
    protected Object reference(Object[] a) { int rep = (Integer) a[0]; TreeMap<Integer, TreeSet<String>> ring = new TreeMap<>(); StringBuilder out = new StringBuilder();
        for (String op : ((String) a[1]).split(";")) { String[] p = op.trim().split(" "); String x = p[1];
            if (p[0].equals("add")) { for (int i = 0; i < rep; i++) ring.computeIfAbsent((x + "#" + i).hashCode(), k -> new TreeSet<>()).add(x); }
            else if (p[0].equals("remove")) { for (int i = 0; i < rep; i++) { int h = (x + "#" + i).hashCode(); TreeSet<String> s = ring.get(h); if (s != null) { s.remove(x); if (s.isEmpty()) ring.remove(h); } } }
            else { String r = "none"; if (!ring.isEmpty()) { Map.Entry<Integer, TreeSet<String>> e = ring.ceilingEntry(x.hashCode()); if (e == null) e = ring.firstEntry(); r = e.getValue().first(); } if (out.length() > 0) out.append(','); out.append(r); } }
        return out.toString(); }
    static String gen(long seed, int n) { Random r = new Random(seed); StringBuilder b = new StringBuilder(); Set<String> live = new LinkedHashSet<>(); int next = 0;
        for (int i = 0; i < n; i++) { if (i > 0) b.append(';'); int k = r.nextInt(100);
            if (k < 3 || live.isEmpty()) { String id = "node" + (next++); live.add(id); b.append("add ").append(id); }
            else if (k < 5 && live.size() > 1) { String id = live.iterator().next(); live.remove(id); b.append("remove ").append(id); }
            else b.append("get user").append(r.nextInt(1_000_000)); }
        return b.toString(); }
    protected void build() {
        add("example 1", true, null, 3, "add A;add B;get alice;remove A;get alice");
        add("empty ring", true, "none,none", 2, "get x;add A;remove A;get x");
        add("single node owns everything", false, null, 5, "add solo;get a;get b;get zzz;get 42");
        add("removing a node only moves its keys", false, null, 4, "add A;add B;add C;get k1;get k2;get k3;get k4;get k5;remove B;get k1;get k2;get k3;get k4;get k5");
        add("re-adding restores ownership", false, null, 3, "add A;add B;get key;remove B;get key;add B;get key");
        add("10^5 ops, 100 virtual nodes each (O(log n) lookups)", false, null, 100, gen(9, 100_000));
    }
}
