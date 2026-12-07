class LRUCache(private val capacity: Int) {
    private class Node(val key: Int, var value: Int) { var prev: Node? = null; var next: Node? = null }
    private val map = HashMap<Int, Node>()
    private val head = Node(0, 0); private val tail = Node(0, 0)
    init { head.next = tail; tail.prev = head }
    private fun unlink(n: Node) { n.prev!!.next = n.next; n.next!!.prev = n.prev }
    private fun pushFront(n: Node) { n.next = head.next; n.prev = head; head.next!!.prev = n; head.next = n }
    fun get(key: Int): Int { val n = map[key] ?: return -1; unlink(n); pushFront(n); return n.value }
    fun put(key: Int, value: Int) {
        val n = map[key]
        if (n != null) { n.value = value; unlink(n); pushFront(n); return }
        if (map.size == capacity) { val lru = tail.prev!!; unlink(lru); map.remove(lru.key) }
        val m = Node(key, value); map[key] = m; pushFront(m)
    }
}
