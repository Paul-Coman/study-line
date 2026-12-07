fun maxPathSum(root: TreeNode?): Long {
    var best = Long.MIN_VALUE
    fun down(t: TreeNode?): Long {
        if (t == null) return 0
        val l = maxOf(0L, down(t.left)); val r = maxOf(0L, down(t.right))
        best = maxOf(best, t.v + l + r)
        return t.v + maxOf(l, r)
    }
    down(root)
    return best
}
