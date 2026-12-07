fun main() {
    val all = __ALL__
    fun ref(s: String): String { val b = StringBuilder(); var i = 0; while (i < s.length) { var j = i; while (j < s.length && s[j] == s[i]) j++; b.append(s[i]).append(j - i); i = j }; return if (b.length < s.length) b.toString() else s }
    fun case(name: String, vis: Boolean, exp: String?, s: String) = slTest(name, vis, all, "s=" + slShow(s), exp, { ref(s) }, { compress(s) })
    case("example 1", true, "a2b1c5a3", "aabcccccaaa")
    case("example 2", true, "abc", "abc")
    case("empty", false, "", "")
    case("equal length keeps original", false, "aabb", "aabb")
    case("counts above 9", false, "a12", "aaaaaaaaaaaa")
    case("case-sensitive", false, "aAaA", "aAaA")
    val r = java.util.Random(1)
    val big = StringBuilder(); while (big.length < 200_000) { val c = 'a' + r.nextInt(3); repeat(1 + r.nextInt(20)) { big.append(c) } }
    case("|s|=2e5 (string building must be linear)", false, null, big.toString())
    case("|s|=2e5, nothing repeats", false, null, buildString { repeat(200_000) { append(if (it % 2 == 0) 'x' else 'y') } })
}
