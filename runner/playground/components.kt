fun main() {
    val all = __ALL__
    fun ref(n: Int, e: Array<IntArray>): Int { val p = IntArray(n) { it }
        fun find(x0: Int): Int { var x = x0; while (p[x] != x) { p[x] = p[p[x]]; x = p[x] }; return x }
        var c = n; for (ed in e) { val a = find(ed[0]); val b = find(ed[1]); if (a != b) { p[a] = b; c-- } }; return c }
    fun show(e: Array<IntArray>) = if (e.size <= 6) e.joinToString(",", "[", "]") { it.contentToString() } else "${e.size} edges"
    fun case(name: String, vis: Boolean, exp: Int?, n: Int, e: Array<IntArray>) = slTest(name, vis, all, "n=$n, edges=" + show(e), exp, { ref(n, e) }, { countComponents(n, Array(e.size) { e[it].copyOf() }) })
    case("example 1", true, 2, 5, arrayOf(intArrayOf(0, 1), intArrayOf(1, 2), intArrayOf(3, 4)))
    case("example 2", true, 1, 5, arrayOf(intArrayOf(0, 1), intArrayOf(1, 2), intArrayOf(2, 3), intArrayOf(3, 4)))
    case("no edges", false, 4, 4, arrayOf())
    case("duplicate edges", false, 2, 3, arrayOf(intArrayOf(0, 1), intArrayOf(1, 0), intArrayOf(0, 1)))
    val n = 200_000
    case("n=2·10^5 path (naive union-find degrades)", false, 1, n, Array(n - 1) { intArrayOf(it, it + 1) })
    val r = java.util.Random(3)
    case("n=2·10^5 random edges", false, null, n, Array(150_000) { intArrayOf(r.nextInt(n), r.nextInt(n)) })
}
