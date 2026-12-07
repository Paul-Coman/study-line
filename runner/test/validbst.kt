fun isValidBST(root: TreeNode?): Boolean {
    fun ok(t: TreeNode?, lo: Long, hi: Long): Boolean = t == null || (t.v > lo && t.v < hi && ok(t.left, lo, t.v.toLong()) && ok(t.right, t.v.toLong(), hi))
    return ok(root, Long.MIN_VALUE, Long.MAX_VALUE)
}
