fun main() {
    val all = __ALL__
    fun ref(x: Long, n: Long, m: Long): Long = java.math.BigInteger.valueOf(x).mod(java.math.BigInteger.valueOf(m)).modPow(java.math.BigInteger.valueOf(n), java.math.BigInteger.valueOf(m)).toLong()
    fun case(name: String, vis: Boolean, x: Long, n: Long, m: Long) = slTest(name, vis, all, "x=$x, n=$n, m=$m", null, { ref(x, n, m) }, { modPow(x, n, m) })
    case("example 1", true, 2, 10, 1000)
    case("example 2", true, 7, 0, 1)
    case("n = 0", false, 5, 0, 13)
    case("negative base", false, -3, 5, 7)
    case("big exponent", false, 3, 1_000_000_000_000_000_000L, 1_000_000_007)
    case("modulus near 2^31 (overflow trap)", false, 2_147_483_646, 999_999_999_999, 2_147_483_647)
    case("base larger than modulus", false, 98_765_432_123, 123_456_789, 998_244_353)
}
