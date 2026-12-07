fun exist(board: Array<String>, word: String): Boolean {
    val rows = board.size; val cols = board[0].length
    val used = Array(rows) { BooleanArray(cols) }
    fun go(k: Int, r: Int, c: Int): Boolean {
        if (k == word.length) return true
        if (r !in 0 until rows || c !in 0 until cols || used[r][c] || board[r][c] != word[k]) return false
        used[r][c] = true
        val ok = go(k + 1, r + 1, c) || go(k + 1, r - 1, c) || go(k + 1, r, c + 1) || go(k + 1, r, c - 1)
        used[r][c] = false
        return ok
    }
    val have = IntArray(128); for (row in board) for (ch in row) have[ch.code]++
    val need = IntArray(128); for (ch in word) need[ch.code]++
    for (i in 0 until 128) if (need[i] > have[i]) return false
    for (r in 0 until rows) for (c in 0 until cols) if (go(0, r, c)) return true
    return false
}
