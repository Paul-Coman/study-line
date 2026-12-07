class ListNode(var v: Int, var next: ListNode? = null)
fun slBuild(v: IntArray, cycleTo: Int = -1): Array<ListNode> { val nodes = Array(v.size) { ListNode(v[it]) }; for (i in 0 until v.size - 1) nodes[i].next = nodes[i + 1]; if (cycleTo >= 0 && v.isNotEmpty()) nodes.last().next = nodes[cycleTo]; return nodes }
fun slRead(h: ListNode?, limit: Int): String { val out = ArrayList<Int>(); val seen = java.util.IdentityHashMap<ListNode, Boolean>(); var c = h; while (c != null) { if (seen.put(c, true) != null) return "(cycle!)"; if (out.size > limit) return "(too long)"; out.add(c.v); c = c.next }; return out.toString() }
fun main() {
    val all = __ALL__
    fun case(name: String, vis: Boolean, a: IntArray, b: IntArray) = slTest(name, vis, all, "a=" + slShow(a) + ", b=" + slShow(b), null, { (a + b).sorted().toString() }, { slRead(mergeTwoLists(slBuild(a).firstOrNull(), slBuild(b).firstOrNull()), a.size + b.size + 5) })
    case("example 1", true, intArrayOf(1, 2, 4), intArrayOf(1, 3, 4))
    case("example 2", true, intArrayOf(), intArrayOf(0))
    case("both empty", false, intArrayOf(), intArrayOf())
    case("one long, one short", false, intArrayOf(5), intArrayOf(1, 2, 3, 4, 6, 7))
    case("negatives and duplicates", false, intArrayOf(-3, -3, 0, 2), intArrayOf(-5, -3, 2, 2))
    val n = 100_000
    case("n=1e5 each, interleaved", false, IntArray(n) { 2 * it }, IntArray(n) { 2 * it + 1 })
}
