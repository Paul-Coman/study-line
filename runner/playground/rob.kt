fun main() {
    val all = __ALL__
    fun ref(a: IntArray): Int { var t = 0; var s = 0; for (v in a) { val n = s + v; s = maxOf(s, t); t = n }; return maxOf(t, s) }
    fun case(name: String, vis: Boolean, exp: Int?, a: IntArray) = slTest(name, vis, all, "a=" + slShow(a), exp, { ref(a) }, { rob(a.copyOf()) })
    case("example 1", true, 4, intArrayOf(1, 2, 3, 1))
    case("example 2", true, 12, intArrayOf(2, 7, 9, 3, 1))
    case("single house", false, 5, intArrayOf(5))
    case("skip two in a row", false, 8, intArrayOf(4, 1, 1, 4))
    case("all zero", false, 0, intArrayOf(0, 0, 0))
    case("n=1e5 (exponential recursion times out)", false, null, IntArray(100_000) { ((it * 7919L) % 400).toInt() })
}
