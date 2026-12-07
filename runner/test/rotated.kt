fun search(a: IntArray, target: Int): Int {
    var lo = 0; var hi = a.size - 1
    while (lo <= hi) {
        val m = lo + (hi - lo) / 2
        if (a[m] == target) return m
        if (a[lo] <= a[m]) { if (target >= a[lo] && target < a[m]) hi = m - 1 else lo = m + 1 }
        else { if (target > a[m] && target <= a[hi]) lo = m + 1 else hi = m - 1 }
    }
    return -1
}
