fun canPartition(a: IntArray): Boolean {
    val s = a.sum(); if (s % 2 == 1) return false
    val d = BooleanArray(s / 2 + 1); d[0] = true
    for (v in a) for (t in s / 2 downTo v) if (d[t - v]) d[t] = true
    return d[s / 2]
}
