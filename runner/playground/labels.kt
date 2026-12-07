fun main() {
    val all = __ALL__
    fun norm(l: List<Int>): String { val s = l.toString(); return if (s.length > 200) "${l.size} parts, hash ${s.hashCode()}" else s }
    fun ref(s: String): List<Int> { val last = IntArray(26); for (i in s.indices) last[s[i] - 'a'] = i; val o = ArrayList<Int>(); var st = 0; var e = 0
        for (i in s.indices) { e = maxOf(e, last[s[i] - 'a']); if (i == e) { o.add(e - st + 1); st = i + 1 } }; return o }
    fun case(name: String, vis: Boolean, s: String) = slTest(name, vis, all, "s=" + slShow(s), null, { norm(ref(s)) }, { norm(partitionLabels(s)) })
    case("example 1", true, "ababcbacadefegdehijhklij")
    case("example 2", true, "eccbbbbdec")
    case("all distinct", false, "abc")
    case("one letter", false, "a")
    case("|s|=5e5 blocks", false, String(CharArray(500_000) { 'a' + (it / 20_000) % 26 }))
    case("|s|=5e5 interleaved (one part)", false, String(CharArray(500_000) { 'a' + ((it * 7L) % 26).toInt() }))
}
