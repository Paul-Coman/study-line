import java.lang.reflect.*;
import java.util.*;
/** Base for tree problems: tests store level-order Integer[] (null = no node); the student's code gets TreeNode. */
public abstract class TreeHarness extends HarnessBase {
    static Class<?> node() throws ClassNotFoundException { return Class.forName("TreeNode"); }
    static Object build(Integer[] lvl) throws Exception {
        if (lvl.length == 0 || lvl[0] == null) return null;
        Class<?> n = node(); Constructor<?> c = n.getConstructor(int.class, n, n); Method sl = n.getMethod("setLeft", n), sr = n.getMethod("setRight", n);
        Object root = c.newInstance(lvl[0], null, null); ArrayDeque<Object> q = new ArrayDeque<>(); q.add(root); int i = 1;
        while (!q.isEmpty() && i < lvl.length) {
            Object cur = q.poll();
            if (i < lvl.length && lvl[i] != null) { Object l = c.newInstance(lvl[i], null, null); sl.invoke(cur, l); q.add(l); } i++;
            if (i < lvl.length && lvl[i] != null) { Object r = c.newInstance(lvl[i], null, null); sr.invoke(cur, r); q.add(r); } i++;
        }
        return root;
    }
    /** Random binary tree with n nodes (expected depth O(log n)), as level order. */
    static Integer[] randomTree(Random r, int n, int lo, int hi) {
        int[] left = new int[n], right = new int[n]; Arrays.fill(left, -1); Arrays.fill(right, -1);
        for (int i = 1; i < n; i++) { int p = 0; while (true) { boolean goLeft = r.nextBoolean(); int nx = goLeft ? left[p] : right[p]; if (nx < 0) { if (goLeft) left[p] = i; else right[p] = i; break; } p = nx; } }
        ArrayList<Integer> out = new ArrayList<>(); ArrayDeque<Integer> q = new ArrayDeque<>(); q.add(0);
        while (!q.isEmpty()) { int x = q.poll(); if (x < 0) { out.add(null); continue; } out.add(lo + r.nextInt(hi - lo + 1)); q.add(left[x]); q.add(right[x]); }
        while (!out.isEmpty() && out.get(out.size() - 1) == null) out.remove(out.size() - 1);
        return out.toArray(new Integer[0]);
    }
    /** Simple reference tree in plain Java for computing expected answers. */
    static final class T { int v; T l, r; T(int v) { this.v = v; } }
    static T jbuild(Integer[] lvl) {
        if (lvl.length == 0 || lvl[0] == null) return null;
        T root = new T(lvl[0]); ArrayDeque<T> q = new ArrayDeque<>(); q.add(root); int i = 1;
        while (!q.isEmpty() && i < lvl.length) { T cur = q.poll();
            if (i < lvl.length && lvl[i] != null) { cur.l = new T(lvl[i]); q.add(cur.l); } i++;
            if (i < lvl.length && lvl[i] != null) { cur.r = new T(lvl[i]); q.add(cur.r); } i++; }
        return root;
    }
    protected Class<?>[] params() { try { return new Class<?>[]{node()}; } catch (ClassNotFoundException e) { return new Class<?>[0]; } }
    protected Object[] prepare(Object[] a) throws Exception { Object[] o = a.clone(); o[0] = build((Integer[]) a[0]); return o; }
    static String showLvl(Integer[] l) { if (l.length <= 15) return Arrays.toString(l).replace("null", "·"); return "tree with " + Arrays.stream(l).filter(Objects::nonNull).count() + " nodes"; }
}
