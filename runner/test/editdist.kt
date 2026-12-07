fun minDistance(a: String, b: String): Int {
    var prev = IntArray(b.length + 1) { it }
    for (i in 1..a.length) {
        val cur = IntArray(b.length + 1); cur[0] = i
        for (j in 1..b.length)
            cur[j] = if (a[i - 1] == b[j - 1]) prev[j - 1] else 1 + minOf(prev[j - 1], prev[j], cur[j - 1])
        prev = cur
    }
    return prev[b.length]
}
