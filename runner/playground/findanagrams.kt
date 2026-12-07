fun main() {
    val all = __ALL__
    fun ref(s: String, p: String): List<Int> { val out = ArrayList<Int>(); val m = p.length; if (m > s.length) return out; val need = IntArray(26); for (c in p) need[c - 'a']++; val have = IntArray(26)
        for (i in s.indices) { have[s[i] - 'a']++; if (i >= m) have[s[i - m] - 'a']--; if (i >= m - 1 && need.contentEquals(have)) out.add(i - m + 1) }; return out }
    fun case(name: String, vis: Boolean, exp: List<Int>?, s: String, p: String) = slTest(name, vis, all, "s=" + slShow(s) + ", p=" + slShow(p), exp, { ref(s, p) }, { findAnagrams(s, p).toList() })
    fun rand(r: java.util.Random, n: Int, a: Int) = buildString(n) { repeat(n) { append('a' + r.nextInt(a)) } }
    case("example 1", true, listOf(0, 6), "cbaebabacd", "abc")
    case("example 2", true, listOf(0, 1, 2), "abab", "ab")
    case("p longer than s", false, listOf(), "a", "ab")
    case("whole string", false, listOf(0), "abc", "cba")
    case("repeated letters", false, null, "aaaaa", "aa")
    case("no match", false, listOf(), "abcdef", "zz")
    val r = java.util.Random(4)
    case("|s|=2e5, |p|=3, alphabet 3", false, null, rand(r, 200_000, 3), "abc")
    case("|s|=2e5, |p|=1e4 (O(n·m) trap)", false, null, rand(r, 200_000, 2), rand(r, 10_000, 2))
}
