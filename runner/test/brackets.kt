fun isValid(s: String): Boolean {
    val st = ArrayDeque<Char>()
    for (c in s) when (c) {
        '(', '[', '{' -> st.addLast(c)
        else -> {
            val o = st.removeLastOrNull() ?: return false
            if ((c == ')' && o != '(') || (c == ']' && o != '[') || (c == '}' && o != '{')) return false
        }
    }
    return st.isEmpty()
}
