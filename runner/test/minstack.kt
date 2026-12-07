class MinStack {
    private val values = ArrayDeque<Int>()
    private val mins = ArrayDeque<Int>()
    fun push(x: Int) { values.addLast(x); mins.addLast(if (mins.isEmpty()) x else minOf(x, mins.last())) }
    fun pop() { values.removeLast(); mins.removeLast() }
    fun top(): Int = values.last()
    fun getMin(): Int = mins.last()
}
