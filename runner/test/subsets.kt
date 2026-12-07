fun subsets(a: IntArray): List<List<Int>> {
    val out = ArrayList<List<Int>>(); val cur = ArrayList<Int>()
    fun go(i: Int) {
        if (i == a.size) { out.add(ArrayList(cur)); return }
        go(i + 1)                                   // skip a[i]
        cur.add(a[i]); go(i + 1); cur.removeAt(cur.size - 1)   // take a[i]
    }
    go(0); return out
}
