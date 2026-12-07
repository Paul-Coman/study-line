fun main() {
    val all = __ALL__
    fun ref(cap: Int, ops: String): String { val m = object : LinkedHashMap<Int, Int>(16, 0.75f, true) { override fun removeEldestEntry(e: MutableMap.MutableEntry<Int, Int>?) = size > cap }; val out = ArrayList<Int>()
        for (op in ops.split(";")) { val p = op.trim().split(" "); if (p[0] == "get") out.add(m[p[1].toInt()] ?: -1) else m[p[1].toInt()] = p[2].toInt() }; return out.joinToString(",") }
    fun run(cap: Int, ops: String): String { val c = LRUCache(cap); val out = ArrayList<Int>()
        for (op in ops.split(";")) { val p = op.trim().split(" "); if (p[0] == "get") out.add(c.get(p[1].toInt())) else c.put(p[1].toInt(), p[2].toInt()) }; return out.joinToString(",") }
    fun case(name: String, vis: Boolean, cap: Int, ops: String) = slTest(name, vis, all, "capacity=$cap, ops=" + (if (ops.length > 60) ops.take(56) + "…" else ops), null, { ref(cap, ops) }, { run(cap, ops) })
    fun ops(r: java.util.Random, n: Int, keys: Int) = (0 until n).joinToString(";") { val k = r.nextInt(keys); if (r.nextDouble() < 0.5) "get $k" else "put $k ${r.nextInt(1000)}" }
    case("example 1", true, 2, "put 1 1;put 2 2;get 1;put 3 3;get 2;put 4 4;get 1;get 3;get 4")
    case("update refreshes recency", true, 2, "put 1 1;put 2 2;put 1 10;put 3 3;get 1;get 2;get 3")
    case("capacity 1", false, 1, "put 1 1;put 2 2;get 1;get 2;put 2 5;get 2")
    case("get refreshes recency", false, 2, "put 1 1;put 2 2;get 1;put 3 3;get 1;get 2;get 3")
    case("missing keys", false, 3, "get 5;put 5 1;get 5;get 6")
    val r = java.util.Random(8)
    case("2·10^5 ops, capacity 1000 (O(1) per op needed)", false, 1000, ops(r, 200_000, 3000))
    case("2·10^5 ops, capacity 3", false, 3, ops(r, 200_000, 10))
}
