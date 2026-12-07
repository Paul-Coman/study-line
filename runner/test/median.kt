class MedianFinder {
    private val low = java.util.PriorityQueue<Int>(compareByDescending { it })   // max-heap: smaller half
    private val high = java.util.PriorityQueue<Int>()                               // min-heap: larger half
    fun addNum(x: Int) {
        low.add(x); high.add(low.poll())
        if (high.size > low.size) low.add(high.poll())
    }
    fun findMedian(): Double = if (low.size > high.size) low.peek().toDouble() else (low.peek().toLong() + high.peek()) / 2.0
}
