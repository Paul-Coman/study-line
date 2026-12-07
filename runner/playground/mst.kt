fun main() {
    val all = __ALL__
    fun ref(p: Array<IntArray>): Long { val n = p.size; val d = LongArray(n) { Long.MAX_VALUE }; val t = BooleanArray(n); d[0] = 0; var tot = 0L
        repeat(n) { var u = -1; for (i in 0 until n) if (!t[i] && (u < 0 || d[i] < d[u])) u = i; t[u] = true; tot += d[u]
            for (v in 0 until n) if (!t[v]) { val w = Math.abs(p[u][0].toLong() - p[v][0]) + Math.abs(p[u][1].toLong() - p[v][1]); if (w < d[v]) d[v] = w } }
        return tot }
    fun show(a: Array<IntArray>) = if (a.size <= 6) a.joinToString(",", "[", "]") { it.contentToString() } else "${a.size} points"
    fun case(name: String, vis: Boolean, exp: Long?, p: Array<IntArray>) = slTest(name, vis, all, "points=" + show(p), exp, { ref(p) }, { minCostConnectPoints(Array(p.size) { p[it].copyOf() }) })
    case("example 1", true, 20L, arrayOf(intArrayOf(0, 0), intArrayOf(2, 2), intArrayOf(3, 10), intArrayOf(5, 2), intArrayOf(7, 0)))
    case("example 2", true, 18L, arrayOf(intArrayOf(3, 12), intArrayOf(-2, 5), intArrayOf(-4, 1)))
    case("single point", false, 0L, arrayOf(intArrayOf(1, 1)))
    case("far apart (needs Long)", false, 4_000_000_000L, arrayOf(intArrayOf(-1_000_000_000, -1_000_000_000), intArrayOf(1_000_000_000, 1_000_000_000)))
    case("n=2000 (all 2·10^6 edges sorted is slow; O(n²) Prim is fine)", false, null, Array(2000) { intArrayOf(((it * 7919L) % 100_000).toInt() - 50_000, ((it * 104729L) % 100_000).toInt() - 50_000) })
}
