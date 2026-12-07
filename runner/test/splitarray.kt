fun splitArray(a: IntArray, k: Int): Long {
    fun parts(cap: Long): Int {
        var p = 1
        var s = 0L
        for (x in a) {
            if (s + x > cap) { p++; s = 0 }
            s += x
        }
        return p
    }
    var lo = a.max().toLong(); var hi = a.sumOf { it.toLong() }
    while (lo < hi) { val m = lo + (hi - lo) / 2; if (parts(m) <= k) hi = m else lo = m + 1 }
    return lo
}
