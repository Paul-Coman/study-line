fun canFinish(n: Int, prereq: Array<IntArray>): Boolean {
    val g = Array(n) { ArrayList<Int>() }; val indeg = IntArray(n)
    for ((course, pre) in prereq) { g[pre].add(course); indeg[course]++ }
    val q = ArrayDeque<Int>(); for (i in 0 until n) if (indeg[i] == 0) q.addLast(i)
    var done = 0
    while (q.isNotEmpty()) { val v = q.removeFirst(); done++; for (w in g[v]) if (--indeg[w] == 0) q.addLast(w) }
    return done == n
}
