fun groupAnagrams(words: Array<String>): List<List<String>> {
    val groups = HashMap<String, MutableList<String>>()
    for (w in words) groups.getOrPut(String(w.toCharArray().also { it.sort() })) { mutableListOf() }.add(w)
    return groups.values.toList()
}
