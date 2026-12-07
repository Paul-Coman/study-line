fun main() {
    val all = __ALL__
    fun case(name: String, vis: Boolean, exp: Int?, a: IntArray, k: Int) = slTest(name, vis, all, "a=" + slShow(a) + ", k=" + k, exp, { a.sorted()[a.size - k] }, { findKthLargest(a.copyOf(), k) })
    case("example 1", true, 5, intArrayOf(3, 2, 1, 5, 6, 4), 2)
    case("example 2", true, 4, intArrayOf(3, 2, 3, 1, 2, 4, 5, 5, 6), 4)
    case("k = n (smallest)", false, 1, intArrayOf(2, 1, 3), 3)
    case("single", false, -7, intArrayOf(-7), 1)
    val n = 100_000
    case("n=1e5, already sorted (bad-pivot trap)", false, null, IntArray(n) { it }, n / 2)
    case("n=1e5, all equal (partition trap)", false, 7, IntArray(n) { 7 }, 12_345)
    val r = java.util.Random(5)
    case("n=1e5, random", false, null, IntArray(n) { r.nextInt(2_000_001) - 1_000_000 }, 777)
}
