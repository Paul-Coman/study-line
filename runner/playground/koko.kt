fun main() {
    val all = __ALL__
    fun ref(p: IntArray, h: Int): Int {
        fun hours(k: Long): Long {
            var t = 0L
            for (x in p) t += (x + k - 1) / k
            return t
        }
        var lo = 1L
        var hi = p.max().toLong()
        while (lo < hi) {
            val m = lo + (hi - lo) / 2
            if (hours(m) <= h) hi = m else lo = m + 1
        }
        return lo.toInt()
    }
    fun case(name: String, vis: Boolean, exp: Int?, p: IntArray, h: Int) = slTest(name, vis, all, "piles=" + slShow(p) + ", h=" + h, exp, { ref(p, h) }, { minEatingSpeed(p.copyOf(), h) })
    case("example 1", true, 4, intArrayOf(3, 6, 7, 11), 8)
    case("example 2", true, 30, intArrayOf(30, 11, 23, 4, 20), 5)
    case("example 3", true, 23, intArrayOf(30, 11, 23, 4, 20), 6)
    case("one pile, plenty of time", false, 1, intArrayOf(5), 10)
    case("h equals the number of piles", false, 9, intArrayOf(9, 8, 7), 3)
    val n = 100_000
    case("n=1e5 piles of 10^9, h=10^9 (overflow trap)", false, null, IntArray(n) { 1_000_000_000 }, 1_000_000_000)
    val r = java.util.Random(3); val w = IntArray(n) { 1 + r.nextInt(1_000_000_000) }
    case("n=1e5 random, h=2·10^5", false, null, w, 200_000)
    case("n=1e5 random, h=10^9", false, null, w, 1_000_000_000)
}
