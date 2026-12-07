fun main() {
    val all = __ALL__
    fun ref(s: String, k: Int): Int { val c = IntArray(26); var l = 0; var d = 0; var b = 0; for (r in s.indices) { if (c[s[r] - 'a']++ == 0) d++; while (d > k) { if (--c[s[l] - 'a'] == 0) d--; l++ }; b = maxOf(b, r - l + 1) }; return b }
    fun case(name: String, vis: Boolean, exp: Int?, s: String, k: Int) = slTest(name, vis, all, "s=" + slShow(s) + ", k=" + k, exp, { ref(s, k) }, { longestAtMostK(s, k) })
    fun rand(r: java.util.Random, n: Int, alpha: Int) = buildString(n) { repeat(n) { append('a' + r.nextInt(alpha)) } }
    case("example 1", true, 3, "eceba", 2)
    case("example 2", true, 4, "abaccc", 2)
    case("example 3", true, 2, "aa", 1)
    case("single char", false, 1, "a", 1)
    case("k larger than alphabet used", false, 3, "abc", 26)
    case("k=1 alternating", false, 1, "abcabc", 1)
    case("best window at the end", false, null, "abcdeffffgg", 2)
    val r = java.util.Random(11); val n = 200_000
    case("n=2e5, alphabet 3, k=2", false, null, rand(r, n, 3), 2)
    case("n=2e5, alphabet 26, k=26", false, n, rand(r, n, 26), 26)
    val runs = StringBuilder(); while (runs.length < n) { val ch = 'a' + r.nextInt(26); val len = 1 + r.nextInt(500); var i = 0; while (i < len && runs.length < n) { runs.append(ch); i++ } }
    case("n=2e5, long runs, k=1", false, null, runs.toString(), 1)
    case("n=2e5, alphabet 26, k=5", false, null, rand(r, n, 26), 5)
}
