fun searchRange(a: IntArray, x: Int): IntArray {
    fun lower(v: Long): Int { var lo = 0; var hi = a.size; while (lo < hi) { val m = lo + (hi - lo) / 2; if (a[m] < v) lo = m + 1 else hi = m }; return lo }
    val first = lower(x.toLong())
    if (first == a.size || a[first] != x) return intArrayOf(-1, -1)
    return intArrayOf(first, lower(x.toLong() + 1) - 1)
}
