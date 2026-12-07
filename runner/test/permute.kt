fun permute(a: IntArray): List<List<Int>> {
    val out = ArrayList<List<Int>>(); val cur = ArrayList<Int>(); val used = BooleanArray(a.size)
    fun go() {
        if (cur.size == a.size) { out.add(ArrayList(cur)); return }
        for (i in a.indices) if (!used[i]) { used[i] = true; cur.add(a[i]); go(); cur.removeAt(cur.size - 1); used[i] = false }
    }
    go(); return out
}
