fun main() {
    val all = __ALL__
    fun ref(h: IntArray): Int { var l = 0; var r = h.lastIndex; var b = 0; while (l < r) { b = maxOf(b, (r - l) * minOf(h[l], h[r])); if (h[l] < h[r]) l++ else r-- }; return b }
    fun case(name: String, vis: Boolean, exp: Int?, h: IntArray) = slTest(name, vis, all, "h=" + slShow(h), exp, { ref(h) }, { maxArea(h.copyOf()) })
    case("example 1", true, 49, intArrayOf(1, 8, 6, 2, 5, 4, 8, 3, 7))
    case("example 2", true, 1, intArrayOf(1, 1))
    case("ends are not always best", false, null, intArrayOf(2, 3, 4, 5, 18, 17, 6))
    case("zeros", false, 0, intArrayOf(0, 0))
    case("symmetric", false, 16, intArrayOf(4, 3, 2, 1, 4))
    case("small middle", false, 2, intArrayOf(1, 2, 1))
    val rnd = java.util.Random(42); val n = 100_000
    case("n=1e5, all equal", false, null, IntArray(n) { 10_000 })
    case("n=1e5, ramps", false, null, IntArray(n) { it % 10_001 })
    repeat(3) { k -> case("n=1e5, random #${k + 1}", false, null, IntArray(n) { rnd.nextInt(10_001) }) }
}
