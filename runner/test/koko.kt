fun minEatingSpeed(piles: IntArray, h: Int): Int {
    fun hours(k: Long): Long = piles.sumOf { (it + k - 1) / k }
    var lo = 1L; var hi = piles.max().toLong()
    while (lo < hi) { val m = lo + (hi - lo) / 2; if (hours(m) <= h) hi = m else lo = m + 1 }
    return lo.toInt()
}
