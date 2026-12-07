fun findKthLargest(a: IntArray, k: Int): Int {
    val target = a.size - k; var lo = 0; var hi = a.size - 1; val rnd = java.util.Random(1)
    while (true) {
        val p = a[lo + rnd.nextInt(hi - lo + 1)]
        var lt = lo; var i = lo; var gt = hi            // 3-way partition: < p | == p | > p
        while (i <= gt) {
            when {
                a[i] < p -> { val t = a[lt]; a[lt] = a[i]; a[i] = t; lt++; i++ }
                a[i] > p -> { val t = a[gt]; a[gt] = a[i]; a[i] = t; gt-- }
                else -> i++
            }
        }
        when {
            target < lt -> hi = lt - 1
            target > gt -> lo = gt + 1
            else -> return p
        }
    }
}
