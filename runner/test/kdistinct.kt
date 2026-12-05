fun longestAtMostK(s: String, k: Int): Int {
    val cnt = IntArray(26); var l = 0; var distinct = 0; var best = 0
    for (r in s.indices) {
        if (cnt[s[r] - 'a']++ == 0) distinct++
        while (distinct > k) { if (--cnt[s[l] - 'a'] == 0) distinct--; l++ }
        best = maxOf(best, r - l + 1)
    }
    return best
}
