fun slNorm(o: List<List<Int>>, sortInner: Boolean): String { val rows = o.map { (if (sortInner) it.sorted() else it).toString() }.sorted(); val s = rows.joinToString("|"); return if (s.length > 300) "${rows.size} lists, hash ${s.hashCode()}" else s }
fun main() {
    val all = __ALL__
    fun ref(c: IntArray, t: Int): List<List<Int>> { val s = c.sorted(); val out = ArrayList<List<Int>>(); val cur = ArrayList<Int>()
        fun go(st: Int, left: Int) { if (left == 0) { out.add(ArrayList(cur)); return }; for (i in st until s.size) { if (s[i] > left) break; cur.add(s[i]); go(i, left - s[i]); cur.removeAt(cur.size - 1) } }
        go(0, t); return out }
    fun case(name: String, vis: Boolean, c: IntArray, t: Int) = slTest(name, vis, all, "c=" + slShow(c) + ", target=$t", null, { slNorm(ref(c, t), true) }, { slNorm(combinationSum(c.copyOf(), t), true) })
    case("example 1", true, intArrayOf(2, 3, 6, 7), 7)
    case("example 2", true, intArrayOf(2, 3, 5), 8)
    case("impossible", false, intArrayOf(2), 1)
    case("unsorted candidates", false, intArrayOf(8, 4, 2), 8)
    case("many combinations", false, intArrayOf(2, 3, 5, 7, 11, 13), 60)
    case("pruning needed", false, intArrayOf(3, 5, 7, 9, 11, 13, 15, 17, 19), 80)
}
