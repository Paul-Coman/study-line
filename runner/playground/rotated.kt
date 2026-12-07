fun main() {
    val all = __ALL__
    fun case(name: String, vis: Boolean, exp: Int?, a: IntArray, t: Int) = slTest(name, vis, all, "a=" + slShow(a) + ", target=" + t, exp, { a.indexOf(t) }, { search(a.copyOf(), t) })
    fun rot(n: Int, k: Int) = IntArray(n) { 2 * ((it + k) % n) }
    case("example 1", true, 4, intArrayOf(4, 5, 6, 7, 0, 1, 2), 0)
    case("example 2", true, -1, intArrayOf(4, 5, 6, 7, 0, 1, 2), 3)
    case("not rotated", false, 2, intArrayOf(1, 3, 5, 7), 5)
    case("single, found", false, 0, intArrayOf(1), 1)
    case("single, missing", false, -1, intArrayOf(1), 0)
    case("two elements", false, 0, intArrayOf(3, 1), 3)
    case("target is the pivot", false, 3, intArrayOf(5, 6, 7, 1, 2, 3), 1)
    val n = 200_000
    case("n=2e5, rotated by 1", false, null, rot(n, 1), 0)
    case("n=2e5, rotated near the end, missing (odd)", false, -1, rot(n, n - 3), 12_345)
    case("n=2e5, rotated in the middle", false, null, rot(n, n / 2), 2 * 77_777)
}
