class Trie {
    private class Node { val next = arrayOfNulls<Node>(26); var end = false }
    private val root = Node()
    private fun walk(s: String): Node? { var n = root; for (ch in s) n = n.next[ch - 'a'] ?: return null; return n }
    fun insert(word: String) { var n = root; for (ch in word) { val i = ch - 'a'; n = n.next[i] ?: Node().also { n.next[i] = it } }; n.end = true }
    fun search(word: String): Boolean = walk(word)?.end == true
    fun startsWith(prefix: String): Boolean = walk(prefix) != null
}
