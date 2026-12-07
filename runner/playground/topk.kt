fun main() {
    val all = __ALL__
    fun ref(a: IntArray, k: Int): String = a.toList().groupingBy { it }.eachCount().entries.sortedByDescending { it.value }.take(k).map { it.key }.sorted().toString()
    fun case(name: String, vis: Boolean, a: IntArray, k: Int) = slTest(name, vis, all, "a=" + slShow(a) + ", k=" + k, null, { ref(a, k) }, { topKFrequent(a.copyOf(), k).sorted().toString() })
    case("example 1", true, intArrayOf(1, 1, 1, 2, 2, 3), 2)
    case("example 2", true, intArrayOf(1), 1)
    case("negatives", false, intArrayOf(-1, -1, -2, -2, -2, 4), 2)
    case("k = number of distinct", false, intArrayOf(5, 6, 7, 5), 3)
    val r = java.util.Random(4)
    val big = IntArray(100_000) { i -> if (i < 40_000) 1 else if (i < 70_000) 2 else if (i < 90_000) 3 else 4 + (i % 9_000) }
    for (i in big.size - 1 downTo 1) { val j = r.nextInt(i + 1); val t = big[i]; big[i] = big[j]; big[j] = t }
    case("n=10^5, few heavy values", false, big, 3)
    val gen = ArrayList<Int>()
    for (d in 0 until 440) repeat(440 - d) { gen.add(d * 7919 - 500_000) }
    val g = gen.toIntArray(); for (i in g.size - 1 downTo 1) { val j = r.nextInt(i + 1); val t = g[i]; g[i] = g[j]; g[j] = t }
    case("n≈10^5, 440 distinct with distinct counts", false, g, 40)
}
