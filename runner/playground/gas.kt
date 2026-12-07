fun main() {
    val all = __ALL__
    fun ref(g: IntArray, c: IntArray): Int { var t = 0L; var k = 0L; var s = 0; for (i in g.indices) { t += g[i] - c[i]; k += g[i] - c[i]; if (k < 0) { s = i + 1; k = 0 } }; return if (t < 0) -1 else s }
    fun case(name: String, vis: Boolean, exp: Int?, g: IntArray, c: IntArray) = slTest(name, vis, all, "gas=" + slShow(g) + ", cost=" + slShow(c), exp, { ref(g, c) }, { canCompleteCircuit(g.copyOf(), c.copyOf()) })
    case("example 1", true, 3, intArrayOf(1, 2, 3, 4, 5), intArrayOf(3, 4, 5, 1, 2))
    case("example 2", true, -1, intArrayOf(2, 3, 4), intArrayOf(3, 4, 3))
    case("single station", false, 0, intArrayOf(5), intArrayOf(4))
    case("exactly enough", false, 1, intArrayOf(1, 4), intArrayOf(3, 2))
    val n = 100_000; val g = IntArray(n) { 1 + ((it * 7919L) % 100).toInt() }; val c = IntArray(n) { 1 + ((it * 104729L) % 100).toInt() }
    val sg = g.sumOf { it.toLong() }; val sc = c.sumOf { it.toLong() }; if (sg < sc) g[n - 3] += (sc - sg).toInt()
    case("n=1e5 (O(n²) times out)", false, null, g, c)
}
