fun countBits(n: Int): IntArray { val r = IntArray(n + 1); for (i in 1..n) r[i] = r[i shr 1] + (i and 1); return r }
