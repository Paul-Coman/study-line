class WordDictionary {
    private class Node { val next = arrayOfNulls<Node>(26); var end = false }
    private val root = Node()
    fun addWord(word: String) { var n = root; for (ch in word) { val i = ch - 'a'; n = n.next[i] ?: Node().also { n.next[i] = it } }; n.end = true }
    fun search(word: String): Boolean {
        fun go(n: Node, k: Int): Boolean {
            if (k == word.length) return n.end
            val ch = word[k]
            if (ch != '.') { val nx = n.next[ch - 'a'] ?: return false; return go(nx, k + 1) }
            for (nx in n.next) if (nx != null && go(nx, k + 1)) return true
            return false
        }
        return go(root, 0)
    }
}
