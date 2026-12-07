fun ladderLength(begin: String, end: String, words: Array<String>): Int {
    val dict = words.toHashSet(); if (end !in dict) return 0
    val q = ArrayDeque(listOf(begin)); val seen = hashSetOf(begin); var steps = 1
    while (q.isNotEmpty()) {
        repeat(q.size) {
            val w = q.removeFirst(); if (w == end) return steps
            val c = w.toCharArray()
            for (i in c.indices) {
                val o = c[i]
                for (ch in 'a'..'z') { if (ch == o) continue; c[i] = ch; val n = String(c); if (n in dict && seen.add(n)) q.addLast(n) }
                c[i] = o
            }
        }
        steps++
    }
    return 0
}
