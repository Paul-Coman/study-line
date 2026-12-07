import java.util.TreeMap
import java.util.TreeSet

class HashRing(private val replicas: Int) {
    private val ring = TreeMap<Int, TreeSet<String>>()
    fun addNode(id: String) { for (i in 0 until replicas) ring.getOrPut("$id#$i".hashCode()) { TreeSet() }.add(id) }
    fun removeNode(id: String) {
        for (i in 0 until replicas) {
            val h = "$id#$i".hashCode(); val s = ring[h] ?: continue
            s.remove(id); if (s.isEmpty()) ring.remove(h)
        }
    }
    fun nodeFor(key: String): String {
        if (ring.isEmpty()) return "none"
        val e = ring.ceilingEntry(key.hashCode()) ?: ring.firstEntry()
        return e.value.first()
    }
}
