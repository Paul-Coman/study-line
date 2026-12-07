fun main() {
    val all = __ALL__
    fun ref(a: IntArray): Boolean { val s = a.sum(); if (s % 2 == 1) return false
        val d = BooleanArray(s / 2 + 1); d[0] = true
        for (v in a) for (t in s / 2 downTo v) if (d[t - v]) d[t] = true
        return d[s / 2] }
    fun case(name: String, vis: Boolean, exp: Boolean?, a: IntArray) = slTest(name, vis, all, "a=" + slShow(a), exp, { ref(a) }, { canPartition(a.copyOf()) })
    case("example 1", true, true, intArrayOf(1, 5, 11, 5))
    case("example 2", true, false, intArrayOf(1, 2, 3, 5))
    case("odd total", false, false, intArrayOf(1, 2, 4))
    case("each item once", false, false, intArrayOf(2, 6))
    case("two equal", false, true, intArrayOf(7, 7))
    case("n=200, values ≤ 100 (2^200 subsets)", false, null, IntArray(200) { 1 + (it * 37) % 100 })
    case("n=200, one odd value", false, null, IntArray(200) { if (it == 0) 1 else 2 * (1 + (it * 53) % 50) })
}
