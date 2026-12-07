fun main() {
    val all = __ALL__
    fun norm(o: List<Int>): String { val r = o.joinToString(","); return if (r.length > 200) "hash ${r.hashCode()} (${o.size} results)" else r }
    fun ref(a0: IntArray, ops: String): String { val a = a0.copyOf(); val o = ArrayList<Int>()
        for (op in ops.split(";")) { val p = op.trim().split(" "); val i = p[1].toInt(); val v = p[2].toInt(); if (p[0] == "update") a[i] = v else { var s = 0L; for (k in i..v) s += a[k]; o.add(s.toInt()) } }
        return norm(o) }
    fun run(a: IntArray, ops: String): String { val na = NumArray(a.copyOf()); val o = ArrayList<Int>()
        for (op in ops.split(";")) { val p = op.trim().split(" "); if (p[0] == "update") na.update(p[1].toInt(), p[2].toInt()) else o.add(na.sumRange(p[1].toInt(), p[2].toInt())) }
        return norm(o) }
    fun gen(seed: Long, n: Int, q: Int): String { val r = java.util.Random(seed)
        return (0 until q).joinToString(";") { if (r.nextBoolean()) "update ${r.nextInt(n)} ${r.nextInt(2001) - 1000}" else { val l = r.nextInt(n); val h = r.nextInt(n); "sum ${minOf(l, h)} ${maxOf(l, h)}" } } }
    fun case(name: String, vis: Boolean, a: IntArray, ops: String, fast: Boolean = false) = slTest(name, vis, all, "a=" + slShow(a) + ", ops=" + (if (ops.length > 50) ops.take(46) + "…" else ops), null, { if (fast) "" else ref(a, ops) }, { run(a, ops) })
    case("example 1", true, intArrayOf(1, 3, 5), "sum 0 2;update 1 2;sum 0 2")
    case("single element", true, intArrayOf(-4), "sum 0 0;update 0 7;sum 0 0")
    case("update to same value", false, intArrayOf(2, 2, 2, 2), "update 2 2;sum 1 3;sum 0 0")
    case("negatives", false, intArrayOf(-1, -2, 3, 4, -5), "sum 0 4;update 4 5;sum 3 4;sum 0 1")
    val big = IntArray(100_000) { ((it * 7919L) % 2001).toInt() - 1000 }
    val ops = gen(5, 100_000, 100_000)
    slTest("n=1e5, 1e5 mixed ops (O(n) per op times out)", false, all, "n=100000, 100000 ops", null, {
        val a = big.copyOf(); val n = a.size; val t = LongArray(n + 1); for (i in 0 until n) { var j = i + 1; while (j <= n) { t[j] += a[i].toLong(); j += j and -j } }
        fun pre(i: Int): Long { var j = i; var s = 0L; while (j > 0) { s += t[j]; j -= j and -j }; return s }
        val o = ArrayList<Int>()
        for (op in ops.split(";")) { val p = op.split(" "); val i = p[1].toInt(); val v = p[2].toInt()
            if (p[0] == "update") { val d = (v - a[i]).toLong(); a[i] = v; var j = i + 1; while (j <= n) { t[j] += d; j += j and -j } } else o.add((pre(v + 1) - pre(i)).toInt()) }
        norm(o) }, { run(big, ops) })
}
