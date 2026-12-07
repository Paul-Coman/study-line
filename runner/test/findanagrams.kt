fun findAnagrams(s: String, p: String): List<Int> {
    val out = ArrayList<Int>(); val m = p.length
    if (m > s.length) return out
    val need = IntArray(26); for (c in p) need[c - 'a']++
    var diff = need.count { it > 0 }
    val have = IntArray(26)
    fun add(c: Char, d: Int) {
        val k = c - 'a'
        if (have[k] == need[k]) diff++
        have[k] += d
        if (have[k] == need[k]) diff--
    }
    for (i in s.indices) {
        add(s[i], 1)
        if (i >= m) add(s[i - m], -1)
        if (i >= m - 1 && diff == 0) out.add(i - m + 1)
    }
    return out
}
