fun minMeetingRooms(iv: Array<IntArray>): Int {
    val sorted = iv.sortedBy { it[0] }
    val ends = java.util.PriorityQueue<Int>()
    for (m in sorted) {
        if (ends.isNotEmpty() && ends.peek() <= m[0]) ends.poll()
        ends.add(m[1])
    }
    return ends.size
}
