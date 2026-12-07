fun main() {
    val all = __ALL__
    fun ref(h: Array<IntArray>): Int { val r = h.size; val c = h[0].size; val d = IntArray(r * c) { Int.MAX_VALUE }; d[0] = 0
        val pq = java.util.PriorityQueue<IntArray>(compareBy { it[0] }); pq.add(intArrayOf(0, 0))
        while (pq.isNotEmpty()) { val cur = pq.poll(); val v = cur[1]; if (cur[0] > d[v]) continue; if (v == r * c - 1) return cur[0]; val vr = v / c; val vc = v % c
            for (dd in arrayOf(intArrayOf(1, 0), intArrayOf(-1, 0), intArrayOf(0, 1), intArrayOf(0, -1))) { val nr = vr + dd[0]; val nc = vc + dd[1]
                if (nr < 0 || nr >= r || nc < 0 || nc >= c) continue
                val w = maxOf(cur[0], kotlin.math.abs(h[nr][nc] - h[vr][vc])); val u = nr * c + nc; if (w < d[u]) { d[u] = w; pq.add(intArrayOf(w, u)) } } }
        return d[r * c - 1] }
    fun show(h: Array<IntArray>) = if (h.size <= 5) h.joinToString(",", "[", "]") { it.contentToString() } else "${h.size}×${h[0].size} grid"
    fun case(name: String, vis: Boolean, exp: Int?, h: Array<IntArray>) = slTest(name, vis, all, "heights=" + show(h), exp, { ref(h) }, { minimumEffortPath(Array(h.size) { h[it].copyOf() }) })
    case("example 1", true, 2, arrayOf(intArrayOf(1, 2, 2), intArrayOf(3, 8, 2), intArrayOf(5, 3, 5)))
    case("example 2", true, 1, arrayOf(intArrayOf(1, 2, 3), intArrayOf(3, 8, 4), intArrayOf(5, 3, 5)))
    case("flat", true, 0, arrayOf(intArrayOf(1, 2, 1, 1, 1), intArrayOf(1, 2, 1, 2, 1), intArrayOf(1, 2, 1, 2, 1), intArrayOf(1, 2, 1, 2, 1), intArrayOf(1, 1, 1, 2, 1)))
    case("single cell", false, 0, arrayOf(intArrayOf(7)))
    case("must detour around the wall", false, 0, arrayOf(intArrayOf(1, 100, 1), intArrayOf(1, 100, 1), intArrayOf(1, 1, 1)))
    val r = java.util.Random(5)
    case("300×300 random heights", false, null, Array(300) { IntArray(300) { 1 + r.nextInt(1_000_000) } })
    case("300×300 ramp", false, 3, Array(300) { i -> IntArray(300) { j -> (i + j) * 3 } })
}
