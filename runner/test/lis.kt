fun lengthOfLIS(a: IntArray): Int {
    val tails = IntArray(a.size); var n = 0
    for (v in a) {
        var lo = 0; var hi = n
        while (lo < hi) { val m = (lo + hi) / 2; if (tails[m] < v) lo = m + 1 else hi = m }
        tails[lo] = v; if (lo == n) n++
    }
    return n
}
