class ListNode(var v: Int, var next: ListNode? = null)
fun slBuild(v: IntArray, cycleTo: Int = -1): Array<ListNode> { val nodes = Array(v.size) { ListNode(v[it]) }; for (i in 0 until v.size - 1) nodes[i].next = nodes[i + 1]; if (cycleTo >= 0 && v.isNotEmpty()) nodes.last().next = nodes[cycleTo]; return nodes }
fun slRead(h: ListNode?, limit: Int): String { val out = ArrayList<Int>(); val seen = java.util.IdentityHashMap<ListNode, Boolean>(); var c = h; while (c != null) { if (seen.put(c, true) != null) return "(cycle!)"; if (out.size > limit) return "(too long)"; out.add(c.v); c = c.next }; return out.toString() }
fun main() {
    val all = __ALL__
    fun case(name: String, vis: Boolean, v: IntArray, pos: Int) { val nodes = slBuild(v, pos); slTest(name, vis, all, "list=" + slShow(v) + ", tail → " + pos, pos, { pos }, { val r = detectCycle(nodes.firstOrNull()); if (r == null) -1 else nodes.indexOfFirst { it === r }.let { if (it < 0) -2 else it } }) }
    case("example 1 (tail → index 1)", true, intArrayOf(3, 2, 0, -4), 1)
    case("example 2 (tail → index 0)", true, intArrayOf(1, 2), 0)
    case("no cycle", true, intArrayOf(1), -1)
    case("empty list", false, intArrayOf(), -1)
    case("self loop", false, intArrayOf(9), 0)
    case("duplicate values", false, intArrayOf(1, 1, 1, 1, 1), 2)
    val n = 100_000; val v = IntArray(n) { it % 7 }
    case("n=1e5, cycle near the end", false, v, n - 3)
    case("n=1e5, cycle to the head", false, v, 0)
    case("n=1e5, no cycle", false, v, -1)
}
