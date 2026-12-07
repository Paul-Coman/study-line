fun main() {
    val all = __ALL__
    fun ref(ops: String): String {
        val lo = java.util.PriorityQueue<Int>(compareByDescending { it }); val hi = java.util.PriorityQueue<Int>(); val out = ArrayList<String>()
        for (op in ops.split(";")) { val p = op.trim().split(" ")
            if (p[0] == "add") { lo.add(p[1].toInt()); hi.add(lo.poll()); if (hi.size > lo.size) lo.add(hi.poll()) }
            else out.add((if (lo.size > hi.size) lo.peek().toDouble() else (lo.peek().toLong() + hi.peek()) / 2.0).toString()) }
        return out.joinToString(",")
    }
    fun run(ops: String): String { val m = MedianFinder(); val out = ArrayList<String>()
        for (op in ops.split(";")) { val p = op.trim().split(" "); if (p[0] == "add") m.addNum(p[1].toInt()) else out.add(m.findMedian().toString()) }
        return out.joinToString(",") }
    fun case(name: String, vis: Boolean, ops: String) = slTest(name, vis, all, "ops=" + (if (ops.length > 60) ops.take(56) + "…" else ops), null, { ref(ops) }, { run(ops) })
    case("example 1", true, "add 1;add 2;median;add 3;median")
    case("negatives", true, "add -5;median;add -1;median;add -3;median")
    case("duplicates", false, "add 2;add 2;add 2;median;add 1;median")
    case("extremes (sum overflows Int)", false, "add 2147483647;add 2147483647;median;add -2147483648;median")
    val r = java.util.Random(6)
    val b = StringBuilder(); for (i in 0 until 100_000) { if (i > 0) b.append(';'); b.append("add ").append(r.nextInt(2_000_000_001) - 1_000_000_000); if (i % 10 == 9) b.append(";median") }
    case("10^5 adds, median every 10 (O(n) per add is too slow)", false, b.toString())
    case("10^5 increasing adds, median after each", false, (0 until 100_000).joinToString(";") { "add $it;median" })
}
