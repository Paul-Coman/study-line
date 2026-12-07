fun main() {
    val all = __ALL__
    fun ref(a: IntArray): Int { val t = IntArray(a.size); var n = 0
        for (v in a) { var i = java.util.Arrays.binarySearch(t, 0, n, v); if (i < 0) i = -i - 1; t[i] = v; if (i == n) n++ }
        return n }
    fun case(name: String, vis: Boolean, exp: Int?, a: IntArray) = slTest(name, vis, all, "a=" + slShow(a), exp, { ref(a) }, { lengthOfLIS(a.copyOf()) })
    case("example 1", true, 4, intArrayOf(10, 9, 2, 5, 3, 7, 101, 18))
    case("example 2", true, 1, intArrayOf(7, 7, 7, 7))
    case("strictly increasing needed", false, 3, intArrayOf(1, 3, 3, 5))
    case("decreasing", false, 1, intArrayOf(5, 4, 3, 2, 1))
    case("single", false, 1, intArrayOf(42))
    case("n=1e5 (O(n²) times out)", false, null, IntArray(100_000) { ((it * 2654435761L) % 1_000_000).toInt() })
}
