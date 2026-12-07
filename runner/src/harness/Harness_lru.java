import java.lang.reflect.*;
import java.util.*;
public class Harness_lru extends HarnessBase {
    public static void main(String[] a) { new Harness_lru().run(a.length > 0 ? a[0] : "run"); }
    protected String fn() { return "LRUCache"; }
    protected Class<?>[] params() { return new Class<?>[]{int.class, String.class}; }
    protected String signature() { return "class LRUCache(capacity: Int) { fun get(key: Int): Int; fun put(key: Int, value: Int) }"; }
    protected Call target() throws ReflectiveOperationException {
        Class<?> c;
        try { c = Class.forName("LRUCache"); } catch (ClassNotFoundException e) { throw new NoSuchMethodException("LRUCache"); }
        Constructor<?> k = c.getConstructor(int.class); Method get = c.getMethod("get", int.class), put = c.getMethod("put", int.class, int.class);
        return a -> {
            Object cache = k.newInstance((Integer) a[0]); StringBuilder out = new StringBuilder();
            for (String op : ((String) a[1]).split(";")) {
                String[] p = op.trim().split(" ");
                if (p[0].equals("get")) { if (out.length() > 0) out.append(','); out.append(get.invoke(cache, Integer.parseInt(p[1]))); }
                else put.invoke(cache, Integer.parseInt(p[1]), Integer.parseInt(p[2]));
            }
            return out.toString();
        };
    }
    protected Object reference(Object[] a) {
        int cap = (Integer) a[0];
        LinkedHashMap<Integer, Integer> m = new LinkedHashMap<>(16, 0.75f, true) { protected boolean removeEldestEntry(Map.Entry<Integer, Integer> e) { return size() > cap; } };
        StringBuilder out = new StringBuilder();
        for (String op : ((String) a[1]).split(";")) {
            String[] p = op.trim().split(" ");
            if (p[0].equals("get")) { if (out.length() > 0) out.append(','); out.append(m.getOrDefault(Integer.parseInt(p[1]), -1)); }
            else m.put(Integer.parseInt(p[1]), Integer.parseInt(p[2]));
        }
        return out.toString();
    }
    static String ops(Random r, int n, int keys, double getRatio) { StringBuilder b = new StringBuilder(); for (int i = 0; i < n; i++) { if (i > 0) b.append(';'); int k = r.nextInt(keys); if (r.nextDouble() < getRatio) b.append("get ").append(k); else b.append("put ").append(k).append(' ').append(r.nextInt(1000)); } return b.toString(); }
    protected void build() {
        add("example 1", true, "1,-1,-1,3,4", 2, "put 1 1;put 2 2;get 1;put 3 3;get 2;put 4 4;get 1;get 3;get 4");
        add("update refreshes recency", true, null, 2, "put 1 1;put 2 2;put 1 10;put 3 3;get 1;get 2;get 3");
        add("capacity 1", false, null, 1, "put 1 1;put 2 2;get 1;get 2;put 2 5;get 2");
        add("get refreshes recency", false, null, 2, "put 1 1;put 2 2;get 1;put 3 3;get 1;get 2;get 3");
        add("missing keys", false, null, 3, "get 5;put 5 1;get 5;get 6");
        Random r = new Random(8);
        add("2·10^5 ops, capacity 1000 (O(1) per op needed)", false, null, 1000, ops(r, 200_000, 3000, 0.5));
        add("2·10^5 ops, capacity 3", false, null, 3, ops(r, 200_000, 10, 0.5));
    }
}
