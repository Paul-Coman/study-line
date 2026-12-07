fun main() {
    val all = __ALL__
    fun ref(ops: String): String { val st = ArrayDeque<IntArray>(); val out = ArrayList<Int>()
        for (op in ops.split(";")) { val p = op.trim().split(" "); when (p[0]) { "push" -> { val x = p[1].toInt(); st.addLast(intArrayOf(x, if (st.isEmpty()) x else minOf(x, st.last()[1]))) }; "pop" -> st.removeLast(); "top" -> out.add(st.last()[0]); else -> out.add(st.last()[1]) } }; return out.joinToString(",") }
    fun run(ops: String): String { val s = MinStack(); val out = ArrayList<Int>()
        for (op in ops.split(";")) { val p = op.trim().split(" "); when (p[0]) { "push" -> s.push(p[1].toInt()); "pop" -> s.pop(); "top" -> out.add(s.top()); else -> out.add(s.getMin()) } }; return out.joinToString(",") }
    fun case(name: String, vis: Boolean, ops: String) = slTest(name, vis, all, "ops=" + (if (ops.length > 60) ops.take(56) + "…" else ops), null, { ref(ops) }, { run(ops) })
    fun ops(r: java.util.Random, n: Int): String { val b = StringBuilder(); var size = 0
        for (i in 0 until n) { if (i > 0) b.append(';'); val k = if (size == 0) 0 else r.nextInt(4)
            when (k) { 0 -> { b.append("push ").append(r.nextInt(2_000_001) - 1_000_000); size++ }; 1 -> { b.append("pop"); size-- }; 2 -> b.append("top"); else -> b.append("getMin") } }; return b.toString() }
    case("example 1", true, "push -2;push 0;push -3;getMin;pop;top;getMin")
    case("duplicate minimums", true, "push 1;push 1;push 2;pop;pop;getMin")
    case("min returns after pop", false, "push 5;push 3;push 7;push 2;getMin;pop;getMin;pop;getMin;top")
    case("extremes", false, "push 2147483647;push -2147483648;getMin;pop;getMin;top")
    case("2·10^5 ops (getMin must be O(1))", false, ops(java.util.Random(4), 200_000))
    case("10^5 pushes then getMin+pop each", false, (0 until 100_000).joinToString(";") { "push ${100_000 - it}" } + ";getMin;pop".repeat(100_000))
}
