fun main() {
    val all = __ALL__
    fun norm(g: List<List<String>>) = g.map { it.sorted().joinToString(",") }.sorted().joinToString(" | ")
    fun ref(w: Array<String>) = norm(w.groupBy { String(it.toCharArray().also { c -> c.sort() }) }.values.toList())
    fun case(name: String, vis: Boolean, w: Array<String>) = slTest(name, vis, all, "words=" + (if (w.size <= 12) w.joinToString(",", "[", "]") { "\"$it\"" } else "[… ${w.size} words]"), null, { ref(w) }, { norm(groupAnagrams(w.copyOf())) })
    fun rand(r: java.util.Random, n: Int, len: Int) = Array(n) { buildString { repeat(1 + r.nextInt(len)) { append('a' + r.nextInt(4)) } } }
    case("example 1", true, arrayOf("eat", "tea", "tan", "ate", "nat", "bat"))
    case("example 2", true, arrayOf(""))
    case("single", false, arrayOf("a"))
    case("duplicates stay", false, arrayOf("ab", "ba", "ab"))
    case("same letters, different counts", false, arrayOf("aab", "abb", "bab"))
    val r = java.util.Random(3)
    case("n=10^4, short words", false, rand(r, 10_000, 5))
    case("n=10^4, longer words", false, rand(r, 10_000, 30))
}
