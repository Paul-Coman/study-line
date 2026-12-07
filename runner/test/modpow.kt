fun modPow(x: Long, n: Long, m: Long): Long {
    if (m == 1L) return 0
    var base = ((x % m) + m) % m; var e = n; var r = 1L
    while (e > 0) {
        if (e and 1L == 1L) r = r * base % m
        base = base * base % m
        e = e shr 1
    }
    return r
}
