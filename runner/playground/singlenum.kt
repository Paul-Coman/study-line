fun main() {
    val all = __ALL__
    fun case(name: String, vis: Boolean, exp: Int, a: IntArray) = slTest(name, vis, all, "a=" + slShow(a), exp, { exp }, { singleNumber(a.copyOf()) })
    case("example 1", true, 1, intArrayOf(2, 2, 1))
    case("example 2", true, 4, intArrayOf(4, 1, 2, 1, 2))
    case("single element", false, -7, intArrayOf(-7))
    case("extremes", false, Int.MIN_VALUE, intArrayOf(Int.MAX_VALUE, Int.MIN_VALUE, Int.MAX_VALUE))
    val n = 300_001; val big = IntArray(n) { if (it == n - 1) 123_457 else (it / 2) * 13 - 900_000 }
    case("n=3·10^5", false, 123_457, big)
}
