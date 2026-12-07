fun networkDelayTime(times: Array<IntArray>, n: Int, k: Int): Long {
    val g = Array(n + 1) { ArrayList<IntArray>() }
    for ((u, v, w) in times) g[u].add(intArrayOf(v, w))
    val dist = LongArray(n + 1) { Long.MAX_VALUE }; dist[k] = 0
    val pq = java.util.PriorityQueue<LongArray>(compareBy { it[0] }); pq.add(longArrayOf(0, k.toLong()))
    while (pq.isNotEmpty()) {
        val (d, vl) = pq.poll(); val v = vl.toInt()
        if (d > dist[v]) continue
        for ((to, w) in g[v]) if (d + w < dist[to]) { dist[to] = d + w; pq.add(longArrayOf(dist[to], to.toLong())) }
    }
    var best = 0L
    for (i in 1..n) { if (dist[i] == Long.MAX_VALUE) return -1; best = maxOf(best, dist[i]) }
    return best
}
