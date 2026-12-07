fun longestConsecutive(a: IntArray): Int {
    val set = a.toHashSet(); var best = 0
    for (x in set) if (x == Int.MIN_VALUE || (x - 1) !in set) {
        var len = 1
        while (x + len - 1 != Int.MAX_VALUE && (x + len) in set) len++
        best = maxOf(best, len)
    }
    return best
}
