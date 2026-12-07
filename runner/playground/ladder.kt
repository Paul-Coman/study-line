fun main() {
    val all = __ALL__
    fun ref(b: String, e: String, words: Array<String>): Int { val dict = words.toHashSet(); if (e !in dict) return 0
        val q = java.util.ArrayDeque<String>(); q.add(b); val seen = hashSetOf(b); var steps = 1
        while (q.isNotEmpty()) { repeat(q.size) { val w = q.poll(); if (w == e) return steps; val c = w.toCharArray()
            for (i in c.indices) { val o = c[i]; for (ch in 'a'..'z') { if (ch == o) continue; c[i] = ch; val n = String(c); if (n in dict && seen.add(n)) q.add(n) }; c[i] = o } }; steps++ }
        return 0 }
    fun gen(n: Int, len: Int, seed: Long): Array<String> { val r = java.util.Random(seed); val s = LinkedHashSet<String>(); val c = CharArray(len) { 'a' }; s.add(String(c))
        while (s.size < n) { val i = r.nextInt(len); c[i] = 'a' + r.nextInt(6); s.add(String(c)) }; return s.toTypedArray() }
    fun case(name: String, vis: Boolean, exp: Int?, b: String, e: String, w: Array<String>) = slTest(name, vis, all, "begin=\"$b\", end=\"$e\", words=" + (if (w.size <= 6) w.joinToString(",", "[", "]") else "${w.size} words"), exp, { ref(b, e, w) }, { ladderLength(b, e, w.copyOf()) })
    case("example 1", true, 5, "hit", "cog", arrayOf("hot", "dot", "dog", "lot", "log", "cog"))
    case("example 2", true, 0, "hit", "cog", arrayOf("hot", "dot", "dog", "lot", "log"))
    case("one step", false, 2, "a", "c", arrayOf("a", "b", "c"))
    case("begin not in list", false, 3, "abc", "xbz", arrayOf("xbc", "xbz"))
    case("unreachable", false, 0, "aaa", "zzz", arrayOf("aab", "zzz"))
    val w = gen(20_000, 6, 3)
    case("20,000 words (pairwise comparison times out)", false, null, "aaaaaa", w[w.size - 1], w)
}
