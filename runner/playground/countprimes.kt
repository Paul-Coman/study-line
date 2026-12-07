fun main() {
    val all = __ALL__
    fun case(name: String, vis: Boolean, exp: Int, n: Int) = slTest(name, vis, all, "n=$n", exp, { exp }, { countPrimes(n) })
    case("n = 10", true, 4, 10)
    case("n = 0", true, 0, 0)
    case("n = 2 (strictly less)", false, 0, 2)
    case("n = 3", false, 1, 3)
    case("n = 100", false, 25, 100)
    case("n = 5·10^6 (sieve needed)", false, 348_513, 5_000_000)
}
