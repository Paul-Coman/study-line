fun main() {
    val all = __ALL__
    fun ref(c: IntArray, n: Int): Int { val d = IntArray(n + 1) { Int.MAX_VALUE }; d[0] = 0
        for (s in 1..n) for (v in c) if (v <= s && d[s - v] != Int.MAX_VALUE) d[s] = minOf(d[s], d[s - v] + 1)
        return if (d[n] == Int.MAX_VALUE) -1 else d[n] }
    fun case(name: String, vis: Boolean, exp: Int?, c: IntArray, n: Int) = slTest(name, vis, all, "coins=" + slShow(c) + ", amount=$n", exp, { ref(c, n) }, { coinChange(c.copyOf(), n) })
    case("example 1", true, 3, intArrayOf(1, 2, 5), 11)
    case("example 2", true, -1, intArrayOf(2), 3)
    case("amount 0", false, 0, intArrayOf(1), 0)
    case("greedy fails", false, 2, intArrayOf(1, 3, 4), 6)
    case("unreachable odd", false, -1, intArrayOf(4, 6, 10), 13)
    case("amount 1e4", false, null, intArrayOf(186, 419, 83, 408), 6249)
    case("amount 1e4, many coins", false, null, intArrayOf(3, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43), 10000)
}
