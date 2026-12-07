fun main() {
    val all = __ALL__
    fun ref(n: Int): String { val r = IntArray(n + 1) { Integer.bitCount(it) }; val s = r.joinToString(","); return if (s.length > 200) "hash ${s.hashCode()} (size ${r.size})" else s }
    fun norm(r: IntArray): String { val s = r.joinToString(","); return if (s.length > 200) "hash ${s.hashCode()} (size ${r.size})" else s }
    fun case(name: String, vis: Boolean, n: Int) = slTest(name, vis, all, "n=$n", null, { ref(n) }, { norm(countBits(n)) })
    case("n = 2", true, 2)
    case("n = 5", true, 5)
    case("n = 0", false, 0)
    case("powers of two", false, 64)
    case("n = 10^6 (O(n) needed)", false, 1_000_000)
}
