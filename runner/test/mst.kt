fun minCostConnectPoints(p: Array<IntArray>): Long {
    val n = p.size; val dist = LongArray(n) { Long.MAX_VALUE }; val inTree = BooleanArray(n)
    dist[0] = 0; var total = 0L
    repeat(n) {
        var u = -1
        for (i in 0 until n) if (!inTree[i] && (u < 0 || dist[i] < dist[u])) u = i
        inTree[u] = true; total += dist[u]
        for (v in 0 until n) if (!inTree[v]) {
            val w = Math.abs(p[u][0].toLong() - p[v][0]) + Math.abs(p[u][1].toLong() - p[v][1])
            if (w < dist[v]) dist[v] = w
        }
    }
    return total
}
