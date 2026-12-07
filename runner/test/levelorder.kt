fun levelOrder(root: TreeNode?): List<List<Int>> {
    val out = ArrayList<List<Int>>(); if (root == null) return out
    val q = ArrayDeque<TreeNode>(); q.addLast(root)
    while (q.isNotEmpty()) {
        val level = ArrayList<Int>()
        repeat(q.size) { val t = q.removeFirst(); level.add(t.v); t.left?.let { q.addLast(it) }; t.right?.let { q.addLast(it) } }
        out.add(level)
    }
    return out
}
