fun topKFrequent(a: IntArray, k: Int): IntArray {
    val count = HashMap<Int, Int>(); for (x in a) count[x] = (count[x] ?: 0) + 1
    val heap = java.util.PriorityQueue<Map.Entry<Int, Int>>(compareBy { it.value })   // min-heap by count
    for (e in count.entries) { heap.add(e); if (heap.size > k) heap.poll() }
    return IntArray(heap.size) { heap.poll().key }
}
