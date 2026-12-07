fun maxSlidingWindow(a: IntArray, k: Int): IntArray {
    val out = IntArray(a.size - k + 1); val dq = ArrayDeque<Int>()   // indexes, values decreasing
    for (i in a.indices) {
        if (dq.isNotEmpty() && dq.first() <= i - k) dq.removeFirst()
        while (dq.isNotEmpty() && a[dq.last()] <= a[i]) dq.removeLast()
        dq.addLast(i)
        if (i >= k - 1) out[i - k + 1] = a[dq.first()]
    }
    return out
}
