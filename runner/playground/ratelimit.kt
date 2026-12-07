fun main() {
    val all = __ALL__
    fun norm(o: List<Boolean>): String { val r = o.joinToString(","); return if (r.length > 200) "hash ${r.hashCode()} (${o.size} results)" else r }
    fun ref(limit: Int, w: Int, ops: String): String { val q = java.util.ArrayDeque<Int>(); val o = ArrayList<Boolean>()
        for (op in ops.split(";")) { val t = op.trim().split(" ")[1].toInt(); while (q.isNotEmpty() && q.peekFirst() <= t - w) q.pollFirst(); val ok = q.size < limit; if (ok) q.addLast(t); o.add(ok) }
        return norm(o) }
    fun run(limit: Int, w: Int, ops: String): String { val r = RateLimiter(limit, w); return norm(ops.split(";").map { r.allow(it.trim().split(" ")[1].toInt()) }) }
    fun gen(seed: Long, n: Int): String { val r = java.util.Random(seed); var t = 0; return (0 until n).joinToString(";") { t += r.nextInt(5); "allow $t" } }
    fun case(name: String, vis: Boolean, limit: Int, w: Int, ops: String) = slTest(name, vis, all, "limit=$limit, window=$w, ops=" + (if (ops.length > 50) ops.take(46) + "…" else ops), null, { ref(limit, w, ops) }, { run(limit, w, ops) })
    case("example 1", true, 3, 1000, "allow 0;allow 100;allow 200;allow 300;allow 1000")
    case("window boundary is exclusive of the old edge", true, 1, 10, "allow 5;allow 14;allow 15;allow 15")
    case("same timestamp burst", false, 2, 100, "allow 7;allow 7;allow 7;allow 106;allow 107")
    case("rejected calls don't count", false, 2, 10, "allow 0;allow 1;allow 2;allow 3;allow 9;allow 10;allow 11")
    case("limit 1", false, 1, 1, "allow 0;allow 0;allow 1;allow 1;allow 2")
    case("10^5 calls, limit 1000 (O(n·limit) times out)", false, 1000, 2000, gen(4, 100_000))
}
