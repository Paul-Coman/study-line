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
    fun ref(l: Array<Int?>): Long {
        var best = Long.MIN_VALUE
        fun down(t: TreeNode?): Long {
            if (t == null) return 0
            val a = maxOf(0L, down(t.left))
            val b = maxOf(0L, down(t.right))
            best = maxOf(best, t.v + a + b)
            return t.v + maxOf(a, b)
        }
        down(slTree(l))
        return best
    }
    fun case(name: String, vis: Boolean, exp: Long?, l: Array<Int?>) = slTest(name, vis, all, "tree=" + slShowTree(l), exp, { ref(l) }, { maxPathSum(slTree(l)) })
    case("example 1", true, 6L, arrayOf(1, 2, 3))
    case("example 2", true, 42L, arrayOf(-10, 9, 20, null, null, 15, 7))
    case("all negative", false, -3L, arrayOf(-3))
    case("all negative, pick the best single node", false, -1L, arrayOf(-2, -1, -5))
    case("path through a negative root", false, null, arrayOf(-1, 5, 5, 4, null, null, 4))
    case("path not through the root", false, null, arrayOf(-100, 10, -100, 5, 6))
    val r = java.util.Random(9)
    case("n=10^5 random values ±10^4", false, null, slRandomTree(r, 100_000, -10_000, 10_000))
    case("n=10^5 positive values (needs Long)", false, null, slRandomTree(r, 100_000, 50_000, 100_000))
}
