fun rob(a: IntArray): Int {
    var take = 0; var skip = 0
    for (v in a) { val t = skip + v; skip = maxOf(skip, take); take = t }
    return maxOf(take, skip)
}
