fun main() {
    val all = __ALL__
    fun ref(h: IntArray): Long { val st = ArrayDeque<Int>(); var b = 0L; for (i in 0..h.size) { val cur = if (i == h.size) 0 else h[i]; while (st.isNotEmpty() && h[st.last()] >= cur) { val hh = h[st.removeLast()].toLong(); val left = if (st.isEmpty()) -1 else st.last(); b = maxOf(b, hh * (i - left - 1)) }; st.addLast(i) }; return b }
    fun case(name: String, vis: Boolean, exp: Long?, h: IntArray) = slTest(name, vis, all, "h=" + slShow(h), exp, { ref(h) }, { largestRectangle(h.copyOf()) })
    case("example 1", true, 10L, intArrayOf(2, 1, 5, 6, 2, 3))
    case("example 2", true, 4L, intArrayOf(2, 4))
    case("single bar", false, 7L, intArrayOf(7))
    case("all equal", false, 15L, intArrayOf(3, 3, 3, 3, 3))
    case("valley", false, 6L, intArrayOf(6, 1, 6))
    case("zeros", false, 0L, intArrayOf(0, 0))
    val n = 100_000
    case("n=1e5, increasing (O(n²) trap)", false, null, IntArray(n) { it + 1 })
    case("n=1e5, all 10^9 (needs Long)", false, 100_000L * 1_000_000_000L, IntArray(n) { 1_000_000_000 })
    val r = java.util.Random(2)
    case("n=1e5, random", false, null, IntArray(n) { r.nextInt(10_001) })
}
