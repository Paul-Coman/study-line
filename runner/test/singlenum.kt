fun singleNumber(a: IntArray): Int { var r = 0; for (v in a) r = r xor v; return r }
