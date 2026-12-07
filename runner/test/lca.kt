fun lowestCommonAncestor(root: TreeNode?, p: Int, q: Int): Int {
    fun go(t: TreeNode?): TreeNode? {
        if (t == null || t.v == p || t.v == q) return t
        val l = go(t.left); val r = go(t.right)
        return if (l != null && r != null) t else l ?: r
    }
    return go(root)!!.v
}
