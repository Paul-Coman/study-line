fun main() {
    val all = __ALL__
    fun ref(a: String, b: String): Int { var p = IntArray(b.length + 1) { it }
        for (i in 1..a.length) { val c = IntArray(b.length + 1); c[0] = i
            for (j in 1..b.length) c[j] = if (a[i - 1] == b[j - 1]) p[j - 1] else 1 + minOf(p[j - 1], p[j], c[j - 1])
            p = c }
        return p[b.length] }
    fun gen(n: Int, k: Int): String = String(CharArray(n) { i -> 'a' + (((i * 31L + k) * 17 % 5).toInt()) })
    fun case(name: String, vis: Boolean, exp: Int?, a: String, b: String) = slTest(name, vis, all, "a=" + slShow(a) + ", b=" + slShow(b), exp, { ref(a, b) }, { minDistance(a, b) })
    case("example 1", true, 3, "horse", "ros")
    case("example 2", true, 5, "intention", "execution")
    case("empty to word", false, 3, "", "abc")
    case("identical", false, 0, "kotlin", "kotlin")
    case("one replace", false, 1, "cat", "cut")
    case("2000 × 2000 (recursion without memo times out)", false, null, gen(2000, 1), gen(2000, 3))
}
