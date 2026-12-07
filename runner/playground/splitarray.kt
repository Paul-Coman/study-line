fun main() {
    val all = __ALL__
    fun ref(a: IntArray, k: Int): Long {
        fun parts(c: Long): Int {
            var p = 1
            var s = 0L
            for (x in a) {
                if (s + x > c) { p++; s = 0 }
                s += x
            }
            return p
        }
        var lo = a.max().toLong()
        var hi = a.sumOf { it.toLong() }
        while (lo < hi) {
            val m = lo + (hi - lo) / 2
            if (parts(m) <= k) hi = m else lo = m + 1
        }
        return lo
    }
    fun case(name: String, vis: Boolean, exp: Long?, a: IntArray, k: Int) = slTest(name, vis, all, "a=" + slShow(a) + ", k=" + k, exp, { ref(a, k) }, { splitArray(a.copyOf(), k) })
    case("example 1", true, 18L, intArrayOf(7, 2, 5, 10, 8), 2)
    case("example 2", true, 9L, intArrayOf(1, 2, 3, 4, 5), 2)
    case("k = n", false, 10L, intArrayOf(7, 2, 5, 10, 8), 5)
    case("k = 1", false, 32L, intArrayOf(7, 2, 5, 10, 8), 1)
    case("zeros", false, 0L, intArrayOf(0, 0, 0), 2)
    case("one big element", false, 100L, intArrayOf(1, 1, 100, 1, 1), 3)
    val n = 100_000; val r = java.util.Random(1); val w = IntArray(n) { r.nextInt(1_000_001) }
    case("n=1e5, values to 10^6, k=50 (needs Long)", false, null, w, 50)
    case("n=1e5, k=1 (total ~5·10^10)", false, null, w, 1)
    case("n=1e5, k=n", false, null, w, n)
}
