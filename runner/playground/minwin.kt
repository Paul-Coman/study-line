fun main() {
    val all = __ALL__
    fun ref(s: String, t: String): String { val need = IntArray(128); for (c in t) need[c.code]++; var miss = t.length; var l = 0; var bl = 0; var len = Int.MAX_VALUE
        for (r in s.indices) { if (need[s[r].code]-- > 0) miss--; while (miss == 0) { if (r - l + 1 < len) { len = r - l + 1; bl = l }; if (++need[s[l].code] > 0) miss++; l++ } }
        return if (len == Int.MAX_VALUE) "" else s.substring(bl, bl + len) }
    fun case(name: String, vis: Boolean, exp: String?, s: String, t: String) = slTest(name, vis, all, "s=" + slShow(s) + ", t=" + slShow(t), exp, { ref(s, t) }, { minWindow(s, t) })
    val al = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    fun rand(r: java.util.Random, n: Int) = buildString(n) { repeat(n) { append(al[r.nextInt(al.length)]) } }
    case("example 1", true, "BANC", "ADOBECODEBANC", "ABC")
    case("example 2", true, "", "a", "aa")
    case("identical", false, "a", "a", "a")
    case("single target", false, "b", "ab", "b")
    case("duplicates needed", false, "aa", "aa", "aa")
    case("order doesn't matter", false, "ba", "bba", "ab")
    case("case-sensitive", false, "A", "aA", "A")
    case("leftmost of equal length", false, null, "abcab", "ab")
    case("classic", false, null, "cabwefgewcwaefgcf", "cae")
    val r = java.util.Random(5); val big = rand(r, 100_000)
    case("|s|=1e5, |t|=3", false, null, big, big.substring(50_000, 50_003))
    case("|s|=1e5, |t|=60", false, null, big, rand(r, 60))
    case("|s|=1e5, |t|=1e5 (whole string)", false, big, big, big.reversed())
}
