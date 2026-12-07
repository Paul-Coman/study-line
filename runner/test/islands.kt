fun numIslands(grid: Array<String>): Int {
    if (grid.isEmpty()) return 0
    val r = grid.size; val c = grid[0].length; val seen = Array(r) { BooleanArray(c) }; var count = 0
    val q = ArrayDeque<Int>()
    for (i in 0 until r) for (j in 0 until c) if (grid[i][j] == '1' && !seen[i][j]) {
        count++; seen[i][j] = true; q.addLast(i * c + j)
        while (q.isNotEmpty()) {
            val v = q.removeFirst(); val vr = v / c; val vc = v % c
            for ((dr, dc) in listOf(1 to 0, -1 to 0, 0 to 1, 0 to -1)) {
                val nr = vr + dr; val nc = vc + dc
                if (nr in 0 until r && nc in 0 until c && !seen[nr][nc] && grid[nr][nc] == '1') { seen[nr][nc] = true; q.addLast(nr * c + nc) }
            }
        }
    }
    return count
}
