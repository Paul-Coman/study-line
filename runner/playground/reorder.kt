class ListNode(var v: Int, var next: ListNode? = null)
fun slBuild(v: IntArray, cycleTo: Int = -1): Array<ListNode> { val nodes = Array(v.size) { ListNode(v[it]) }; for (i in 0 until v.size - 1) nodes[i].next = nodes[i + 1]; if (cycleTo >= 0 && v.isNotEmpty()) nodes.last().next = nodes[cycleTo]; return nodes }
fun slRead(h: ListNode?, limit: Int): String { val out = ArrayList<Int>(); val seen = java.util.IdentityHashMap<ListNode, Boolean>(); var c = h; while (c != null) { if (seen.put(c, true) != null) return "(cycle!)"; if (out.size > limit) return "(too long)"; out.add(c.v); c = c.next }; return out.toString() }
fun main() {
    val all = __ALL__
    fun ref(v: IntArray): String { val r = ArrayList<Int>(); var i = 0; var j = v.size - 1; while (i <= j) { r.add(v[i++]); if (i <= j) r.add(v[j--]) }; return r.toString() }
    fun case(name: String, vis: Boolean, v: IntArray) = slTest(name, vis, all, "list=" + slShow(v), null, { ref(v) }, { val h = slBuild(v).firstOrNull(); reorderList(h); slRead(h, v.size + 5) })
    case("example 1", true, intArrayOf(1, 2, 3, 4))
    case("example 2", true, intArrayOf(1, 2, 3, 4, 5))
    case("empty", false, intArrayOf())
    case("one node", false, intArrayOf(1))
    case("two nodes", false, intArrayOf(1, 2))
    case("three nodes", false, intArrayOf(1, 2, 3))
    case("n=1e5 (O(n²) and recursion traps)", false, IntArray(100_000) { it })
}
