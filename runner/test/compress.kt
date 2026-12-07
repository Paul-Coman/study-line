fun compress(s: String): String {
    val sb = StringBuilder(); var i = 0
    while (i < s.length) {
        var j = i
        while (j < s.length && s[j] == s[i]) j++
        sb.append(s[i]).append(j - i); i = j
    }
    return if (sb.length < s.length) sb.toString() else s
}
