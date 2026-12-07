fun main() {
    val all = __ALL__
    fun ref(a: IntArray): Boolean { var f = 0; for (i in a.indices) { if (i > f) return false; f = maxOf(f, i + a[i]) }; return true }
    fun case(name: String, vis: Boolean, exp: Boolean?, a: IntArray) = slTest(name, vis, all, "a=" + slShow(a), exp, { ref(a) }, { canJump(a.copyOf()) })
    case("example 1", true, true, intArrayOf(2, 3, 1, 1, 4))
    case("example 2", true, false, intArrayOf(3, 2, 1, 0, 4))
    case("single", false, true, intArrayOf(0))
    case("zero at start", false, false, intArrayOf(0, 1))
    case("zero at the end is fine", false, true, intArrayOf(1, 1, 0))
    case("n=1e5, one blocking zero", false, false, IntArray(100_000) { if (it == 50_000) 0 else 1 })
    case("n=1e5, zeros you can jump over", false, true, IntArray(100_000) { if (it % 1000 == 999) 0 else 2 })
}
