fun main() {
    val all = __ALL__
    fun norm(o: List<Boolean>): String { val r = o.joinToString(","); return if (r.length > 200) "hash ${r.hashCode()} (${o.size} results)" else r }
    fun ref(ops: String): String { val byLen = HashMap<Int, ArrayList<String>>(); val seen = HashSet<String>(); val o = ArrayList<Boolean>()
        for (op in ops.split(";")) { val p = op.trim().split(" "); val w = p[1]
            if (p[0] == "add") { if (seen.add(w)) byLen.getOrPut(w.length) { ArrayList() }.add(w); continue }
            o.add(if ('.' !in w) w in seen else (byLen[w.length] ?: emptyList<String>()).any { c -> w.indices.all { w[it] == '.' || w[it] == c[it] } }) }
        return norm(o) }
    fun run(ops: String): String { val d = WordDictionary(); val o = ArrayList<Boolean>()
        for (op in ops.split(";")) { val p = op.trim().split(" "); if (p[0] == "add") d.addWord(p[1]) else o.add(d.search(p[1])) }
        return norm(o) }
    fun gen(seed: Long, n: Int): String { val r = java.util.Random(seed)
        return (0 until n).joinToString(";") { val add = r.nextInt(3) == 0; val len = 3 + r.nextInt(6); val w = StringBuilder(); repeat(len) { val c = r.nextInt(if (add) 5 else 7); w.append(if (c >= 5) '.' else 'a' + c) }; (if (add) "add " else "search ") + w } }
    fun case(name: String, vis: Boolean, ops: String) = slTest(name, vis, all, "ops=" + (if (ops.length > 60) ops.take(56) + "…" else ops), null, { ref(ops) }, { run(ops) })
    case("example 1", true, "add bad;add dad;add mad;search pad;search bad;search .ad;search b..")
    case("dots must match a letter", true, "add a;search ..;search .")
    case("empty dictionary", false, "search a;search .")
    case("different lengths", false, "add ab;add abc;search a.;search a..;search ...;search ....")
    case("all dots", false, "add xyz;add abcd;search ...;search ....;search .....")
    case("10^5 random ops (trie needed)", false, gen(21, 100_000))
}
