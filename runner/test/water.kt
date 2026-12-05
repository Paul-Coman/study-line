fun maxArea(h: IntArray): Int {
    var l = 0; var r = h.lastIndex; var best = 0
    while (l < r) {
        best = maxOf(best, (r - l) * minOf(h[l], h[r]))
        if (h[l] < h[r]) l++ else r--
    }
    return best
}
