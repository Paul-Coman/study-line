fun main() {
    val all = __ALL__
    fun ref(a: IntArray, k: Int): Long { val seen = HashMap<Long, Int>(); seen[0L] = 1; var p = 0L; var c = 0L; for (v in a) { p += v; c += seen.getOrDefault(p - k, 0); seen[p] = seen.getOrDefault(p, 0) + 1 }; return c }
    fun case(name: String, vis: Boolean, exp: Long?, a: IntArray, k: Int) = slTest(name, vis, all, "a=" + slShow(a) + ", k=" + k, exp, { ref(a, k) }, { countSubarrays(a.copyOf(), k) })
    case("example 1", true, 2L, intArrayOf(1, 1, 1), 2)
    case("example 2", true, 4L, intArrayOf(3, 4, 7, 2, -3, 1, 4, 2), 7)
    case("single, no match", false, 0L, intArrayOf(1), 0)
    case("zeros", false, 6L, intArrayOf(0, 0, 0), 0)
    case("negatives cancel", false, null, intArrayOf(-1, -1, 1, 1, -1), 0)
    case("whole array only", false, null, intArrayOf(5, -5, 5), 5)
    val n = 200_000
    case("n=2e5 zeros, k=0 (answer > Int.MAX_VALUE)", false, null, IntArray(n), 0)
    case("n=2e5 all 10^4, k=2·10^9 (prefix > Int.MAX_VALUE)", false, null, IntArray(n) { 10_000 }, 2_000_000_000)
    val rnd = java.util.Random(7)
    repeat(2) { t -> case("n=2e5, random small values #${t + 1}", false, null, IntArray(n) { rnd.nextInt(21) - 10 }, rnd.nextInt(11) - 5) }
    case("n=2e5, random full range", false, null, IntArray(n) { rnd.nextInt(20_001) - 10_000 }, 0)
}
