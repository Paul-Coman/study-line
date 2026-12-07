fun main() {
    val all = __ALL__
    fun norm(o: List<String>): String { val r = o.joinToString(","); return if (r.length > 200) "hash ${r.hashCode()} (${o.size} results)" else r }
    fun ref(rep: Int, ops: String): String { val ring = java.util.TreeMap<Int, java.util.TreeSet<String>>(); val o = ArrayList<String>()
        for (op in ops.split(";")) { val p = op.trim().split(" "); val x = p[1]
            when (p[0]) { "add" -> for (i in 0 until rep) ring.getOrPut("$x#$i".hashCode()) { java.util.TreeSet() }.add(x)
                "remove" -> for (i in 0 until rep) { val h = "$x#$i".hashCode(); val s = ring[h] ?: continue; s.remove(x); if (s.isEmpty()) ring.remove(h) }
                else -> o.add(if (ring.isEmpty()) "none" else (ring.ceilingEntry(x.hashCode()) ?: ring.firstEntry()).value.first()) } }
        return norm(o) }
    fun run(rep: Int, ops: String): String { val r = HashRing(rep); val o = ArrayList<String>()
        for (op in ops.split(";")) { val p = op.trim().split(" "); when (p[0]) { "add" -> r.addNode(p[1]); "remove" -> r.removeNode(p[1]); else -> o.add(r.nodeFor(p[1])) } }
        return norm(o) }
    fun gen(seed: Long, n: Int): String { val r = java.util.Random(seed); val live = LinkedHashSet<String>(); var next = 0; val b = ArrayList<String>()
        repeat(n) { val k = r.nextInt(100)
            if (k < 3 || live.isEmpty()) { val id = "node" + (next++); live.add(id); b.add("add $id") }
            else if (k < 5 && live.size > 1) { val id = live.first(); live.remove(id); b.add("remove $id") }
            else b.add("get user" + r.nextInt(1_000_000)) }
        return b.joinToString(";") }
    fun case(name: String, vis: Boolean, rep: Int, ops: String) = slTest(name, vis, all, "replicas=$rep, ops=" + (if (ops.length > 50) ops.take(46) + "…" else ops), null, { ref(rep, ops) }, { run(rep, ops) })
    case("example 1", true, 3, "add A;add B;get alice;remove A;get alice")
    case("empty ring", true, 2, "get x;add A;remove A;get x")
    case("single node owns everything", false, 5, "add solo;get a;get b;get zzz;get 42")
    case("removing a node only moves its keys", false, 4, "add A;add B;add C;get k1;get k2;get k3;get k4;get k5;remove B;get k1;get k2;get k3;get k4;get k5")
    case("re-adding restores ownership", false, 3, "add A;add B;get key;remove B;get key;add B;get key")
    case("10^5 ops, 100 virtual nodes each (O(log n) lookups)", false, 100, gen(9, 100_000))
}
