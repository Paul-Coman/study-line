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
    fun ref(l: Array<Int?>, p: Int, q: Int): Int { fun go(t: TreeNode?): TreeNode? { if (t == null || t.v == p || t.v == q) return t; val a = go(t.left); val b = go(t.right); return if (a != null && b != null) t else a ?: b }; return go(slTree(l))!!.v }
    fun case(name: String, vis: Boolean, exp: Int?, l: Array<Int?>, p: Int, q: Int) = slTest(name, vis, all, "tree=" + slShowTree(l) + ", p=$p, q=$q", exp, { ref(l, p, q) }, { lowestCommonAncestor(slTree(l), p, q) })
    val ex: Array<Int?> = arrayOf(3, 5, 1, 6, 2, 0, 8, null, null, 7, 4)
    case("example 1", true, 3, ex, 5, 1)
    case("example 2 (a node is its own ancestor)", true, 5, ex, 5, 4)
    case("deep pair", false, 2, ex, 7, 4)
    case("root and leaf", false, 3, ex, 3, 8)
    case("two nodes", false, 1, arrayOf(1, 2), 1, 2)
    val big = slRandomTree(java.util.Random(3), 100_000, 0, 1); var k = 0
    for (i in big.indices) if (big[i] != null) big[i] = k++
    case("n=10^5 random, far apart", false, null, big, 99_990, 99_999)
    case("n=10^5 random, close", false, null, big, 50_000, 50_001)
}
