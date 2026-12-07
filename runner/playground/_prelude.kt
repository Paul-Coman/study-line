fun slShow(x: Any?): String {
    val s = when (x) { is IntArray -> x.joinToString(",", "[", "]"); is String -> "\"" + x + "\""; else -> x.toString() }
    if (s.length <= 70) return s
    val n = when (x) { is IntArray -> " (n=${x.size})"; is String -> " (length ${x.length})"; else -> "" }
    return s.take(64) + "…" + n
}
fun slTest(name: String, vis: Boolean, all: Boolean, input: String, exp: Any?, ref: () -> Any, run: () -> Any) {
    if (!vis && !all) return
    val e = exp ?: ref()
    var st = "pass"; var got = ""; var err = ""
    val t0 = System.nanoTime()
    try { val g = run(); got = slShow(g); if (g != e) st = "fail" } catch (x: Throwable) { st = "error"; err = x.toString().take(200) }
    val ms = (System.nanoTime() - t0) / 1_000_000
    println(listOf("@@T", name, vis, st, ms, input, slShow(e), got, err).joinToString("\t") { it.toString().replace('\t', ' ').replace('\n', ' ') })
}
