fun main() {
    val all = __ALL__
    fun norm(a: Array<IntArray>): String { val s = a.sortedBy { it[0] }.joinToString(",", "[", "]") { it.contentToString() }; return if (s.length > 200) "${s.hashCode()}:${a.size}" else s }
    fun ref(a: Array<IntArray>): String { val s = a.map { it.copyOf() }.sortedBy { it[0] }; val out = ArrayList<IntArray>(); for (v in s) { val l = out.lastOrNull(); if (l != null && l[1] >= v[0]) l[1] = maxOf(l[1], v[1]) else out.add(v) }; return norm(out.toTypedArray()) }
    fun show(a: Array<IntArray>) = if (a.size <= 6) a.joinToString(",", "[", "]") { it.contentToString() } else "${a.size} intervals"
    fun case(name: String, vis: Boolean, a: Array<IntArray>) = slTest(name, vis, all, "iv=" + show(a), null, { ref(a) }, { norm(merge(Array(a.size) { a[it].copyOf() })) })
    case("example 1", true, arrayOf(intArrayOf(1, 3), intArrayOf(2, 6), intArrayOf(8, 10), intArrayOf(15, 18)))
    case("example 2 (touching merges)", true, arrayOf(intArrayOf(1, 4), intArrayOf(4, 5)))
    case("unsorted input", false, arrayOf(intArrayOf(8, 10), intArrayOf(1, 3), intArrayOf(2, 6)))
    case("one contains another", false, arrayOf(intArrayOf(1, 10), intArrayOf(2, 3), intArrayOf(4, 5)))
    case("single", false, arrayOf(intArrayOf(0, 0)))
    val r = java.util.Random(2); val n = 100_000
    case("n=10^5 random", false, Array(n) { val s = r.nextInt(10_000_000); intArrayOf(s, s + r.nextInt(100)) })
    val chain = Array(n) { intArrayOf(it, it + 1) }; for (i in n - 1 downTo 1) { val j = r.nextInt(i + 1); val t = chain[i]; chain[i] = chain[j]; chain[j] = t }
    case("n=10^5 shuffled chain (merges into one)", false, chain)
}
