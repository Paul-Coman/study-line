fun countComponents(n: Int, edges: Array<IntArray>): Int {
    val parent = IntArray(n) { it }; val rank = IntArray(n)
    fun find(x: Int): Int { var a = x; while (parent[a] != a) { parent[a] = parent[parent[a]]; a = parent[a] }; return a }
    var count = n
    for ((a, b) in edges) {
        val ra = find(a); val rb = find(b)
        if (ra != rb) { if (rank[ra] < rank[rb]) parent[ra] = rb else if (rank[ra] > rank[rb]) parent[rb] = ra else { parent[rb] = ra; rank[ra]++ }; count-- }
    }
    return count
}
