fun canJump(a: IntArray): Boolean {
    var far = 0
    for (i in a.indices) { if (i > far) return false; far = maxOf(far, i + a[i]) }
    return true
}
