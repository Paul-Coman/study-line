fun totalNQueens(n: Int): Int {
    var count = 0
    fun go(row: Int, cols: Int, d1: Int, d2: Int) {
        if (row == n) { count++; return }
        var free = ((1 shl n) - 1) and (cols or d1 or d2).inv()
        while (free != 0) {
            val bit = free and -free; free -= bit
            go(row + 1, cols or bit, (d1 or bit) shl 1, (d2 or bit) ushr 1)
        }
    }
    go(0, 0, 0, 0); return count
}
