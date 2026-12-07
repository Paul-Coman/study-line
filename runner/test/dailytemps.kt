fun dailyTemperatures(t: IntArray): IntArray {
    val res = IntArray(t.size); val st = ArrayDeque<Int>()
    for (i in t.indices) {
        while (st.isNotEmpty() && t[st.last()] < t[i]) { val j = st.removeLast(); res[j] = i - j }
        st.addLast(i)
    }
    return res
}
