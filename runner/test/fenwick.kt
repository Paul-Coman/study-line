class NumArray(a: IntArray) {
    private val n = a.size
    private val vals = a.copyOf()
    private val tree = LongArray(n + 1)
    init { for (i in 0 until n) add(i, a[i].toLong()) }
    private fun add(i: Int, d: Long) { var j = i + 1; while (j <= n) { tree[j] += d; j += j and -j } }
    private fun prefix(i: Int): Long { var j = i; var s = 0L; while (j > 0) { s += tree[j]; j -= j and -j }; return s }  // sum of [0, i)
    fun update(i: Int, v: Int) { add(i, (v - vals[i]).toLong()); vals[i] = v }
    fun sumRange(l: Int, r: Int): Int = (prefix(r + 1) - prefix(l)).toInt()
}
