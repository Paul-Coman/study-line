fun main() {
    val all = __ALL__
    fun ref(n: Int, e: Array<IntArray>): Boolean { val g = Array(n) { ArrayList<Int>() }; val indeg = IntArray(n); for (p in e) { g[p[1]].add(p[0]); indeg[p[0]]++ }
        val q = ArrayDeque<Int>(); for (i in 0 until n) if (indeg[i] == 0) q.addLast(i); var done = 0
        while (q.isNotEmpty()) { val v = q.removeFirst(); done++; for (w in g[v]) { indeg[w]--; if (indeg[w] == 0) q.addLast(w) } }
        return done == n }
    fun show(e: Array<IntArray>) = if (e.size <= 6) e.joinToString(",", "[", "]") { it.contentToString() } else "${e.size} edges"
    fun case(name: String, vis: Boolean, exp: Boolean?, n: Int, e: Array<IntArray>) = slTest(name, vis, all, "n=$n, prereq=" + show(e), exp, { ref(n, e) }, { canFinish(n, Array(e.size) { e[it].copyOf() }) })
    case("example 1", true, true, 2, arrayOf(intArrayOf(1, 0)))
    case("example 2 (cycle)", true, false, 2, arrayOf(intArrayOf(1, 0), intArrayOf(0, 1)))
    case("no prerequisites", false, true, 3, arrayOf())
    case("self loop", false, false, 1, arrayOf(intArrayOf(0, 0)))
    case("diamond", false, true, 4, arrayOf(intArrayOf(1, 0), intArrayOf(2, 0), intArrayOf(3, 1), intArrayOf(3, 2)))
    case("cycle hidden at the end", false, false, 5, arrayOf(intArrayOf(1, 0), intArrayOf(2, 1), intArrayOf(3, 2), intArrayOf(4, 3), intArrayOf(2, 4)))
    val n = 100_000
    val chain = Array(n - 1) { intArrayOf(it + 1, it) }
    case("n=10^5 chain (recursion depth trap)", false, true, n, chain)
    case("n=10^5 one big cycle", false, false, n, chain + arrayOf(intArrayOf(0, n - 1)))
    val r = java.util.Random(2)
    case("n=10^5, 2·10^5 edges, acyclic", false, true, n, Array(200_000) { val a = r.nextInt(n - 1); val b = a + 1 + r.nextInt(minOf(50, n - 1 - a)); intArrayOf(b, a) })
}
