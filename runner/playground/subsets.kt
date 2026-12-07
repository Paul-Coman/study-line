fun slNorm(o: List<List<Int>>, sortInner: Boolean): String { val rows = o.map { (if (sortInner) it.sorted() else it).toString() }.sorted(); val s = rows.joinToString("|"); return if (s.length > 300) "${rows.size} lists, hash ${s.hashCode()}" else s }
fun main() {
    val all = __ALL__
    fun ref(a: IntArray): List<List<Int>> = (0 until (1 shl a.size)).map { m -> a.indices.filter { ((m shr it) and 1) == 1 }.map { a[it] } }
    fun case(name: String, vis: Boolean, a: IntArray) = slTest(name, vis, all, "a=" + slShow(a), null, { slNorm(ref(a), true) }, { slNorm(subsets(a.copyOf()), true) })
    case("example 1", true, intArrayOf(1, 2, 3))
    case("example 2", true, intArrayOf(0))
    case("negatives", false, intArrayOf(-1, 5))
    case("n=16 (65,536 subsets)", false, IntArray(16) { it * 3 - 20 })
}
