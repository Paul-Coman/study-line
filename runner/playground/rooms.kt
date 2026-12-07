fun main() {
    val all = __ALL__
    fun ref(a: Array<IntArray>): Int { val s = a.map { it[0] }.sorted(); val e = a.map { it[1] }.sorted(); var rooms = 0; var best = 0; var j = 0
        for (x in s) { while (j < e.size && e[j] <= x) { j++; rooms-- }; rooms++; best = maxOf(best, rooms) }; return best }
    fun show(a: Array<IntArray>) = if (a.size <= 6) a.joinToString(",", "[", "]") { it.contentToString() } else "${a.size} meetings"
    fun case(name: String, vis: Boolean, exp: Int?, a: Array<IntArray>) = slTest(name, vis, all, "iv=" + show(a), exp, { ref(a) }, { minMeetingRooms(Array(a.size) { a[it].copyOf() }) })
    case("example 1", true, 2, arrayOf(intArrayOf(0, 30), intArrayOf(5, 10), intArrayOf(15, 20)))
    case("example 2", true, 1, arrayOf(intArrayOf(7, 10), intArrayOf(2, 4)))
    case("back to back needs one room", false, 1, arrayOf(intArrayOf(1, 5), intArrayOf(5, 10), intArrayOf(10, 15)))
    case("all overlap", false, 4, arrayOf(intArrayOf(1, 10), intArrayOf(2, 9), intArrayOf(3, 8), intArrayOf(4, 7)))
    case("single", false, 1, arrayOf(intArrayOf(0, 1)))
    val r = java.util.Random(5); val n = 100_000
    case("n=10^5 random", false, null, Array(n) { val s = r.nextInt(1_000_000); intArrayOf(s, s + 1 + r.nextInt(5_000)) })
    case("n=10^5 identical (O(n²) trap)", false, n, Array(n) { intArrayOf(0, 1_000_000_000) })
}
