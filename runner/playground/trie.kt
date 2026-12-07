fun main() {
    val all = __ALL__
    fun ref(ops: String): String { val s = java.util.TreeSet<String>(); val o = ArrayList<Boolean>()
        for (op in ops.split(";")) { val p = op.trim().split(" "); when (p[0]) { "insert" -> s.add(p[1]); "search" -> o.add(p[1] in s); else -> { val c = s.ceiling(p[1]); o.add(c != null && c.startsWith(p[1])) } } }
        val r = o.joinToString(","); return if (r.length > 200) "hash ${r.hashCode()} (${o.size} results)" else r }
    fun run(ops: String): String { val t = Trie(); val o = ArrayList<Boolean>()
        for (op in ops.split(";")) { val p = op.trim().split(" "); when (p[0]) { "insert" -> t.insert(p[1]); "search" -> o.add(t.search(p[1])); else -> o.add(t.startsWith(p[1])) } }
        val r = o.joinToString(","); return if (r.length > 200) "hash ${r.hashCode()} (${o.size} results)" else r }
    fun gen(seed: Long, n: Int): String { val r = java.util.Random(seed); val op = arrayOf("insert", "search", "startsWith")
        return (0 until n).joinToString(";") { val k = r.nextInt(3); val len = 1 + r.nextInt(8); val w = StringBuilder(); repeat(len) { w.append('a' + r.nextInt(4)) }; op[k] + " " + w } }
    fun case(name: String, vis: Boolean, ops: String) = slTest(name, vis, all, "ops=" + (if (ops.length > 60) ops.take(56) + "…" else ops), null, { ref(ops) }, { run(ops) })
    case("example 1", true, "insert apple;search apple;search app;startsWith app;insert app;search app")
    case("prefix is not a word", true, "insert hello;search hell;startsWith hell")
    case("empty trie", false, "search a;startsWith a")
    case("word is its own prefix", false, "insert abc;startsWith abc;search abc;startsWith abcd")
    case("shared branches", false, "insert car;insert cart;insert care;search car;search ca;startsWith carte;startsWith care;search cart")
    case("2·10^5 random ops (O(length) per op)", false, gen(12, 200_000))
}
