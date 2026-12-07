fun eraseOverlapIntervals(iv: Array<IntArray>): Int {
    val s = iv.sortedBy { it[1] }
    var keep = 0; var end = Long.MIN_VALUE
    for (v in s) if (v[0] >= end) { keep++; end = v[1].toLong() }
    return iv.size - keep
}
