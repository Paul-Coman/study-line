fun largestRectangle(h: IntArray): Long {
    val st = ArrayDeque<Int>(); var best = 0L
    for (i in 0..h.size) {
        val cur = if (i == h.size) 0 else h[i]
        while (st.isNotEmpty() && h[st.last()] >= cur) {
            val height = h[st.removeLast()].toLong()
            val left = if (st.isEmpty()) -1 else st.last()
            best = maxOf(best, height * (i - left - 1))
        }
        st.addLast(i)
    }
    return best
}
