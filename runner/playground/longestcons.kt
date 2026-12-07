fun main() {
    val all = __ALL__
    fun ref(a: IntArray): Int { val s = a.toHashSet(); var b = 0; for (v in s) if (v == Int.MIN_VALUE || (v - 1) !in s) { var len = 1; while (v.toLong() + len <= Int.MAX_VALUE && (v + len) in s) len++; b = maxOf(b, len) }; return b }
    fun case(name: String, vis: Boolean, exp: Int?, a: IntArray) = slTest(name, vis, all, "a=" + slShow(a), exp, { ref(a) }, { longestConsecutive(a.copyOf()) })
    case("example 1", true, 4, intArrayOf(100, 4, 200, 1, 3, 2))
    case("example 2", true, 9, intArrayOf(0, 3, 7, 2, 5, 8, 4, 6, 0, 1))
    case("empty", false, 0, intArrayOf())
    case("duplicates", false, 3, intArrayOf(1, 2, 2, 3))
    case("negatives", false, 4, intArrayOf(-1, -2, -3, -4, 10))
    case("extremes", false, 2, intArrayOf(Int.MAX_VALUE, Int.MIN_VALUE, Int.MAX_VALUE - 1))
    val n = 100_000
    case("n=1e5, one long run (descending)", false, n, IntArray(n) { n - it })
    val r = java.util.Random(9)
    case("n=1e5, random", false, null, IntArray(n) { r.nextInt(200_000) - 100_000 })
    case("n=1e5, no neighbours (O(n²) trap)", false, 1, IntArray(n) { 2 * it })
}
