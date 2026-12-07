fun combinationSum(c: IntArray, target: Int): List<List<Int>> {
    val s = c.sorted(); val out = ArrayList<List<Int>>(); val cur = ArrayList<Int>()
    fun go(start: Int, left: Int) {
        if (left == 0) { out.add(ArrayList(cur)); return }
        for (i in start until s.size) { if (s[i] > left) break; cur.add(s[i]); go(i, left - s[i]); cur.removeAt(cur.size - 1) }
    }
    go(0, target); return out
}
