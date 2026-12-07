fun merge(iv: Array<IntArray>): Array<IntArray> {
    val sorted = iv.sortedBy { it[0] }
    val out = ArrayList<IntArray>()
    for (cur in sorted) {
        val last = out.lastOrNull()
        if (last != null && last[1] >= cur[0]) last[1] = maxOf(last[1], cur[1]) else out.add(cur.copyOf())
    }
    return out.toTypedArray()
}
