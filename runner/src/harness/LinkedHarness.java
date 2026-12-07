import java.lang.reflect.*;
import java.util.*;
/** Base for linked-list problems: tests store int[]; the student's code gets ListNode (from support/ListNode.kt). */
public abstract class LinkedHarness extends HarnessBase {
    static Class<?> node() throws ClassNotFoundException { return Class.forName("ListNode"); }
    protected Class<?>[] params() {
        try { Class<?> n = node(); Class<?>[] p = new Class<?>[nodeArgs()]; Arrays.fill(p, n); return p; } catch (ClassNotFoundException e) { return new Class<?>[0]; }
    }
    protected int nodeArgs() { return 1; }
    /** Build a list; if cycleTo >= 0, the tail links back to that index. Returns the nodes array (head = [0]). */
    static Object[] build(int[] v, int cycleTo) throws Exception {
        Class<?> n = node(); Constructor<?> c = n.getConstructor(int.class, n); Object[] nodes = new Object[v.length]; Object next = null;
        for (int i = v.length - 1; i >= 0; i--) { nodes[i] = c.newInstance(v[i], next); next = nodes[i]; }
        if (cycleTo >= 0 && v.length > 0) n.getMethod("setNext", n).invoke(nodes[v.length - 1], nodes[cycleTo]);
        return nodes;
    }
    static Object head(Object[] nodes) { return nodes.length == 0 ? null : nodes[0]; }
    /** Read a list back as int[], failing clearly on a cycle or a runaway list. */
    static int[] read(Object head, int limit) throws Exception {
        if (head == null) return new int[0];
        Class<?> n = node(); Method gv = n.getMethod("getV"), gn = n.getMethod("getNext");
        ArrayList<Integer> out = new ArrayList<>(); IdentityHashMap<Object, Boolean> seen = new IdentityHashMap<>(); Object cur = head;
        while (cur != null) { if (seen.put(cur, true) != null) throw new IllegalStateException("The returned list has a cycle"); if (out.size() > limit) throw new IllegalStateException("The returned list is longer than expected"); out.add((Integer) gv.invoke(cur)); cur = gn.invoke(cur); }
        return out.stream().mapToInt(i -> i).toArray();
    }
    protected Object normalize(Object o) { return (o instanceof int[] a) ? Arrays.toString(a) : o; }
}
