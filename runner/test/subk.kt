fun countSubarrays(a: IntArray, k: Int): Long {
    val seen = HashMap<Long, Int>().apply { put(0L, 1) }
    var prefix = 0L; var count = 0L
    for (x in a) {
        prefix += x
        count += seen.getOrDefault(prefix - k, 0)
        seen[prefix] = seen.getOrDefault(prefix, 0) + 1
    }
    return count
}
