fun slNorm(o: List<List<Int>>, sortInner: Boolean): String { val rows = o.map { (if (sortInner) it.sorted() else it).toString() }.sorted(); val s = rows.joinToString("|"); return if (s.length > 300) "${rows.size} lists, hash ${s.hashCode()}" else s }
fun main() {
    val all = __ALL__
    fun ref(a: IntArray): List<List<Int>> { val out = ArrayList<List<Int>>(); val cur = ArrayList<Int>(); val used = BooleanArray(a.size)
        fun go() { if (cur.size == a.size) { out.add(ArrayList(cur)); return }; for (i in a.indices) if (!used[i]) { used[i] = true; cur.add(a[i]); go(); cur.removeAt(cur.size - 1); used[i] = false } }
        go(); return out }
    fun case(name: String, vis: Boolean, a: IntArray) = slTest(name, vis, all, "a=" + slShow(a), null, { slNorm(ref(a), false) }, { slNorm(permute(a.copyOf()), false) })
    case("example 1", true, intArrayOf(1, 2, 3))
    case("example 2", true, intArrayOf(0, 1))
    case("single", false, intArrayOf(1))
    case("n=8 (40,320 permutations)", false, intArrayOf(5, -2, 9, 0, 7, 3, -8, 1))
}
