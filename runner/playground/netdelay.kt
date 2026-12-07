fun main() {
    val all = __ALL__
    fun ref(t: Array<IntArray>, n: Int, k: Int): Long { val g = Array(n + 1) { ArrayList<IntArray>() }; for (e in t) g[e[0]].add(intArrayOf(e[1], e[2]))
        val d = LongArray(n + 1) { Long.MAX_VALUE }; d[k] = 0; val pq = java.util.PriorityQueue<LongArray>(compareBy { it[0] }); pq.add(longArrayOf(0, k.toLong()))
        while (pq.isNotEmpty()) { val cur = pq.poll(); val v = cur[1].toInt(); if (cur[0] > d[v]) continue
            for (e in g[v]) if (d[v] + e[1] < d[e[0]]) { d[e[0]] = d[v] + e[1]; pq.add(longArrayOf(d[e[0]], e[0].toLong())) } }
        var b = 0L; for (i in 1..n) { if (d[i] == Long.MAX_VALUE) return -1L; b = maxOf(b, d[i]) }; return b }
    fun show(e: Array<IntArray>) = if (e.size <= 5) e.joinToString(",", "[", "]") { it.contentToString() } else "${e.size} edges"
    fun case(name: String, vis: Boolean, exp: Long?, t: Array<IntArray>, n: Int, k: Int) = slTest(name, vis, all, "times=" + show(t) + ", n=$n, k=$k", exp, { ref(t, n, k) }, { networkDelayTime(Array(t.size) { t[it].copyOf() }, n, k) })
    case("example 1", true, 2L, arrayOf(intArrayOf(2, 1, 1), intArrayOf(2, 3, 1), intArrayOf(3, 4, 1)), 4, 2)
    case("example 2", true, 1L, arrayOf(intArrayOf(1, 2, 1)), 2, 1)
    case("unreachable", true, -1L, arrayOf(intArrayOf(1, 2, 1)), 2, 2)
    case("longer path is faster", false, 3L, arrayOf(intArrayOf(1, 2, 10), intArrayOf(1, 3, 1), intArrayOf(3, 4, 1), intArrayOf(4, 2, 1)), 4, 1)
    case("single node", false, 0L, arrayOf(), 1, 1)
    val r = java.util.Random(4); val n = 20_000
    case("n=2·10^4, 2·10^5 edges", false, null, Array(200_000) { i -> if (i < n - 1) intArrayOf(i + 1, i + 2, 1 + r.nextInt(1000)) else intArrayOf(1 + r.nextInt(n), 1 + r.nextInt(n), 1 + r.nextInt(1_000_000)) }, n, 1)
    case("long chain of heavy edges (needs Long)", false, (n - 1).toLong() * 1_000_000L, Array(n - 1) { intArrayOf(it + 1, it + 2, 1_000_000) }, n, 1)
}
