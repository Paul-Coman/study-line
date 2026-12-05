fun minWindow(s: String, t: String): String {
    val need = IntArray(128); for (c in t) need[c.code]++
    var missing = t.length; var l = 0; var bestL = 0; var bestLen = Int.MAX_VALUE
    for (r in s.indices) {
        if (need[s[r].code]-- > 0) missing--
        while (missing == 0) {
            if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l }
            if (++need[s[l].code] > 0) missing++
            l++
        }
    }
    return if (bestLen == Int.MAX_VALUE) "" else s.substring(bestL, bestL + bestLen)
}
