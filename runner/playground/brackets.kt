fun main() {
    val all = __ALL__
    fun ref(s: String): Boolean { val st = ArrayDeque<Char>(); for (c in s) { if (c in "([{") st.addLast(c) else { val o = st.removeLastOrNull() ?: return false; if ("([{".indexOf(o) != ")]}".indexOf(c)) return false } }; return st.isEmpty() }
    fun case(name: String, vis: Boolean, exp: Boolean?, s: String) = slTest(name, vis, all, "s=" + slShow(s), exp, { ref(s) }, { isValid(s) })
    case("example 1", true, true, "()[]{}")
    case("example 2", true, false, "(]")
    case("example 3", true, true, "{[()()]}")
    case("closing first", false, false, ")(")
    case("unclosed", false, false, "((")
    case("interleaved", false, false, "([)]")
    case("single", false, false, "{")
    val deep = "([{".repeat(100_000) + "}])".repeat(100_000)
    case("|s|=6·10^5, deeply nested", false, true, deep)
    case("|s|=6·10^5, broken at the very end", false, false, deep.dropLast(1) + "]")
}
