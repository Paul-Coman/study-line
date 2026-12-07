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
    fun ok(t: TreeNode?, lo: Long, hi: Long): Boolean = t == null || (t.v > lo && t.v < hi && ok(t.left, lo, t.v.toLong()) && ok(t.right, t.v.toLong(), hi))
    fun case(name: String, vis: Boolean, exp: Boolean?, l: Array<Int?>) = slTest(name, vis, all, "tree=" + slShowTree(l), exp, { ok(slTree(l), Long.MIN_VALUE, Long.MAX_VALUE) }, { isValidBST(slTree(l)) })
    fun bst(n: Int, r: java.util.Random): Array<Int?> {
        val keys = IntArray(n) { it * 2 }
        for (i in n - 1 downTo 1) { val j = r.nextInt(i + 1); val t = keys[i]; keys[i] = keys[j]; keys[j] = t }
        val left = IntArray(n) { -1 }
        val right = IntArray(n) { -1 }
        for (i in 1 until n) {
            var p = 0
            while (true) {
                if (keys[i] < keys[p]) { if (left[p] < 0) { left[p] = i; break }; p = left[p] }
                else { if (right[p] < 0) { right[p] = i; break }; p = right[p] }
            }
        }
        val out = ArrayList<Int?>()
        val q = ArrayDeque<Int>()
        q.addLast(0)
        while (q.isNotEmpty()) { val x = q.removeFirst(); if (x < 0) { out.add(null); continue }; out.add(keys[x]); q.addLast(left[x]); q.addLast(right[x]) }
        while (out.last() == null) out.removeAt(out.size - 1)
        return out.toTypedArray()
    }
    case("example 1", true, true, arrayOf(2, 1, 3))
    case("example 2", true, false, arrayOf(5, 1, 4, null, null, 3, 6))
    case("grandchild breaks it", false, false, arrayOf(5, 4, 6, null, null, 3, 7))
    case("duplicates are invalid", false, false, arrayOf(2, 2, 2))
    case("Int extremes", false, true, arrayOf(Int.MIN_VALUE, null, Int.MAX_VALUE))
    case("single", false, true, arrayOf(0))
    val good = bst(100_000, java.util.Random(7))
    case("n=10^5 valid BST", false, true, good)
    val bad = good.copyOf(); val li = bad.indexOfLast { it != null }; bad[li] = bad[li]!! + 1_000_000
    case("n=10^5, one deep node wrong", false, false, bad)
}
