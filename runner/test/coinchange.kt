fun coinChange(coins: IntArray, amount: Int): Int {
    val inf = Int.MAX_VALUE
    val d = IntArray(amount + 1) { inf }; d[0] = 0
    for (s in 1..amount) for (c in coins) if (c <= s && d[s - c] != inf) d[s] = minOf(d[s], d[s - c] + 1)
    return if (d[amount] == inf) -1 else d[amount]
}
