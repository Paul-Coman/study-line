fun minimumEffortPath(h: Array<IntArray>): Int {
    val r = h.size; val c = h[0].size
    val dist = IntArray(r * c) { Int.MAX_VALUE }; dist[0] = 0
    val pq = java.util.PriorityQueue<IntArray>(compareBy { it[0] }); pq.add(intArrayOf(0, 0))
    while (pq.isNotEmpty()) {
        val (d, v) = pq.poll()
        if (d > dist[v]) continue
        if (v == r * c - 1) return d
        val vr = v / c; val vc = v % c
        for ((dr, dc) in listOf(1 to 0, -1 to 0, 0 to 1, 0 to -1)) {
            val nr = vr + dr; val nc = vc + dc
            if (nr !in 0 until r || nc !in 0 until c) continue
            val w = maxOf(d, kotlin.math.abs(h[nr][nc] - h[vr][vc])); val u = nr * c + nc
            if (w < dist[u]) { dist[u] = w; pq.add(intArrayOf(w, u)) }
        }
    }
    return dist[r * c - 1]
}
