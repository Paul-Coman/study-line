fun main() {
    val all = __ALL__
    fun norm(r: IntArray): String { val s = r.joinToString(","); return if (s.length > 200) "hash ${s.hashCode()} (size ${r.size})" else s }
    fun ref(a: IntArray, k: Int): String { val r = IntArray(a.size - k + 1); val d = java.util.ArrayDeque<Int>()
        for (i in a.indices) { while (d.isNotEmpty() && d.peekFirst() <= i - k) d.pollFirst(); while (d.isNotEmpty() && a[d.peekLast()] <= a[i]) d.pollLast(); d.addLast(i); if (i >= k - 1) r[i - k + 1] = a[d.peekFirst()] }
        return norm(r) }
    fun case(name: String, vis: Boolean, a: IntArray, k: Int) = slTest(name, vis, all, "a=" + slShow(a) + ", k=$k", null, { ref(a, k) }, { norm(maxSlidingWindow(a.copyOf(), k)) })
    case("example 1", true, intArrayOf(1, 3, -1, -3, 5, 3, 6, 7), 3)
    case("example 2", true, intArrayOf(1), 1)
    case("k = n", false, intArrayOf(4, -2, 9, 1), 4)
    case("decreasing", false, intArrayOf(9, 8, 7, 6, 5, 4), 2)
    case("duplicates", false, intArrayOf(2, 2, 2, 1, 2), 3)
    case("n=2·10^5, k=50,000 (O(n·k) times out)", false, IntArray(200_000) { ((it * 2654435761L) % 20001).toInt() - 10000 }, 50_000)
    case("n=2·10^5 decreasing, k=1,000", false, IntArray(200_000) { 200_000 - it }, 1000)
}
