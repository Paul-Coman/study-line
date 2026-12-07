fun main() {
    val all = __ALL__
    fun ref(b: Array<String>, w: String): Boolean { val u = Array(b.size) { BooleanArray(b[0].length) }
        fun go(k: Int, r: Int, c: Int): Boolean { if (k == w.length) return true; if (r !in b.indices || c !in 0 until b[0].length || u[r][c] || b[r][c] != w[k]) return false
            u[r][c] = true; val ok = go(k + 1, r + 1, c) || go(k + 1, r - 1, c) || go(k + 1, r, c + 1) || go(k + 1, r, c - 1); u[r][c] = false; return ok }
        for (r in b.indices) for (c in 0 until b[0].length) if (go(0, r, c)) return true; return false }
    fun case(name: String, vis: Boolean, exp: Boolean?, b: Array<String>, w: String) = slTest(name, vis, all, "board=" + b.joinToString("/") + ", word=\"$w\"", exp, { ref(b, w) }, { exist(b.copyOf(), w) })
    val ex = arrayOf("ABCE", "SFCS", "ADEE")
    case("example 1", true, true, ex, "ABCCED")
    case("example 2", true, true, ex, "SEE")
    case("can't reuse a cell", false, false, ex, "ABCB")
    case("single cell", false, true, arrayOf("A"), "A")
    case("longer than the board", false, false, arrayOf("AB"), "ABA")
    case("snake path", false, true, arrayOf("ABCD", "HGFE", "IJKL"), "ABCDEFGHIJKL")
    case("all A, word ends in B (prune or time out)", false, false, Array(6) { "AAAAAA" }, "AAAAAAAAAAAAB")
}
