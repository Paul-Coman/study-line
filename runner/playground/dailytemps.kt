fun main() {
    val all = __ALL__
    fun ref(t: IntArray): String { val r = IntArray(t.size); val st = ArrayDeque<Int>(); for (i in t.indices) { while (st.isNotEmpty() && t[st.last()] < t[i]) { val j = st.removeLast(); r[j] = i - j }; st.addLast(i) }; return r.contentToString() }
    fun case(name: String, vis: Boolean, t: IntArray) = slTest(name, vis, all, "t=" + slShow(t), null, { ref(t) }, { dailyTemperatures(t.copyOf()).contentToString() })
    case("example 1", true, intArrayOf(73, 74, 75, 71, 69, 72, 76, 73))
    case("example 2", true, intArrayOf(30, 40, 50, 60))
    case("example 3", true, intArrayOf(60, 50, 40))
    case("equal is not warmer", false, intArrayOf(50, 50, 50))
    case("single day", false, intArrayOf(42))
    val n = 100_000
    case("n=1e5, cooling, then one hot day (O(n²) trap)", false, IntArray(n) { if (it == n - 1) 101 else 100 - (it.toLong() * 70 / n).toInt() })
    val r = java.util.Random(6)
    case("n=1e5, random", false, IntArray(n) { 30 + r.nextInt(71) })
}
