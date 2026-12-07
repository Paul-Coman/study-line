class RateLimiter(private val limit: Int, private val windowMs: Int) {
    private val times = ArrayDeque<Int>()
    fun allow(t: Int): Boolean {
        while (times.isNotEmpty() && times.first() <= t - windowMs) times.removeFirst()
        if (times.size >= limit) return false
        times.addLast(t); return true
    }
}
