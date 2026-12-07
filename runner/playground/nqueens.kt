fun main() {
    val all = __ALL__
    val ans = intArrayOf(0, 1, 0, 0, 2, 10, 4, 40, 92, 352, 724, 2680, 14200, 73712)
    fun case(name: String, vis: Boolean, n: Int) = slTest(name, vis, all, "n=$n", ans[n], { ans[n] }, { totalNQueens(n) })
    case("n = 4", true, 4)
    case("n = 1", true, 1)
    case("n = 2", false, 2)
    case("n = 3", false, 3)
    case("n = 8", false, 8)
    case("n = 12 (pruning needed)", false, 12)
    case("n = 13", false, 13)
}
