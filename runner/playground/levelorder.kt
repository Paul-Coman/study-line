class TreeNode(var v: Int, var left: TreeNode? = null, var right: TreeNode? = null)
fun slTree(lvl: Array<Int?>): TreeNode? {
    if (lvl.isEmpty() || lvl[0] == null) return null
    val root = TreeNode(lvl[0]!!)
    val q = ArrayDeque<TreeNode>()
    q.addLast(root)
    var i = 1
    while (q.isNotEmpty() && i < lvl.size) {
        val cur = q.removeFirst()
        val a = lvl[i]
        if (a != null) { val n = TreeNode(a); cur.left = n; q.addLast(n) }
        i++
        if (i < lvl.size) { val b = lvl[i]; if (b != null) { val n = TreeNode(b); cur.right = n; q.addLast(n) } }
        i++
    }
    return root
}
fun slRandomTree(r: java.util.Random, n: Int, lo: Int, hi: Int): Array<Int?> {
    val left = IntArray(n) { -1 }
    val right = IntArray(n) { -1 }
    for (i in 1 until n) {
        var p = 0
        while (true) {
            val goLeft = r.nextBoolean()
            val nx = if (goLeft) left[p] else right[p]
            if (nx < 0) { if (goLeft) left[p] = i else right[p] = i; break }
            p = nx
        }
    }
    val out = ArrayList<Int?>()
    val q = ArrayDeque<Int>()
    q.addLast(0)
    while (q.isNotEmpty()) {
        val x = q.removeFirst()
        if (x < 0) { out.add(null); continue }
        out.add(lo + r.nextInt(hi - lo + 1)); q.addLast(left[x]); q.addLast(right[x])
    }
    while (out.isNotEmpty() && out.last() == null) out.removeAt(out.size - 1)
    return out.toTypedArray()
}
fun slShowTree(l: Array<Int?>): String = if (l.size <= 15) l.joinToString(",", "[", "]") { it?.toString() ?: "·" } else "tree with ${l.count { it != null }} nodes"
fun main() {
    val all = __ALL__
    fun ref(l: Array<Int?>): String { val r = slTree(l) ?: return "[]"; val out = ArrayList<List<Int>>(); val q = ArrayDeque<TreeNode>(); q.addLast(r)
        while (q.isNotEmpty()) { val lv = ArrayList<Int>(); repeat(q.size) { val t = q.removeFirst(); lv.add(t.v); t.left?.let { q.addLast(it) }; t.right?.let { q.addLast(it) } }; out.add(lv) }
        return out.toString() }
    fun case(name: String, vis: Boolean, l: Array<Int?>) = slTest(name, vis, all, "tree=" + slShowTree(l), null, { ref(l) }, { levelOrder(slTree(l)).toString() })
    case("example 1", true, arrayOf(3, 9, 20, null, null, 15, 7))
    case("single", true, arrayOf(1))
    case("empty", false, arrayOf())
    case("left chain", false, arrayOf(1, 2, null, 3, null, 4))
    case("full", false, arrayOf(1, 2, 3, 4, 5, 6, 7))
    case("n=10^5 random", false, slRandomTree(java.util.Random(1), 100_000, -1000, 1000))
}
