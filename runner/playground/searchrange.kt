fun main() {
    val all = __ALL__
    fun ref(a: IntArray, x: Int): String { val f = a.indexOfFirst { it == x }; val l = a.indexOfLast { it == x }; return intArrayOf(f, l).contentToString() }
    fun case(name: String, vis: Boolean, a: IntArray, x: Int) = slTest(name, vis, all, "a=" + slShow(a) + ", x=" + x, null, { ref(a, x) }, { searchRange(a.copyOf(), x).contentToString() })
    case("example 1", true, intArrayOf(5, 7, 7, 8, 8, 10), 8)
    case("example 2", true, intArrayOf(5, 7, 7, 8, 8, 10), 6)
    case("empty", false, intArrayOf(), 0)
    case("all equal", false, intArrayOf(2, 2, 2, 2, 2), 2)
    case("smaller than all", false, intArrayOf(1, 2, 3), 0)
    case("larger than all", false, intArrayOf(1, 2, 3), 9)
    case("extremes", false, intArrayOf(Int.MIN_VALUE, 0, Int.MAX_VALUE), Int.MAX_VALUE)
    val n = 200_000
    case("n=2e5, long runs", false, IntArray(n) { it / 1000 }, 50)
    case("n=2e5, one value (linear-scan-from-middle trap)", false, IntArray(n) { 3 }, 3)
}
