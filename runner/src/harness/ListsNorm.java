import java.util.*;
final class ListsNorm {
    /** Canonical form of a list of int lists. sortInner: order inside each list doesn't matter. */
    static Object norm(Object o, boolean sortInner) {
        if (!(o instanceof List<?> outer)) return o;
        ArrayList<String> rows = new ArrayList<>();
        for (Object x : outer) { if (!(x instanceof List<?> in)) return o; ArrayList<Integer> v = new ArrayList<>(); for (Object y : in) v.add(((Number) y).intValue()); if (sortInner) Collections.sort(v); rows.add(v.toString()); }
        Collections.sort(rows); String s = String.join("|", rows);
        return s.length() > 300 ? rows.size() + " lists, hash " + s.hashCode() : s;
    }
}
