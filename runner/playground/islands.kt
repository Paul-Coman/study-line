fun main() {
    val all = __ALL__
    fun ref(g: Array<String>): Int { val r = g.size; val c = if (r == 0) 0 else g[0].length; val seen = Array(r) { BooleanArray(c) }; var cnt = 0; val q = ArrayDeque<Int>()
        for (i in 0 until r) for (j in 0 until c) if (g[i][j] == '1' && !seen[i][j]) { cnt++; seen[i][j] = true; q.addLast(i * c + j)
            while (q.isNotEmpty()) { val v = q.removeFirst(); val vr = v / c; val vc = v % c
                for (d in arrayOf(intArrayOf(1, 0), intArrayOf(-1, 0), intArrayOf(0, 1), intArrayOf(0, -1))) { val nr = vr + d[0]; val nc = vc + d[1]
                    if (nr in 0 until r && nc in 0 until c && !seen[nr][nc] && g[nr][nc] == '1') { seen[nr][nc] = true; q.addLast(nr * c + nc) } } } }
        return cnt }
    fun show(g: Array<String>) = if (g.size <= 5 && g.all { it.length <= 8 }) g.joinToString("/") else "${g.size}×${g.firstOrNull()?.length ?: 0} grid"
    fun case(name: String, vis: Boolean, exp: Int?, g: Array<String>) = slTest(name, vis, all, "grid=" + show(g), exp, { ref(g) }, { numIslands(g.copyOf()) })
    case("example 1", true, 1, arrayOf("11110", "11010", "11000", "00000"))
    case("example 2", true, 3, arrayOf("11000", "11000", "00100", "00011"))
    case("diagonals don't connect", false, 2, arrayOf("10", "01"))
    case("all water", false, 0, arrayOf("000"))
    case("one row", false, 3, arrayOf("1011001"))
    val r = java.util.Random(1)
    case("500×500 random", false, null, Array(500) { buildString { repeat(500) { append(if (r.nextDouble() < 0.45) '1' else '0') } } })
    case("600×600 all land (recursion depth trap)", false, 1, Array(600) { "1".repeat(600) })
    case("401×401 snake (one long island)", false, 1, Array(401) { i -> buildString { for (j in 0 until 401) append(if (i % 2 == 0 || (if (i % 4 == 1) j == 400 else j == 0)) '1' else '0') } })
}
