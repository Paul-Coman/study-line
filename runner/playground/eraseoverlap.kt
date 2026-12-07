fun main() {
    val all = __ALL__
    fun ref(iv: Array<IntArray>): Int { val s = iv.sortedBy { it[1] }; var k = 0; var e = Long.MIN_VALUE; for (v in s) if (v[0] >= e) { k++; e = v[1].toLong() }; return iv.size - k }
    fun gen(n: Int, seed: Int): Array<IntArray> { var s = seed.toLong(); return Array(n) { s = (s * 1103515245L + 12345) and 0x7fffffffL; val st = (s % 1_000_000).toInt(); s = (s * 1103515245L + 12345) and 0x7fffffffL; intArrayOf(st, st + 1 + (s % 50).toInt()) } }
    fun show(a: Array<IntArray>) = if (a.size <= 6) a.joinToString(",", "[", "]") { it.contentToString() } else "${a.size} intervals"
    fun case(name: String, vis: Boolean, exp: Int?, a: Array<IntArray>) = slTest(name, vis, all, "iv=" + show(a), exp, { ref(a) }, { eraseOverlapIntervals(Array(a.size) { a[it].copyOf() }) })
    case("example 1", true, 1, arrayOf(intArrayOf(1, 2), intArrayOf(2, 3), intArrayOf(3, 4), intArrayOf(1, 3)))
    case("example 2", true, 2, arrayOf(intArrayOf(1, 2), intArrayOf(1, 2), intArrayOf(1, 2)))
    case("touching is fine", false, 0, arrayOf(intArrayOf(1, 2), intArrayOf(2, 3)))
    case("one long blocks many", false, 2, arrayOf(intArrayOf(1, 100), intArrayOf(11, 22), intArrayOf(1, 11), intArrayOf(2, 12)))
    case("negative coordinates", false, 2, arrayOf(intArrayOf(-5, -1), intArrayOf(-3, 0), intArrayOf(-2, 4), intArrayOf(0, 3)))
    case("n=1e5 random", false, null, gen(100_000, 7))
}
