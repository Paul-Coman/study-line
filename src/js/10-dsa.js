const DSA_C=(()=>{
const UNITS=[
{n:1,t:'Problem solving & arrays',k:'Interview method, Big-O, amortized cost, two pointers, prefix sums, sliding window',ls:['method','bigo','dynarr','twoptr','prefix','window','check1']},
{n:2,t:'Hashing & strings',k:'Hash maps and sets, frequency counting, anagrams, string building, rolling hash',ls:['hashing','freq','sets','strings','rolling','check2']},
{n:3,t:'Linked lists',k:'Runner technique, reversal, cycle detection, merging, LRU cache',ls:['llbasics','reverse','runner','merge','lru','check3']},
{n:4,t:'Stacks & queues',k:'Monotonic stack, min-stack, queue via stacks, bracket problems',ls:['stackq','brackets','minstack','queue2','monostack','check4']},
{n:5,t:'Sorting & binary search',k:'Merge and quick sort, binary search on the answer, rotated arrays',ls:['sorting','quickselect','bsearch','rotated','answer','check5']},
{n:6,t:'Trees & BST',k:'Traversals, recursion on trees, BST validation, LCA, path problems',ls:['treebasics','treebfs','bst','lca','treedp','check6']},
{n:7,t:'Heaps & intervals',k:'Top-k, two-heap median, merging intervals, meeting rooms',ls:['heaps','topk','twoheaps','intervals','check7']},
{n:8,t:'Graphs',k:'BFS, DFS, grids, topological sort, union-find, Dijkstra',ls:['graphs','grids','topo','unionfind','dijkstra','check8']},
{n:9,t:'Recursion & backtracking',k:'Subsets, permutations, combinations, pruning',ls:['recursion','subsetsl','permutl','pruning','check9']},
{n:10,t:'Dynamic programming',k:'Memoization vs tabulation, 1D/2D DP, knapsack, LIS, edit distance',ls:['dpintro','coindp','lisdp','dp2d','knapsack','check10']},
{n:11,t:'Greedy',k:'Exchange arguments, jump game, scheduling',ls:['greedyl','schedl','gasl','labelsl','check11']},
{n:12,t:'Tries & advanced structures',k:'Tries, grid backtracking, wildcard search, Fenwick trees',ls:['triel','gridsearchl','fenwickl','check12']},
{n:13,t:'Bit manipulation & math',k:'Bit tricks, masks, primes, gcd, overflow-safe arithmetic',ls:['bitsl','countbitsl','primesl','overflowl','check13']},
{n:14,t:'Object-oriented design',k:'Class modeling, design patterns, parking lot, rate limiter',ls:['oopl','patternsl','ratelimitl','parkingl','check14']},
{n:15,t:'System design basics',k:'Scalability, caching, sharding, queues, consistency trade-offs',ls:['sdframe','cachingl','shardingl','queuesl','consistl','check15']},
{n:16,t:'Mock interviews',k:'Timed 45-minute problems, the coach as interviewer, feedback',ls:['mockhow','mock1','mock2','behavioral','check16']}
];

const L={};
L.method={t:'How to solve it in an interview',viz:'method',cards:`
<p>A big-tech interview isn't graded on correct code alone. Interviewers score <b>problem solving, coding, verification and communication</b>. A silent perfect solution can score worse than a well-explained one with a small bug you catch yourself.</p>
<p><b>The loop to use on every problem:</b></p>
<p>1. <b>Clarify.</b> Ask about input size, sortedness, duplicates, negatives, empty input, and exactly what to return. Write the assumptions down.<br>
2. <b>Make an example.</b> Make it big enough and not special. With [1,2], many wrong algorithms still pass.<br>
3. <b>Brute force.</b> State it with its time and space in about 20 seconds. Don't code it.<br>
4. <b>Optimize.</b> Look for <i>bottlenecks</i>, <i>unnecessary work</i> and <i>duplicated work</i> (<i>Cracking the Coding Interview</i> calls this BUD). Ask what the best conceivable runtime is: if you have to read every element, nothing beats O(n). Try each tool in turn: hash map, sorting, two pointers, heap, precomputation.<br>
5. <b>Walk through it before coding</b> and get the interviewer to agree.<br>
6. <b>Code</b> cleanly: real names, small helpers, no one-liners you can't explain.<br>
7. <b>Test.</b> Trace your example by hand, then edge cases. Fix bugs deliberately and out loud.</p>
<p><b>A rough 45-minute budget:</b> about 5 minutes clarifying, 10–15 designing, 15–20 coding, 5–10 testing.</p>
<p><b>Kotlin:</b> it's widely accepted at big companies, but say it up front. Know <code>HashMap</code>, <code>ArrayDeque</code>, <code>java.util.PriorityQueue</code>, <code>IntArray</code>, <code>sortedBy</code> and <code>StringBuilder</code> cold.</p>`,
quiz:[
{q:'You see the optimal approach immediately. What about brute force?',o:[['State it in one sentence with its complexity, then move on',1,'It costs 20 seconds, shows you can reason from a baseline, and gives you a fallback.'],['Code it first, to be safe',0,'That burns 10–15 minutes you need for the real solution.'],['Skip it: it looks weak',0,'Interviewers do not penalize naming it, and it anchors your optimization story.']]},
{q:'Unsorted array of n ints: find two that sum to a target. Best conceivable runtime?',o:[['O(n)',1,'You must look at every element at least once, so nothing beats O(n), and a hash map reaches it.'],['O(n log n)',0,'That is what sorting gives you, but it is not a lower bound here.'],['O(log n)',0,'You cannot answer without reading the input.']]},
{q:'Testing your code out loud, you find an off-by-one. Best move?',o:[['Say what you found and why, then fix that line deliberately',1,'Finding and fixing your own bug is a positive signal.'],['Quietly patch it and hope they missed it',0,'They saw it. Silence turns a positive into a negative.'],['Rewrite the function from scratch',0,'That costs time and risks new bugs. Fix the specific line.']]},
{q:'Your example for "longest substring without repeats" is "ab". Problem?',o:[['Too small and special: many wrong algorithms pass it',1,'Use something like "abcabcbb", where the window has to shrink.'],['None: short examples are faster',0,'Speed is not the goal. Catching wrong ideas early is.'],['It should be empty',0,'The empty string is an edge case to test later, not your design example.']]}
]};

L.bigo={t:'Big-O the way interviewers ask',viz:'growth',cards:`
<p>Big-O is an upper bound on how work grows with input size. Count how often the innermost statement runs, then drop constants and lower-order terms. In an interview you're expected to give <b>both time and space</b> for every solution without being asked, and to justify them.</p>
<p>Interviewers rarely give constraints, so ask how big the input can be. A rough guide: for large inputs (10⁵ and up) aim for O(n) or O(n log n). O(n²) is usually the brute force they expect you to improve on.</p>
<table><thead><tr><th>Shape of the work</th><th>Typical cost</th></tr></thead><tbody>
<tr><td>Halve the problem each step</td><td>O(log n)</td></tr><tr><td>One pass, constant work per item</td><td>O(n)</td></tr>
<tr><td>Sort, or n × a log step</td><td>O(n log n)</td></tr><tr><td>All pairs</td><td>O(n²)</td></tr>
<tr><td>All subsets</td><td>O(2ⁿ)</td></tr><tr><td>All orderings</td><td>O(n!)</td></tr></tbody></table>
<p><b>Rules interviewers check:</b></p>
<p>1. <b>Different inputs get different variables.</b> Looping over A inside a loop over B is O(a·b), not O(n²).</p>
<p>2. <b>Sequential loops add; nested loops multiply.</b> O(a + b) versus O(a·b).</p>
<p>3. <b>Recursion:</b> b branches per call and depth d gives roughly O(bᵈ) calls. The stack uses O(d) space even when nothing else does.</p>
<p>4. <b>Hidden loops:</b> <code>x in list</code>, <code>string += …</code>, <code>substring</code> and <code>toList()</code> are all linear.</p>`,
quiz:[
{q:'Complexity?',c:`for (i in 0 until n) {
    var j = 1
    while (j < n) j *= 2
}`,o:[['O(n)',0,'The inner loop is not constant work. How many doublings until j reaches n?'],['O(n log n)',1,'n outer iterations × log₂ n doublings.'],['O(n²)',0,'j doubles; it does not increment by 1.'],['O(log n)',0,'That is only the inner loop.']]},
{q:'Complexity?',c:`var s = ""
for (i in 0 until n) s += "x"`,o:[['O(n)',0,'Strings are immutable. What does += have to do with the characters already in s?'],['O(n²)',1,'Each += copies the whole string: 1 + 2 + … + n. StringBuilder makes it O(n). This is a classic interview gotcha.'],['O(n log n)',0,'Nothing here halves or doubles.']]},
{q:'Complexity?',c:`for (x in a)        // size a
    for (y in b)    // size b
        if (x == y) count++`,o:[['O(a·b)',1,'Two different inputs, nested, so multiply.'],['O(n²)',0,'Only if a = b. Use one variable per input; interviewers notice.'],['O(a + b)',0,'That is what two sequential loops would give.']]},
{q:'Time and space?',c:`fun fib(n: Int): Int =
    if (n <= 1) n else fib(n - 1) + fib(n - 2)`,o:[['O(2ⁿ) time, O(n) space',1,'Two branches per call, depth n. Only one root-to-leaf path is on the stack at a time. Memoization makes it O(n) time.'],['O(2ⁿ) time and O(2ⁿ) space',0,'The calls are not all alive at once; the stack only holds the current path.'],['O(n) time',0,'Without memoization each call branches twice.']]},
{q:'Worst case?',c:`val seen = mutableListOf<Int>()
for (x in a) if (x !in seen) seen += x`,o:[['O(n)',0,'`in` on a List is a linear scan.'],['O(n²)',1,'All distinct: 0 + 1 + … + (n−1). A HashSet makes it O(n) expected.'],['O(n log n)',0,'Nothing is sorted or halved.']]}
]};

L.dynarr={t:'Dynamic arrays & amortized cost',viz:'dynarr',cards:`
<p><code>ArrayList</code> (Kotlin's <code>MutableList</code>) is a fixed-size array plus a size counter. When it is full, it allocates a bigger array and copies everything over. That copy is O(n), but it happens rarely.</p>
<p><b>Why appends are O(1) amortized:</b> with doubling, the copies over n appends total 1 + 2 + 4 + … + n/2 &lt; n. Spread across n appends, that's a constant per append. The JVM grows by ×1.5 instead of ×2. Any constant factor above 1 keeps the bound. Growing by a <i>fixed amount</i> does not.</p>
<p><b>Amortized is not average.</b> No probability is involved. It's a guarantee over every sequence of operations. A single append can still take O(n); that matters for latency-sensitive code, not for total running time. Interviewers love asking "what does amortized mean here?"</p>
<p><b>Kotlin practice:</b> use <code>IntArray</code>/<code>LongArray</code> in hot loops (no boxing), preallocate when you know n, and never use <code>removeAt(0)</code> as a queue. Use <code>ArrayDeque</code>.</p>`,
quiz:[
{q:'Capacity doubles when full, starting at 1. Total element copies over n appends (n a power of 2)?',o:[['n − 1',1,'1 + 2 + 4 + … + n/2 = n − 1 < 2n, so O(1) amortized per append.'],['n log n',0,'Sum the geometric series; the last term dominates.'],['n² / 2',0,'That is what growth by a fixed amount gives.']]},
{q:'Capacity grows by +100 slots instead of ×2. Cost of n appends?',o:[['O(n)',0,'A resize happens every 100 appends, and each one copies everything so far.'],['O(n²)',1,'n/100 resizes, each copying up to n elements, gives n²/200 = O(n²).'],['O(n log n)',0,'The number of resizes is linear in n, not logarithmic.']]},
{q:'list.removeAt(0) on an ArrayList of size n:',o:[['O(1)',0,'ArrayList is contiguous; everything after index 0 has to shift.'],['O(n)',1,'It shifts n−1 elements. Use ArrayDeque for queue behaviour.'],['O(log n)',0,'There is no tree here.']]},
{q:'Why prefer IntArray over List<Int> in hot loops?',o:[['List<Int> stores boxed Integer objects',1,'Each element is a pointer to a heap object: more memory, cache misses, GC. IntArray is a raw int[].'],['List<Int> has a worse Big-O for get(i)',0,'Both are O(1). The difference is constant factors.'],['IntArray can grow',0,'It cannot. That is the trade-off.']]}
]};

L.twoptr={t:'Two pointers',viz:'twoptr',prob:'water',cards:`
<p>Two indices that only move in one direction each, so together they make at most n steps: <b>O(n)</b>. The technique works when one comparison tells you which candidate you can <i>discard forever</i>.</p>
<p><b>Sorted pair-sum.</b> If <code>a[L] + a[R] &lt; target</code>, then a[L] can't pair with anything: every remaining value is ≤ a[R]. Discard L. The mirror argument discards R. The invariant: <i>no valid pair is ever thrown away</i>. That is the whole proof, and in interviews you should say it out loud.</p>
<p><b>Shapes you'll meet:</b> opposite ends (pair sums, containers, palindromes), same direction (fast/slow, in-place dedupe, partitioning), and two arrays (the merge step of merge sort).</p>`,
quiz:[
{q:'Sorted array, a[L] + a[R] < target. Why is it safe to discard L?',o:[['a[R] is the largest remaining value, so a[L] + anything ≤ a[L] + a[R] < target',1,'Exactly. The discard is justified by a[R] being the maximum of what is left.'],['a[L] has already been compared with every element',0,'It was only compared with a[R]. The argument is about a[R] being the maximum.'],['The array has no duplicates',0,'Duplicates do not break this argument.']]},
{q:'Time complexity of the pair search?',o:[['O(n)',1,'L only moves right and R only moves left, so they meet after at most n moves.'],['O(n log n)',0,'There is no search inside each step.'],['O(n²)',0,'Count the total pointer moves, not pairs.']]},
{q:'Unsorted array; return the original indices of two values summing to target. Best approach?',o:[['One pass with a HashMap from value to index: O(n)',1,'For each x, look up target − x, then insert x.'],['Sort, then two pointers: O(n log n)',0,'This works if you sort (value, index) pairs, but the map is strictly better here.'],['Two pointers on the unsorted array',0,'Without sorted order the discard argument fails.']]}
]};

L.prefix={t:'Prefix sums',viz:'prefix',prob:'subk',cards:`
<p>Define <code>P[0] = 0</code> and <code>P[i+1] = P[i] + a[i]</code>. Then the sum of <code>a[l..r]</code> is <b><code>P[r+1] − P[l]</code></b>. You pay O(n) to build it, then each range sum is O(1).</p>
<p>The extra slot (n+1 entries) removes the special case for l = 0. Use <code>LongArray</code>: 2·10⁵ values up to 10⁹ overflow Int fast.</p>
<p><b>The same idea extends to</b> 2D prefix sums (inclusion–exclusion), difference arrays (the inverse operation, used for range add), prefix XOR, and prefix counts. The power move is <b>prefix sums plus a hash map</b>: "how many earlier prefixes equal X?" turns many subarray-counting problems into O(n).</p>`,
quiz:[
{q:'With P[0] = 0 and P[i+1] = P[i] + a[i], the inclusive sum of a[l..r] is:',o:[['P[r+1] − P[l]',1,'P[r+1] covers a[0..r], and P[l] covers a[0..l−1].'],['P[r] − P[l]',0,'That leaves out a[r].'],['P[r] − P[l−1]',0,'That is the 1-indexed convention. Here it breaks at l = 0.']]},
{q:'n = 2·10⁵, |a[i]| ≤ 10⁹. Element type for P?',o:[['Long',1,'Values reach about 2·10¹⁴. Int tops out near 2.1·10⁹.'],['Int',0,'It overflows silently. Kotlin does not throw on overflow.'],['Double',0,'It is exact up to 2⁵³, but you lose integer semantics. Long is the right tool.']]},
{q:'Many updates "add v to a[l..r]", then read the final array once. Use:',o:[['A difference array',1,'Do d[l] += v and d[r+1] −= v, then one prefix sum at the end: O(1) per update, O(n) to finish.'],['A prefix sum array',0,'Prefix sums answer range sums. Here you need the inverse operation.'],['Loop over l..r for every update',0,'That is O(n) per update, O(n·q) in total.']]}
]};

L.window={t:'Sliding window',viz:'window',prob:'kdistinct',cards:`
<p>A window <code>[L, R]</code> that grows on the right and shrinks on the left. It's valid when the condition is <b>monotonic</b>: if a window satisfies it, every window inside it does too (or every window containing it, depending on the problem).</p>
${K(`var l = 0
for (r in a.indices) {
    add(a[r])
    while (!valid()) { remove(a[l]); l++ }
    best = maxOf(best, r - l + 1)
}`)}
<p>The <code>while</code> inside the <code>for</code> looks like O(n²), but L only moves forward, at most n times in total, so the whole loop is O(n). This is amortized analysis again.</p>
<p><b>When it breaks:</b> sum constraints with negative numbers. Adding an element can make the sum smaller, so monotonicity is gone. Use prefix sums with a map, or a monotonic deque (Unit 3).</p>`,
quiz:[
{q:'"Shortest subarray with sum ≥ S": why does the shrinking window fail when values can be negative?',o:[['Adding an element can decrease the sum, so validity is not monotonic',1,'Right. The window relies on "growing never hurts" and "shrinking never helps".'],['Negative numbers overflow',0,'Overflow is not the issue.'],['It becomes O(n²)',0,'The problem is correctness, not speed.']]},
{q:'The inner while can run many times per outer iteration. Total complexity?',o:[['O(n)',1,'L only moves forward, at most n times across the whole run.'],['O(n²)',0,'Count the total moves of L, not the moves per iteration.'],['O(n log n)',0,'Nothing is halving.']]},
{q:'Fixed window of size k: maximum sum over k consecutive elements. Per-step update:',o:[['sum += a[r] − a[r−k]',1,'O(1) per step, O(n) in total.'],['Recompute the sum over the window',0,'That is O(k) per step, O(nk) in total.'],['Sort the window',0,'Order does not matter for a sum.']]}
]};

L.check1={t:'Checkpoint: test out of Unit 1',check:true,prob:'minwin',cards:`
<p>This combines every idea in the unit. Solve it, with the coach confirming it's correct, and the whole unit is marked complete. If you want to go fast, start here.</p>
<p>If you get stuck, that's useful information. Go back to the lessons it points to. Being stuck here isn't a failure.</p>`};

L.hashing={t:'How hash maps really work',viz:'hashtable',cards:`
<p>A hash map is an array of <b>buckets</b>. To store a key, compute <code>hashCode()</code>, squeeze it into a bucket index, and put the entry there. Lookup repeats the same math, so it goes straight to one bucket instead of scanning everything: <b>O(1) on average</b>.</p>
<p><b>Collisions</b> are normal: two keys can land in the same bucket. Java's <code>HashMap</code> (which Kotlin's <code>HashMap</code> is on the JVM) keeps a small list per bucket (<i>chaining</i>). Since Java 8, a bucket with 8 or more entries in a table of at least 64 buckets turns into a balanced tree, so a terrible hash usually degrades to O(log n) instead of O(n).</p>
<p><b>Load factor and resize.</b> The default capacity is 16 and the load factor is 0.75: once size exceeds 75% of capacity, the table doubles and every entry is rehashed. Like a dynamic array, that rare O(n) step averages out to <b>amortized O(1)</b> per insert. If you know the final size, presize it and skip the resizes.</p>
<p><b>The contract that bites in interviews:</b> keys that are <code>equals</code> must have the same <code>hashCode</code>. Kotlin <code>data class</code>es generate both for you. Arrays don't: two <code>IntArray</code>s with the same contents are different keys. Use a <code>String</code>, a <code>List</code> or a data class as the key instead. And never mutate an object while it's a key: its bucket no longer matches its hash, so the entry is "lost".</p>
<p><b>Kotlin specifics:</b> <code>mutableMapOf()</code> and <code>mutableSetOf()</code> give <i>Linked</i> versions that keep insertion order; <code>HashMap()</code> / <code>hashMapOf()</code> don't. Say "O(1) average, O(n) worst case" when you state complexity.</p>`,
quiz:[
{q:'Why is HashMap lookup O(1) on average but not guaranteed?',o:[['Many keys can collide into one bucket, which then has to be searched',1,'With a good hash, buckets stay tiny. With a bad one (or an attack), one bucket holds everything.'],['Computing hashCode is sometimes slow',0,'That is a constant cost per lookup. The worst case comes from collisions.'],['The table resizes during lookups',0,'Resizes happen on inserts, not lookups.']]},
{q:'You use an IntArray as a HashMap key. Later you look it up with a new IntArray with the same contents. You get:',o:[['null: arrays use identity equals and hashCode',1,'Arrays don\'t override equals/hashCode. Use key.toList(), key.joinToString() or contentHashCode-based wrappers.'],['The stored value',0,'Only if it is the very same array object.'],['A compile error',0,'It compiles fine, which is why the bug is nasty.']]},
{q:'A HashMap has capacity 16 and load factor 0.75. When does it resize?',o:[['When it holds more than 12 entries',1,'16 × 0.75 = 12. The 13th insert triggers doubling to 32.'],['When it holds 16 entries',0,'It resizes before it is full, to keep buckets short.'],['When any bucket has 8 entries',0,'That triggers treeification of that bucket (in a table of 64+), not a resize of the whole table.']]},
{q:'Which Kotlin call gives a map that remembers insertion order?',o:[['mutableMapOf()',1,'It returns a LinkedHashMap.'],['HashMap()',0,'Plain HashMap gives no order guarantee.'],['hashMapOf()',0,'That is a plain HashMap too.']]}
]};

L.freq={t:'Frequency counting',viz:'freq',prob:'anagrams',cards:`
<p>Half of all string interview problems are "count things, then compare counts". Anagrams, "first unique character", "can you build word A from the letters of B", "most common element": all frequency maps.</p>
<p><b>Pick the right counter:</b></p>
<p>• Small known alphabet (lowercase letters): <code>IntArray(26)</code> indexed by <code>c - 'a'</code>. Fastest, O(1) space, and comparing two of them is 26 steps.<br>
• Unknown keys (words, numbers, Unicode): <code>HashMap&lt;K, Int&gt;</code> with <code>m[k] = (m[k] ?: 0) + 1</code>, or <code>m.merge(k, 1, Int::plus)</code>. Kotlin also has <code>groupingBy { it }.eachCount()</code>.</p>
<p><b>The "one counter, two directions" trick:</b> to check whether t is an anagram of s, count up for every char of s and down for every char of t. They are anagrams exactly when every count ends at 0. One array, no second map.</p>
<p><b>Canonical keys</b> group things that are "the same up to rearrangement": the sorted letters (<code>"tea"</code> → <code>"aet"</code>, O(k log k)) or the letter counts written as a key (O(k), better for long words). Say which you chose and why.</p>`,
quiz:[
{q:'Check if t is an anagram of s (lowercase letters, length up to 10⁵). Best approach?',o:[['IntArray(26): +1 for s, −1 for t, then all zeros?',1,'O(n) time, O(1) extra space.'],['Sort both and compare',0,'Correct, but O(n log n). Mention it as the simple version.'],['Check that every char of t occurs in s',0,'That ignores counts: "aab" vs "abb" would pass.']]},
{q:'Grouping words by anagram class with long words (k up to 1000). Better key?',o:[['The 26 letter counts as a string, O(k) per word',1,'Sorting costs O(k log k); counting is linear.'],['The sorted word',0,'Fine for short words; counting wins as k grows.'],['The word\'s hashCode',0,'Anagrams have different hash codes, and different words can collide.']]},
{q:'In Kotlin, what is m[k] when k was never inserted?',o:[['null',1,'That\'s why you write (m[k] ?: 0) + 1, or use getOrDefault / getOrPut.'],['0',0,'Only with a map that has a default, like withDefault (and even then only via getValue).'],['It throws NoSuchElementException',0,'m[k] (get) returns null; getValue(k) throws.']]}
]};

L.sets={t:'Sets and the start-of-run trick',viz:'consec',prob:'longestcons',cards:`
<p>A <code>HashSet</code> answers one question in O(1) average: <i>have I seen this?</i> That alone kills a whole class of nested loops: duplicates, intersections, "is x − 1 present?", visited sets in graph search.</p>
<p><b>Set operations:</b> <code>a.toHashSet()</code> is O(n); <code>a intersect b</code>, <code>union</code> and <code>subtract</code> are O(n + m) with hashing. <code>x in set</code> calls <code>contains</code>.</p>
<p><b>The start-of-run trick</b> (longest consecutive sequence): put everything in a set, then only start counting from x when <code>x − 1</code> is <i>not</i> in the set. Each run is walked once, from its start, so the total work is O(n) even though there's a loop inside a loop. Without that check, a long run is re-walked from every element: O(n²).</p>
<p>That argument has a name: <b>amortized analysis by charging</b>. Each element is visited at most twice in total (once by the outer loop, once by the run walk), so the nested loops still add up to O(n). Interviewers love asking "isn't that O(n²)?" Have this answer ready.</p>`,
quiz:[
{q:'Longest consecutive sequence with the "only start where x − 1 is missing" rule. Time?',o:[['O(n): each element is walked once as part of its run',1,'The outer loop is n; the inner walks sum to n in total.'],['O(n²): there is a loop inside a loop',0,'Count total inner steps, not the shape of the code.'],['O(n log n)',0,'No sorting is involved.']]},
{q:'Remove duplicates from a list while keeping the first occurrence order. In Kotlin:',o:[['list.distinct() (or a LinkedHashSet)',1,'distinct keeps the first occurrence, in order, in O(n).'],['list.toHashSet().toList()',0,'That loses the original order.'],['list.sorted() then drop equal neighbours',0,'Works, but changes order and costs O(n log n).']]},
{q:'Values span the whole Int range. In "is x + 1 in the set?", what can go wrong?',o:[['x + 1 overflows to Int.MIN_VALUE when x is Int.MAX_VALUE',1,'Kotlin Int arithmetic wraps silently. Guard it or use Long.'],['Nothing: sets handle any Int',0,'The set is fine; the arithmetic is not.'],['HashSet can\'t store negative numbers',0,'It stores any Int, negative or not.']]}
]};

L.strings={t:'Strings and building them',viz:'concat',prob:'compress',cards:`
<p><b>Strings are immutable on the JVM.</b> Every <code>s += c</code> creates a new string and copies all of the old one. In a loop that is 1 + 2 + … + n copies: <b>O(n²)</b>. With n = 10⁵ that is 5·10⁹ char copies.</p>
<p><b>Use <code>StringBuilder</code></b> (or Kotlin's <code>buildString { }</code>). It is a dynamic array of chars: append is amortized O(1), and <code>toString()</code> copies once at the end.</p>
<p><b>Other costs to know:</b> <code>substring</code> copies its characters (O(k)), so slicing in a loop can hide O(n²). <code>s.toCharArray()</code> copies too; sorting it is how you build an anagram key. <code>String.hashCode()</code> is computed once and cached.</p>
<p><b>Chars:</b> <code>c - 'a'</code> is an Int (0..25 for lowercase), and <code>'a' + i</code> is a Char. <code>s.length</code> counts UTF-16 units: an emoji is 2. Ask whether input is ASCII; most interview problems say it is.</p>
<p><b>Comparisons:</b> in Kotlin <code>==</code> compares contents (it calls equals); <code>===</code> compares identity. Java's <code>==</code> on strings is the classic bug; in Kotlin it isn't.</p>`,
quiz:[
{q:'result += piece inside a loop of n iterations, pieces of length 1. Total time?',o:[['O(n²)',1,'Each += copies everything so far: 1 + 2 + … + n.'],['O(n)',0,'That is StringBuilder.'],['O(n log n)',0,'There is no halving or doubling here.']]},
{q:'In Kotlin, a == b for two Strings with the same contents but different objects is:',o:[['true',1,'Kotlin == calls equals. Use === for identity.'],['false',0,'That is Java\'s == behaviour.'],['A compile warning',0,'It is the normal way to compare strings.']]},
{q:'val k = c - \'a\' where c is a Char. The type of k is:',o:[['Int',1,'Char minus Char is the distance, an Int.'],['Char',0,'Char + Int gives a Char; Char − Char gives an Int.'],['Long',0,'Nothing here widens to Long; Char − Char is an Int distance.']]},
{q:'Calling s.substring(i) for every i in 0 until n costs:',o:[['O(n²) time in total',1,'Each substring copies up to n chars.'],['O(n): substrings share memory',0,'That was true in very old Java (before 7u6). Today substring copies.'],['O(1) each',0,'It copies.']]}
]};

L.rolling={t:'Rolling hash (Rabin–Karp)',viz:'rolling',cards:`
<p>Comparing a window of length m with a pattern costs O(m). Sliding it n times costs O(n·m). A <b>rolling hash</b> keeps a number for the current window and updates it in O(1) when the window moves one step: subtract the leaving char's contribution, multiply by the base, add the new char.</p>
<p>With base B and modulus M: <code>h' = ((h − out·B^(m−1)) · B + in) mod M</code>. Precompute <code>B^(m−1) mod M</code> once. In Kotlin, do the math in <code>Long</code> and fix negatives with <code>((x % M) + M) % M</code>.</p>
<p><b>Equal hashes don't prove equal strings.</b> On a hash match, compare the actual characters. Expected time is O(n + m); the worst case (many collisions) is O(n·m). Two independent moduli make collisions practically impossible.</p>
<p><b>Where it shows up:</b> substring search, "repeated DNA sequences", "longest duplicate substring" (rolling hash + binary search on the length), and comparing many substrings in O(1) after O(n) preprocessing.</p>`,
quiz:[
{q:'The hash of the window matches the pattern\'s hash. You should:',o:[['Compare the actual characters before reporting a match',1,'Different strings can share a hash.'],['Report a match: equal hashes mean equal strings',0,'Only the reverse holds: equal strings have equal hashes.'],['Recompute the hash from scratch to be sure',0,'That gives the same number.']]},
{q:'Why precompute B^(m−1) mod M?',o:[['To remove the leaving character\'s contribution in O(1)',1,'The leftmost char was multiplied by B^(m−1).'],['To avoid overflow in the first window',0,'Overflow is handled with Long and mod.'],['Because the modulus must be prime',0,'Primality of M helps distribution, but that is not what this is for.']]},
{q:'Expected vs worst-case time of Rabin–Karp on text n, pattern m:',o:[['O(n + m) expected, O(n·m) worst case',1,'The worst case needs many hash collisions, each forcing a full compare.'],['O(n + m) always',0,'Only with a guaranteed collision-free hash, which doesn\'t exist.'],['O(n log m)',0,'There is no log factor.']]}
]};

L.check2={t:'Checkpoint: test out of Unit 2',check:true,prob:'findanagrams',cards:`
<p>Frequency counting meets the sliding window from Unit 1. Solve it, with all tests passing, and the unit is complete.</p>
<p>A fixed-size window plus a 26-letter counter is the whole idea; the hard part is making each step O(1) instead of comparing 26 counts (or re-counting the window) every time.</p>`};

L.llbasics={t:'Linked lists: nodes and pointers',viz:'llinsert',cards:`
<p>A linked list is a chain of small objects, each holding a value and a reference to the next one. In interviews it is always this class (the problems here provide it):</p>
${K(`class ListNode(var v: Int, var next: ListNode? = null)`)}
<p><b>Costs:</b> getting the k-th element walks k nodes: <b>O(k)</b>, no random access. Inserting or removing <i>after a node you already hold</i> is <b>O(1)</b>: rewire two references, move nothing. Each node is a separate allocation scattered in memory, so in practice it is much slower to scan than an array.</p>
<p><b>Dummy head (sentinel).</b> Many bugs come from the head changing (deleting the first node, building a result). Create <code>val dummy = ListNode(0)</code>, attach the real list to <code>dummy.next</code>, work uniformly, and return <code>dummy.next</code>. No special case for the head.</p>
<p><b>In real Kotlin code</b> you rarely want <code>java.util.LinkedList</code>: <code>ArrayList</code> and <code>ArrayDeque</code> win on almost everything. Linked lists matter in interviews because they test careful pointer work: draw the boxes, and say what each reference points to before and after every assignment.</p>`,
quiz:[
{q:'Getting the k-th node of a singly linked list costs:',o:[['O(k)',1,'You must follow k next references from the head.'],['O(1)',0,'Only arrays give random access.'],['O(log k)',0,'There is no structure to binary-search.']]},
{q:'You hold the node before X. Removing X costs:',o:[['O(1): prev.next = prev.next?.next',1,'Just rewire one reference.'],['O(n): everything after X must shift',0,'That is an array. Nodes don\'t move.'],['O(n): you must find X first',0,'You already hold its predecessor.']]},
{q:'Why use a dummy head node?',o:[['So the real head can change without special-case code',1,'Insertions and deletions at the front become the same as anywhere else.'],['To make the list doubly linked',0,'It adds no prev pointers.'],['To store the length',0,'Its value is unused.']]},
{q:'A queue in production Kotlin: which class?',o:[['ArrayDeque',1,'Contiguous memory, no per-element node allocation.'],['java.util.LinkedList',0,'It works, but allocates a node per element and is slower in practice.'],['A hand-written linked list',0,'Only in an interview, when asked.']]}
]};

L.reverse={t:'Reversing a list',viz:'llrev',prob:'reverse',cards:`
<p>The most-asked linked list question, and the building block of harder ones (reorder, palindrome check, reverse in groups). Three references walk the list: <code>prev</code>, <code>cur</code>, and a saved <code>next</code>.</p>
${K(`var prev: ListNode? = null
var cur = head
while (cur != null) {
    val next = cur.next   // 1. save the rest
    cur.next = prev       // 2. flip this link
    prev = cur            // 3. step forward
    cur = next
}
return prev               // the old tail is the new head`)}
<p><b>The order is the whole trick:</b> if you flip <code>cur.next</code> before saving it, you lose the rest of the list. Say the invariant out loud: <i>everything behind prev is already reversed; everything from cur on is untouched.</i></p>
<p>The recursive version is elegant but uses <b>O(n) stack</b>. On a JVM default stack, a list of 10⁵ nodes can throw StackOverflowError. Prefer the loop, and mention why.</p>`,
quiz:[
{q:'Inside the loop, which must happen first?',o:[['val next = cur.next',1,'Otherwise flipping cur.next loses the rest of the list.'],['cur.next = prev',0,'Then the original next is gone.'],['prev = cur',0,'Order matters less here, but saving next must come before the flip.']]},
{q:'Extra space of the iterative reversal:',o:[['O(1)',1,'Three references, whatever the length.'],['O(n)',0,'That is the recursive version (call stack).'],['O(log n)',0,'Nothing halves.']]},
{q:'When the loop ends, the new head is:',o:[['prev',1,'cur is null; prev is the last node processed, the old tail.'],['cur',0,'cur is null at the end.'],['head',0,'The old head is now the tail.']]}
]};

L.runner={t:'Fast and slow pointers',viz:'floyd',prob:'cycle',cards:`
<p>Two pointers walk the same list at different speeds: <b>slow</b> moves 1 step, <b>fast</b> moves 2. Three classic uses:</p>
<p>• <b>Middle node:</b> when fast falls off the end, slow is in the middle. One pass, no length needed.<br>
• <b>Cycle detection (Floyd):</b> if there is a cycle, fast laps slow and they meet. Inside the cycle the gap shrinks by exactly one per step, so fast can't jump over slow. If fast reaches null, there is no cycle.<br>
• <b>Where the cycle starts:</b> after they meet, put one pointer back at the head and move both 1 step at a time. They meet again exactly at the cycle's first node.</p>
<p><b>Why phase two works:</b> say the cycle starts after a steps and the meeting point is b steps into the cycle of length c. Slow walked a + b, fast walked 2(a + b), and the extra a + b is a whole number of laps. So a ≡ c − b (mod c): walking a more steps from the meeting point lands on the cycle's start, exactly when the head pointer gets there.</p>
<p>A <code>HashSet</code> of visited nodes also works in O(n) time, but O(n) space. Floyd is O(1) space: that's what the interviewer is waiting for.</p>`,
quiz:[
{q:'Why can\'t fast skip over slow inside a cycle?',o:[['Each step the gap between them shrinks by exactly 1',1,'Fast gains 1 per step, so the gap hits 0.'],['Fast checks every node it passes',0,'It doesn\'t; the gap argument is the reason.'],['The cycle length is always even',0,'It can be anything.']]},
{q:'To find the middle in one pass:',o:[['Move fast 2 and slow 1; when fast ends, slow is in the middle',1,'Classic runner technique.'],['Count the length, then walk half',0,'That is two passes. Fine, but not what was asked.'],['Reverse the list first',0,'Unnecessary and destructive.']]},
{q:'After slow and fast meet, how do you find where the cycle starts?',o:[['Reset one pointer to head; move both 1 step until they meet',1,'They meet at the first node of the cycle.'],['The meeting node is the start',0,'Usually not: it\'s b steps into the cycle.'],['Walk fast twice around',0,'That finds the cycle length, not its start.']]},
{q:'Floyd\'s algorithm vs a HashSet of visited nodes:',o:[['Both O(n) time; Floyd uses O(1) space',1,'That\'s why Floyd is preferred.'],['Floyd is O(log n) time',0,'It\'s linear.'],['The HashSet is wrong with duplicate values',0,'Not if it stores node references (identity), not values.']]}
]};

L.merge={t:'Merging lists',viz:'llmerge',prob:'merge',cards:`
<p>Merging two sorted lists is the merge step of merge sort, done by relinking existing nodes: no new nodes, <b>O(n + m)</b> time, <b>O(1)</b> extra space.</p>
<p>Use a dummy node and a <code>tail</code> reference. While both lists have nodes, attach the smaller head to <code>tail.next</code> and advance that list. When one runs out, attach the rest of the other in one step: it's already sorted.</p>
<p>Use <code>&lt;=</code> when comparing, so equal values keep their original order (a <i>stable</i> merge). Interviewers sometimes ask.</p>
<p><b>Follow-ups to expect:</b> merge k sorted lists (a min-heap of the k heads: O(N log k)), and sort a linked list (merge sort: split with fast/slow, sort halves, merge; O(n log n) and no random access needed).</p>`,
quiz:[
{q:'Merging two sorted lists of sizes n and m by relinking: extra space?',o:[['O(1)',1,'Only a dummy node and a few references.'],['O(n + m)',0,'Only if you copy values into new nodes.'],['O(log(n + m))',0,'There\'s no recursion in the loop version.']]},
{q:'One list runs out. What do you do with the other?',o:[['Attach its remaining nodes in one step: tail.next = rest',1,'They are already sorted.'],['Keep looping node by node',0,'Correct, but needless work.'],['Sort the remainder',0,'It\'s already sorted.']]},
{q:'Merging k sorted lists with N nodes in total. Best approach?',o:[['A min-heap of the current heads: O(N log k)',1,'Each pop and push is O(log k).'],['Merge them one after another into the result: O(N log k)',0,'That is O(N·k) in the worst case.'],['Concatenate and sort: O(N)',0,'Sorting is O(N log N).']]}
]};

L.lru={t:'Design: LRU cache',viz:'lru',prob:'lru',cards:`
<p>A classic design-in-code question: a cache with a fixed capacity where <code>get</code> and <code>put</code> are both <b>O(1)</b>, and a put on a full cache evicts the <b>least recently used</b> key. Reading a key counts as using it.</p>
<p><b>Two structures, each covering the other's weakness:</b> a <code>HashMap&lt;Int, Node&gt;</code> finds a key's node in O(1); a <b>doubly linked list</b> keeps nodes in recency order and can unlink any node in O(1), because each node knows its <code>prev</code>. Most recent at the front, least recent at the back.</p>
<p><b>get(k):</b> look up the node; if found, unlink it and push it to the front. <b>put(k, v):</b> if present, update and move to front; otherwise, if full, remove the back node (and its map entry), then insert at the front. Two dummy nodes (head and tail) remove all null checks.</p>
<p><b>Kotlin shortcut:</b> <code>LinkedHashMap(16, 0.75f, true)</code> with <code>removeEldestEntry</code> overridden is an LRU cache in five lines. Mention it, then build the real thing: that's what is being tested.</p>`,
quiz:[
{q:'Why a doubly linked list and not a singly linked one?',o:[['To unlink an arbitrary node in O(1), you need its prev',1,'With only next you must walk to find the predecessor.'],['To iterate backwards for printing',0,'Not the reason.'],['Doubly linked lists use less memory',0,'They use more.']]},
{q:'What does the HashMap store?',o:[['Key → the list node holding that key',1,'So you can jump straight to the node and move it.'],['Key → value only',0,'Then you can\'t find the node to move in O(1).'],['Recency order',0,'That\'s the list\'s job.']]},
{q:'get(k) finds the key. Besides returning the value it must:',o:[['Move that node to the front (most recent)',1,'A read is a use.'],['Nothing else',0,'Then the eviction order is wrong.'],['Evict the least recent key',0,'Only put evicts, when full.']]},
{q:'On eviction, what must you remove?',o:[['The tail node from the list and its key from the map',1,'That\'s why each node stores its key too.'],['Only the tail node',0,'The map would still point at it.'],['The head node',0,'The head is the most recent.']]}
]};

L.check3={t:'Checkpoint: test out of Unit 3',check:true,prob:'reorder',cards:`
<p>One problem that needs three techniques from this unit, in the right order. Solve it with all tests passing and the unit is complete.</p>
<p>It must be O(n) time and O(1) extra space: no copying into an array.</p>`};

L.stackq={t:'Stacks and queues',viz:'stackq',cards:`
<p>Two of the simplest structures, and two of the most useful:</p>
<p>• <b>Stack, LIFO</b> (last in, first out): push and pop at the same end. Undo history, the call stack, matching brackets, DFS, "the most recent unresolved thing".<br>
• <b>Queue, FIFO</b> (first in, first out): add at the back, remove from the front. Task queues, buffering, BFS, "process in arrival order".</p>
<p><b>In Kotlin, use <code>ArrayDeque</code> for both.</b> <code>addLast</code>/<code>removeLast</code>/<code>last()</code> make a stack; <code>addLast</code>/<code>removeFirst</code>/<code>first()</code> make a queue. All O(1) amortized, backed by a circular array. Avoid <code>java.util.Stack</code> (synchronized, legacy, extends Vector) and avoid <code>LinkedList</code> as a queue (a node per element).</p>
<p><b>Careful with Java's <code>ArrayDeque.push</code>/<code>pop</code></b>: they work at the <i>front</i>. Kotlin's own <code>kotlin.collections.ArrayDeque</code> has no push/pop; say <code>addLast</code>/<code>removeLast</code> and the reader knows exactly which end you mean.</p>
<p><b>Interview signal:</b> if the problem says "nearest", "most recent", "matching" or "undo", think stack. If it says "in order", "level by level" or "first come", think queue.</p>`,
quiz:[
{q:'Which structure for "undo the most recent action"?',o:[['Stack',1,'The last action done is the first undone: LIFO.'],['Queue',0,'A queue would undo the oldest action first.'],['Heap',0,'Nothing is ordered by priority here.']]},
{q:'Idiomatic Kotlin stack:',o:[['ArrayDeque<T> with addLast / removeLast',1,'O(1) amortized, contiguous memory.'],['java.util.Stack',0,'Legacy and synchronized: slower for no benefit.'],['LinkedList<T>',0,'Works, but allocates a node per element.']]},
{q:'BFS over a graph processes nodes level by level. It needs:',o:[['A queue',1,'First discovered, first processed: that is what keeps levels in order.'],['A stack',0,'A stack gives DFS order.'],['A sorted list',0,'Sorting is unnecessary for plain BFS.']]}
]};

L.brackets={t:'Matching brackets',viz:'brackets',prob:'brackets',cards:`
<p>The classic stack problem: is a string of <code>()[]{}</code> correctly nested? Every closing bracket must match the <b>most recent unmatched</b> opening one, which is exactly what a stack's top is.</p>
${K(`for (c in s) when (c) {
    '(', '[', '{' -> st.addLast(c)
    else -> {
        val open = st.removeLastOrNull() ?: return false   // nothing to close
        if (!matches(open, c)) return false                // wrong kind
    }
}
return st.isEmpty()                                        // nothing left open`)}
<p><b>The three ways to fail</b>, which interviewers check: a closer with an empty stack (<code>")("</code>), a closer of the wrong kind (<code>"([)]"</code>), and openers left over at the end (<code>"(("</code>). Forgetting the last one is the most common bug.</p>
<p>Same pattern, other problems: simplify a Unix path (<code>..</code> pops), evaluate expressions, remove adjacent duplicates, decode <code>3[ab]</code>.</p>`,
quiz:[
{q:'"([)]": where does the stack algorithm fail?',o:[['At ")": the top is "[", which doesn\'t match',1,'Closers must match the most recent opener.'],['At the end: the stack is not empty',0,'It fails earlier, at the mismatch.'],['It returns true: all counts are equal',0,'Counting alone can\'t see nesting; that\'s why we need a stack.']]},
{q:'Why isn\'t counting opens and closes enough?',o:[['Counts ignore order and kind: ")(" and "([)]" balance but are invalid',1,'Only a stack tracks which opener is still waiting.'],['Counting is O(n²)',0,'It\'s O(n); it\'s just wrong.'],['Counting fails on empty strings',0,'Empty is valid in both approaches.']]},
{q:'The loop ends with "((" on the stack. Return:',o:[['false',1,'Unclosed openers make it invalid.'],['true',0,'Every opener needs a closer.'],['It depends on the length',0,'Any leftover opener means invalid.']]}
]};

L.minstack={t:'Design: min-stack',viz:'minstack',prob:'minstack',cards:`
<p>A stack that also answers <code>getMin()</code> in <b>O(1)</b>. Scanning on each call is O(n); keeping one "current min" variable breaks when you pop that minimum: what was the min before it?</p>
<p><b>The fix:</b> store, next to every value, the minimum <i>at the time it was pushed</i>. A second stack (or pairs) does it: push <code>min(x, mins.last())</code>; pop both together. The top of the min stack is always the min of everything currently in the stack.</p>
<p>This is a general trick: <b>a stack can remember any "prefix aggregate"</b> (min, max, sum, count of something) because it only ever removes the most recent element, which restores the previous aggregate for free.</p>
<p><b>Space follow-up:</b> push onto the min stack only when <code>x &lt;= current min</code> (note the <code>&lt;=</code> for duplicates) and pop from it only when the popped value equals its top. Same O(1) time, less memory when the minimum rarely changes.</p>`,
quiz:[
{q:'Why does one "currentMin" variable fail?',o:[['After popping the minimum you don\'t know the previous one',1,'You\'d have to rescan: O(n).'],['It overflows',0,'Not the issue.'],['It can\'t handle negative numbers',0,'Negative values are no problem for it.']]},
{q:'With the space optimization, why push to the min stack when x == current min?',o:[['Otherwise popping one duplicate would lose a minimum still in the stack',1,'Two 1s pushed, one popped: the min must still be 1.'],['To keep both stacks the same size',0,'The optimization makes them different sizes on purpose.'],['It\'s not needed',0,'Without it, duplicates break getMin.']]},
{q:'Which other aggregate can a stack keep in O(1) the same way?',o:[['The max (or a running sum) of all current elements',1,'Any value determined by the prefix works.'],['The median',0,'The median isn\'t restorable from the previous one alone; that\'s a two-heaps problem.'],['The k-th smallest',0,'Needs an order-statistics structure.']]}
]};

L.queue2={t:'Queue from two stacks',viz:'queue2',cards:`
<p>A classic "prove you understand amortized cost" question: implement a FIFO queue using only two stacks.</p>
<p><b>Idea:</b> an <code>inbox</code> stack receives every push. To dequeue, take from an <code>outbox</code> stack; if the outbox is empty, pour the entire inbox into it, which reverses the order, so the oldest element ends on top.</p>
${K(`fun push(x: Int) = inbox.addLast(x)
fun pop(): Int {
    if (outbox.isEmpty()) while (inbox.isNotEmpty()) outbox.addLast(inbox.removeLast())
    return outbox.removeLast()
}`)}
<p><b>Cost:</b> a single pop can be O(n) (the pour). But each element is moved from inbox to outbox <b>at most once</b> in its life: pushed once, moved once, popped once. So n operations cost O(n) total: <b>O(1) amortized</b> per operation.</p>
<p>Only pour when the outbox is <i>empty</i>. Pouring while it still has elements puts newer items on top of older ones and breaks FIFO.</p>`,
quiz:[
{q:'When should you move elements from inbox to outbox?',o:[['Only when the outbox is empty',1,'Otherwise newer elements land above older ones.'],['On every push',0,'That makes every push O(n).'],['On every pop',0,'Breaks the order whenever the outbox still has items.']]},
{q:'Amortized cost per operation:',o:[['O(1): each element moves between stacks at most once',1,'Charge the move to the element\'s own push.'],['O(n): a pop can move everything',0,'That\'s the worst single operation, not the average over a sequence.'],['O(log n)',0,'No halving here.']]},
{q:'Push 1, 2, 3. Pop. Push 4. Pop, pop, pop. The pops return:',o:[['1, 2, 3, 4',1,'FIFO order, preserved across the second push.'],['1, 4, 3, 2',0,'That would happen if you poured into a non-empty outbox.'],['3, 2, 1, 4',0,'That\'s stack order.']]}
]};

L.monostack={t:'Monotonic stacks',viz:'monostack',prob:'dailytemps',cards:`
<p>"For each element, find the next one to the right that is bigger" looks like O(n²): scan right from every position. A <b>monotonic stack</b> does it in <b>O(n)</b>.</p>
<p>Walk left to right and keep a stack of indices <b>still waiting</b> for their answer. Their values are decreasing from bottom to top (otherwise the lower one would already have its answer). When a new element arrives, it answers every waiting index with a smaller value: pop them, record the answer, then push the new index.</p>
${K(`for (i in t.indices) {
    while (st.isNotEmpty() && t[st.last()] < t[i]) {
        val j = st.removeLast()
        res[j] = i - j          // days until warmer
    }
    st.addLast(i)
}`)}
<p><b>Why O(n):</b> every index is pushed once and popped at most once. The inner while loop does n pops in total, across the whole run.</p>
<p><b>Variants:</b> next smaller (flip the comparison), previous greater (look at what's on the stack after popping), stock span, and the hard one: largest rectangle in a histogram, where each bar is popped exactly when you find how far it can extend.</p>`,
quiz:[
{q:'In "next warmer day", what does the stack hold?',o:[['Indices of days still waiting for a warmer day',1,'Their temperatures decrease from bottom to top.'],['The warmest temperatures seen so far',0,'It holds unresolved positions, not a running max.'],['All indices in order',0,'Resolved ones are popped.']]},
{q:'Why is the while loop inside the for loop still O(n) overall?',o:[['Each index is pushed once and popped at most once',1,'Total pops ≤ n.'],['The stack never has more than 2 elements',0,'It can hold n (a cooling streak).'],['Temperatures are bounded',0,'The bound doesn\'t matter.']]},
{q:'t = [50, 50, 50]. With "<" in the comparison, the answers are:',o:[['[0, 0, 0]: equal is not warmer',1,'Equal values don\'t pop each other.'],['[1, 1, 0]',0,'That would use <=, treating equal as warmer.'],['[2, 1, 0]',0,'No day is warmer.']]}
]};

L.check4={t:'Checkpoint: test out of Unit 4',check:true,prob:'histogram',cards:`
<p>The hardest monotonic-stack classic, and a favourite at Google. Solve it with all tests passing and the unit is complete.</p>
<p>The naive O(n²) "expand from every bar" won't pass the large tests. Think about when a bar's rectangle can't be extended any further to the right.</p>`};

L.sorting={t:'Sorting: what interviews expect',viz:'mergesort',cards:`
<p>You'll rarely write a sort from scratch, but you must know what the library does and when it matters.</p>
<p><b>Merge sort:</b> split in half, sort both, merge. Always <b>O(n log n)</b>, <b>stable</b> (equal elements keep their order), O(n) extra space. <b>Quick sort:</b> partition around a pivot, recurse. O(n log n) on average, in place, but <b>O(n²)</b> with consistently bad pivots (e.g. always the last element on sorted input). Random pivots make that astronomically unlikely.</p>
<p><b>On the JVM:</b> sorting primitives (<code>IntArray.sort()</code>) uses a dual-pivot quicksort: fast, not stable (stability means nothing for plain ints anyway). Sorting objects (<code>sortedBy</code>, <code>sortWith</code>, <code>Collections.sort</code>) uses TimSort: a stable merge-sort hybrid, very fast on partly sorted data.</p>
${K(`people.sortedWith(compareBy<Person>({ it.age }).thenByDescending { it.name })`)}
<p><b>Lower bound:</b> any comparison sort needs Ω(n log n) comparisons. To beat it you need structure: counting sort or bucket sort for small integer ranges, O(n + range).</p>
<p><b>Interview habit:</b> "sort first" is often the key step (intervals, two pointers, deduplication). Say the cost: O(n log n) time, plus the space the sort uses.</p>`,
quiz:[
{q:'Sort employees by department, keeping the existing name order inside each department. You need:',o:[['A stable sort: sortedBy { it.dept } on objects (TimSort) is stable',1,'Equal keys keep their previous relative order.'],['Any sort: order within equal keys is always preserved',0,'Only stable sorts guarantee it.'],['Quick sort',0,'Classic quick sort isn\'t stable.']]},
{q:'Quick sort that always picks the last element as pivot, on already sorted input:',o:[['O(n²): every partition peels off one element',1,'Random (or median-of-three) pivots avoid it.'],['O(n log n)',0,'Only with balanced partitions.'],['O(n)',0,'No comparison sort is O(n) in general.']]},
{q:'Sort 10⁷ exam scores in 0..100. Fastest approach:',o:[['Counting sort: O(n + 101)',1,'Small integer range beats the comparison lower bound.'],['Merge sort',0,'O(n log n) works, but counting is linear here.'],['Insertion sort',0,'O(n²) on 10⁷ items: hopeless.']]}
]};

L.quickselect={t:'Quickselect and the k-th element',viz:'partition',prob:'kth',cards:`
<p>"Find the k-th largest" doesn't need a full sort. Three answers, in the order to say them:</p>
<p>• <b>Sort</b>, take index n − k: O(n log n). Fine as a first answer.<br>
• <b>Min-heap of size k</b>: keep the k largest seen; the top is the answer. O(n log k), and it works on a stream.<br>
• <b>Quickselect</b>: partition like quick sort, but recurse only into the side containing the target index. <b>O(n) on average</b>.</p>
<p><b>Partitioning:</b> pick a pivot; move smaller elements left and larger ones right. After it, the pivot (or the block of pivot-equal values) is at its final sorted position. If that's the target index, done; otherwise continue on one side only: n + n/2 + n/4 + … ≈ 2n.</p>
<p><b>Two traps the tests check:</b> a fixed pivot on sorted input degrades to O(n²) (use a random pivot), and many equal values do too with a plain two-way partition. A <b>3-way partition</b> (&lt; pivot | = pivot | &gt; pivot) handles duplicates in one pass.</p>`,
quiz:[
{q:'Average time of quickselect:',o:[['O(n)',1,'Each step keeps about half: n + n/2 + n/4 + … ≈ 2n.'],['O(n log n)',0,'That\'s quick sort, which recurses into both sides.'],['O(log n)',0,'You must look at every element at least once.']]},
{q:'Top 100 values from a stream of 10⁹ numbers that doesn\'t fit in memory:',o:[['A min-heap of size 100',1,'O(n log k) time, O(k) memory, one pass.'],['Quickselect',0,'Needs all the data in memory.'],['Sort everything',0,'Doesn\'t fit, and wasteful.']]},
{q:'An array of 10⁵ equal values with a two-way (Lomuto) partition:',o:[['Degrades to O(n²): every partition is maximally unbalanced',1,'A 3-way partition fixes it.'],['Finishes in one step',0,'Only with a 3-way partition.'],['Throws',0,'It\'s just slow.']]}
]};

L.bsearch={t:'Binary search without bugs',viz:'bsearch',prob:'searchrange',cards:`
<p>Binary search is easy to describe and famously easy to get wrong. Pick <b>one template</b> and use it everywhere: the half-open <b>lower bound</b>, which returns the first index whose value is ≥ x:</p>
${K(`var lo = 0; var hi = a.size          // answer is in [lo, hi]
while (lo < hi) {
    val mid = lo + (hi - lo) / 2      // never (lo + hi) / 2
    if (a[mid] < x) lo = mid + 1      // mid is too small: exclude it
    else hi = mid                     // mid might be the answer: keep it
}
return lo                             // first index with a[i] >= x (or a.size)`)}
<p><b>Why it can't loop forever:</b> mid is always &lt; hi, so either lo grows or hi shrinks. <b>Why it can't overflow:</b> <code>lo + (hi − lo) / 2</code>.</p>
<p><b>Everything else derives from it:</b> first occurrence of x = lowerBound(x) if a[it] == x. Last occurrence = lowerBound(x + 1) − 1 (use Long for x + 1 if x can be Int.MAX_VALUE). Count of x = the difference. Insertion point = lowerBound itself.</p>
<p><b>Kotlin:</b> <code>a.binarySearch(x)</code> returns <i>some</i> index of x, not necessarily the first, or −(insertionPoint) − 1. Know that before relying on it with duplicates.</p>`,
quiz:[
{q:'a = [1, 3, 3, 3, 8]. lowerBound(3) and lowerBound(4):',o:[['1 and 4',1,'First index ≥ 3 is 1; first ≥ 4 is 4 (the 8). So 3 occupies 1..3.'],['1 and 3',0,'lowerBound(4) points past all the 3s.'],['3 and 4',0,'Lower bound gives the first 3, not the last.']]},
{q:'Why lo + (hi − lo) / 2 instead of (lo + hi) / 2?',o:[['lo + hi can overflow Int when searching large ranges',1,'Common when binary-searching over values, not indexes.'],['It\'s faster',0,'Same speed.'],['It rounds up',0,'Both round down.']]},
{q:'Kotlin\'s a.binarySearch(3) on [1, 3, 3, 3, 8] returns:',o:[['Some index of a 3, not necessarily the first',1,'With duplicates it\'s unspecified which one.'],['Always 1',0,'Not guaranteed.'],['−2',0,'Negative means not found.']]}
]};

L.rotated={t:'Rotated arrays',viz:'rotsearch',prob:'rotated',cards:`
<p>A sorted array rotated at an unknown point, like <code>[4,5,6,7,0,1,2]</code>, can still be searched in <b>O(log n)</b>. The key fact: split it anywhere and <b>at least one half is normally sorted</b>.</p>
<p>At each step compare <code>a[lo]</code> with <code>a[mid]</code>:</p>
<p>• <code>a[lo] &lt;= a[mid]</code>: the left half is sorted. If the target lies in <code>[a[lo], a[mid])</code>, go left; otherwise go right.<br>
• otherwise the right half is sorted: if the target lies in <code>(a[mid], a[hi]]</code>, go right; otherwise left.</p>
<p>You only ever check a range on the half you <i>know</i> is sorted. That's the whole trick.</p>
<p><b>Related:</b> the minimum (the rotation point) is found the same way: if <code>a[mid] &gt; a[hi]</code> the minimum is to the right of mid, else at mid or to its left. <b>Duplicates</b> break the "which half is sorted" test (<code>[1,1,1,0,1]</code>): then the worst case becomes O(n). Mention it if asked.</p>`,
quiz:[
{q:'In [4,5,6,7,0,1,2], lo=0, mid=3 (value 7). Which half is sorted?',o:[['The left half: a[lo]=4 ≤ a[mid]=7',1,'4,5,6,7 is in order.'],['The right half',0,'7,0,1,2 contains the rotation point.'],['Neither',0,'At least one half is always sorted.']]},
{q:'Same array, target 1. Where next?',o:[['Right: 1 is not in [4, 7)',1,'Only the sorted half allows a range check; 1 isn\'t there.'],['Left',0,'The left half only holds 4..7.'],['Return −1',0,'It is in the array.']]},
{q:'With duplicates allowed, worst-case time becomes:',o:[['O(n)',1,'When a[lo] == a[mid] == a[hi] you can\'t tell which half is sorted.'],['O(log n) still',0,'Duplicates can hide the rotation point.'],['O(n log n)',0,'You can always fall back to a scan.']]}
]};

L.answer={t:'Binary search on the answer',viz:'answer',prob:'koko',cards:`
<p>The most valuable binary-search idea for interviews: you often aren't searching an array but a <b>range of possible answers</b>.</p>
<p>The pattern: "find the <b>minimum</b> X such that something is <b>feasible</b>", where feasibility is <b>monotonic</b>: if X works, any bigger X works too. Then binary-search X over its range and test feasibility at each mid with a greedy O(n) check.</p>
${K(`var lo = minPossible; var hi = maxPossible
while (lo < hi) {
    val mid = lo + (hi - lo) / 2
    if (feasible(mid)) hi = mid else lo = mid + 1
}
return lo   // the smallest feasible value`)}
<p><b>Total cost:</b> O(n · log(range)). With a range up to 10⁹ that's about 30 feasibility checks.</p>
<p><b>Spot it:</b> "minimum speed / capacity / time so that…", "maximize the minimum distance", "split into k parts minimizing the largest". If you can write "can it be done with X?" quickly, and the answer flips from no to yes only once, this is it.</p>
<p><b>Overflow:</b> feasibility often sums things (hours, totals): use Long.</p>`,
quiz:[
{q:'What property makes binary search on the answer valid?',o:[['Feasibility is monotonic: once X works, every larger X works',1,'So there\'s a single boundary to find.'],['The input is sorted',0,'The input usually isn\'t sorted at all.'],['The answer is an index',0,'It\'s usually a value: speed, capacity, time.']]},
{q:'Piles up to 10⁹, n = 10⁵. Cost of the approach:',o:[['O(n log 10⁹) ≈ 30 passes over the piles',1,'One O(n) check per binary-search step.'],['O(10⁹ · n)',0,'That\'s trying every speed.'],['O(n log n)',0,'No sorting needed.']]},
{q:'Your hours sum is an Int and the piles are huge. What breaks?',o:[['The sum overflows and the check gives nonsense',1,'Sum in Long.'],['The binary search runs forever',0,'It\'s the check that is wrong, not the loop.'],['Nothing',0,'10⁵ piles × 10⁹ is far beyond Int.']]}
]};

L.check5={t:'Checkpoint: test out of Unit 5',check:true,prob:'splitarray',cards:`
<p>Binary search on the answer plus a greedy check, with numbers too big for Int. Solve it with all tests passing and the unit is complete.</p>
<p>First ask: what's the smallest and largest possible answer, and how would you check whether a given candidate works?</p>`};

L.treebasics={t:'Trees and recursion',viz:'traverse',cards:`
<p>A binary tree node has a value and up to two children. Interviews use this class (provided in the problems):</p>
${K(`class TreeNode(var v: Int, var left: TreeNode? = null, var right: TreeNode? = null)`)}
<p><b>Almost every tree solution is "solve it for the children, combine at the node".</b> Write the function for one node assuming it already works for the subtrees, and handle <code>null</code> as the base case:</p>
${K(`fun height(t: TreeNode?): Int = if (t == null) 0 else 1 + maxOf(height(t.left), height(t.right))`)}
<p><b>Depth-first orders</b>, named by when you visit the node: <b>pre-order</b> (node, left, right: copying a tree), <b>in-order</b> (left, node, right: on a BST this is sorted order), <b>post-order</b> (left, right, node: when the node needs its children's answers, like height or deleting).</p>
<p><b>Costs:</b> visiting every node is O(n) time. Recursion uses O(h) stack, where h is the height: O(log n) for balanced trees but O(n) for a degenerate "linked list" tree. For very deep trees an explicit stack avoids StackOverflowError. Say this out loud.</p>`,
quiz:[
{q:'In-order traversal of a binary search tree gives:',o:[['The values in sorted order',1,'Left subtree < node < right subtree, visited in that order.'],['The values level by level',0,'That\'s BFS.'],['Reverse sorted order',0,'Only if you visit right before left.']]},
{q:'Space used by recursive DFS on a tree of height h:',o:[['O(h) for the call stack',1,'Balanced: O(log n). Degenerate chain: O(n).'],['O(1)',0,'Each pending call takes a stack frame.'],['O(n) always',0,'Only for very unbalanced trees.']]},
{q:'Computing the height needs the children\'s heights first. Which order?',o:[['Post-order',1,'Children first, then the node combines.'],['Pre-order',0,'The node is visited before its children are done.'],['In-order',0,'Still visits the node before the right child.']]}
]};

L.treebfs={t:'Breadth-first: level by level',viz:'levels',prob:'levelorder',cards:`
<p>Some questions are about <b>levels</b>: print level by level, the rightmost node of each level, the minimum depth, zigzag order. Use <b>BFS with a queue</b>.</p>
${K(`val q = ArrayDeque<TreeNode>(); q.addLast(root)
while (q.isNotEmpty()) {
    repeat(q.size) {               // exactly the nodes of the current level
        val t = q.removeFirst()
        // … use t …
        t.left?.let { q.addLast(it) }; t.right?.let { q.addLast(it) }
    }
}`)}
<p><b>The trick:</b> read <code>q.size</code> at the start of each round. Those are exactly the nodes of this level; their children, added during the round, belong to the next one.</p>
<p><b>BFS vs DFS:</b> both O(n) time. BFS uses O(width) memory (up to n/2 on the last level of a full tree), DFS uses O(height). For "minimum depth" BFS can stop at the first leaf it meets; DFS must explore everything.</p>`,
quiz:[
{q:'Why read q.size before the inner loop?',o:[['It\'s the number of nodes in the current level; children added during the loop belong to the next level',1,'That separates levels.'],['For speed',0,'It\'s about correctness.'],['Because size changes to 0',0,'It grows as children are added.']]},
{q:'Minimum depth of a tree (root to nearest leaf). Which is naturally faster?',o:[['BFS: stop at the first leaf found',1,'DFS has to look at every path.'],['DFS: it uses less memory',0,'Less memory, but it can\'t stop early.'],['They always do the same work',0,'BFS can stop early.']]},
{q:'Memory of BFS on a complete tree of n nodes:',o:[['O(n): the last level holds about n/2 nodes',1,'The queue holds a whole level.'],['O(log n)',0,'That\'s DFS on a balanced tree.'],['O(1)',0,'The queue grows.']]}
]};

L.bst={t:'Binary search trees',viz:'bstcheck',prob:'validbst',cards:`
<p>A BST keeps <b>every</b> value in the left subtree smaller than the node and every value in the right subtree larger. Search, insert and delete walk one path: <b>O(h)</b>. That's O(log n) only if the tree stays balanced (red-black trees, AVL). Kotlin's <code>TreeMap</code>/<code>TreeSet</code> are red-black trees: sorted maps with <code>floorKey</code>, <code>ceilingKey</code> and range views.</p>
<p><b>The classic validation bug:</b> checking only <code>left.v &lt; node.v &lt; right.v</code> at each node. That misses a grandchild that's on the wrong side of an ancestor:</p>
${K(`    5
   / \\
  4   6
     / \\
    3   7      ← 3 is in 5's right subtree, but 3 < 5`)}
<p><b>Fix:</b> pass down the allowed range. Going left, the node's value becomes the new upper bound; going right, the new lower bound. Use Long bounds (or nullable ones) so values equal to Int.MIN_VALUE/MAX_VALUE work.</p>
<p><b>Alternative:</b> an in-order traversal must be strictly increasing. Compare each value with the previous one.</p>`,
quiz:[
{q:'Why isn\'t "left child < node < right child" at every node enough?',o:[['A deeper node can violate an ancestor\'s bound',1,'Like 3 in the right subtree of 5.'],['It is enough',0,'The classic counterexample says otherwise.'],['Because of duplicates only',0,'The bug exists without duplicates.']]},
{q:'Search in a BST built by inserting 1, 2, 3, …, n in order:',o:[['O(n): the tree is a chain',1,'Unbalanced BSTs degrade; balanced ones (TreeMap) don\'t.'],['O(log n)',0,'Only if balanced.'],['O(1)',0,'You still walk a path from the root.']]},
{q:'Why Long bounds in validation?',o:[['So a node with value Int.MIN_VALUE or Int.MAX_VALUE isn\'t rejected by a sentinel',1,'Int sentinels collide with real values.'],['Because sums overflow',0,'Nothing is summed.'],['It\'s faster',0,'Same speed.']]}
]};

L.lca={t:'Lowest common ancestor',viz:'lcaviz',prob:'lca',cards:`
<p>The LCA of p and q is the deepest node that has both in its subtree (a node counts as its own descendant). It's a favourite because the recursive answer is short and the reasoning is subtle.</p>
${K(`fun go(t: TreeNode?): TreeNode? {
    if (t == null || t.v == p || t.v == q) return t
    val l = go(t.left); val r = go(t.right)
    return if (l != null && r != null) t else l ?: r
}`)}
<p><b>Read the return value as "what I found below me":</b> null (neither), p or q (one of them), or the answer itself. If both sides report something, this node is where the paths split: it's the LCA. If only one side does, pass it up.</p>
<p><b>Edge case handled for free:</b> if p is an ancestor of q, the search returns p as soon as it meets it, without looking below. That's correct, because p is then the LCA.</p>
<p><b>On a BST</b> it's simpler: walk from the root; if both values are smaller go left, both larger go right, otherwise you're at the LCA. O(h), no recursion needed.</p>`,
quiz:[
{q:'Both recursive calls return non-null at node t. This means:',o:[['p and q are in different subtrees, so t is the LCA',1,'Their paths split here.'],['p == q',0,'They\'d be found in the same place.'],['The tree is invalid',0,'It\'s the expected case.']]},
{q:'p is an ancestor of q. The function returns:',o:[['p',1,'It returns p on meeting it; p is the LCA.'],['q',0,'It never reaches q below p.'],['The root',0,'Only if p is the root.']]},
{q:'LCA on a BST in O(h) without recursion:',o:[['Walk down: both smaller go left, both larger go right, else stop',1,'The split point is the LCA.'],['In-order traversal',0,'Visits every node: O(n).'],['BFS',0,'O(n), and the BST order already tells you which way to go.']]}
]};

L.treedp={t:'Returning more than one thing',viz:'diameter',cards:`
<p>Harder tree problems need two different values per node: one to <b>return to the parent</b>, and one to <b>update a global answer</b>. Diameter, maximum path sum, longest univalue path, "is it balanced" all follow this shape.</p>
<p><b>Diameter</b> (longest path between any two nodes): a path can bend at one node, using its left and right depth. But a parent can only extend a path that goes <i>down one side</i>. So:</p>
${K(`var best = 0
fun depth(t: TreeNode?): Int {
    if (t == null) return 0
    val l = depth(t.left); val r = depth(t.right)
    best = maxOf(best, l + r)        // path bending here
    return 1 + maxOf(l, r)           // what the parent can extend
}`)}
<p><b>Say the two quantities out loud</b> in an interview: "the function returns the best downward path; the answer is the best path through any node". Mixing them up is the classic bug.</p>
<p><b>With negative values</b> (maximum path sum), a child's contribution is <code>max(0, child)</code>: you can always choose not to extend into a negative branch. But the answer must contain at least one node, so start <code>best</code> at the minimum, not 0.</p>`,
quiz:[
{q:'In the diameter function, why return 1 + max(l, r) and not l + r + 1?',o:[['The parent can only extend a path going down one side',1,'A path can\'t fork at the child and continue up.'],['To save memory',0,'Correctness, not memory.'],['l + r + 1 would overflow',0,'Depths are small; overflow isn\'t the issue.']]},
{q:'Maximum path sum, all values negative. Starting best at 0 would return:',o:[['0, which is wrong: a path needs at least one node',1,'Start at Long.MIN_VALUE.'],['The largest value',0,'Only if best starts at the minimum.'],['The sum of all nodes',0,'A path isn\'t the whole tree.']]},
{q:'Why max(0, child) when combining in maximum path sum?',o:[['Extending into a negative branch only makes the path worse; you may stop',1,'Taking 0 means "don\'t go there".'],['To avoid overflow',0,'Not the reason.'],['Because children are never negative',0,'They can be.']]}
]};

L.check6={t:'Checkpoint: test out of Unit 6',check:true,prob:'maxpathsum',cards:`
<p>The "two quantities per node" pattern, with negative values and sums beyond Int. Solve it with all tests passing and the unit is complete.</p>`};

L.heaps={t:'Heaps and priority queues',viz:'heapviz',cards:`
<p>A <b>heap</b> keeps the smallest (min-heap) or largest (max-heap) element at the top, with <b>O(log n)</b> insert and remove-top and <b>O(1)</b> peek. It's stored in a plain array: the children of index i are 2i+1 and 2i+2, and each parent is ≤ its children. Nothing else is sorted.</p>
${K(`val minHeap = java.util.PriorityQueue<Int>()
val maxHeap = java.util.PriorityQueue<Int>(compareByDescending { it })
val byCount = java.util.PriorityQueue<Pair<String, Int>>(compareBy { it.second })`)}
<p><b>How it stays a heap:</b> <code>add</code> puts the item at the end and <i>sifts it up</i> while it's smaller than its parent; <code>poll</code> moves the last item to the root and <i>sifts it down</i>. Each walks one path: O(log n).</p>
<p><b>Building from n items</b> with <code>PriorityQueue(list)</code> is O(n) (heapify), not O(n log n).</p>
<p><b>Use a heap when you repeatedly need "the next smallest/largest"</b> while items keep arriving: top-k, scheduling, k-way merge, Dijkstra, running medians. If you need it once, sorting or quickselect is simpler.</p>`,
quiz:[
{q:'Cost of peek, add and poll on a binary heap:',o:[['O(1), O(log n), O(log n)',1,'Only the top is ordered; adds and polls fix one path.'],['O(log n) each',0,'Peek just reads index 0.'],['O(1) each',0,'Adds and polls must restore the heap property.']]},
{q:'Is a heap\'s array sorted?',o:[['No: only each parent ≤ its children',1,'Iterating a PriorityQueue does not give sorted order.'],['Yes',0,'Only the top is guaranteed.'],['Only for min-heaps',0,'Neither kind is sorted.']]},
{q:'Kotlin max-heap of Ints:',o:[['PriorityQueue<Int>(compareByDescending { it })',1,'Java\'s PriorityQueue is a min-heap by default; reverse the comparator.'],['PriorityQueue<Int>()',0,'That\'s a min-heap.'],['sortedSetOf<Int>()',0,'A tree set drops duplicates and isn\'t a heap.']]}
]};

L.topk={t:'Top-k problems',viz:'topkviz',prob:'topk',cards:`
<p>"The k largest / most frequent / closest" has a standard answer: a <b>min-heap of size k</b>. Push each candidate; if the heap grows past k, poll the smallest. What remains are the k best. <b>O(n log k)</b> time, <b>O(k)</b> memory, and it works on a stream.</p>
${K(`val heap = PriorityQueue<Map.Entry<Int, Int>>(compareBy { it.value })   // min by count
for (e in counts.entries) { heap.add(e); if (heap.size > k) heap.poll() }`)}
<p>It's counter-intuitive: for the k <i>largest</i> you keep a <i>min</i>-heap, because its top is the weakest of your current k: the one to throw out when something better arrives.</p>
<p><b>Alternatives to mention:</b> sort everything (O(n log n), simplest); quickselect (O(n) average, needs all data in memory); <b>bucket sort by frequency</b> for "top k frequent": counts are at most n, so bucket i holds the values that appear i times; walk buckets from high to low. O(n).</p>`,
quiz:[
{q:'For the k largest values, the heap should be a:',o:[['Min-heap of size k: its top is the one to evict',1,'Keep the best k; drop the weakest.'],['Max-heap of size k',0,'Its top is the best one, which you want to keep.'],['Max-heap of all n',0,'Works, but O(n) memory and O(n + k log n).']]},
{q:'Top k frequent in O(n) time:',o:[['Bucket sort by frequency (frequencies are ≤ n)',1,'Bucket i holds values seen i times; read from the top.'],['A heap',0,'That\'s O(n log k).'],['Sorting by count',0,'O(n log n).']]},
{q:'The heap approach on a stream of 10⁹ items, k = 50:',o:[['Works in O(k) memory',1,'You never store more than k + 1 items.'],['Needs all 10⁹ items in memory',0,'Only quickselect or sorting would.'],['Doesn\'t work on streams',0,'It\'s the classic streaming answer.']]}
]};

L.twoheaps={t:'Running median with two heaps',viz:'twoheapviz',prob:'median',cards:`
<p>Keep the numbers split in two halves: a <b>max-heap</b> with the smaller half and a <b>min-heap</b> with the larger half. Keep them balanced (sizes equal, or the low side one bigger). Then the median is either the low side's top or the average of both tops: <b>O(1)</b> to read, <b>O(log n)</b> to add.</p>
${K(`fun addNum(x: Int) {
    low.add(x); high.add(low.poll())            // x passes through low, the largest of low moves up
    if (high.size > low.size) low.add(high.poll()) // rebalance
}
fun findMedian() = if (low.size > high.size) low.peek().toDouble()
                   else (low.peek().toLong() + high.peek()) / 2.0`)}
<p><b>The two invariants:</b> every value in low ≤ every value in high; and <code>low.size</code> is equal to or one more than <code>high.size</code>. The "push through low, then move the top" dance keeps both without any if/else on the value.</p>
<p><b>Overflow:</b> two large Ints summed for the average overflow: convert to Long (or compute <code>a + (b − a) / 2.0</code>).</p>
<p>Same idea: sliding-window median (with lazy deletion), "IPO" capital problems, scheduling with two priorities.</p>`,
quiz:[
{q:'Which heap holds the smaller half?',o:[['A max-heap, so its top is the largest of the small half',1,'That top is next to the median.'],['A min-heap',0,'Its top would be the smallest value overall, far from the median.'],['Either',0,'The orientation matters.']]},
{q:'Cost of findMedian with two heaps:',o:[['O(1)',1,'Just peek one or both tops.'],['O(log n)',0,'Only adding costs log n.'],['O(n)',0,'That would be sorting each time.']]},
{q:'Tops are 2147483647 and 2147483647. (a + b) / 2.0 with Ints gives:',o:[['A wrong negative number: a + b overflows before the division',1,'Add as Long.'],['2147483647.0',0,'Only with Long arithmetic.'],['An exception',0,'Kotlin Int overflow is silent.']]}
]};

L.intervals={t:'Intervals',viz:'mergeviz',prob:'mergeint',cards:`
<p>Interval problems almost always start the same way: <b>sort by start</b>. After that, overlapping intervals are neighbours, and one pass does the rest.</p>
${K(`for (cur in iv.sortedBy { it[0] }) {
    val last = out.lastOrNull()
    if (last != null && last[1] >= cur[0]) last[1] = maxOf(last[1], cur[1])   // overlap: extend
    else out.add(cur.copyOf())                                               // gap: start new
}`)}
<p><b>Two details that cost points:</b> use <code>maxOf</code> when extending (an interval can be swallowed by an earlier, longer one); and decide whether touching intervals like [1,4] and [4,5] overlap: ask, or follow the statement.</p>
<p><b>The family:</b> merge intervals; insert an interval; non-overlapping intervals (greedy: sort by <i>end</i>, keep the earliest-ending); interval intersection (two pointers); meeting rooms (how many overlap at once?). For that last one, either a min-heap of end times, or a <b>sweep line</b>: sort all starts and all ends separately and walk them, +1 at a start, −1 at an end.</p>`,
quiz:[
{q:'Sorted intervals [1,10], [2,3], [4,5]. Merging [2,3] into [1,10] must give:',o:[['[1,10]: use maxOf for the end',1,'Without maxOf you\'d shrink it to [1,3].'],['[1,3]',0,'That\'s the bug when you just assign cur\'s end.'],['Two intervals',0,'[2,3] is inside [1,10].']]},
{q:'First step for almost every interval problem:',o:[['Sort by start (or by end for greedy selection)',1,'Then overlaps are adjacent.'],['Build a hash map',0,'Rarely useful here.'],['Use a heap of all intervals',0,'Sorting is simpler; heaps help for "rooms" type counts.']]},
{q:'Minimum meeting rooms equals:',o:[['The maximum number of meetings happening at the same time',1,'Sweep or heap of end times computes it.'],['The number of meetings',0,'Only if all overlap.'],['The number of merged intervals',0,'That counts busy blocks, not parallel meetings.']]}
]};

L.check7={t:'Checkpoint: test out of Unit 7',check:true,prob:'rooms',cards:`
<p>Sorting plus a heap (or a sweep line). Solve it with all tests passing and the unit is complete. Meetings that end exactly when another starts can share a room.</p>`};

L.graphs={t:'Graphs: representation and traversal',viz:'graphbfs',cards:`
<p>A graph is nodes plus edges. Interview graphs usually arrive as an <b>edge list</b> (<code>[[0,1],[1,2]]</code>) or a grid; turn them into an <b>adjacency list</b> first:</p>
${K(`val g = Array(n) { ArrayList<Int>() }
for ((a, b) in edges) { g[a].add(b); g[b].add(a) }   // undirected: both ways`)}
<p>Adjacency list: O(V + E) memory, iterate neighbours fast. An adjacency matrix (<code>Array(n) { BooleanArray(n) }</code>) costs O(V²): only for small, dense graphs or "is there an edge?" in O(1).</p>
<p><b>BFS</b> (queue) visits nodes in order of distance: it finds <b>shortest paths in unweighted graphs</b>. <b>DFS</b> (stack or recursion) goes deep first: connectivity, cycle detection, topological order, backtracking. Both are <b>O(V + E)</b>, and both need a <b>visited</b> set, or cycles make them loop forever.</p>
<p><b>Mark visited when you enqueue, not when you dequeue.</b> Otherwise the same node can be queued many times. On huge graphs, recursive DFS can overflow the stack: an explicit stack or BFS avoids it.</p>`,
quiz:[
{q:'Shortest path (fewest edges) in an unweighted graph:',o:[['BFS',1,'It reaches nodes in order of distance.'],['DFS',0,'DFS finds a path, not the shortest.'],['Dijkstra',0,'Works, but BFS is simpler and O(V + E) with unit weights.']]},
{q:'Why mark nodes visited when enqueuing rather than when dequeuing?',o:[['Otherwise a node can be added to the queue many times',1,'Correct either way, but much slower in dense graphs.'],['To make DFS work',0,'This is about BFS queues.'],['It doesn\'t matter',0,'It can blow up the queue.']]},
{q:'Memory of an adjacency list:',o:[['O(V + E)',1,'One list per node, one entry per edge end.'],['O(V²)',0,'That\'s a matrix.'],['O(E²)',0,'Each edge is stored once or twice, never squared.']]}
]};

L.grids={t:'Grids as graphs',viz:'floodfill',prob:'islands',cards:`
<p>A 2D grid is a graph in disguise: each cell is a node, edges go to the 4 neighbours (sometimes 8). You don't build an adjacency list: compute neighbours on the fly.</p>
${K(`for ((dr, dc) in listOf(1 to 0, -1 to 0, 0 to 1, 0 to -1)) {
    val nr = r + dr; val nc = c + dc
    if (nr in 0 until rows && nc in 0 until cols && …) { … }
}`)}
<p><b>Counting connected regions</b> (islands, rooms, blobs): scan every cell; when you find unvisited land, count one region and flood-fill it (BFS or DFS) to mark all of it. Each cell is visited once: <b>O(rows × cols)</b>.</p>
<p><b>The depth trap:</b> recursive flood fill on a 600×600 all-land grid recurses 360,000 levels deep and crashes with StackOverflowError on a normal JVM stack. Use a queue (BFS) or an explicit stack. Mention it before the interviewer does.</p>
<p><b>Variants:</b> multi-source BFS (start the queue with all sources: "rotting oranges", "distance to nearest gate"), shortest path in a maze (BFS with distance per cell), and modifying the grid in place as the visited marker when allowed.</p>`,
quiz:[
{q:'Time to count islands in an R × C grid:',o:[['O(R × C)',1,'Every cell is visited a constant number of times.'],['O((R × C)²)',0,'Only if you re-flood for every cell.'],['O(R + C)',0,'You must look at every cell.']]},
{q:'Recursive DFS on a 600×600 grid full of land:',o:[['Can overflow the stack: the recursion can go 360,000 deep',1,'Use BFS or an explicit stack.'],['Is fine: grids are small',0,'Depth equals the island size in the worst case.'],['Is O(n²) time',0,'Time is fine; stack depth is the issue.']]},
{q:'"Distance from every cell to the nearest exit" with many exits:',o:[['Multi-source BFS: put all exits in the queue first',1,'One pass gives every distance.'],['BFS from every cell',0,'O((R·C)²).'],['DFS',0,'DFS doesn\'t give shortest distances.']]}
]};

L.topo={t:'Topological order and cycles',viz:'kahn',prob:'courses',cards:`
<p>In a directed graph of dependencies ("b needs a first"), a <b>topological order</b> lists every node after all of its prerequisites. It exists exactly when the graph has <b>no cycle</b>.</p>
<p><b>Kahn's algorithm</b> (BFS on in-degrees):</p>
${K(`for ((course, pre) in prereq) { g[pre].add(course); indeg[course]++ }
val q = ArrayDeque<Int>(); for (i in 0 until n) if (indeg[i] == 0) q.addLast(i)
var done = 0
while (q.isNotEmpty()) {
    val v = q.removeFirst(); done++                 // v can be taken now
    for (w in g[v]) if (--indeg[w] == 0) q.addLast(w)
}
return done == n                                    // leftovers sit on a cycle`)}
<p>Nodes with no remaining prerequisites are ready; taking one removes its outgoing edges. If some nodes never reach in-degree 0, they're stuck in a cycle.</p>
<p><b>Alternative:</b> DFS with three colours (unvisited, in progress, done): meeting an in-progress node means a cycle; the reverse post-order is a topological order. It's elegant but recursive: deep chains need care.</p>
<p><b>Watch the edge direction.</b> [course, prereq] means an edge prereq → course. Getting it backwards still "works" on symmetric examples and fails elsewhere.</p>`,
quiz:[
{q:'Kahn\'s algorithm finishes with done < n. This means:',o:[['There is a cycle',1,'Nodes on a cycle never reach in-degree 0.'],['The graph is disconnected',0,'Disconnected DAGs still finish with done == n.'],['There\'s a bug',0,'It\'s the cycle signal.']]},
{q:'Which nodes go in the queue first?',o:[['Those with in-degree 0 (no prerequisites)',1,'They can be done right away.'],['Those with out-degree 0',0,'Those are the last ones.'],['Node 0',0,'Any in-degree-0 node.']]},
{q:'In DFS cycle detection, a cycle is found when you reach a node that is:',o:[['In progress (on the current DFS path)',1,'A back edge.'],['Already done',0,'That\'s a cross edge: no cycle.'],['Unvisited',0,'That\'s just exploration.']]}
]};

L.unionfind={t:'Union-find',viz:'ufviz',prob:'components',cards:`
<p>Union-find (disjoint set union) answers "are a and b connected?" while edges keep arriving. Each set is a tree; <code>find(x)</code> walks to the root, <code>union(a, b)</code> links two roots.</p>
${K(`val parent = IntArray(n) { it }
fun find(x: Int): Int {
    var a = x
    while (parent[a] != a) { parent[a] = parent[parent[a]]; a = parent[a] }   // path halving
    return a
}
fun union(a: Int, b: Int): Boolean {
    val ra = find(a); val rb = find(b); if (ra == rb) return false
    if (rank[ra] < rank[rb]) parent[ra] = rb else if (rank[ra] > rank[rb]) parent[rb] = ra else { parent[rb] = ra; rank[ra]++ }
    return true
}`)}
<p><b>The two optimizations matter:</b> without them, a long chain makes <code>find</code> O(n). With <b>path compression</b> and <b>union by rank</b>, every operation is effectively O(1) (inverse Ackermann).</p>
<p><b>Use it for:</b> counting components as edges arrive, detecting a cycle in an undirected graph (union returns false), Kruskal's minimum spanning tree, "accounts merge", "redundant connection". For one-shot connectivity on a fixed graph, BFS/DFS is just as good.</p>`,
quiz:[
{q:'union(a, b) finds both already have the same root. In an undirected graph this edge:',o:[['Closes a cycle',1,'a and b were already connected.'],['Merges two components',0,'They\'re the same component.'],['Is invalid',0,'It\'s a normal edge.']]},
{q:'Without path compression or union by rank, a path of n nodes makes find:',o:[['O(n) per call',1,'The tree degenerates into a chain.'],['O(1)',0,'Only with the optimizations (effectively).'],['O(log n)',0,'Union by rank alone gives that.']]},
{q:'Counting connected components as edges arrive one at a time. Best fit:',o:[['Union-find: count starts at n, decrement on each successful union',1,'O(α(n)) per edge.'],['Re-run BFS after every edge',0,'O(E·(V + E)).'],['Topological sort',0,'That\'s for directed dependencies.']]}
]};

L.dijkstra={t:'Weighted shortest paths',viz:'dijkviz',prob:'netdelay',cards:`
<p>With weighted edges, BFS no longer gives shortest paths: two cheap edges can beat one expensive one. <b>Dijkstra</b> (non-negative weights) always expands the closest unfinished node, using a min-heap:</p>
${K(`dist[src] = 0; pq.add(0L to src)
while (pq.isNotEmpty()) {
    val (d, v) = pq.poll()
    if (d > dist[v]) continue                 // stale entry: skip
    for ((w, cost) in g[v]) if (d + cost < dist[w]) { dist[w] = d + cost; pq.add(dist[w] to w) }
}`)}
<p><b>O((V + E) log V)</b>. The "stale entry" check replaces decrease-key: you just push a new pair and ignore outdated ones when they come out.</p>
<p><b>Limits:</b> negative edge weights break it (use Bellman-Ford, O(V·E)); all weights 0 or 1 allow a deque ("0-1 BFS"); all weights equal means plain BFS. Distances can exceed Int: use Long.</p>
<p><b>Spot the disguise:</b> "minimum effort path" (cost = max edge on the path, not the sum) is still Dijkstra: the cost only grows along a path, which is all Dijkstra needs.</p>`,
quiz:[
{q:'Why can\'t plain BFS solve weighted shortest paths?',o:[['Fewest edges isn\'t cheapest: two light edges can beat one heavy edge',1,'BFS ignores weights.'],['BFS can\'t handle cycles',0,'It handles cycles with a visited set.'],['BFS is too slow',0,'It\'s fast; it\'s just answering a different question.']]},
{q:'What does "if (d > dist[v]) continue" do?',o:[['Skips outdated heap entries for nodes already improved',1,'Lazy deletion instead of decrease-key.'],['Detects negative cycles',0,'Dijkstra can\'t handle those at all.'],['Stops the search early',0,'It only skips one entry.']]},
{q:'Some edges have negative weights. Use:',o:[['Bellman-Ford',1,'Dijkstra\'s greedy step assumes costs never decrease.'],['Dijkstra with Long',0,'The type doesn\'t fix negative weights.'],['BFS',0,'Ignores weights entirely.']]}
]};

L.check8={t:'Checkpoint: test out of Unit 8',check:true,prob:'effort',cards:`
<p>A grid, a twist on path cost, and a priority queue. Solve it with all tests passing and the unit is complete.</p>
<p>The cost of a route is its <i>largest</i> single step, not the sum. Does that still let you finalize the cheapest cell first?</p>`};

L.recursion={t:'Thinking recursively',viz:'calltree',cards:`
<p>A recursive function solves a problem by solving smaller versions of itself. Two parts, always: the <b>base case</b> (small enough to answer directly) and the <b>recursive step</b> (shrink the problem and trust the call).</p>
${K(`fun power(x: Long, n: Int): Long =
    if (n == 0) 1
    else { val h = power(x, n / 2); if (n % 2 == 0) h * h else h * h * x }`)}
<p><b>Trust the recursion.</b> Don't trace every call in your head: assume <code>power(x, n/2)</code> is right and check that you combine it correctly. That's induction, and it's how you should explain recursive code in an interview.</p>
<p><b>Cost = number of calls × work per call.</b> Halving gives log n calls. Branching twice on n − 1 (like naive Fibonacci) gives 2ⁿ calls: the classic case where <b>memoization</b> (caching results) turns exponential into linear. That's the doorway to dynamic programming.</p>
<p><b>Stack depth</b> equals the recursion depth: fine at log n, risky at 10⁵ on the JVM.</p>`,
quiz:[
{q:'Calls made by power(x, n) with halving:',o:[['O(log n)',1,'n halves each call.'],['O(n)',0,'That\'s multiplying x one at a time.'],['O(2ⁿ)',0,'Only one recursive call per level.']]},
{q:'Naive fib(n) = fib(n−1) + fib(n−2) is slow because:',o:[['It recomputes the same subproblems exponentially many times',1,'Memoize to make it O(n).'],['Recursion is slow on the JVM',0,'The call count is the problem.'],['It overflows the stack at n = 40',0,'Depth is only n.']]},
{q:'Every recursive function needs:',o:[['A base case that stops the recursion',1,'Otherwise it recurses forever.'],['Two recursive calls',0,'Many have one.'],['A global variable',0,'Not at all.']]}
]};

L.subsetsl={t:'Subsets: choose or skip',viz:'choosetree',prob:'subsets',cards:`
<p>Backtracking builds answers one decision at a time, and <b>undoes</b> each decision before trying the next. For subsets, the decision for each element is binary: <b>skip it or take it</b>.</p>
${K(`fun go(i: Int) {
    if (i == a.size) { out.add(ArrayList(cur)); return }   // copy!
    go(i + 1)                                             // skip a[i]
    cur.add(a[i]); go(i + 1); cur.removeAt(cur.size - 1)   // take a[i], then undo
}`)}
<p>There are 2ⁿ subsets and each takes up to n to copy: <b>O(n · 2ⁿ)</b>. That's optimal: the output itself is that big.</p>
<p><b>The two classic bugs:</b> adding <code>cur</code> itself instead of a copy (every stored list ends up being the same, finally empty, object); and forgetting to undo the choice after the call returns.</p>
<p><b>Iterative alternative:</b> bitmasks. Subset number m contains a[i] when bit i of m is set. Handy for n ≤ 20.</p>`,
quiz:[
{q:'You write out.add(cur) instead of out.add(ArrayList(cur)). Result:',o:[['Every entry is the same list object, empty at the end',1,'Store a snapshot.'],['It works but is slower',0,'It\'s wrong, not slow.'],['A compile error',0,'It compiles fine.']]},
{q:'Time to generate all subsets of n elements:',o:[['O(n · 2ⁿ)',1,'2ⁿ subsets, up to n elements each to copy.'],['O(n²)',0,'There are 2ⁿ subsets.'],['O(n!)',0,'That\'s permutations.']]},
{q:'Why cur.removeAt(cur.size − 1) after the "take" call?',o:[['To undo the choice before returning to explore other branches',1,'That\'s the "back" in backtracking.'],['To free memory',0,'It restores state.'],['It\'s optional',0,'Without it, later branches see stale choices.']]}
]};

L.permutl={t:'Permutations and combinations',viz:'permtree',prob:'permute',cards:`
<p><b>Permutations:</b> at each position, try every element not yet used. A <code>used</code> array tracks what's taken. n! results, each of length n: <b>O(n · n!)</b>.</p>
${K(`fun go() {
    if (cur.size == a.size) { out.add(ArrayList(cur)); return }
    for (i in a.indices) if (!used[i]) {
        used[i] = true; cur.add(a[i]); go(); cur.removeAt(cur.size - 1); used[i] = false
    }
}`)}
<p><b>Combinations</b> (order doesn't matter): pass a <code>start</code> index and only pick from <code>start</code> onwards, so [2,3] and [3,2] can't both appear. If an element can be reused (combination sum), recurse with the same index <code>i</code>; if not, with <code>i + 1</code>.</p>
<p><b>Duplicates in the input</b> ([1,1,2]): sort first, then skip an element equal to the previous one at the same depth unless the previous one is in use. Interviewers love this follow-up.</p>`,
quiz:[
{q:'Combinations vs permutations, structurally:',o:[['Combinations pass a start index so earlier elements aren\'t revisited',1,'That makes order irrelevant.'],['Permutations use a start index',0,'They need every unused element at each position.'],['No difference',0,'One avoids reorderings, the other enumerates them.']]},
{q:'Combination sum allows reusing a candidate. The recursive call uses:',o:[['go(i, left − c[i]): the same index',1,'So c[i] can be taken again.'],['go(i + 1, …)',0,'That forbids reuse.'],['go(0, …)',0,'That produces duplicates in different orders.']]},
{q:'Number of permutations of 8 distinct elements:',o:[['40,320 (8!)',1,'n! grows fast: 12! is already 479 million.'],['256 (2⁸)',0,'That\'s subsets.'],['64 (8²)',0,'That\'s n², far smaller than n!.']]}
]};

L.pruning={t:'Pruning the search',viz:'queens',prob:'combsum',cards:`
<p>Backtracking explores a tree of choices. <b>Pruning</b> cuts branches that can't lead to a valid answer, and it's what makes exponential searches practical.</p>
<p>• <b>Sort and break:</b> in combination sum with sorted candidates, once <code>c[i] &gt; left</code> every later candidate is too big as well: <code>break</code>, not <code>continue</code>.<br>
• <b>Constraint checks before recursing:</b> in N-Queens, only place a queen where no earlier queen attacks: you never build a full invalid board.<br>
• <b>Fast state:</b> track used columns and diagonals in sets or bitmasks so each check is O(1). For N-Queens, the two diagonals are <code>row + col</code> and <code>row − col</code>.</p>
<p>Pruning rarely changes the worst-case big-O, but it changes the actual work by orders of magnitude. In an interview, state the brute-force bound, then say which branches you cut and why they're safe to cut.</p>`,
quiz:[
{q:'Candidates are sorted and c[i] > remaining target. You should:',o:[['break: every later candidate is even bigger',1,'Sorting makes this cut safe.'],['continue to the next candidate',0,'Correct but wasteful.'],['return the current path',0,'It doesn\'t sum to the target.']]},
{q:'N-Queens: which cells share a "/" diagonal?',o:[['Cells with the same row + col',1,'And "\\" diagonals share row − col.'],['Cells with the same row × col',0,'The product isn\'t constant along a diagonal.'],['Cells with the same col',0,'That\'s a column.']]},
{q:'Pruning typically:',o:[['Cuts actual work massively without changing the worst-case bound',1,'Say both in an interview.'],['Makes backtracking polynomial',0,'The worst case usually stays exponential.'],['Is unsafe',0,'It\'s safe when the cut branches provably can\'t succeed.']]}
]};

L.check9={t:'Checkpoint: test out of Unit 9',check:true,prob:'nqueens',cards:`
<p>The classic constraint search. Count all solutions fast enough for n = 13. Solve it with all tests passing and the unit is complete.</p>`};

L.dpintro={t:'From recursion to DP',viz:'robdp',prob:'rob',cards:`
<p>Dynamic programming = recursion + <b>overlapping subproblems</b> + a cache. If the same smaller question gets asked many times, answer it once and reuse it.</p>
<p><b>The recipe</b> that works in interviews:<br>
1. <b>State:</b> what does <code>dp[i]</code> mean, in one sentence? ("best loot from houses 0..i")<br>
2. <b>Transition:</b> how does dp[i] follow from smaller states? (skip house i → dp[i−1]; rob it → dp[i−2] + a[i])<br>
3. <b>Base cases</b> and <b>order</b> (fill so dependencies are ready).<br>
4. <b>Answer:</b> which cell? 5. <b>Space:</b> can you keep only the last few?</p>
${K(`var take = 0; var skip = 0          // best if house i is robbed / not robbed
for (v in a) { val t = skip + v; skip = maxOf(skip, take); take = t }
return maxOf(take, skip)`)}
<p><b>Top-down</b> (memoized recursion) is often faster to write and only visits needed states. <b>Bottom-up</b> (a table loop) avoids stack depth and makes space optimization obvious. Either is fine; say which and why.</p>`,
quiz:[
{q:'DP applies when a problem has:',o:[['Optimal substructure and overlapping subproblems',1,'Both: smaller answers combine, and repeat.'],['Only a sorted input',0,'Unrelated.'],['No recursion',0,'DP is cached recursion.']]},
{q:'House robber: dp[i] =',o:[['max(dp[i−1], dp[i−2] + a[i])',1,'Skip house i, or rob it and skip i − 1.'],['dp[i−1] + a[i]',0,'That robs adjacent houses.'],['max(a[i], a[i−1])',0,'Ignores everything earlier.']]},
{q:'Bottom-up over top-down mainly helps with:',o:[['No recursion depth risk and easy space reduction',1,'And usually lower constant factors.'],['A better big-O',0,'Same states, same transitions.'],['Fewer states visited',0,'Top-down can visit fewer.']]}
]};

L.coindp={t:'Unbounded choices: coin change',viz:'coindp',prob:'coinchange',cards:`
<p><b>Coin change:</b> fewest coins to make an amount. Greedy (largest coin first) fails: coins [1,3,4], amount 6 → greedy gives 4+1+1, but 3+3 is better.</p>
<p><b>State:</b> <code>d[s]</code> = fewest coins summing to s. <b>Transition:</b> the last coin is some c, so <code>d[s] = min over c of d[s − c] + 1</code>. <b>Base:</b> d[0] = 0, everything else ∞ (unreachable).</p>
${K(`val d = IntArray(amount + 1) { INF }; d[0] = 0
for (s in 1..amount) for (c in coins)
    if (c <= s && d[s - c] != INF) d[s] = minOf(d[s], d[s - c] + 1)`)}
<p>O(amount × coins) time, O(amount) space. Guard the ∞ check: <code>INF + 1</code> overflows to a negative number and silently wins every min.</p>
<p><b>Counting variant</b> (number of ways): loop coins on the outside, amounts inside, and add instead of min. Swapping the loops counts orderings instead of combinations: a classic follow-up.</p>`,
quiz:[
{q:'Coins [1,3,4], amount 6. Greedy gives:',o:[['3 coins (4+1+1), but the optimum is 2 (3+3)',1,'Why greedy is unsafe here.'],['2 coins',0,'Greedy picks 4 first.'],['The optimum',0,'Not for this coin set.']]},
{q:'Why check d[s − c] != INF before adding 1?',o:[['Int.MAX_VALUE + 1 overflows negative and corrupts the min',1,'Or use amount + 1 as "infinity".'],['For speed',0,'It\'s about correctness.'],['It\'s unnecessary',0,'It causes wrong answers.']]},
{q:'Coin change runs in:',o:[['O(amount × number of coins)',1,'Each amount tries every coin.'],['O(2^amount)',0,'That\'s without caching.'],['O(amount)',0,'Each amount loops over coins.']]}
]};

L.lisdp={t:'Longest increasing subsequence',viz:'lisdp',prob:'lis',cards:`
<p><b>O(n²) DP:</b> <code>dp[i]</code> = longest increasing subsequence ending at i = 1 + max dp[j] for j &lt; i with a[j] &lt; a[i]. Easy to explain, too slow for n = 10⁵.</p>
<p><b>O(n log n) patience sorting:</b> keep <code>tails[k]</code> = the smallest possible tail of an increasing subsequence of length k + 1. For each value, binary-search the first tail ≥ it and replace it (or append if none).</p>
${K(`for (v in a) {
    var lo = 0; var hi = n
    while (lo < hi) { val m = (lo + hi) / 2; if (tails[m] < v) lo = m + 1 else hi = m }
    tails[lo] = v; if (lo == n) n++
}`)}
<p>Replacing a tail with a smaller value never hurts: it only leaves more room for future elements. <b>Note:</b> tails is not itself a valid subsequence; only its length is the answer. For strictly increasing use "first ≥"; for non-decreasing use "first &gt;".</p>`,
quiz:[
{q:'tails[k] stores:',o:[['The smallest tail of any increasing subsequence of length k + 1',1,'Small tails keep options open.'],['The actual LIS',0,'Only its length is meaningful.'],['The k-th element of a',0,'tails changes as values replace older tails.']]},
{q:'For strictly increasing LIS, find in tails:',o:[['The first element ≥ v',1,'Equal values replace, never extend.'],['The first element > v',0,'That allows equal values: non-decreasing.'],['The last element < v',0,'Close, but you replace the slot after it.']]},
{q:'Fast LIS complexity:',o:[['O(n log n)',1,'One binary search per element.'],['O(n)',0,'Not known for comparisons.'],['O(n²)',0,'That\'s the simple DP.']]}
]};

L.dp2d={t:'2D DP: edit distance',viz:'editdp',prob:'editdist',cards:`
<p>Two sequences → a 2D table. <code>d[i][j]</code> = edit distance between the first i chars of a and the first j chars of b.</p>
<p><b>Transition:</b> if a[i−1] == b[j−1], <code>d[i][j] = d[i−1][j−1]</code> (free). Otherwise 1 + min of:<br>
• <code>d[i−1][j−1]</code> replace • <code>d[i−1][j]</code> delete from a • <code>d[i][j−1]</code> insert into a.<br>
<b>Base:</b> d[i][0] = i, d[0][j] = j (all deletes / all inserts).</p>
<p>Each row only reads the previous row, so keep two rows: O(m·n) time, <b>O(n) space</b>. The same table shape solves <b>LCS</b> (match → +1 diagonal, else max of up/left), <b>wildcard / regex matching</b>, and <b>unique paths</b> in a grid.</p>
<p>Interview tip: draw a tiny table (3×3) and fill two cells by hand before coding. It catches off-by-one indexing every time.</p>`,
quiz:[
{q:'d[i][j] reads which cells?',o:[['Up, left and up-left diagonal',1,'Delete, insert, replace/match.'],['Only the diagonal',0,'Only when chars match.'],['The whole previous row',0,'Just three neighbours.']]},
{q:'d[i][0] equals:',o:[['i: delete all i characters',1,'The base column.'],['0',0,'Turning i chars into "" costs i deletes.'],['j',0,'j is 0 here.']]},
{q:'Space can drop to O(n) because:',o:[['Each row depends only on the previous row',1,'Keep prev and cur.'],['The table is symmetric',0,'It\'s not.'],['You only need the diagonal',0,'Also up and left.']]}
]};

L.knapsack={t:'0/1 knapsack and subset sum',viz:'knapdp',cards:`
<p><b>0/1 knapsack:</b> each item at most once. Subset sum is its yes/no form: can some items sum to exactly T?</p>
<p><b>State:</b> <code>d[t]</code> = some subset of items seen so far sums to t. For each item v, <code>d[t] = d[t] || d[t − v]</code>.</p>
${K(`for (v in a) for (t in target downTo v) if (d[t - v]) d[t] = true`)}
<p><b>Why downward?</b> Iterating t from high to low means <code>d[t − v]</code> still holds the value from <i>before</i> this item, so each item is used once. Iterating upward lets item v be reused: that's the <b>unbounded</b> knapsack (like coin change). The loop direction is the entire difference, and interviewers check you know it.</p>
<p>Cost is O(n × T): <b>pseudo-polynomial</b>. Fine when T is small (≤ 10⁴–10⁵); hopeless when values are up to 10⁹.</p>`,
quiz:[
{q:'In 1D 0/1 knapsack, why loop t downward?',o:[['So d[t − v] is from before this item: each item used once',1,'Upward would allow reuse.'],['For cache locality',0,'Correctness, not speed.'],['It doesn\'t matter',0,'It changes the answer.']]},
{q:'O(n × T) is called pseudo-polynomial because:',o:[['It\'s polynomial in the value T, exponential in T\'s bit length',1,'Large T kills it.'],['It\'s secretly exponential in n',0,'It\'s linear in n.'],['It uses floating point',0,'It\'s all integer work; the issue is the size of T.']]},
{q:'Partition into two equal-sum halves reduces to:',o:[['Subset sum with target total / 2',1,'If total is odd, impossible.'],['Sorting and splitting',0,'Doesn\'t work in general.'],['Coin change',0,'Coins are unbounded there.']]}
]};

L.check10={t:'Checkpoint: test out of Unit 10',check:true,prob:'partition',cards:`
<p>Can the array be split into two parts with equal sums? Brute force is 2²⁰⁰. Solve it with all tests passing and the unit is complete.</p>`};

L.greedyl={t:'When greedy works',viz:'jumpviz',prob:'canjump',cards:`
<p>A greedy algorithm makes the locally best choice at each step and never revisits it. It's fast and short, and <b>often wrong</b>. The skill is knowing when it's safe.</p>
<p><b>Jump game:</b> track the farthest index reachable so far. If you ever stand on an index beyond it, you're stuck. One pass, O(1) space.</p>
${K(`var far = 0
for (i in a.indices) { if (i > far) return false; far = maxOf(far, i + a[i]) }
return true`)}
<p><b>How to justify greedy (exchange argument):</b> take any optimal solution, show you can swap its first choice for the greedy choice without making it worse, then repeat. If you can't make that argument, suspect a counterexample, and try small cases. Coin change with [1,3,4] is the standard example where greedy fails.</p>
<p>In interviews, say it out loud: "Greedy works here because…". If you can't finish the sentence, reach for DP.</p>`,
quiz:[
{q:'Jump game greedy state:',o:[['The farthest index reachable so far',1,'If i passes it, you\'re stuck.'],['The number of jumps',0,'That\'s jump game II.'],['A DP table of booleans',0,'Works, but O(n²).']]},
{q:'An exchange argument shows that:',o:[['Swapping an optimal solution\'s choice for the greedy one never makes it worse',1,'So greedy is optimal.'],['Greedy is always fast',0,'Speed isn\'t correctness.'],['Two greedy runs agree',0,'Irrelevant.']]},
{q:'You can\'t justify the greedy choice. Best move:',o:[['Test small counterexamples, then fall back to DP',1,'Greedy without proof is a gamble.'],['Submit and hope',0,'Interviewers notice.'],['Sort the input',0,'Sorting doesn\'t make greedy correct.']]}
]};

L.schedl={t:'Interval scheduling',viz:'schedviz',prob:'eraseoverlap',cards:`
<p><b>Activity selection:</b> keep as many non-overlapping intervals as possible (equivalently, remove as few as possible).</p>
<p><b>Greedy:</b> sort by <b>end time</b>; take each interval that starts at or after the last kept end.</p>
${K(`val s = iv.sortedBy { it[1] }
var keep = 0; var end = Long.MIN_VALUE
for (v in s) if (v[0] >= end) { keep++; end = v[1].toLong() }
return iv.size - keep`)}
<p><b>Why end time?</b> The interval that finishes first leaves the most room for everything else. Exchange argument: any optimal schedule's first interval can be swapped for the earliest-ending one without conflicts.</p>
<p><b>Traps:</b> sorting by start fails ([1,100] starts first and blocks everything); sorting by length fails too. Whether touching endpoints ([1,2],[2,3]) overlap depends on the problem: read it.</p>`,
quiz:[
{q:'Sort intervals by what for maximum non-overlapping?',o:[['End time',1,'Earliest finish leaves the most room.'],['Start time',0,'A long early interval blocks everything.'],['Length',0,'A short interval can still conflict with two.']]},
{q:'Minimum removals equals:',o:[['n − maximum kept non-overlapping intervals',1,'Same greedy, different answer form.'],['Number of overlapping pairs',0,'One interval can overlap many.'],['n − 1',0,'Many intervals can coexist without overlap.']]},
{q:'Why start end at Long.MIN_VALUE rather than 0?',o:[['Intervals may have negative coordinates',1,'0 would wrongly reject them.'],['For speed',0,'Correctness.'],['It must be a Long',0,'The point is the minimum value.']]}
]};

L.gasl={t:'Running balance: gas station',viz:'gasviz',prob:'gas',cards:`
<p>Circular route; station i gives <code>gas[i]</code> and the next leg costs <code>cost[i]</code>. Find the start that completes the loop, or −1.</p>
<p><b>Two facts make it O(n):</b><br>
1. If total gas ≥ total cost, some start works (and the answer is unique here).<br>
2. If you start at s and run dry before reaching j, <b>no station between s and j works either</b>: each arrived there with ≥ 0 fuel, and still failed. So jump the start to j + 1.</p>
${K(`for (i in gas.indices) {
    val d = gas[i] - cost[i]; total += d; tank += d
    if (tank < 0) { start = i + 1; tank = 0 }
}
return if (total < 0) -1 else start`)}
<p>Same "reset when the running sum goes negative" shape as Kadane's maximum subarray. Recognizing that pattern is half the battle.</p>`,
quiz:[
{q:'The tank goes negative at station j (started at s). Next start:',o:[['j + 1',1,'Nothing in s..j can work.'],['s + 1',0,'Correct but O(n²).'],['0',0,'Already failed.']]},
{q:'If total gas < total cost:',o:[['No start works: return −1',1,'You can\'t create fuel.'],['Start at the biggest station',0,'Still not enough fuel overall.'],['Start at 0',0,'Every start fails without enough total fuel.']]},
{q:'Which classic algorithm has the same reset-on-negative shape?',o:[['Kadane\'s maximum subarray',1,'Drop a prefix once it\'s negative.'],['Dijkstra',0,'Different idea.'],['Binary search',0,'No sorted search space here.']]}
]};

L.labelsl={t:'Greedy with lookahead',viz:'labelsviz',cards:`
<p>Some greedy algorithms need a quick precomputation first. <b>Partition labels:</b> split a string into as many parts as possible so each letter appears in only one part.</p>
<p>1. Record the <b>last index</b> of every letter.<br>
2. Scan, extending the current part's end to <code>max(end, last[c])</code>.<br>
3. When <code>i == end</code>, every letter seen has finished: cut here.</p>
<p>It's interval merging in disguise: each letter spans [first, last], and parts are the merged groups. Many "greedy" problems are really sort + sweep, or precompute + sweep.</p>
<p><b>Other greedy patterns worth knowing:</b> Huffman coding (merge the two smallest with a heap), task scheduler (most frequent task first, count idle slots), and minimum platforms / meeting rooms (sweep sorted start and end times).</p>`,
quiz:[
{q:'When can you close the current part?',o:[['When i equals the furthest last-occurrence seen in this part',1,'All its letters are done.'],['When a letter repeats',0,'Then it must stay in the part.'],['Every 26 characters',0,'Part size depends on letter spans.']]},
{q:'Partition labels is closest to:',o:[['Merging intervals [first, last] of each letter',1,'Same structure.'],['Edit distance',0,'Unrelated.'],['Binary search',0,'Nothing is being searched by halving.']]},
{q:'Time complexity:',o:[['O(n): two passes',1,'Last positions, then the sweep.'],['O(n log n)',0,'No sort needed.'],['O(26ⁿ)',0,'Nothing is enumerated; it\'s a scan.']]}
]};

L.check11={t:'Checkpoint: test out of Unit 11',check:true,prob:'labels',cards:`
<p>Split the string into the most parts where no letter crosses a boundary. Solve it with all tests passing and the unit is complete.</p>`};

L.triel={t:'Tries',viz:'trieviz',prob:'trie',cards:`
<p>A <b>trie</b> (prefix tree) stores strings character by character. Each node has up to 26 children and an <code>end</code> flag marking that a word finishes there. Words with a shared prefix share a path.</p>
${K(`class Node { val next = arrayOfNulls<Node>(26); var end = false }
fun insert(w: String) {
    var n = root
    for (ch in w) { val i = ch - 'a'; n = n.next[i] ?: Node().also { n.next[i] = it } }
    n.end = true
}`)}
<p><b>Cost:</b> insert, search and prefix check are O(L) for a word of length L, independent of how many words are stored. A hash set can also check whole words in O(L), but it can't answer "any word starting with <i>pre</i>?" without scanning.</p>
<p><b>Use it for:</b> autocomplete, prefix counting, word games on a grid (search all dictionary words at once), wildcard matching, and XOR-maximization (a binary trie over bits).</p>
<p>Memory trade-off: 26 pointers per node is wasteful for sparse alphabets; a <code>HashMap&lt;Char, Node&gt;</code> per node saves memory at some speed cost.</p>`,
quiz:[
{q:'search("app") after inserting only "apple" returns:',o:[['false: the path exists but no word ends at that node',1,'That\'s why the end flag exists.'],['true',0,'That\'s startsWith.'],['An exception',0,'The path is there.']]},
{q:'Trie search cost for a word of length L:',o:[['O(L), regardless of word count',1,'One step per character.'],['O(log n)',0,'No comparisons between words.'],['O(n · L)',0,'That\'s scanning a list.']]},
{q:'What can a trie do that a HashSet<String> can\'t do efficiently?',o:[['Answer prefix queries',1,'"Any word starting with ca?"'],['Check membership',0,'Both do that.'],['Store strings',0,'Both store strings.']]}
]};

L.gridsearchl={t:'Backtracking on grids',viz:'gridsearch',prob:'wordsearch',cards:`
<p><b>Word search:</b> does a word exist as a path of adjacent cells (no reuse)? It's DFS with backtracking: mark the cell, try four neighbours, <b>unmark</b> on the way back.</p>
${K(`fun go(k: Int, r: Int, c: Int): Boolean {
    if (k == word.length) return true
    if (r !in 0 until rows || c !in 0 until cols || used[r][c] || board[r][c] != word[k]) return false
    used[r][c] = true
    val ok = go(k+1, r+1, c) || go(k+1, r-1, c) || go(k+1, r, c+1) || go(k+1, r, c-1)
    used[r][c] = false
    return ok
}`)}
<p>Worst case O(R·C·3ᴸ): each step has at most 3 new directions. <b>Cheap pruning that matters:</b> if the board doesn't contain enough of each letter, return false before searching; search from the rarer end of the word (reverse it if the last letter is rarer).</p>
<p><b>Many words at once</b> (Word Search II): put the dictionary in a trie and walk the trie while you DFS the board. One DFS serves every word.</p>`,
quiz:[
{q:'Why unmark used[r][c] after exploring?',o:[['Other paths may legitimately use that cell',1,'Marks are per-path, not global.'],['To save memory',0,'Correctness.'],['It\'s optional',0,'Without it, valid paths are missed.']]},
{q:'The board has one B but the word needs two. Best move:',o:[['Return false immediately from a letter count',1,'Skips an exponential search.'],['Run the DFS anyway',0,'Wasteful and can time out.'],['Sort the board',0,'Not meaningful.']]},
{q:'Searching for 1,000 words on one board, use:',o:[['A trie of all words, walked during one DFS',1,'Word Search II.'],['1,000 separate DFS runs',0,'Correct but slow.'],['Binary search',0,'Not applicable.']]}
]};

L.fenwickl={t:'Range sums with updates',viz:'fenwickviz',prob:'fenwick',cards:`
<p>Prefix sums answer range sums in O(1) but an update costs O(n). Plain arrays update in O(1) but sum in O(n). A <b>Fenwick tree</b> (binary indexed tree) does <b>both in O(log n)</b>.</p>
<p>Index i (1-based) stores the sum of a block ending at i whose length is i's lowest set bit, <code>i and -i</code>. Querying walks down by removing that bit; updating walks up by adding it.</p>
${K(`fun add(i: Int, d: Long) { var j = i + 1; while (j <= n) { tree[j] += d; j += j and -j } }
fun prefix(i: Int): Long { var j = i; var s = 0L; while (j > 0) { s += tree[j]; j -= j and -j }; return s }
fun sumRange(l: Int, r: Int) = prefix(r + 1) - prefix(l)`)}
<p><b>Segment trees</b> generalize this: any associative operation (min, max, gcd), range updates with lazy propagation. More code, more power. In interviews, a Fenwick tree for sums is usually enough, and knowing why a plain prefix array fails is the key insight.</p>`,
quiz:[
{q:'j and -j gives:',o:[['The lowest set bit of j',1,'Two\'s complement trick.'],['The highest set bit',0,'That\'s Integer.highestOneBit.'],['j with bits flipped',0,'That\'s inv().']]},
{q:'Update and query costs in a Fenwick tree:',o:[['Both O(log n)',1,'One bit per step.'],['O(1) and O(n)',0,'That\'s a plain array.'],['O(n) and O(1)',0,'That\'s a prefix-sum array.']]},
{q:'You need range minimum with updates. Use:',o:[['A segment tree',1,'Min isn\'t invertible, so Fenwick\'s prefix trick fails.'],['A Fenwick tree',0,'Works for sums, not for min over arbitrary ranges.'],['A prefix array',0,'Updates are O(n).']]}
]};

L.check12={t:'Checkpoint: test out of Unit 12',check:true,prob:'worddict',cards:`
<p>A dictionary that supports "." as a wildcard letter. Solve it with all tests passing and the unit is complete.</p>`};

L.bitsl={t:'Bit tricks',viz:'xorviz',prob:'singlenum',cards:`
<p>Integers are 32 (Int) or 64 (Long) bits in <b>two's complement</b>: −x = inv(x) + 1. Kotlin spells the operators as words: <code>and or xor inv shl shr ushr</code>.</p>
<p><b>Tricks worth memorizing:</b><br>
• <code>x and (x − 1)</code> clears the lowest set bit (power of two check: result is 0).<br>
• <code>x and -x</code> isolates the lowest set bit (Fenwick trees use it).<br>
• <code>x xor x = 0</code>, <code>x xor 0 = x</code>, and xor is commutative: pairs cancel.<br>
• <code>(x shr i) and 1</code> reads bit i; <code>x or (1 shl i)</code> sets it.<br>
• <code>shr</code> keeps the sign; <code>ushr</code> fills with zeros.</p>
<p><b>Single number:</b> every value appears twice except one. XOR everything: the pairs cancel and the loner remains. O(n) time, O(1) space, no hash set.</p>
<p><b>Bitmask as a set:</b> for up to ~20 items, an Int encodes a subset; <code>mask or (1 shl i)</code> adds item i. Useful for DP over subsets.</p>`,
quiz:[
{q:'x and (x − 1) == 0 (for x > 0) means:',o:[['x is a power of two',1,'Exactly one bit set.'],['x is even',0,'6 and 5 = 4, not 0.'],['x is zero',0,'x > 0 here.']]},
{q:'Why does XOR-ing all values find the single number?',o:[['Equal pairs cancel to 0 and XOR order doesn\'t matter',1,'Leaving the unpaired value.'],['XOR sorts the values',0,'XOR combines bits; it doesn\'t reorder.'],['It sums them',0,'XOR is addition without carries, but that\'s not why.']]},
{q:'−8 shr 1 vs −8 ushr 1 in Kotlin:',o:[['−4 vs a huge positive number',1,'ushr shifts a zero into the sign bit.'],['Both −4',0,'ushr doesn\'t keep the sign.'],['Both 4',0,'shr keeps the sign.']]}
]};

L.countbitsl={t:'Counting bits with DP',viz:'bitcount',prob:'countbits',cards:`
<p>Count the 1 bits of every number from 0 to n. Calling <code>Integer.bitCount</code> per number is fine in practice, but interviewers want the O(n) recurrence:</p>
${K(`r[i] = r[i shr 1] + (i and 1)`)}
<p>Shifting right drops the last bit; you already know the count for that smaller number, so add back the bit you dropped. An alternative: <code>r[i] = r[i and (i − 1)] + 1</code> (remove the lowest set bit).</p>
<p>This is DP where the "subproblem" is found by a bit operation. The same thinking powers <b>DP over subsets</b>: iterate masks in increasing order and every subset of a mask is already computed.</p>
<p><b>Other classics:</b> reverse bits (swap halves with masks), find the missing number (XOR indices with values), Gray code (<code>i xor (i shr 1)</code>).</p>`,
quiz:[
{q:'r[13] (13 = 1101) from the recurrence:',o:[['r[6] + 1 = 3',1,'6 = 110 has two bits, plus the dropped 1.'],['r[12] + 1',0,'That\'s not the recurrence.'],['r[6]',0,'You must add the dropped bit.']]},
{q:'i and (i − 1) does what?',o:[['Clears the lowest set bit of i',1,'So r[i] = r[i and (i − 1)] + 1 also works.'],['Clears the highest bit',0,'The lowest.'],['Returns i − 1',0,'Only sometimes.']]},
{q:'Gray code sequence uses:',o:[['i xor (i shr 1)',1,'Adjacent codes differ by one bit.'],['i and (i shr 1)',0,'Not Gray code.'],['inv(i)',0,'Flips every bit: neighbours differ in many bits.']]}
]};

L.primesl={t:'Primes and the sieve',viz:'sieve',prob:'countprimes',cards:`
<p>Trial division tests one number in O(√n). To find <b>all</b> primes below n, use the <b>Sieve of Eratosthenes</b>: for each prime p, cross out its multiples starting at <b>p²</b> (smaller multiples were crossed out by smaller primes).</p>
${K(`for (i in 2 until n) {
    if (composite[i]) continue
    count++
    var j = i.toLong() * i          // Long: i * i overflows Int for i > 46,340
    while (j < n) { composite[j.toInt()] = true; j += i }
}`)}
<p>Cost O(n log log n): practically linear. Memory: one boolean per number (a BitSet uses 8× less).</p>
<p><b>Related tools:</b> smallest-prime-factor sieve (factorize any number ≤ n in O(log n)); <b>gcd</b> by Euclid, <code>gcd(a, b) = gcd(b, a mod b)</code>, O(log min); lcm = a / gcd · b (divide first to avoid overflow).</p>`,
quiz:[
{q:'Why start crossing out at p² rather than 2p?',o:[['Smaller multiples were already crossed out by smaller primes',1,'2p by 2, 3p by 3, and so on.'],['To avoid overflow',0,'p² is the overflow risk.'],['It\'s required for correctness',0,'2p works, it just repeats work.']]},
{q:'lcm(a, b) safely:',o:[['a / gcd(a, b) * b',1,'Divide first so the product doesn\'t overflow.'],['a * b / gcd(a, b)',0,'a * b can overflow.'],['a * b',0,'Only when coprime.']]},
{q:'Sieve complexity:',o:[['O(n log log n)',1,'Nearly linear.'],['O(n²)',0,'Far better than that.'],['O(√n)',0,'That\'s one trial division.']]}
]};

L.overflowl={t:'Overflow-safe arithmetic',viz:'powmod',cards:`
<p>Int tops out at 2³¹ − 1 ≈ 2.1·10⁹; Long at ≈ 9.2·10¹⁸. Kotlin and Java <b>wrap silently</b>: no exception. Interview bugs hide here.</p>
<p>• <code>(lo + hi) / 2</code> can overflow: use <code>lo + (hi − lo) / 2</code> or <code>(lo + hi) ushr 1</code>.<br>
• Product of two Ints: convert first, <code>a.toLong() * b</code>, not <code>(a * b).toLong()</code>.<br>
• Modular arithmetic: reduce after every multiply. With m &lt; 2³¹, <code>a * b % m</code> fits in Long.<br>
• Negative modulo: Kotlin's <code>%</code> keeps the sign of the dividend (−3 % 7 = −3). Normalize with <code>((x % m) + m) % m</code>, or use <code>mod</code>.<br>
• <code>Math.addExact</code>/<code>multiplyExact</code> throw on overflow: handy for asserting.</p>
<p><b>Fast exponentiation:</b> square the base and halve the exponent; multiply into the result when the current bit is 1. O(log n) multiplies even for n = 10¹⁸.</p>`,
quiz:[
{q:'−3 % 7 in Kotlin:',o:[['−3',1,'Sign follows the dividend; use mod or add m.'],['4',0,'That\'s (−3).mod(7).'],['3',0,'The sign of the dividend is kept, so it\'s −3.']]},
{q:'a and b are Ints up to 10⁹. Safe product:',o:[['a.toLong() * b',1,'Widen before multiplying.'],['(a * b).toLong()',0,'Overflows first, then widens.'],['a * b',0,'Overflows Int.']]},
{q:'Fast modular exponentiation for n = 10¹⁸ needs about:',o:[['60 squarings',1,'log₂(10¹⁸) ≈ 60.'],['10¹⁸ multiplications',0,'That\'s the naive loop.'],['10⁹ steps',0,'Still far too many.']]}
]};

L.check13={t:'Checkpoint: test out of Unit 13',check:true,prob:'modpow',cards:`
<p>Compute xⁿ mod m with n up to 10¹⁸, negative bases, and moduli near 2³¹. Solve it with all tests passing and the unit is complete.</p>`};

L.oopl={t:'Modeling with classes',viz:'classdiag',cards:`
<p>Low-level design interviews ("design a parking lot") test whether you can turn fuzzy requirements into clean, extensible classes. The process matters more than the final diagram.</p>
<p><b>1. Clarify scope:</b> which features, how many of what, what's out of scope. <b>2. Find entities:</b> nouns become classes (Lot, Level, Spot, Vehicle, Ticket). <b>3. Assign responsibilities:</b> verbs become methods on the class that owns the data. <b>4. Relationships:</b> has-a (composition) vs is-a (inheritance). <b>5. Walk a use case</b> end to end through your classes.</p>
${K(`sealed interface Vehicle { val size: SpotSize }
data class Car(val plate: String) : Vehicle { override val size = SpotSize.REGULAR }
data class Motorbike(val plate: String) : Vehicle { override val size = SpotSize.SMALL }`)}
<p><b>Principles interviewers listen for:</b> single responsibility; depend on interfaces, not concrete classes; <b>composition over inheritance</b> (a Spot <i>has</i> a vehicle; a Car isn't a kind of Spot); open for extension (a new vehicle type shouldn't require edits all over the code). In Kotlin, sealed hierarchies and data classes make these models short and exhaustive in <code>when</code>.</p>`,
quiz:[
{q:'First step in a design interview:',o:[['Clarify requirements and scope',1,'Design for the problem they actually asked.'],['Draw the class diagram',0,'Too early: you don\'t know the scope yet.'],['Pick design patterns',0,'Patterns serve requirements, not the reverse.']]},
{q:'A ParkingSpot holds a Vehicle. That relationship is:',o:[['Composition (has-a)',1,'A spot isn\'t a kind of vehicle.'],['Inheritance (is-a)',0,'Spot and Vehicle are unrelated types.'],['A design pattern',0,'It\'s a basic relationship.']]},
{q:'Why a sealed interface for Vehicle in Kotlin?',o:[['when over it is checked to be exhaustive',1,'Adding a type flags every unhandled when.'],['It\'s faster',0,'Performance is irrelevant here.'],['It prevents data classes',0,'Data classes can implement it.']]}
]};

L.patternsl={t:'Patterns that come up',viz:'patterncode',cards:`
<p>You don't need the whole Gang of Four. These five cover most interview designs:</p>
<p>• <b>Strategy:</b> swap an algorithm behind an interface (pricing rules, spot assignment). In Kotlin, often just a function type.<br>
• <b>Observer:</b> subscribers get notified of changes (display boards, events). In Kotlin, <code>Flow</code> is the idiomatic version.<br>
• <b>Factory:</b> centralize creation when the concrete type depends on input.<br>
• <b>State:</b> an object whose behaviour depends on its state (vending machine, elevator, order lifecycle); a sealed class per state keeps transitions explicit.<br>
• <b>Singleton:</b> one instance (<code>object</code>). Use sparingly: it's global state and hurts testing; prefer injecting a single instance.</p>
<p><b>Interview tip:</b> name a pattern only when it solves a requirement you've stated. "I'll use a strategy for pricing because weekday and event pricing differ" lands far better than listing patterns.</p>`,
quiz:[
{q:'Pricing differs for weekdays, weekends and events. Best fit:',o:[['Strategy',1,'One interface, interchangeable rules.'],['Singleton',0,'Doesn\'t address varying behaviour.'],['Observer',0,'That\'s for notifications.']]},
{q:'A vending machine behaves differently when idle, has money, or is dispensing. Pattern:',o:[['State',1,'Behaviour depends on the current state.'],['Factory',0,'That\'s object creation.'],['Builder',0,'That\'s step-by-step construction.']]},
{q:'Main downside of a Singleton:',o:[['Hidden global state that makes testing hard',1,'Inject a single instance instead.'],['It uses too much memory',0,'One instance is cheap.'],['Kotlin can\'t express it',0,'object does exactly that.']]}
]};

L.ratelimitl={t:'Designing a rate limiter',viz:'ratewin',prob:'ratelimit',cards:`
<p>A rate limiter is a favourite small design problem because it has real trade-offs and fits in one class.</p>
<p>• <b>Fixed window</b> (count per calendar second): simplest, O(1) memory, but allows 2× bursts at window edges.<br>
• <b>Sliding window log:</b> keep timestamps of accepted requests in a deque; drop those older than the window. Exact, O(limit) memory.<br>
• <b>Token bucket:</b> tokens refill at a steady rate up to a capacity; each request spends one. Allows controlled bursts, O(1) memory. What most APIs use.</p>
${K(`fun allow(t: Int): Boolean {
    while (times.isNotEmpty() && times.first() <= t - windowMs) times.removeFirst()
    if (times.size >= limit) return false
    times.addLast(t); return true
}`)}
<p><b>Follow-ups to expect:</b> per-user limits (a map of limiters, with eviction); thread safety (a lock per key, or atomics for a token bucket); distributed limits (a shared store like Redis with atomic increments, accepting some approximation).</p>`,
quiz:[
{q:'Fixed-window counting\'s main flaw:',o:[['Bursts of up to 2× the limit around window boundaries',1,'End of one window plus start of the next.'],['It\'s O(n) memory',0,'It\'s O(1).'],['It can\'t reject requests',0,'It rejects once the count hits the limit.']]},
{q:'Should rejected requests be stored in the sliding log?',o:[['No: only accepted requests count toward the limit',1,'Otherwise a flood locks the user out forever.'],['Yes, all requests',0,'Rejections would extend the block.'],['Only the first rejection',0,'Arbitrary.']]},
{q:'Token bucket advantage:',o:[['O(1) memory with controlled bursts',1,'Capacity bounds the burst.'],['Exact sliding counts',0,'That\'s the log.'],['No configuration',0,'Needs rate and capacity.']]}
]};

L.parkingl={t:'Case study: parking lot',prob:'parking',cards:`
<p>The classic low-level design question. A strong answer, in order:</p>
<p><b>Requirements:</b> multiple levels; spot sizes (small, regular, large); vehicle types map to sizes; issue a ticket on entry, compute a fee on exit; show free spots per level. Out of scope: payments integration, reservations.</p>
<p><b>Core classes:</b> <code>ParkingLot</code> (levels, entry/exit), <code>Level</code> (spots, free counts), <code>Spot</code> (size, occupant), <code>Vehicle</code> (sealed), <code>Ticket</code> (spot, vehicle, entry time), <code>FeePolicy</code> (strategy), <code>SpotFinder</code> (strategy: nearest, fill lowest level first).</p>
<p><b>Key decisions to say out loud:</b> where free-spot state lives (per level, as sets per size, so lookup is O(1)); what happens when the lot is full; concurrency at the gates (two cars must not get the same spot: lock or atomic compare-and-set on the spot); how a new vehicle type or pricing rule plugs in without editing existing classes.</p>
<p>Now write your own design below. The coach (or the model answer) grades the thinking, not the syntax.</p>`,
quiz:[
{q:'Two gates assign spots at the same time. The risk:',o:[['Both cars get the same spot',1,'Guard the claim with a lock or CAS.'],['A slower checkout',0,'The bug is correctness.'],['None, it\'s single-threaded',0,'Gates are concurrent.']]},
{q:'Where should "find a free spot" logic live?',o:[['Behind a SpotFinder strategy used by the lot',1,'Swappable policy, testable alone.'],['Inside Vehicle',0,'Vehicles shouldn\'t know about lots.'],['In Ticket',0,'Wrong responsibility.']]}
]};

L.check14={t:'Checkpoint: design an elevator system',check:true,prob:'elevator',cards:`
<p>A full low-level design under interview conditions. Cover requirements, classes, the scheduling strategy, state, and concurrency. Pass the review and the unit is complete.</p>`};

L.sdframe={t:'A framework for design interviews',viz:'estimate',cards:`
<p>System design rounds (45–60 min) reward structure. Interviewers grade how you <b>drive the conversation</b>, not whether you name the "right" database.</p>
<p><b>1. Requirements (5 min):</b> functional (what users do) and non-functional (scale, latency, availability, consistency). Write the numbers down.<br>
<b>2. Estimates (5 min):</b> requests per second, storage per year, read/write ratio. Order of magnitude is enough.<br>
<b>3. API and data model:</b> a few endpoints, the main tables or documents, and the access patterns.<br>
<b>4. High-level design:</b> clients → load balancer → stateless services → cache → database, plus queues for async work.<br>
<b>5. Deep dives:</b> the 1–2 hardest parts (hot keys, fan-out, ordering). <b>6. Bottlenecks and trade-offs.</b></p>
<p><b>Handy numbers:</b> a day ≈ 86,400 s ≈ 10⁵ s. 1 M requests/day ≈ 12 RPS. Memory read ~100 ns, SSD read ~100 µs, same-datacenter round trip ~0.5 ms, cross-continent ~100 ms.</p>`,
quiz:[
{q:'100 million requests per day is roughly:',o:[['~1,200 per second',1,'10⁸ / 10⁵ ≈ 10³.'],['~100 per second',0,'Off by 10×.'],['~100,000 per second',0,'Off by 100×.']]},
{q:'What should come before drawing boxes?',o:[['Requirements and rough estimates',1,'They decide which boxes matter.'],['Choosing a database',0,'Premature without access patterns.'],['Writing code',0,'Not in a design round.']]},
{q:'Deep dives should go to:',o:[['The hardest, most scale-sensitive parts',1,'Where trade-offs live.'],['The login page',0,'Usually not the interesting part.'],['Every component equally',0,'No time for that.']]}
]};

L.cachingl={t:'Caching',viz:'cacheflow',cards:`
<p>Caches trade freshness for speed. The questions are <b>where</b>, <b>what</b>, and <b>how stale is acceptable</b>.</p>
<p>• <b>Cache-aside</b> (most common): read the cache; on a miss, read the DB and populate the cache. Writes go to the DB and <b>invalidate</b> (delete) the cache key.<br>
• <b>Write-through:</b> write to cache and DB together. Fresher, slower writes.<br>
• <b>Write-back:</b> write to cache, flush later. Fast, risks data loss.</p>
<p><b>Eviction:</b> LRU is the default; TTLs bound staleness. <b>Failure modes to mention:</b> <i>stampede</i> (a hot key expires and thousands of requests hit the DB: use request coalescing or early refresh), <i>hot keys</i> (one celebrity key overloads a shard: replicate it or add a local cache), and <i>inconsistency</i> (delete after the DB write, not before).</p>
<p>Layers: browser and CDN for static content, in-process caches for tiny hot data, a shared cache (Redis/Memcached) for everything else.</p>`,
quiz:[
{q:'In cache-aside, after updating the DB you should:',o:[['Delete (invalidate) the cache key',1,'The next read repopulates it.'],['Leave the cache alone',0,'Readers would see stale data until the TTL.'],['Write the new value to the cache first',0,'Races can leave stale values.']]},
{q:'A popular key expires and the DB gets flooded. This is:',o:[['A cache stampede',1,'Coalesce requests or refresh early.'],['A hot partition',0,'Related, but this is about expiry.'],['Write-back loss',0,'No writes involved.']]},
{q:'Write-back caching risks:',o:[['Losing writes if the cache fails before flushing',1,'Speed traded for durability.'],['Slow reads',0,'Reads are fast.'],['Nothing',0,'It risks data loss.']]}
]};

L.shardingl={t:'Replication, sharding, consistent hashing',viz:'ringviz',prob:'ring',cards:`
<p><b>Replication</b> copies data for availability and read scale: a leader takes writes, followers serve reads (with replication lag). <b>Sharding</b> splits data across machines for write scale and size.</p>
<p><b>Picking a shard:</b> <code>hash(key) % N</code> is simple, but changing N remaps almost every key. <b>Consistent hashing</b> places nodes and keys on a ring; a key belongs to the first node clockwise. Adding or removing a node only moves the keys next to it: about 1/N of them.</p>
<p><b>Virtual nodes:</b> each server appears at many ring positions, which evens out load and lets a removed node's keys spread across all survivors instead of dumping onto one neighbour.</p>
${K(`fun nodeFor(key: String): String {
    val e = ring.ceilingEntry(key.hashCode()) ?: ring.firstEntry()   // wrap around
    return e.value.first()
}`)}
<p><b>Shard key choice</b> is the real decision: it should spread load evenly and keep related data together. A user id is often good; a timestamp is a classic hot-shard mistake.</p>`,
quiz:[
{q:'With hash % N, going from 10 to 11 servers moves:',o:[['Almost all keys',1,'Most keys change remainder.'],['About 1/11 of keys',0,'That\'s consistent hashing.'],['No keys',0,'The modulus changes.']]},
{q:'Virtual nodes mainly help with:',o:[['Even load and spreading a failed node\'s keys',1,'Many small arcs instead of a few big ones.'],['Faster hashing',0,'They add points, not speed.'],['Strong consistency',0,'Unrelated.']]},
{q:'Why is a timestamp a poor shard key?',o:[['All current writes land on the same shard',1,'A hot shard.'],['Timestamps can\'t be hashed',0,'They can.'],['It\'s too small',0,'Size isn\'t the issue.']]}
]};

L.queuesl={t:'Queues and async work',viz:'queueflow',prob:'notify',cards:`
<p>A <b>message queue</b> (Kafka, SQS, RabbitMQ) decouples producers from consumers: absorbs spikes, lets slow work happen later, and lets services fail independently.</p>
<p>• <b>Delivery:</b> most systems are <b>at-least-once</b>. Duplicates will happen, so consumers must be <b>idempotent</b>: store a processed-message id, or make the operation naturally repeatable (set, not increment).<br>
• <b>Ordering:</b> usually only guaranteed per partition. Partition by the key whose order matters (e.g. user id).<br>
• <b>Retries</b> with exponential backoff and jitter; after N failures, a <b>dead-letter queue</b> for inspection.<br>
• <b>Back-pressure:</b> watch consumer lag; scale consumers up to the partition count.</p>
<p><b>Fan-out</b> (one event → many deliveries, like notifications or a news feed) is where queues shine: write once, let workers expand it.</p>`,
quiz:[
{q:'At-least-once delivery means consumers must be:',o:[['Idempotent',1,'Processing a duplicate must be harmless.'],['Single-threaded',0,'Not required.'],['Synchronous',0,'Unrelated.']]},
{q:'Kafka guarantees ordering:',o:[['Within a partition',1,'Partition by the key whose order matters.'],['Across the whole topic',0,'Only per partition.'],['Never',0,'Per partition it does.']]},
{q:'A message keeps failing. After N retries it should go to:',o:[['A dead-letter queue',1,'Inspect it without blocking the rest.'],['The front of the queue',0,'It would block everything forever.'],['Nowhere: drop it',0,'You lose data silently.']]}
]};

L.consistl={t:'Consistency and availability',cards:`
<p><b>CAP</b>, stated precisely: during a network <b>partition</b>, a distributed store must choose between <b>consistency</b> (every read sees the latest write, or errors) and <b>availability</b> (every request gets an answer, possibly stale). Without a partition you can have both; the everyday trade-off is <b>latency vs consistency</b> (PACELC).</p>
<p><b>Consistency levels:</b> strong (linearizable), read-your-writes, monotonic reads, eventual. Pick per feature: a bank balance needs strong; a like counter is fine eventually.</p>
<p><b>Quorums:</b> with N replicas, writing to W and reading from R where <code>R + W &gt; N</code> guarantees a read overlaps the latest write.</p>
<p><b>Distributed transactions:</b> two-phase commit is slow and blocks on coordinator failure; most systems prefer <b>sagas</b> (a sequence of local transactions with compensating actions) plus idempotency keys.</p>`,
quiz:[
{q:'CAP\'s choice only bites:',o:[['During a network partition',1,'Then you pick C or A.'],['All the time',0,'Without partitions you can have both.'],['When a disk fails',0,'That\'s durability.']]},
{q:'N = 3 replicas. Which R/W guarantees reading the latest write?',o:[['R = 2, W = 2',1,'2 + 2 > 3: the sets overlap.'],['R = 1, W = 1',0,'1 + 1 ≤ 3: may miss it.'],['R = 1, W = 2',0,'1 + 2 = 3: not strictly greater.']]},
{q:'Sagas replace distributed transactions with:',o:[['Local transactions plus compensating actions',1,'Undo steps instead of a global lock.'],['A single global lock',0,'That\'s what they avoid.'],['Eventual deletes',0,'Not a real technique; sagas compensate.']]}
]};

L.check15={t:'Checkpoint: design a URL shortener',check:true,prob:'urlshort',cards:`
<p>The classic first system design round. Go through requirements, estimates, API, data model, ID generation, caching and scaling. Pass the review and the unit is complete.</p>`};

L.mockhow={t:'How to run a mock interview',viz:'umpire',cards:`
<p>A coding round is 45 minutes and you're graded on four things: <b>problem solving</b>, <b>coding</b>, <b>verification</b> and <b>communication</b>. A correct solution delivered in silence scores worse than a slightly slower one explained clearly.</p>
<p><b>The six steps</b> (the interview clock in each problem tracks them):<br>
1. <b>Clarify</b> (2–3 min): input sizes, edge cases, what to return.<br>
2. <b>Examples:</b> one normal, one edge case, worked by hand.<br>
3. <b>Brute force:</b> state it and its cost. Don't code it unless asked.<br>
4. <b>Optimize:</b> name the bottleneck, pick a pattern, state the new complexity.<br>
5. <b>Code</b> cleanly, narrating decisions, not keystrokes.<br>
6. <b>Test:</b> trace your example through the code, then edge cases. Find your own bug before they do.</p>
<p><b>How to practise here:</b> Drills → Mock interview picks a random unlocked problem and starts the clock. Do it out loud, even alone. Then ask the coach for interview feedback on your explanation and code.</p>`,
quiz:[
{q:'You see the optimal solution immediately. You should:',o:[['Still mention the brute force and why it\'s slow, briefly',1,'It shows the reasoning behind the jump.'],['Start coding silently',0,'Communication is graded.'],['Code the brute force first',0,'Only if asked; it wastes time.']]},
{q:'After writing the code, before saying "done":',o:[['Trace an example and edge cases through it',1,'Catch your own bugs.'],['Ask if it\'s correct',0,'Verify it yourself first.'],['Optimize further',0,'Verify first.']]},
{q:'You\'re stuck for 3 minutes. Best move:',o:[['Say what you\'re considering and why it fails; ask a focused question',1,'Interviewers give hints to people who think out loud.'],['Stay quiet until you have it',0,'Silence gives them nothing to grade.'],['Change the problem',0,'Not allowed.']]}
]};

L.mock1={t:'Mock 1: sliding window maximum',viz:'dequeviz',prob:'slidingmax',cards:`
<p><b>Run this as a real mock:</b> start the interview clock below, talk out loud, and don't open hints for the first 15 minutes.</p>
<p>Brief: for every window of size k, report its maximum. The brute force is O(n·k); a heap gives O(n log n). The intended answer is O(n) with a <b>monotonic deque</b> of indexes whose values are decreasing: the front is always the window's maximum.</p>
<p>Things an interviewer will probe: why store indexes rather than values (to know when the front leaves the window); why each index is pushed and popped at most once (amortized O(n)); what happens with duplicates (pop on ≤ or &lt;, and does it matter?).</p>`,
quiz:[
{q:'Why does the deque store indexes, not values?',o:[['To tell when the front has slid out of the window',1,'Compare it with i − k.'],['Indexes are smaller',0,'Not the reason.'],['Values can be negative',0,'Irrelevant.']]},
{q:'Total deque operations over the array:',o:[['O(n): each index is pushed once and popped at most once',1,'Amortized analysis.'],['O(n·k)',0,'That\'s the brute force.'],['O(n log n)',0,'That\'s the heap approach.']]}
]};

L.mock2={t:'Mock 2: word ladder',viz:'ladderviz',prob:'ladder',cards:`
<p>Start the clock and treat this as a full round.</p>
<p>Brief: shortest chain of one-letter edits from a start word to an end word, using only dictionary words. "Shortest" in an unweighted graph means <b>BFS</b>. The interesting part is the graph: words are nodes, but comparing every pair is O(n²·L).</p>
<p>Better: from each word, generate its L × 25 one-letter variants and look them up in a hash set: O(n · L · 26). Mark words as visited when you <b>enqueue</b> them, not when you dequeue, or the queue fills with duplicates.</p>
<p>Follow-ups: bidirectional BFS (search from both ends, roughly square-rooting the frontier); returning all shortest paths (BFS layers plus parent lists).</p>`,
quiz:[
{q:'Why BFS rather than DFS?',o:[['BFS finds the shortest path in an unweighted graph',1,'Layer by layer.'],['DFS uses more memory',0,'Usually less, but it doesn\'t find shortest paths directly.'],['DFS can\'t handle strings',0,'Node type doesn\'t matter to DFS.']]},
{q:'Mark a word visited when:',o:[['It\'s enqueued',1,'Prevents enqueuing it twice.'],['It\'s dequeued',0,'Duplicates pile up in the queue.'],['The search ends',0,'Too late.']]}
]};

L.behavioral={t:'Behavioral rounds',prob:'star',cards:`
<p>Big-tech loops include at least one behavioral round, and for senior candidates it often decides the level. Prepare <b>5–6 stories</b> you can bend to most questions: a hard technical problem, a conflict, a failure, leading without authority, a tight deadline, mentoring.</p>
<p><b>STAR</b>: <b>Situation</b> (2 sentences of context), <b>Task</b> (your responsibility), <b>Action</b> (what <i>you</i> did: most of the time goes here, and say "I", not "we"), <b>Result</b> (numbers if possible, and what you learned).</p>
<p><b>Common mistakes:</b> too much setup; describing the team's work; no measurable result; a "failure" that's really a humble-brag; blaming others in conflict stories.</p>
<p>Your AAOS and SDV work is a strong source: platform migrations, cross-team debugging, performance or boot-time wins, and safety constraints are exactly the scope senior interviewers look for.</p>`,
quiz:[
{q:'Where should most of a STAR answer\'s time go?',o:[['Action: what you specifically did',1,'That\'s what\'s being evaluated.'],['Situation',0,'Keep context short.'],['Result',0,'Important, but brief.']]},
{q:'"We migrated the service and it went well." What\'s missing?',o:[['Your individual actions and a measurable result',1,'Say "I" and give numbers.'],['More team names',0,'Not the issue.'],['Technical jargon',0,'Clarity matters more.']]}
]};

L.check16={t:'Checkpoint: minimum cost to connect all points',check:true,prob:'mst',cards:`
<p>The last level. Start the interview clock and solve it like the real thing: clarify, brute force, optimize, code, test. Connect every point with the minimum total Manhattan distance: a minimum spanning tree.</p>
<p>Solve it with all tests passing and the whole course is complete.</p>`};

const P={
water:{t:'Container with most water',fn:`fun maxArea(h: IntArray): Int {
    TODO()
}`,s:`<p>You get n vertical lines; line i stands at x = i with height h[i]. Pick two lines. Together with the x-axis they form a container that holds <i>(distance between them) × (the shorter height)</i> units of water. Return the maximum over all pairs.</p>`,
c:['2 ≤ n ≤ 10⁵','0 ≤ h[i] ≤ 10⁴','Target: O(n) time, O(1) space'],
e:[['h = [1,8,6,2,5,4,8,3,7]','49','lines at i=1 (8) and i=8 (7): width 7 × 7'],['h = [1,1]','1','']],
h:['Brute force is O(n²), about 10¹⁰ operations here. Start from the widest container, the two ends. What limits its area?','The area is capped by the shorter line. If you move the taller line inward, can the area ever go up?','No. Width shrinks and the height can\'t exceed the shorter line. So the shorter line has given its best answer already: discard it, which means moving the pointer on the shorter side.']},
subk:{t:'Subarrays summing to k',fn:`fun countSubarrays(a: IntArray, k: Int): Long {
    TODO()
}`,s:`<p>Given an integer array a (values may be negative) and an integer k, count the contiguous non-empty subarrays whose sum is exactly k.</p>`,
c:['1 ≤ n ≤ 2·10⁵','−10⁴ ≤ a[i] ≤ 10⁴','−10⁹ ≤ k ≤ 10⁹','Target: O(n) expected'],
e:[['a = [1,1,1], k = 2','2',''],['a = [3,4,7,2,-3,1,4,2], k = 7','4','[3,4], [7], [7,2,-3,1], [1,4,2]']],
h:['The window doesn\'t work because of the negatives. Write sum(a[l..r]) using prefix sums.','For a fixed right end, you need the number of earlier prefixes equal to P[r+1] − k. Which structure answers "how many times have I seen value X?" in O(1)?','A HashMap<Long, Int> of prefix counts, seeded with {0 → 1}. Check your types: the prefix can reach 2·10⁹, which is just over Int.MAX_VALUE, and the answer can reach about 2·10¹⁰.']},
kdistinct:{t:'Longest substring with at most K distinct',fn:`fun longestAtMostK(s: String, k: Int): Int {
    TODO()
}`,s:`<p>Return the length of the longest substring of s that contains at most k distinct characters.</p>`,
c:['1 ≤ |s| ≤ 2·10⁵, lowercase English letters','1 ≤ k ≤ 26','Target: O(n)'],
e:[['s = "eceba", k = 2','3','"ece"'],['s = "abaccc", k = 2','4','"accc"'],['s = "aa", k = 1','2','']],
h:['If a window has at most k distinct characters, does every smaller window inside it too? What does that say about the technique?','Keep an IntArray(26) of counts and a variable for the number of distinct characters (count > 0). Extend R; while distinct > k, shrink L.','Only change "distinct" when a count goes 0 → 1 or 1 → 0. Update the answer after the shrink loop, when the window is valid again.']},
minwin:{t:'Minimum window substring',fn:`fun minWindow(s: String, t: String): String {
    TODO()
}`,s:`<p>Return the shortest substring of s that contains every character of t, counting duplicates. If there's none, return "". If there are several of the same minimum length, return the leftmost.</p>`,
c:['1 ≤ |s|, |t| ≤ 10⁵','s and t contain English letters (upper and lower case)','Target: O(|s| + |t|)'],
e:[['s = "ADOBECODEBANC", t = "ABC"','"BANC"',''],['s = "a", t = "aa"','""','t needs two a\'s']],
h:['Same window skeleton as before, but "valid" now means "covers t". If a window covers t, does every bigger window cover it too? So what do you minimize, and when?','Keep need[c] (from t) and one counter, missing = |t|. When you add a character, decrement missing only if need[c] > 0 before the decrement. The window is valid exactly when missing == 0.','While missing == 0: record the window, then remove s[L]. If that makes need[s[L]] go above 0, missing goes back up and you resume extending R. An IntArray(128) indexed by char code is enough.']},
anagrams:{t:'Group anagrams',fn:`fun groupAnagrams(words: Array<String>): List<List<String>> {
    TODO()
}`,s:`<p>Group the words that are anagrams of each other. Return the groups in any order, with the words inside each group in any order. Every word appears in exactly one group (keep duplicates).</p>`,
c:['1 ≤ n ≤ 10⁴','0 ≤ word length ≤ 100, lowercase letters','Target: O(n·k) or O(n·k log k), k = word length'],
e:[['words = ["eat","tea","tan","ate","nat","bat"]','[["eat","tea","ate"],["tan","nat"],["bat"]]','any order'],['words = [""]','[[""]]','']],
h:['Two words are anagrams exactly when they have the same letters with the same counts. How can you turn that into a single map key?','Map from a canonical key to the list of words: the sorted letters, or the 26 counts joined into a string.','getOrPut(key) { mutableListOf() }.add(word), then return map.values.toList(). Sorting each word is O(k log k); counting is O(k).']},
longestcons:{t:'Longest consecutive sequence',fn:`fun longestConsecutive(a: IntArray): Int {
    TODO()
}`,s:`<p>Return the length of the longest run of consecutive integers (x, x+1, x+2, …) that all appear in a. Order in the array doesn't matter; duplicates count once.</p>`,
c:['0 ≤ n ≤ 10⁵','−2³¹ ≤ a[i] ≤ 2³¹ − 1','Target: O(n) expected (sorting is O(n log n): say it, then beat it)'],
e:[['a = [100,4,200,1,3,2]','4','1, 2, 3, 4'],['a = [0,3,7,2,5,8,4,6,0,1]','9','0..8']],
h:['Sorting gives O(n log n). What would let you ask "is x + 1 here?" in O(1)?','Put everything in a HashSet. Walking up from every element is O(n²) on one long run. Which elements are worth starting from?','Only start from x when x − 1 is not in the set. Then each run is walked once. Watch the extremes: x + 1 overflows at Int.MAX_VALUE.']},
compress:{t:'String compression',fn:`fun compress(s: String): String {
    TODO()
}`,s:`<p>Compress runs of repeated characters as the character followed by the run length: <code>"aabcccccaaa"</code> → <code>"a2b1c5a3"</code>. If the compressed string is not strictly shorter than the original, return the original.</p>`,
c:['0 ≤ |s| ≤ 2·10⁵, letters a–z and A–Z (case-sensitive)','Run lengths can exceed 9 ("a12")','Target: O(n)'],
e:[['s = "aabcccccaaa"','"a2b1c5a3"',''],['s = "abc"','"abc"','"a1b1c1" is longer']],
h:['Walk the string with an index i; find where the run starting at i ends.','Append the char and the run length to a StringBuilder. Don\'t build the result with += in the loop.','Compare lengths at the end (or stop early once the builder is already as long as s).']},
findanagrams:{t:'Find all anagram positions',fn:`fun findAnagrams(s: String, p: String): List<Int> {
    TODO()
}`,s:`<p>Return every start index i such that <code>s.substring(i, i + p.length)</code> is an anagram of p, in increasing order.</p>`,
c:['1 ≤ |s|, |p| ≤ 2·10⁵, lowercase letters','Target: O(|s| + |p|)'],
e:[['s = "cbaebabacd", p = "abc"','[0, 6]','"cba" and "bac"'],['s = "abab", p = "ab"','[0, 1, 2]','']],
h:['The window has a fixed size: |p|. Which structure describes a window\'s letters?','Keep counts for the window and for p. When the window slides, one char enters and one leaves: update two counts in O(1).','Comparing 26 counts per step is O(26·n), which is fine. For a strict O(1) step, keep "how many letters differ" and update it only when a count crosses the target.']},
reverse:{t:'Reverse a linked list',fn:`// class ListNode(var v: Int, var next: ListNode? = null) is provided
fun reverseList(head: ListNode?): ListNode? {
    TODO()
}`,s:`<p>Reverse a singly linked list and return the new head. Reuse the existing nodes.</p>`,
c:['0 ≤ n ≤ 2·10⁵','Target: O(n) time, O(1) extra space'],
e:[['1 → 2 → 3 → 4 → 5','5 → 4 → 3 → 2 → 1',''],['1 → 2','2 → 1','']],
h:['Walk the list once. For each node, which way should its next point when you\'re done?','You need three references: the reversed part (prev), the current node, and the rest of the list.','Save cur.next first, then cur.next = prev, then move prev and cur forward. Return prev.']},
cycle:{t:'Find where a cycle starts',fn:`// class ListNode(var v: Int, var next: ListNode? = null) is provided
fun detectCycle(head: ListNode?): ListNode? {
    TODO()
}`,s:`<p>The list may contain a cycle: the tail's next points back to an earlier node. Return the first node of the cycle (the node the tail points to), or null if there's no cycle. Don't modify the list.</p>`,
c:['0 ≤ n ≤ 10⁵','Values can repeat: compare nodes, not values','Target: O(n) time, O(1) extra space'],
e:[['3 → 2 → 0 → -4, tail → index 1','the node with value 2',''],['1, no cycle','null','']],
h:['A HashSet of visited nodes works but costs O(n) space. Which technique detects a cycle with two pointers?','Slow moves 1, fast moves 2. If fast hits null, return null. If they meet, there is a cycle.','After they meet, move one pointer back to head and advance both by 1. Where they meet now is the start. Compare with ===.']},
merge:{t:'Merge two sorted lists',fn:`// class ListNode(var v: Int, var next: ListNode? = null) is provided
fun mergeTwoLists(a: ListNode?, b: ListNode?): ListNode? {
    TODO()
}`,s:`<p>Both lists are sorted in non-decreasing order. Merge them into one sorted list by relinking their nodes, and return its head.</p>`,
c:['0 ≤ n, m ≤ 10⁵','Target: O(n + m) time, O(1) extra space'],
e:[['1 → 2 → 4 and 1 → 3 → 4','1 → 1 → 2 → 3 → 4 → 4',''],['empty and 0','0','']],
h:['Which node becomes the head? Avoid that question with a dummy node.','Keep a tail reference. Repeatedly attach the smaller of the two current heads and advance that list.','When one list is empty, attach the other one whole and stop.']},
lru:{t:'LRU cache',fn:`class LRUCache(capacity: Int) {
    fun get(key: Int): Int {
        TODO()
    }
    fun put(key: Int, value: Int) {
        TODO()
    }
}`,s:`<p>Implement a cache with a fixed capacity. <code>get(key)</code> returns the value, or −1 if missing. <code>put(key, value)</code> inserts or updates; if that makes the cache exceed its capacity, evict the least recently used key first. Both <code>get</code> and <code>put</code> count as a use. Both must be O(1) on average.</p>`,
c:['1 ≤ capacity ≤ 3000','Up to 2·10⁵ calls','Don\'t use LinkedHashMap: build it yourself (that\'s the exercise)'],
e:[['capacity 2: put(1,1) put(2,2) get(1) put(3,3) get(2) put(4,4) get(1) get(3) get(4)','gets return 1, −1, −1, 3, 4','put(3,3) evicts 2; put(4,4) evicts 1']],
h:['You need O(1) lookup by key and O(1) "move to most recent". Which two structures give one each?','A HashMap from key to node, plus a doubly linked list ordered by recency. Each node stores its key, so eviction can also remove the map entry.','Use dummy head and tail nodes. Write two helpers, unlink(node) and pushFront(node), and build get and put from them.']},
reorder:{t:'Reorder list',fn:`// class ListNode(var v: Int, var next: ListNode? = null) is provided
fun reorderList(head: ListNode?) {
    TODO()
}`,s:`<p>Given L0 → L1 → … → Ln−1 → Ln, reorder it in place to L0 → Ln → L1 → Ln−1 → L2 → Ln−2 → … Change the links, not the values.</p>`,
c:['0 ≤ n ≤ 10⁵','Target: O(n) time, O(1) extra space'],
e:[['1 → 2 → 3 → 4','1 → 4 → 2 → 3',''],['1 → 2 → 3 → 4 → 5','1 → 5 → 2 → 4 → 3','']],
h:['The result alternates between the front half and the back half read backwards. Which three things from this unit does that suggest?','Find the middle (fast/slow), cut the list there, reverse the second half.','Then interleave the two halves node by node. Careful with odd lengths: the first half should keep the middle node.']},
brackets:{t:'Valid brackets',fn:`fun isValid(s: String): Boolean {
    TODO()
}`,s:`<p>s contains only <code>()[]{}</code>. Return true if every bracket is closed by the same kind, in the correct order.</p>`,
c:['1 ≤ |s| ≤ 6·10⁵','Target: O(n)'],
e:[['s = "()[]{}"','true',''],['s = "(]"','false',''],['s = "{[()()]}"','true','']],
h:['Which opening bracket must the next closing bracket match?','Keep unmatched openers on a stack. A closer must match the top.','Three failure cases: closer with an empty stack, wrong kind, openers left at the end.']},
minstack:{t:'Min-stack',fn:`class MinStack {
    fun push(x: Int) {
        TODO()
    }
    fun pop() {
        TODO()
    }
    fun top(): Int {
        TODO()
    }
    fun getMin(): Int {
        TODO()
    }
}`,s:`<p>Implement a stack with <code>push</code>, <code>pop</code>, <code>top</code> and <code>getMin</code> (the smallest element currently in the stack). All four must be O(1). pop, top and getMin are only called on a non-empty stack.</p>`,
c:['Up to 2·10⁵ operations','Values span the full Int range','Target: O(1) per operation'],
e:[['push −2, push 0, push −3, getMin, pop, top, getMin','−3, 0, −2','']],
h:['What goes wrong with a single "current min" variable when you pop?','Remember the minimum as of each push: a second stack in parallel.','Push min(x, current min) on the second stack; pop both stacks together.']},
dailytemps:{t:'Days until warmer',fn:`fun dailyTemperatures(t: IntArray): IntArray {
    TODO()
}`,s:`<p>For each day i, return how many days until a strictly warmer temperature. If there is none, 0.</p>`,
c:['1 ≤ n ≤ 10⁵','30 ≤ t[i] ≤ 101','Target: O(n)'],
e:[['t = [73,74,75,71,69,72,76,73]','[1,1,4,2,1,1,0,0]',''],['t = [30,40,50,60]','[1,1,1,0]','']],
h:['Scanning right from every day is O(n²). Which days are still "waiting" as you move right?','Keep a stack of waiting indices. Their temperatures decrease from bottom to top.','When t[i] is warmer than the top, pop it and answer it with i − j. Repeat, then push i.']},
histogram:{t:'Largest rectangle in a histogram',fn:`fun largestRectangle(h: IntArray): Long {
    TODO()
}`,s:`<p>Bars of width 1 have heights h. Return the area of the largest rectangle that fits entirely under the bars.</p>`,
c:['1 ≤ n ≤ 10⁵','0 ≤ h[i] ≤ 10⁹ (the area can exceed Int)','Target: O(n)'],
e:[['h = [2,1,5,6,2,3]','10','bars 5 and 6, width 2'],['h = [2,4]','4','']],
h:['For a bar of height x used as the rectangle\'s height, how far can the rectangle extend left and right?','It extends until the first lower bar on each side. That\'s "previous smaller" and "next smaller": monotonic stack territory.','Keep an increasing stack of indices. When h[i] is lower than the top, pop it: its right limit is i, its left limit is the new top. Add a 0-height bar at the end to flush the stack. Use Long.']},
kth:{t:'K-th largest element',fn:`fun findKthLargest(a: IntArray, k: Int): Int {
    TODO()
}`,s:`<p>Return the k-th largest element (the k-th in descending sorted order, counting duplicates). You may reorder a.</p>`,
c:['1 ≤ k ≤ n ≤ 10⁵','Target: O(n) average (quickselect), or O(n log k) with a heap'],
e:[['a = [3,2,1,5,6,4], k = 2','5',''],['a = [3,2,3,1,2,4,5,5,6], k = 4','4','duplicates count']],
h:['Sorting works in O(n log n). Can you avoid sorting the parts you don\'t care about?','The k-th largest is at index n − k of the sorted array. Partition around a pivot and continue only on the side containing that index.','Use a random pivot, and partition into < pivot, = pivot, > pivot so that many duplicates don\'t make it quadratic.']},
searchrange:{t:'First and last position',fn:`fun searchRange(a: IntArray, x: Int): IntArray {
    TODO()
}`,s:`<p>a is sorted in non-decreasing order. Return <code>[first, last]</code>, the indexes of the first and last occurrence of x, or <code>[-1, -1]</code> if x is absent.</p>`,
c:['0 ≤ n ≤ 2·10⁵','Values span the full Int range','Target: O(log n)'],
e:[['a = [5,7,7,8,8,10], x = 8','[3, 4]',''],['a = [5,7,7,8,8,10], x = 6','[-1, -1]','']],
h:['Finding one 8 and expanding outwards is O(n) when the array is all 8s.','Use two binary searches: the first index ≥ x, and the first index > x.','first = lowerBound(x); last = lowerBound(x + 1) − 1. x + 1 overflows at Int.MAX_VALUE: compute in Long.']},
rotated:{t:'Search a rotated sorted array',fn:`fun search(a: IntArray, target: Int): Int {
    TODO()
}`,s:`<p>a is sorted ascending with distinct values, then rotated at an unknown pivot (e.g. <code>[4,5,6,7,0,1,2]</code>). Return the index of target, or −1.</p>`,
c:['1 ≤ n ≤ 2·10⁵, distinct values','Target: O(log n)'],
e:[['a = [4,5,6,7,0,1,2], target = 0','4',''],['a = [4,5,6,7,0,1,2], target = 3','-1','']],
h:['Cut the array at mid. Is at least one of the two halves in sorted order?','If a[lo] ≤ a[mid], the left half is sorted. Otherwise the right half is.','Check whether target lies inside the sorted half\'s range. If yes, search there; otherwise search the other half.']},
koko:{t:'Minimum eating speed',fn:`fun minEatingSpeed(piles: IntArray, h: Int): Int {
    TODO()
}`,s:`<p>There are n piles of bananas. At speed k you eat up to k bananas per hour from one pile (if the pile has fewer, you finish it and wait for the next hour). Return the minimum integer k that finishes all piles within h hours.</p>`,
c:['1 ≤ n ≤ 10⁵, n ≤ h ≤ 10⁹','1 ≤ piles[i] ≤ 10⁹','Target: O(n log max)'],
e:[['piles = [3,6,7,11], h = 8','4',''],['piles = [30,11,23,4,20], h = 5','30','']],
h:['If speed k is fast enough, is k + 1 also fast enough?','Binary-search k between 1 and max(piles). For a candidate k, compute the hours needed.','Hours for one pile = ceil(p / k) = (p + k − 1) / k. Sum in Long: it can exceed Int.']},
splitarray:{t:'Split array: minimize the largest sum',fn:`fun splitArray(a: IntArray, k: Int): Long {
    TODO()
}`,s:`<p>Split a into exactly k non-empty contiguous parts. Return the smallest possible value of the largest part's sum.</p>`,
c:['1 ≤ k ≤ n ≤ 10⁵','0 ≤ a[i] ≤ 10⁶ (sums exceed Int)','Target: O(n log(sum))'],
e:[['a = [7,2,5,10,8], k = 2','18','[7,2,5] and [10,8]'],['a = [1,2,3,4,5], k = 2','9','[1,2,3] and [4,5]']],
h:['The answer is between max(a) and sum(a). If a cap S works, does S + 1 work?','For a candidate cap, greedily fill parts left to right, starting a new part when the next element would exceed the cap. Count the parts.','If the greedy count ≤ k, the cap is feasible (you can always split further). Binary-search the smallest feasible cap. Long everywhere.']},
levelorder:{t:'Level-order traversal',fn:`// class TreeNode(var v: Int, var left: TreeNode? = null, var right: TreeNode? = null) is provided
fun levelOrder(root: TreeNode?): List<List<Int>> {
    TODO()
}`,s:`<p>Return the values level by level, from left to right within each level.</p>`,
c:['0 ≤ n ≤ 10⁵','Target: O(n)'],
e:[['[3,9,20,·,·,15,7]','[[3], [9, 20], [15, 7]]','· = no node'],['[1]','[[1]]','']],
h:['Which structure processes nodes in the order they were discovered?','A queue. How do you know where one level ends and the next begins?','At the start of each round, the queue size is the number of nodes in the current level.']},
validbst:{t:'Validate a BST',fn:`// class TreeNode(var v: Int, var left: TreeNode? = null, var right: TreeNode? = null) is provided
fun isValidBST(root: TreeNode?): Boolean {
    TODO()
}`,s:`<p>Return true if the tree is a binary search tree: every value in a node's left subtree is strictly smaller than the node, and every value in its right subtree strictly larger.</p>`,
c:['0 ≤ n ≤ 10⁵','Values span the full Int range','Target: O(n)'],
e:[['[2,1,3]','true',''],['[5,1,4,·,·,3,6]','false','4 is in 5\'s right subtree but smaller']],
h:['Checking each node only against its children misses something. What?','Each node has an allowed range inherited from its ancestors.','Recurse with (lo, hi): left gets (lo, v), right gets (v, hi). Use Long bounds so Int extremes work.']},
lca:{t:'Lowest common ancestor',fn:`// class TreeNode(var v: Int, var left: TreeNode? = null, var right: TreeNode? = null) is provided
fun lowestCommonAncestor(root: TreeNode?, p: Int, q: Int): Int {
    TODO()
}`,s:`<p>Values are distinct, and p and q both exist in the tree. Return the value of their lowest common ancestor (a node is a descendant of itself).</p>`,
c:['2 ≤ n ≤ 10⁵','Not a BST: any binary tree','Target: O(n)'],
e:[['[3,5,1,6,2,0,8,·,·,7,4], p=5, q=1','3',''],['same tree, p=5, q=4','5','5 is an ancestor of 4']],
h:['What should a call on a subtree tell its parent?','Return p or q if found, null if neither is below, or the answer if both are.','If both the left and right calls return something, the current node is the LCA. If you meet p or q, return it immediately.']},
maxpathsum:{t:'Maximum path sum',fn:`// class TreeNode(var v: Int, var left: TreeNode? = null, var right: TreeNode? = null) is provided
fun maxPathSum(root: TreeNode?): Long {
    TODO()
}`,s:`<p>A path is any sequence of nodes connected by edges, each used at most once; it doesn't have to pass through the root and contains at least one node. Return the maximum sum of node values over all paths.</p>`,
c:['1 ≤ n ≤ 10⁵','−10⁴ ≤ v ≤ 10⁵ (sums exceed Int)','Target: O(n)'],
e:[['[1,2,3]','6','2 → 1 → 3'],['[-10,9,20,·,·,15,7]','42','15 → 20 → 7']],
h:['A best path bends at some node. What does it use from that node\'s left and right?','Write a function returning the best downward path from a node, and update a global answer with the best path bending there.','Ignore negative branches: max(0, child). Start the answer at Long.MIN_VALUE, since a path needs at least one node.']},
topk:{t:'Top k frequent elements',fn:`fun topKFrequent(a: IntArray, k: Int): IntArray {
    TODO()
}`,s:`<p>Return the k most frequent values, in any order. The answer is guaranteed to be unique.</p>`,
c:['1 ≤ n ≤ 10⁵','k ≤ number of distinct values','Target: better than O(n log n): O(n log k) or O(n)'],
e:[['a = [1,1,1,2,2,3], k = 2','[1, 2]',''],['a = [1], k = 1','[1]','']],
h:['First count each value.','Keep the best k with a min-heap of (value, count): when it grows past k, drop its top.','Or bucket sort: bucket[c] lists values seen c times; read buckets from n down to 1.']},
median:{t:'Running median',fn:`class MedianFinder {
    fun addNum(x: Int) {
        TODO()
    }
    fun findMedian(): Double {
        TODO()
    }
}`,s:`<p>Numbers arrive one at a time. Support <code>addNum</code> and <code>findMedian</code> (the middle value, or the average of the two middle values). findMedian is only called after at least one addNum.</p>`,
c:['Up to 10⁵ adds and 10⁵ median queries','Values span the full Int range','Target: O(log n) add, O(1) median'],
e:[['add 1, add 2, median, add 3, median','1.5, 2.0','']],
h:['Keeping a sorted list costs O(n) per insert. What if you only kept the two halves?','A max-heap for the smaller half, a min-heap for the larger half, sizes balanced.','Push into low, move low\'s top to high, rebalance if high got bigger. Average with Long to avoid overflow.']},
mergeint:{t:'Merge intervals',fn:`fun merge(iv: Array<IntArray>): Array<IntArray> {
    TODO()
}`,s:`<p>Each interval is <code>[start, end]</code> with start ≤ end. Merge all overlapping intervals (touching ones like [1,4] and [4,5] overlap) and return the result in any order.</p>`,
c:['1 ≤ n ≤ 10⁵','Input is not sorted','Target: O(n log n)'],
e:[['[[1,3],[2,6],[8,10],[15,18]]','[[1,6],[8,10],[15,18]]',''],['[[1,4],[4,5]]','[[1,5]]','touching']],
h:['What makes overlapping intervals easy to find?','Sort by start. Then each interval can only overlap with the last merged one.','If last.end ≥ cur.start, extend last.end = max(last.end, cur.end); else start a new one.']},
rooms:{t:'Meeting rooms',fn:`fun minMeetingRooms(iv: Array<IntArray>): Int {
    TODO()
}`,s:`<p>Each meeting is <code>[start, end)</code>. Return the minimum number of rooms so that no two meetings in the same room overlap. A meeting ending at t and one starting at t can share a room.</p>`,
c:['1 ≤ n ≤ 10⁵','0 ≤ start < end ≤ 10⁹','Target: O(n log n)'],
e:[['[[0,30],[5,10],[15,20]]','2',''],['[[7,10],[2,4]]','1','']],
h:['The answer is the largest number of meetings running at the same moment.','Sort by start. Keep a min-heap of end times of rooms in use.','For each meeting, if the earliest end ≤ its start, reuse that room (poll). Push its end. The heap size at the end is the answer.']},
islands:{t:'Number of islands',fn:`fun numIslands(grid: Array<String>): Int {
    TODO()
}`,s:`<p>Each string is a row of '1' (land) and '0' (water). An island is a group of land cells connected horizontally or vertically. Return the number of islands.</p>`,
c:['1 ≤ rows, cols ≤ 600','Target: O(rows × cols)','Large inputs make deep recursion overflow: prefer a queue'],
e:[['["11110","11010","11000","00000"]','1',''],['["11000","11000","00100","00011"]','3','']],
h:['Scan every cell. What should happen when you find land you haven\'t seen?','Count one island, then visit all land connected to it so you don\'t count it again.','BFS with a queue of cells and a visited array. Check bounds before reading neighbours.']},
courses:{t:'Course schedule',fn:`fun canFinish(n: Int, prereq: Array<IntArray>): Boolean {
    TODO()
}`,s:`<p>Courses are 0..n−1. <code>[a, b]</code> means you must take b before a. Return true if you can finish all courses.</p>`,
c:['1 ≤ n ≤ 10⁵, up to 2·10⁵ pairs','Target: O(n + pairs)','Long chains make recursive DFS overflow'],
e:[['n = 2, [[1,0]]','true',''],['n = 2, [[1,0],[0,1]]','false','cycle']],
h:['When is it impossible to finish?','Exactly when the prerequisite graph has a cycle.','Kahn\'s algorithm: count in-degrees, start from courses with none, and check whether you processed all n.']},
components:{t:'Connected components',fn:`fun countComponents(n: Int, edges: Array<IntArray>): Int {
    TODO()
}`,s:`<p>Nodes are 0..n−1 and edges are undirected (duplicates and self loops possible). Return the number of connected components.</p>`,
c:['1 ≤ n ≤ 2·10⁵, up to 2·10⁵ edges','Target: near O(n + edges)'],
e:[['n = 5, [[0,1],[1,2],[3,4]]','2',''],['n = 5, [[0,1],[1,2],[2,3],[3,4]]','1','']],
h:['Start with n components. What does each edge do?','An edge between two different components merges them: one fewer.','Union-find with path compression (and union by rank) keeps each operation nearly O(1).']},
netdelay:{t:'Network delay time',fn:`fun networkDelayTime(times: Array<IntArray>, n: Int, k: Int): Long {
    TODO()
}`,s:`<p>Nodes are 1..n. <code>times[i] = [u, v, w]</code> is a directed edge taking w time. A signal starts at k. Return the time until all nodes have received it, or −1 if some never do.</p>`,
c:['1 ≤ n ≤ 2·10⁴, up to 2·10⁵ edges','1 ≤ w ≤ 10⁶ (totals exceed Int)','Target: O(E log V)'],
e:[['[[2,1,1],[2,3,1],[3,4,1]], n=4, k=2','2',''],['[[1,2,1]], n=2, k=2','-1','node 1 is unreachable']],
h:['The answer is the largest shortest-path distance from k.','Weighted, non-negative: Dijkstra with a min-heap of (distance, node).','Skip heap entries whose distance is worse than the best known. Use Long distances. Any node left at infinity means −1.']},
effort:{t:'Path with minimum effort',fn:`fun minimumEffortPath(h: Array<IntArray>): Int {
    TODO()
}`,s:`<p>Walk from the top-left to the bottom-right cell, moving up, down, left or right. A route's effort is the <i>largest</i> absolute height difference between two consecutive cells on it. Return the minimum effort.</p>`,
c:['1 ≤ rows, cols ≤ 300','1 ≤ h ≤ 10⁶','Target: O(R·C log(R·C))'],
e:[['[[1,2,2],[3,8,2],[5,3,5]]','2',''],['[[1,2,3],[3,8,4],[5,3,5]]','1','']],
h:['Brute force over paths is exponential. Is there an order in which cells become "settled"?','Dijkstra works when a path\'s cost never decreases as it grows. Here cost = max(cost so far, step).','Min-heap of (effort, cell). Pop the smallest, relax neighbours with max(effort, |Δh|), stop at the target. (Binary search + BFS also works.)']},
subsets:{t:'Subsets',fn:`fun subsets(a: IntArray): List<List<Int>> {
    TODO()
}`,s:`<p>The values are distinct. Return all possible subsets (including the empty one), in any order.</p>`,
c:['0 ≤ n ≤ 16','Target: O(n · 2ⁿ)'],
e:[['[1,2,3]','[[], [1], [2], [1,2], [3], [1,3], [2,3], [1,2,3]]','any order'],['[0]','[[], [0]]','']],
h:['For each element there are exactly two choices.','Recurse over indexes: skip a[i], or take it and then undo.','Add a copy of the current list at the end, not the list itself.']},
permute:{t:'Permutations',fn:`fun permute(a: IntArray): List<List<Int>> {
    TODO()
}`,s:`<p>The values are distinct. Return all permutations, in any order.</p>`,
c:['1 ≤ n ≤ 8','Target: O(n · n!)'],
e:[['[1,2,3]','6 permutations',''],['[0,1]','[[0,1],[1,0]]','']],
h:['Build the permutation one position at a time.','At each position, try every element that isn\'t used yet.','Keep a used array; mark, recurse, then unmark and remove.']},
combsum:{t:'Combination sum',fn:`fun combinationSum(c: IntArray, target: Int): List<List<Int>> {
    TODO()
}`,s:`<p>Distinct positive candidates. Return every unique combination that sums to target; a candidate may be used any number of times. Order inside a combination and order of combinations don't matter.</p>`,
c:['1 ≤ candidates ≤ 30, 1 ≤ target ≤ 100','Answers can be numerous: prune'],
e:[['[2,3,6,7], 7','[[2,2,3],[7]]',''],['[2,3,5], 8','[[2,2,2,2],[2,3,3],[3,5]]','']],
h:['How do you avoid producing [2,3] and [3,2]?','Only pick candidates at index ≥ the one you picked last. Reuse means recursing with the same index.','Sort first; once a candidate exceeds what\'s left, break.']},
nqueens:{t:'N-Queens (count)',fn:`fun totalNQueens(n: Int): Int {
    TODO()
}`,s:`<p>Return how many ways n queens can be placed on an n×n board so that no two attack each other (same row, column or diagonal).</p>`,
c:['1 ≤ n ≤ 13','n = 13 has 73,712 solutions: checks must be O(1)'],
e:[['n = 4','2',''],['n = 1','1','']],
h:['Place one queen per row. What makes a column choice invalid?','Track used columns and both diagonal directions: row + col and row − col.','Bitmasks make each check one AND: free = ~(cols | d1 | d2), shifting the diagonal masks each row.']},
rob:{t:'House robber',fn:`fun rob(a: IntArray): Int {
    TODO()
}`,s:`<p>Houses in a row hold <code>a[i]</code> money. You can't rob two adjacent houses. Return the maximum you can rob.</p>`,
c:['1 ≤ n ≤ 10⁵, 0 ≤ a[i] ≤ 400','Target: O(n) time, O(1) space'],
e:[['[1,2,3,1]','4','rob 1 and 3'],['[2,7,9,3,1]','12','2 + 9 + 1']],
h:['For house i you either rob it or not.','If you rob it, the previous house must be skipped.','Keep two numbers: best total if the last house was robbed, and if it wasn\'t.']},
coinchange:{t:'Coin change',fn:`fun coinChange(coins: IntArray, amount: Int): Int {
    TODO()
}`,s:`<p>Return the fewest coins that make up <code>amount</code> (unlimited coins of each value), or −1 if it's impossible.</p>`,
c:['1 ≤ coins ≤ 12, 0 ≤ amount ≤ 10⁴','Target: O(amount × coins)'],
e:[['[1,2,5], 11','3','5 + 5 + 1'],['[2], 3','-1','']],
h:['Greedy (largest first) fails for [1,3,4], 6.','Let d[s] = fewest coins for sum s. What could the last coin be?','d[s] = min over coins c ≤ s of d[s − c] + 1. Watch for "infinity" overflow.']},
lis:{t:'Longest increasing subsequence',fn:`fun lengthOfLIS(a: IntArray): Int {
    TODO()
}`,s:`<p>Return the length of the longest strictly increasing subsequence (not necessarily contiguous).</p>`,
c:['1 ≤ n ≤ 10⁵','Target: O(n log n); O(n²) times out'],
e:[['[10,9,2,5,3,7,101,18]','4','2, 3, 7, 101'],['[7,7,7,7]','1','']],
h:['An O(n²) DP works: longest ending at each index. Now speed it up.','Keep the smallest tail for each subsequence length.','Binary-search the first tail ≥ v and replace it; append if none.']},
editdist:{t:'Edit distance',fn:`fun minDistance(a: String, b: String): Int {
    TODO()
}`,s:`<p>Return the minimum number of single-character inserts, deletes or replaces that turn a into b.</p>`,
c:['0 ≤ |a|, |b| ≤ 2000','Target: O(|a|·|b|) time'],
e:[['"horse", "ros"','3','replace h→r, delete r, delete e'],['"intention", "execution"','5','']],
h:['Use a table over prefixes: d[i][j] for a[0..i) and b[0..j).','Matching last chars cost nothing: take the diagonal.','Otherwise 1 + min(diagonal, up, left). Base row and column are 0..n.']},
partition:{t:'Partition equal subset sum',fn:`fun canPartition(a: IntArray): Boolean {
    TODO()
}`,s:`<p>Can the array be split into two subsets with equal sums? Each element goes in exactly one subset.</p>`,
c:['1 ≤ n ≤ 200, 1 ≤ a[i] ≤ 100','Target: O(n × sum)'],
e:[['[1,5,11,5]','true','[1,5,5] and [11]'],['[1,2,3,5]','false','']],
h:['If the total is odd, the answer is false. Otherwise, the target is total / 2.','This is subset sum: can some items reach the target?','Boolean array over sums; for each item loop the sum downward so it\'s used once.']},
canjump:{t:'Jump game',fn:`fun canJump(a: IntArray): Boolean {
    TODO()
}`,s:`<p>You start at index 0; <code>a[i]</code> is the maximum jump length from i. Can you reach the last index?</p>`,
c:['1 ≤ n ≤ 10⁵, 0 ≤ a[i] ≤ 10⁵','Target: O(n), O(1) space'],
e:[['[2,3,1,1,4]','true','0 → 1 → 4'],['[3,2,1,0,4]','false','every path lands on the 0']],
h:['You don\'t need the path, only whether it exists.','Track the farthest index you can reach.','If the current index is beyond that, you\'re stuck.']},
eraseoverlap:{t:'Non-overlapping intervals',fn:`fun eraseOverlapIntervals(iv: Array<IntArray>): Int {
    TODO()
}`,s:`<p>Return the minimum number of intervals to remove so the rest don't overlap. Touching endpoints ([1,2] and [2,3]) don't overlap.</p>`,
c:['1 ≤ n ≤ 10⁵','Target: O(n log n)'],
e:[['[[1,2],[2,3],[3,4],[1,3]]','1','remove [1,3]'],['[[1,2],[1,2],[1,2]]','2','']],
h:['Flip it: keep as many as possible.','Which interval should you keep first?','Sort by end; keep any interval starting at or after the last kept end.']},
gas:{t:'Gas station',fn:`fun canCompleteCircuit(gas: IntArray, cost: IntArray): Int {
    TODO()
}`,s:`<p>Stations on a loop. At i you get <code>gas[i]</code>; driving to i + 1 costs <code>cost[i]</code>. Return the start index that completes the loop with an empty starting tank, or −1. The answer is unique if it exists.</p>`,
c:['1 ≤ n ≤ 10⁵','Target: O(n); trying every start times out'],
e:[['gas [1,2,3,4,5], cost [3,4,5,1,2]','3',''],['gas [2,3,4], cost [3,4,3]','-1','']],
h:['When is it impossible no matter where you start?','If you run dry between s and j, could any station in between work?','Reset the start to i + 1 whenever the tank goes negative; check the total at the end.']},
labels:{t:'Partition labels',fn:`fun partitionLabels(s: String): List<Int> {
    TODO()
}`,s:`<p>Split s (lowercase letters) into as many parts as possible so each letter appears in at most one part. Return the part sizes in order.</p>`,
c:['1 ≤ |s| ≤ 5·10⁵','Target: O(n)'],
e:[['"ababcbacadefegdehijhklij"','[9,7,8]',''],['"eccbbbbdec"','[10]','']],
h:['A part must include every occurrence of each letter it contains.','Precompute each letter\'s last index.','Extend the end while scanning; cut when i reaches it.']},
trie:{t:'Implement a trie',fn:`class Trie {
    fun insert(word: String) { TODO() }
    fun search(word: String): Boolean { TODO() }
    fun startsWith(prefix: String): Boolean { TODO() }
}`,s:`<p>Implement a prefix tree for lowercase words: insert, exact-word search, and "is any stored word prefixed by this?".</p>`,
c:['Words: 1 to 2000 lowercase letters','Up to 2·10⁵ operations; O(length) each'],
e:[['insert apple; search apple; search app; startsWith app; insert app; search app','true, false, true, true',''],['insert hello; search hell; startsWith hell','false, true','']],
h:['Each node needs children for 26 letters and a flag.','Insert walks and creates nodes; mark the last node as a word end.','search needs the end flag; startsWith only needs the path to exist.']},
wordsearch:{t:'Word search',fn:`fun exist(board: Array<String>, word: String): Boolean {
    TODO()
}`,s:`<p>Return whether word can be traced on the board through horizontally or vertically adjacent cells, using each cell at most once.</p>`,
c:['1 ≤ rows, cols ≤ 6, 1 ≤ |word| ≤ 15','Adversarial boards need pruning'],
e:[['["ABCE","SFCS","ADEE"], "ABCCED"','true',''],['same board, "ABCB"','false','B can\'t be reused']],
h:['Try every cell as a start and DFS.','Mark a cell while it\'s on the current path, and unmark when backing out.','Before searching, check the board has enough of each letter.']},
fenwick:{t:'Range sum with updates',fn:`class NumArray(a: IntArray) {
    fun update(i: Int, v: Int) { TODO() }
    fun sumRange(l: Int, r: Int): Int { TODO() }
}`,s:`<p><code>update(i, v)</code> sets a[i] = v. <code>sumRange(l, r)</code> returns a[l] + … + a[r] (inclusive).</p>`,
c:['1 ≤ n ≤ 10⁵, |a[i]| ≤ 1000','Up to 10⁵ operations: O(log n) each'],
e:[['a = [1,3,5]; sum 0 2; update 1 2; sum 0 2','9, 8',''],['a = [-4]; sum 0 0; update 0 7; sum 0 0','-4, 7','']],
h:['A prefix-sum array makes updates O(n). A plain array makes sums O(n).','A Fenwick tree stores block sums sized by the lowest set bit.','Keep the original values so update can compute the difference to add.']},
worddict:{t:'Word dictionary with wildcards',fn:`class WordDictionary {
    fun addWord(word: String) { TODO() }
    fun search(word: String): Boolean { TODO() }
}`,s:`<p>Add lowercase words; search a pattern where "." matches any one letter. A match must have the same length.</p>`,
c:['Words up to 25 letters, at most 3 dots per search in tests','Up to 10⁵ operations'],
e:[['add bad; add dad; add mad; search pad; search bad; search .ad; search b..','false, true, true, true',''],['add a; search ..; search .','false, true','']],
h:['Store words in a trie.','A letter follows one child. A dot must try every child.','Recurse on (node, index) and return true as soon as one branch matches with end set.']},
singlenum:{t:'Single number',fn:`fun singleNumber(a: IntArray): Int {
    TODO()
}`,s:`<p>Every value appears exactly twice except one, which appears once. Return it.</p>`,
c:['1 ≤ n ≤ 3·10⁵ (odd)','Target: O(n) time, O(1) extra space'],
e:[['[2,2,1]','1',''],['[4,1,2,1,2]','4','']],
h:['A hash set works, but uses O(n) space.','What is x xor x?','XOR all values together.']},
countbits:{t:'Counting bits',fn:`fun countBits(n: Int): IntArray {
    TODO()
}`,s:`<p>Return an array r of size n + 1 where r[i] is the number of 1 bits in i.</p>`,
c:['0 ≤ n ≤ 10⁶','Target: O(n)'],
e:[['n = 2','[0,1,1]',''],['n = 5','[0,1,1,2,1,2]','']],
h:['How does i relate to i shr 1?','i shr 1 has the same bits except the last.','r[i] = r[i shr 1] + (i and 1).']},
countprimes:{t:'Count primes',fn:`fun countPrimes(n: Int): Int {
    TODO()
}`,s:`<p>Return how many primes are strictly less than n.</p>`,
c:['0 ≤ n ≤ 5·10⁶','Trial division of each number is too slow'],
e:[['n = 10','4','2, 3, 5, 7'],['n = 0','0','']],
h:['Mark composites instead of testing primes.','For each prime p, cross out multiples of p.','Start at p · p, and compute it as a Long.']},
modpow:{t:'Modular power',fn:`fun modPow(x: Long, n: Long, m: Long): Long {
    TODO()
}`,s:`<p>Return xⁿ mod m as a value in [0, m). x may be negative.</p>`,
c:['|x| ≤ 10¹¹, 0 ≤ n ≤ 10¹⁸, 1 ≤ m < 2³¹','Target: O(log n)'],
e:[['x = 2, n = 10, m = 1000','24','1024 mod 1000'],['x = 7, n = 0, m = 1','0','anything mod 1 is 0']],
h:['n is far too large to loop.','Square the base and halve the exponent each step.','Normalize x into [0, m) first; with m < 2³¹ every product fits in a Long.']},
ratelimit:{t:'Sliding-window rate limiter',fn:`class RateLimiter(limit: Int, windowMs: Int) {
    fun allow(t: Int): Boolean { TODO() }
}`,s:`<p><code>allow(t)</code> is called with non-decreasing timestamps (ms). Accept the call if fewer than <code>limit</code> accepted calls happened in <code>(t − windowMs, t]</code>; rejected calls don't count.</p>`,
c:['1 ≤ limit ≤ 1000, 1 ≤ windowMs ≤ 10⁶','Up to 10⁵ calls; amortized O(1) each'],
e:[['limit 3, window 1000: allow 0, 100, 200, 300, 1000','true, true, true, false, true','at 1000 the call at 0 has left the window'],['limit 1, window 10: allow 5, 14, 15, 15','true, false, true, false','']],
h:['Which past calls matter at time t?','Only accepted calls newer than t − windowMs.','Keep accepted timestamps in a deque; pop old ones from the front before deciding.']},
parking:{t:'Design a parking lot',lang:'Plain text',fn:`Requirements (and what's out of scope):

Classes and responsibilities:

Key flows (park, leave):

Concurrency and extensibility:
`,s:`<p>Design the classes for a multi-level parking lot with small, regular and large spots; motorbikes, cars and vans; tickets on entry and fees on exit; and a free-spot count per level. Use Kotlin-style signatures where helpful.</p>`,
c:['Name each class and what it owns','Explain how spots are found and claimed','Say how a new vehicle type or pricing rule would be added'],e:[],
h:['Start with the nouns: lot, level, spot, vehicle, ticket. Who owns which data?','Where does "is there a free regular spot on level 2?" get answered quickly?','Two cars at two gates: what stops both from taking one spot?'],
ref:`Strong answer: clarifies scope (levels, sizes, vehicle→size mapping incl. van→large, ticket/fee, display counts; payments out of scope). Classes: ParkingLot (levels, park(vehicle): Ticket?, leave(ticket): Fee), Level (spots grouped by size with free sets/queues for O(1) lookup, free counts), Spot (id, size, occupant), sealed Vehicle (Motorbike/Car/Van with size; can a bike use a larger spot? state the rule), Ticket (id, spot, vehicle, entryTime), FeePolicy strategy (hourly, weekend), SpotFinder strategy (lowest level first / nearest). Flows: park → finder picks spot → atomically claim → ticket; leave → fee from policy and duration → free spot → update counts/display (observer). Concurrency: claiming a spot must be atomic (lock per level or CAS on spot); counts consistent. Extensibility: new vehicle = new sealed subtype + size; new pricing = new FeePolicy without changing ParkingLot. Mark WEAK if no concurrency story, if everything lives in one god class, or if Vehicle extends Spot (or similar wrong inheritance).`},
elevator:{t:'Design an elevator system',lang:'Plain text',fn:`Requirements and assumptions:

Classes and responsibilities:

Scheduling strategy (and why):

State per elevator, and transitions:

Concurrency, failure and extensibility:
`,s:`<p>Design the control system for a building with N floors and M elevators. Riders press up/down on a floor (hall calls) and pick a floor inside the car (car calls). Explain how requests are assigned and served.</p>`,
c:['Classes with clear responsibilities','A named scheduling strategy with its trade-off','Elevator states and legal transitions','Concurrency and what happens when an elevator is out of service'],e:[],
h:['Separate the deciding (dispatcher) from the doing (each elevator\'s controller).','Look up the SCAN/LOOK idea: keep going in one direction while there are requests ahead.','Model state explicitly: idle, moving up, moving down, doors open, maintenance.'],
ref:`Strong answer: requirements (N floors, M cars, hall calls with direction, car calls, capacity limit, maintenance mode; out of scope: VIP/fire mode unless mentioned). Classes: ElevatorSystem/Dispatcher (receives hall calls, assigns via a DispatchStrategy), Elevator (id, current floor, direction, state, pending stops: two sorted sets for up/down or a TreeSet), ElevatorController (moves car, opens doors), Request (floor, direction or target), Door, Display (observer). Strategy: LOOK/SCAN per car (serve stops in current direction, reverse when none ahead) to avoid starvation; dispatch by cost estimate (distance + whether car is moving toward the floor in the same direction + load); trade-off: nearest-car is simple but causes bunching. State machine: IDLE → MOVING_UP/MOVING_DOWN → DOORS_OPEN → back; MAINTENANCE excludes car from dispatch and reassigns its hall calls. Concurrency: requests arrive from many buttons concurrently — use a thread-safe queue or a single dispatcher thread/actor; per-elevator state mutated only by its controller. Extensibility: strategy interface for dispatch (energy saving, peak hours). Mark WEAK if there's no strategy beyond FIFO, no state model, or no handling of an out-of-service car.`},
ring:{t:'Consistent hash ring',fn:`class HashRing(replicas: Int) {
    fun addNode(id: String) { TODO() }
    fun removeNode(id: String) { TODO() }
    fun nodeFor(key: String): String { TODO() }
}`,s:`<p>Each node is placed at <code>replicas</code> points: <code>"$id#$i".hashCode()</code> for i in 0 until replicas. A key's position is <code>key.hashCode()</code>. Its owner is the node at the first point ≥ that position (signed Int order), wrapping to the smallest point. If two nodes share a point, the lexicographically smaller id wins. Return "none" when the ring is empty.</p>`,
c:['1 ≤ replicas ≤ 100','Up to 10⁵ operations; lookups O(log points)'],
e:[['replicas 3: add A; add B; get alice; remove A; get alice','A, B','removing A moves only A\'s keys'],['replicas 2: get x; add A; remove A; get x','none, none','']],
h:['You need "the first point at or after p": which structure answers that quickly?','A TreeMap<Int, …> gives ceilingEntry; if it\'s null, wrap to firstEntry.','Store a sorted set of ids per point so collisions and removals behave.']},
notify:{t:'Design a notification system',lang:'Plain text',fn:`Requirements and scale:

API and data model:

Architecture (components and flow):

Reliability: retries, duplicates, ordering:

User preferences, rate limits, and bottlenecks:
`,s:`<p>Design a service that other teams call to send notifications (push, email, SMS) to users. Expect 10 million users and bursts of 50,000 notifications per second during campaigns. Users can opt out per channel.</p>`,
c:['Rough numbers for throughput and storage','The path of one notification end to end','How duplicates, failures and provider outages are handled'],e:[],
h:['Separate accepting a request from delivering it. What sits in between?','Each channel has its own provider and failure modes: one queue per channel?','A worker crashes after sending but before acknowledging. What does the user see, and how do you prevent it?'],
ref:`Strong answer: requirements (send API, channels push/email/SMS, templates, per-user channel preferences/opt-out, scheduling optional; non-functional: high throughput bursts 50k/s, at-least-once with dedupe, low latency for push, auditing). Estimates: 50k/s peak; storage of notification log ~ size × volume with TTL. API: POST /notifications {userIds|segment, template, params, channels, idempotencyKey}. Flow: API service validates + persists request (idempotency key) → enqueue → fan-out workers expand segments to users, check preferences/opt-out and per-user rate limits → per-channel queues (push/email/SMS) → channel workers call providers (APNs/FCM, email/SMS vendors) → status updates/log. Reliability: at-least-once queues, idempotent sends via notificationId+channel dedupe store, retries with exponential backoff + jitter, DLQ, circuit breakers and provider failover, per-provider rate limits. Ordering usually not required. Scaling: partition queues, autoscale workers, cache preferences. Mark WEAK if the API calls providers synchronously, there is no queue, or duplicates/retries aren't addressed.`},
urlshort:{t:'Design a URL shortener',lang:'Plain text',fn:`Requirements (functional, non-functional):

Estimates (QPS, storage):

API:

Data model and ID generation:

Read path, caching, scaling:

Trade-offs and extras (analytics, expiry, abuse):
`,s:`<p>Design a service like bit.ly: create a short link for a long URL, and redirect visitors. Assume 100 million new links per month and a 100:1 read-to-write ratio.</p>`,
c:['Numbers for writes/s, reads/s and 5-year storage','How short codes are generated without collisions','How redirects stay fast at peak'],e:[],
h:['100 M per month is how many per second? And reads are 100× that.','7 base-62 characters give 62⁷ ≈ 3.5·10¹² codes. Hash and check, or a counter?','The read path is the hot path: what can serve a redirect without touching the database?'],
ref:`Strong answer: requirements (create short URL, redirect, optional custom alias/expiry/analytics; non-functional: low-latency redirects, high availability, codes unguessable-ish optional). Estimates: 10^8/month ≈ 40 writes/s, ~4,000 reads/s (peaks ×several); 5 years ≈ 6·10^9 links × ~500 B ≈ 3 TB. API: POST /links {longUrl, alias?, expiry?} → shortCode; GET /{code} → 301/302 redirect (302 if analytics wanted). Data: code → longUrl, createdAt, expiry, owner; key-value store or sharded SQL keyed by code. ID generation: 7-char base62 (3.5·10^12 space); options: counter/ID ranges allocated per server (no collisions, but sequential/guessable → can shuffle/encode), or hash(longUrl)+collision check, or random + uniqueness check. Read path: CDN/edge + cache (Redis) in front of DB, cache-aside, high hit rate for hot links; DB read replicas; shard by code. Extras: analytics via async event queue (don't block redirect), expiry with TTL/cleanup, abuse/malware checks, rate limit creation. Mark WEAK if estimates are missing or wildly off, ID collisions are ignored, or redirects hit the DB synchronously with no cache.`},
slidingmax:{t:'Sliding window maximum',fn:`fun maxSlidingWindow(a: IntArray, k: Int): IntArray {
    TODO()
}`,s:`<p>Return the maximum of each contiguous window of size k, from left to right.</p>`,
c:['1 ≤ k ≤ n ≤ 2·10⁵','Target: O(n)'],
e:[['[1,3,-1,-3,5,3,6,7], k = 3','[3,3,5,5,6,7]',''],['[1], k = 1','[1]','']],
h:['When a new value arrives, which older values can never be a maximum again?','Any smaller value to its left in the window is dominated.','Keep a deque of indexes with decreasing values; drop the front when it leaves the window.']},
ladder:{t:'Word ladder',fn:`fun ladderLength(begin: String, end: String, words: Array<String>): Int {
    TODO()
}`,s:`<p>Return the number of words in the shortest sequence from begin to end, changing one letter at a time, where every word after begin is in words. Return 0 if impossible. begin need not be in the list.</p>`,
c:['1 ≤ |words| ≤ 20,000, all lowercase, same length ≤ 10','Comparing every pair of words is too slow'],
e:[['"hit" → "cog", [hot,dot,dog,lot,log,cog]','5','hit → hot → dot → dog → cog'],['same, without "cog"','0','']],
h:['Shortest path, unweighted edges: which traversal?','Generate neighbours by changing each position to each letter, and check a hash set.','Mark words seen when you enqueue them.']},
star:{t:'Your STAR story',lang:'Plain text',fn:`Question: "Tell me about the hardest technical problem you solved recently."

Situation:

Task:

Action (what I did):

Result (with numbers) and what I learned:
`,s:`<p>Write a real story from your own work in STAR form, as you'd tell it in about two minutes. Pick something with technical depth and a measurable outcome.</p>`,
c:['Under ~300 words','"I" for your actions, numbers in the result','One clear lesson learned'],e:[],
h:['Pick a story where you made a decision others didn\'t, not just one where you worked hard.','Cut the Situation to two sentences. Spend the words on your actions and why you chose them.','A result needs a number: latency, crash rate, boot time, days saved, incidents avoided.'],
ref:`Grade the structure, not the technology. Strong: Situation ≤ 2–3 sentences with just enough context; Task states the candidate's own responsibility and why it was hard; Action is the majority, in first person, with concrete decisions, alternatives considered and trade-offs (e.g. how they diagnosed, what they tried first and why it failed, how they got buy-in); Result quantified (e.g. "cold boot −1.8 s", "ANR rate from 0.4% to 0.05%", "unblocked 3 teams") plus a genuine lesson. Mark WEAK if mostly "we", no numbers, more than a third spent on setup, or the result is vague ("it went well"). Give 2–3 specific rewrite suggestions, and ask one follow-up question an interviewer would likely ask.`},
mst:{t:'Min cost to connect all points',fn:`fun minCostConnectPoints(p: Array<IntArray>): Long {
    TODO()
}`,s:`<p>Points on a plane; connecting two costs their Manhattan distance |x₁ − x₂| + |y₁ − y₂|. Return the minimum total cost to connect all points (any path between every pair).</p>`,
c:['1 ≤ n ≤ 2000, |x|, |y| ≤ 10⁹','Total can exceed Int: return Long'],
e:[['[[0,0],[2,2],[3,10],[5,2],[7,0]]','20',''],['[[3,12],[-2,5],[-4,1]]','18','']],
h:['This is a minimum spanning tree over a complete graph.','Kruskal needs all n² edges sorted. Prim with a plain distance array is O(n²) and needs no heap.','Keep dist[v] = cheapest edge from the tree to v; repeatedly add the closest outside point and relax.']}
};


const FR={
umpire(){const code=_T(['1. Clarify    "Can values be negative? n up to?"','2. Examples   one normal, one edge case','3. Brute      "O(n²): try every pair"','4. Optimize   "a hash map makes the lookup O(1)"','5. Code       narrate decisions','6. Test       trace, then edge cases'],['1. Clarifici  "Pot fi valorile negative? n până la?"','2. Exemple    unul normal, un caz limită','3. Brute      "O(n²): încerci fiecare pereche"','4. Optimizezi "un hash map face căutarea O(1)"','5. Cod        explici deciziile','6. Testezi    urmărești, apoi cazuri limită']);
 return code.map((_,i)=>({code,hi:Object.fromEntries(range(i+1,j=>[j,j===i?'act':'ok'])),note:_T(['Ask before assuming: interviewers often hide a constraint.','Hand-worked examples catch misunderstandings early.','Say it and its cost. It shows you can find a baseline.','Name the bottleneck and the pattern that removes it.','Talk about why, not what you\'re typing.','Find your own bug: it\'s a strong signal.'][i],_T(['Ask before assuming: interviewers often hide a constraint.','Hand-worked examples catch misunderstandings early.','Say it and its cost. It shows you can find a baseline.','Name the bottleneck and the pattern that removes it.','Talk about why, not what you\'re typing.','Find your own bug: it\'s a strong signal.'],['Întrebi înainte să presupui: intervievatorii ascund adesea o constrângere.','Exemplele lucrate de mână prind neînțelegerile devreme.','O enunți împreună cu costul ei. Arată că poți găsi un punct de plecare.','Numești blocajul și tiparul care îl elimină.','Vorbești despre de ce, nu despre ce tastezi.','Îți găsești singur bugul: e un semnal puternic.'])[i])}))},
dequeviz(o={}){const a=(o.a||[1,3,-1,-3,5,3,6,7]).slice(0,12),k=Math.max(1,Math.min(a.length,o.k||3)),F=[],dq=[],out=[];
 for(let i=0;i<a.length;i++){let msg='';if(dq.length&&dq[0]<=i-k){msg+=_T(`index ${dq.shift()} left the window. `,`indexul ${dq.shift()} a ieșit din fereastră. `)}const pop=[];while(dq.length&&a[dq[dq.length-1]]<=a[i])pop.push(a[dq.pop()]);if(pop.length)msg+=_T(`${a[i]} dominates ${pop.join(', ')}: popped. `,`${a[i]} domină ${pop.join(', ')}: scoase. `);dq.push(i);
  if(i>=k-1)out.push(a[dq[0]]);const hi={};for(let j=Math.max(0,i-k+1);j<=i;j++)hi[j]='copy';hi[i]='act';hi[dq[0]]='ok';
  F.push({rows:[{label:'a',cells:a,hi},{label:'deque',cells:dq.map(j=>a[j])},{label:'max',cells:out.length?out.slice():[null]}],note:_T(msg+(i>=k-1?`Window max = front = ${a[dq[0]]}.`:`Window not full yet.`),msg+(i>=k-1?`Maximul ferestrei = fața = ${a[dq[0]]}.`:`Fereastra nu e încă plină.`)),stat:`i ${i}`})}
 return F},
ladderviz(){const g={hit:['hot'],hot:['dot','lot'],dot:['dog','lot'],lot:['log','dot'],dog:['cog','log'],log:['cog','dog'],cog:[]},F=[];const B=(id)=>({id,b:id});
 const layers=[['hit'],['hot'],['dot','lot'],['dog','log'],['cog']];const cols=layers.map(l=>l.map(B));
 layers.forEach((l,i)=>{const hi={};layers.slice(0,i).flat().forEach(w=>hi[w]='dim');l.forEach(w=>hi[w]=i===layers.length-1?'ok':'act');
  F.push({cols,hi,note:_T(i===0?'Start at "hit". Neighbours differ by one letter.':i===layers.length-1?`Reached "cog" in layer ${i+1}: answer ${i+1} words.`:`Layer ${i+1}: ${l.join(', ')}. Each was marked seen when enqueued.`,i===0?'Pornești de la \"hit\". Vecinii diferă printr-o literă.':i===layers.length-1?`Ai ajuns la \"cog\" în stratul ${i+1}: răspuns ${i+1} cuvinte.`:`Stratul ${i+1}: ${l.join(', ')}. Fiecare a fost marcat ca văzut la punerea în coadă.`),stat:`layer ${i+1}`})});return F},
estimate(o={}){const d=Math.max(1,Math.min(10000,o.m||100)),rw=Math.max(1,Math.min(1000,o.r||100)),F=[];const w=d*1e6/86400,r=w*rw,st=d*1e6*365*500/1e12;
 const f=x=>x>=1000?Math.round(x).toLocaleString('en-US'):x.toFixed(1);
 F.push({rows:[{label:'input',cells:[`${d}M writes/day`,`${rw}:1 reads`]}],note:_T('Turn the product numbers into load numbers.','Transformi cifrele de produs în cifre de încărcare.'),stat:'step 1'});
 F.push({rows:[{label:'writes/s',cells:[f(w)],hi:{0:'act'}}],note:_T(`${d}·10⁶ / 86,400 s ≈ ${f(w)} writes per second. Peak: plan for 2–5× that.`,`${d}·10⁶ / 86.400 s ≈ ${f(w)} scrieri pe secundă. Vârf: planifici de 2–5× pe atât.`),stat:'step 2'});
 F.push({rows:[{label:'writes/s',cells:[f(w)]},{label:'reads/s',cells:[f(r)],hi:{0:'act'}}],note:_T(`× ${rw} reads per write ≈ ${f(r)} reads per second: the read path is the hot path.`,`× ${rw} citiri per scriere ≈ ${f(r)} citiri pe secundă: drumul de citire e drumul fierbinte.`),stat:'step 3'});
 F.push({rows:[{label:'writes/s',cells:[f(w)]},{label:'reads/s',cells:[f(r)]},{label:'TB/year',cells:[st.toFixed(1)],hi:{0:'ok'}}],note:_T(`At ~500 bytes per record: ${st.toFixed(1)} TB per year. ${st<5?'Fits on a few machines.':'Plan to shard.'}`,`La ~500 de octeți pe înregistrare: ${st.toFixed(1)} TB pe an. ${st<5?'Încape pe câteva mașini.':'Planifică sharding.'}`),stat:'done'});return F},
cacheflow(){const B=(id,b,s)=>({id,b,s});const cols=[[B('c','Client')],[B('s','Service')],[B('k','Cache','Redis')],[B('d','Database')]];
 return [{cols,hi:{c:'act',s:'act'},note:_T('A read request arrives.','Sosește o cerere de citire.'),stat:'read'},
 {cols,hi:{s:'act',k:'ok'},tags:{k:'hit'},note:_T('Cache hit: answer in about a millisecond. The database never sees it.','Cache hit: răspunzi în aproximativ o milisecundă. Baza de date nu o vede niciodată.'),stat:'hit'},
 {cols,hi:{s:'act',k:'dim',d:'act'},tags:{k:'miss'},note:_T('Cache miss: read the database, then put the value in the cache with a TTL.','Cache miss: citești din baza de date, apoi pui valoarea în cache cu un TTL.'),stat:'miss'},
 {cols,hi:{s:'act',d:'act'},tags:{d:'write'},note:_T('A write goes to the database first…','O scriere merge întâi în baza de date…'),stat:'write'},
 {cols,hi:{k:'bad'},tags:{k:'delete'},note:_T('…then the cache key is deleted. The next read repopulates it with fresh data.','…apoi cheia din cache e ștearsă. Următoarea citire o repopulează cu date proaspete.'),stat:'invalidate'}]},
ringviz(o={}){const nodes=String(o.w||'A B C').split(/[\s,]+/).filter(Boolean).slice(0,4).map(x=>x.toUpperCase().slice(0,3)),rep=2,F=[];
 const h=s=>{let x=0;for(const ch of s)x=(x*31+ch.charCodeAt(0))>>>0;return x%100};
 const pts=[];nodes.forEach(n=>{for(let i=0;i<rep;i++)pts.push([h(n+'#'+i),n])});pts.sort((a,b)=>a[0]-b[0]||(a[1]<b[1]?-1:1));
 const keys=['ann','bob','cat','dan','eve','fay'];const own=k=>{const p=h(k);return (pts.find(q=>q[0]>=p)||pts[0])[1]};
 const ring=()=>({label:'ring',cells:pts.map(p=>p[0]+' '+p[1])});
 F.push({rows:[ring()],note:_T(`Each node sits at ${rep} positions (0–99 here). Sorted clockwise.`,`Fiecare nod stă în ${rep} poziții (0–99 aici). Sortate în sensul acelor de ceasornic.`),stat:`${pts.length} points`});
 keys.forEach(k=>{const p=h(k),i=pts.findIndex(q=>q[0]>=p);F.push({rows:[ring(),{label:'key',cells:[`${k} @ ${p}`]}].map((r,j)=>j===0?Object.assign(r,{hi:{[i<0?0:i]:'act'}}):r),note:_T(`"${k}" hashes to ${p}. First point clockwise: ${pts[i<0?0:i][0]}${i<0?' (wrapped)':''} → node ${own(k)}.`,`\"${k}\" are hash-ul ${p}. Primul punct în sens orar: ${pts[i<0?0:i][0]}${i<0?' (după revenire)':''} → nodul ${own(k)}.`),stat:k})});
 if(nodes.length>1){const gone=nodes[0],before=keys.map(own);const keep=pts.filter(p=>p[1]!==gone);pts.length=0;pts.push(...keep);const after=keys.map(own);const moved=keys.filter((_,i)=>before[i]!==after[i]);
  F.push({rows:[ring(),{label:'moved',cells:moved.length?moved:['none']}],note:_T(`Remove ${gone}: only its keys move (${moved.length} of ${keys.length}). Everything else stays put.`,`Elimini ${gone}: doar cheile lui se mută (${moved.length} din ${keys.length}). Restul rămân pe loc.`),stat:'removed'})}
 return F},
queueflow(){const B=(id,b,s)=>({id,b,s});const cols=[[B('p','Producer','send API')],[B('q','Queue','partitioned')],[B('w','Workers','idempotent')],[B('x','Provider'),B('dl','Dead letters')]];
 return [{cols,hi:{p:'act'},note:_T('The API accepts the request, stores it, and returns quickly.','API-ul acceptă cererea, o stochează și răspunde rapid.'),stat:'accept'},
 {cols,hi:{q:'act'},note:_T('The queue absorbs the burst. Workers pull at their own pace.','Coada absoarbe vârful. Worker-ii preiau în ritmul lor.'),stat:'buffer'},
 {cols,hi:{w:'act',x:'ok'},note:_T('A worker sends, then acknowledges. Crash before the ack and the message is redelivered.','Un worker trimite, apoi confirmă. Dacă pică înainte de confirmare, mesajul e relivrat.'),stat:'deliver'},
 {cols,hi:{w:'act'},tags:{w:'seen id?'},note:_T('So workers record processed ids: a redelivered duplicate is skipped.','Așa că worker-ii notează id-urile procesate: un duplicat relivrat e sărit.'),stat:'dedupe'},
 {cols,hi:{dl:'bad'},tags:{dl:'after N tries'},note:_T('Repeated failures go to a dead-letter queue instead of blocking everything.','Eșecurile repetate merg într-o dead-letter queue în loc să blocheze totul.'),stat:'DLQ'}]},
classdiag(){const B=(id,b,s)=>({id,b,s});const cols=[[B('lot','ParkingLot','levels, park(), leave()')],[B('lvl','Level','free spots by size')],[B('spot','Spot','size, occupant?')],[B('veh','Vehicle','sealed: Car, Bike, Van')]];
 return [{cols,hi:{},note:_T('Start from the nouns in the requirements.','Pornești de la substantivele din cerințe.'),stat:'entities'},
 {cols,hi:{lot:'act',lvl:'act'},tags:{lvl:'has many'},note:_T('A lot has levels: composition. The lot coordinates; levels own their spots.','O parcare are niveluri: compoziție. Parcarea coordonează; nivelurile își dețin locurile.'),stat:'has-a'},
 {cols,hi:{spot:'act'},tags:{spot:'has 0..1'},note:_T('A spot may hold one vehicle. Composition again, not inheritance.','Un loc poate ține un vehicul. Din nou compoziție, nu moștenire.'),stat:'has-a'},
 {cols,hi:{veh:'act'},tags:{veh:'is-a'},note:_T('Car, Bike and Van are vehicles: here inheritance (a sealed hierarchy) fits.','Car, Bike și Van sunt vehicule: aici moștenirea (o ierarhie sealed) se potrivește.'),stat:'is-a'},
 {cols:cols.concat([[B('fee','FeePolicy','strategy'),B('find','SpotFinder','strategy')]]),hi:{fee:'ok',find:'ok'},note:_T('Behaviour that varies goes behind interfaces the lot depends on.','Comportamentul care variază stă în spatele interfețelor de care depinde parcarea.'),stat:'strategies'}]},
patterncode(){const code=['fun interface FeePolicy { fun fee(minutes: Long): Int }','','val hourly = FeePolicy { m -> ((m + 59) / 60).toInt() * 3 }','val weekend = FeePolicy { m -> minOf(20, hourly.fee(m)) }','','class ParkingLot(private val fees: FeePolicy) {','    fun leave(t: Ticket): Int = fees.fee(t.minutes())','}','','val lot = ParkingLot(weekend)   // swap without edits'];
 return [{code,hi:{0:'act'},note:_T('Strategy: a single-method interface. fun interface allows lambda syntax.','Strategy: o interfață cu o singură metodă. fun interface permite sintaxa lambda.')},
 {code,hi:{2:'act',3:'act'},note:_T('Two policies, each a few lines. weekend reuses hourly and caps it.','Două politici, fiecare de câteva linii. weekend refolosește hourly și îl plafonează.')},
 {code,hi:{5:'act',6:'act'},note:_T('ParkingLot depends on the interface, not on any concrete policy.','ParkingLot depinde de interfață, nu de vreo politică concretă.')},
 {code,hi:{9:'ok'},note:_T('Changing pricing means passing a different policy: no edits to ParkingLot. That\'s open for extension.','Schimbarea prețului înseamnă să transmiți altă politică: nicio editare în ParkingLot. Asta înseamnă deschis pentru extindere.')}]},
ratewin(o={}){const lim=Math.max(1,Math.min(5,o.l||3)),w=Math.max(1,Math.min(2000,o.w||1000)),ts=(o.a||[0,100,200,300,1000,1050,1200]).slice(0,10),F=[],q=[];
 F.push({rows:[{label:'calls',cells:ts},{label:'window',cells:[null]}],note:_T(`Limit ${lim} accepted calls per ${w} ms.`,`Limită de ${lim} apeluri acceptate la ${w} ms.`),stat:'0 in window'});
 ts.forEach((t,i)=>{const dropped=[];while(q.length&&q[0]<=t-w)dropped.push(q.shift());const ok=q.length<lim;if(ok)q.push(t);
  F.push({rows:[{label:'calls',cells:ts,hi:{[i]:ok?'ok':'bad'}},{label:'window',cells:q.length?q.slice():[null],hi:ok?{[q.length-1]:'act'}:{}}],note:_T(`t = ${t}: ${dropped.length?`drop ${dropped.join(', ')} (≤ ${t-w}). `:''}${ok?`${q.length-1} < ${lim}: accept.`:`${q.length} already: reject (not recorded).`}`,`t = ${t}: ${dropped.length?`elimini ${dropped.join(', ')} (≤ ${t-w}). `:''}${ok?`${q.length-1} < ${lim}: accepți.`:`deja ${q.length}: respingi (nu se notează).`}`),stat:`${q.length} in window`})});return F},
xorviz(o={}){const a=(o.a||[4,1,2,1,2]).slice(0,8),F=[];let r=0;const b=x=>((x>>>0)&15).toString(2).padStart(4,'0');
 F.push({rows:[{label:'a',cells:a},{label:'acc',cells:[b(0)]}],note:_T('Start with 0. XOR each value in.','Pornești de la 0. Aplici XOR cu fiecare valoare.'),stat:'acc 0'});
 a.forEach((v,i)=>{r^=v;F.push({rows:[{label:'a',cells:a,hi:{[i]:'act'}},{label:'bits',cells:[b(v)]},{label:'acc',cells:[b(r)],hi:{0:'ok'}}],note:_T(`acc xor ${v} = ${r}. ${a.slice(0,i+1).filter(x=>x===v).length%2===0?`${v} appeared twice: it cancelled.`:''}`,`acc xor ${v} = ${r}. ${a.slice(0,i+1).filter(x=>x===v).length%2===0?`${v} a apărut de două ori: s-a anulat.`:''}`),stat:`acc ${r}`})});
 F.push({rows:[{label:'single',cells:[r],hi:{0:'ok'}}],note:_T(`Pairs cancelled; ${r} is left.`,`Perechile s-au anulat; a rămas ${r}.`),stat:'done'});return F},
bitcount(o={}){const n=Math.max(1,Math.min(15,o.n||12)),r=[0],F=[];const bin=x=>x.toString(2);
 F.push({rows:[{label:'i',cells:[0]},{label:'bits',cells:[0]}],note:_T('r[0] = 0.','r[0] = 0.'),stat:'i 0'});
 for(let i=1;i<=n;i++){r[i]=r[i>>1]+(i&1);F.push({rows:[{label:'i',cells:range(i+1,k=>k)},{label:'binary',cells:range(i+1,k=>bin(k))},{label:'bits',cells:r.slice(),hi:{[i]:'act',[i>>1]:'copy'}}],note:_T(`${i} = ${bin(i)}. Drop the last bit → ${i>>1} (${bin(i>>1)}) has ${r[i>>1]}. Add ${i&1}: ${r[i]}.`,`${i} = ${bin(i)}. Elimini ultimul bit → ${i>>1} (${bin(i>>1)}) are ${r[i>>1]}. Adaugi ${i&1}: ${r[i]}.`),stat:`i ${i}`})}
 return F},
sieve(o={}){const n=Math.max(10,Math.min(50,o.n||30)),c=new Array(n).fill(false),F=[];c[0]=c[1]=true;
 const show=(hi,note,stat)=>F.push({rows:range(Math.ceil(n/10),r=>({label:String(r*10),cells:range(Math.min(10,n-r*10),k=>r*10+k),hi:Object.fromEntries(range(Math.min(10,n-r*10),k=>{const v=r*10+k;return [k,hi[v]||(c[v]?'dim':'')]}).filter(x=>x[1]))})),note,stat});
 show({},_T(`Numbers below ${n}. 0 and 1 aren't prime.`,`Numerele sub ${n}. 0 și 1 nu sunt prime.`),'primes 0');let k=0;
 for(let p=2;p<n;p++){if(c[p])continue;k++;if(p*p>=n){continue}const hi={[p]:'ok'};for(let j=p*p;j<n;j+=p){if(!c[j])hi[j]='bad';c[j]=true}show(hi,_T(`${p} is prime. Cross out ${p*p}, ${p*p+p}, … (from ${p}² = ${p*p}).`,`${p} e prim. Tai ${p*p}, ${p*p+p}, … (de la ${p}² = ${p*p}).`),`primes ${k}`)}
 const hi={};for(let p=2;p<n;p++)if(!c[p])hi[p]='ok';show(hi,_T(`Once p² ≥ ${n}, everything left is prime: ${Object.keys(hi).length} primes.`,`Odată ce p² ≥ ${n}, tot ce a rămas e prim: ${Object.keys(hi).length} numere prime.`),'done');return F},
powmod(o={}){const x=o.x??3,n=Math.max(0,Math.min(1000,o.n??13)),m=Math.max(2,Math.min(1000,o.m||1000)),F=[];let b=((x%m)+m)%m,e=n,r=1;
 F.push({rows:[{label:'n bits',cells:[...n.toString(2)]}],note:_T(`${x}^${n} mod ${m}. n in binary: ${n.toString(2)}.`,`${x}^${n} mod ${m}. n în binar: ${n.toString(2)}.`),stat:'r 1'});
 while(e>0){const bit=e&1;if(bit)r=r*b%m;F.push({rows:[{label:'e',cells:[e]},{label:'base',cells:[b]},{label:'r',cells:[r],hi:{0:bit?'act':''}}],note:_T(bit?`Low bit is 1: r = r · base mod ${m} = ${r}.`:'Low bit is 0: r unchanged.',bit?`Bitul de jos e 1: r = r · base mod ${m} = ${r}.`:'Bitul de jos e 0: r rămâne neschimbat.'),stat:`r ${r}`});b=b*b%m;e>>=1}
 F.push({rows:[{label:'result',cells:[r],hi:{0:'ok'}}],note:_T(`Done in ${n.toString(2).length} rounds instead of ${n} multiplications.`,`Gata în ${n.toString(2).length} runde în loc de ${n} înmulțiri.`),stat:'done'});return F},
trieviz(o={}){const ws=String(o.w||'car cart cat dog').split(/[\s,]+/).filter(Boolean).slice(0,5).map(w=>w.slice(0,5)),F=[];let id=0;const root={c:{},id:'r'};const nodes={};
 const draw=(hi,note,stat)=>{const cols=[];const walk=(n,d)=>{for(const ch of Object.keys(n.c).sort()){const x=n.c[ch];(cols[d]=cols[d]||[]).push({id:x.id,b:ch,s:x.end?'end':''});walk(x,d+1)}};walk(root,0);F.push({cols:cols.length?cols:[[{id:'e',b:'∅'}]],hi,note,stat})};
 draw({},_T('An empty trie: just a root.','Un trie gol: doar o rădăcină.'),_T('0 words','0 cuvinte'));
 ws.forEach((w,k)=>{let n=root;const hi={};let made=0;for(const ch of w){if(!n.c[ch]){n.c[ch]={c:{},id:'n'+(id++)};made++}n=n.c[ch];hi[n.id]='act'}n.end=true;
  draw(hi,_T(`insert "${w}": ${made?`${made} new node${made>1?'s':''}`:'path already existed'}${w.length-made>0&&made?`, ${w.length-made} shared`:''}. Mark the last node as a word end.`,`insert "${w}": ${made?`${made} ${made>1?'noduri noi':'nod nou'}`:'drumul exista deja'}${w.length-made>0&&made?`, ${w.length-made} comune`:''}. Marchezi ultimul nod ca final de cuvânt.`),_T(`${k+1} words`,`${k+1} cuvinte`))});
 const q=ws[0].slice(0,Math.max(1,ws[0].length-1));let n=root;const hi={};for(const ch of q){n=n.c[ch];hi[n.id]='copy'}
 draw(hi,_T(`search "${q}": path exists${n.end?' and ends a word: true':', but no end flag: false. startsWith would be true.'}`,`search "${q}": drumul există${n.end?' și încheie un cuvânt: true':', dar fără flag de final: false. startsWith ar fi true.'}`),_T('query','interogare'));return F},
gridsearch(){const b=['ABCE','SFCS','ADEE'],w='ABCCED',F=[],u=b.map(r=>[...r].map(()=>false));const flat=()=>b.join('').split('');
 const show=(hi,note,stat)=>F.push({rows:b.map((r,i)=>({label:'',cells:[...r],hi:Object.fromEntries([...r].map((_,j)=>[j,hi[i*4+j]||(u[i][j]?'ok':'')]).filter(x=>x[1]))})),note,stat});
 show({},_T(`Find "${w}". Try each cell as a start.`,`Găsește "${w}". Încerci fiecare celulă ca start.`),'k 0');
 const go=(k,r,c)=>{if(k===w.length)return true;if(r<0||c<0||r>=3||c>=4)return false;if(u[r][c]){show({[r*4+c]:'dim'},_T(`(${r},${c}) is already on the path.`,`(${r},${c}) e deja pe drum.`),`k ${k}`);return false}
  if(b[r][c]!==w[k]){if(F.length<40)show({[r*4+c]:'bad'},_T(`(${r},${c}) is '${b[r][c]}', need '${w[k]}'.`,`(${r},${c}) e '${b[r][c]}', trebuie '${w[k]}'.`),`k ${k}`);return false}
  u[r][c]=true;show({[r*4+c]:'act'},_T(`'${w[k]}' matches at (${r},${c}). Go deeper.`,`'${w[k]}' se potrivește la (${r},${c}). Cobori.`),`k ${k+1}`);
  const ok=go(k+1,r+1,c)||go(k+1,r-1,c)||go(k+1,r,c+1)||go(k+1,r,c-1);if(!ok){u[r][c]=false;show({[r*4+c]:'copy'},_T(`Dead end: unmark (${r},${c}) and back up.`,`Fundătură: demarchezi (${r},${c}) și te întorci.`),`k ${k}`)}return ok};
 go(0,0,0);show({},_T(`Found "${w}". The highlighted cells are the path.`,`Ai găsit "${w}". Celulele evidențiate sunt drumul.`),'true');return F},
fenwickviz(o={}){const a=(o.a||[3,2,-1,6,5,4,-3,3]).slice(0,8),n=a.length,t=new Array(n+1).fill(0),F=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<=n;j+=j&-j)t[j]+=a[i];
 const rows=(hi={},th={})=>[{label:'a',cells:a,hi},{label:'tree',cells:t.slice(1),hi:th,ptr:Object.fromEntries(range(n,i=>[i,'len '+((i+1)&-(i+1))]))}];
 F.push({rows:rows(),note:_T('tree[i] holds the sum of a block ending at i; block length = lowest set bit of i (1-based).','tree[i] ține suma unui bloc care se termină la i; lungimea blocului = cel mai mic bit setat al lui i (de la 1).'),stat:'built'});
 const q=Math.min(n,6);let j=q,s=0;const th={};
 while(j>0){s+=t[j];th[j-1]='act';const hi={};for(let k=j-(j&-j);k<j;k++)hi[k]='copy';F.push({rows:rows(hi,Object.assign({},th)),note:_T(`prefix(${q}): add tree[${j}] = ${t[j]} (covers a[${j-(j&-j)}..${j-1}]). Then remove the lowest bit: ${j} → ${j-(j&-j)}.`,`prefix(${q}): adaugi tree[${j}] = ${t[j]} (acoperă a[${j-(j&-j)}..${j-1}]). Apoi elimini cel mai mic bit: ${j} → ${j-(j&-j)}.`),stat:`sum ${s}`});j-=j&-j}
 F.push({rows:rows(Object.fromEntries(range(q,i=>[i,'ok']))),note:_T(`Sum of the first ${q} = ${s} in ${Object.keys(th).length} steps.`,`Suma primelor ${q} = ${s} în ${Object.keys(th).length} pași.`),stat:`sum ${s}`});
 const ui=1,d=5;a[ui]+=d;const uh={};for(let k=ui+1;k<=n;k+=k&-k){t[k]+=d;uh[k-1]='act'}
 F.push({rows:rows({[ui]:'act'},uh),note:_T(`update a[${ui}] += ${d}: walk up adding the lowest bit, touching only ${Object.keys(uh).length} cells.`,`update a[${ui}] += ${d}: urci adăugând cel mai mic bit, atingând doar ${Object.keys(uh).length} celule.`),stat:'updated'});return F},
jumpviz(o={}){const a=(o.a||[2,3,1,1,4]).slice(0,12),F=[];let far=0;
 for(let i=0;i<a.length;i++){if(i>far){F.push({rows:[{label:'a',cells:a,hi:{[i]:'bad',...Object.fromEntries(range(i,j=>[j,'dim']))}}],note:_T(`Index ${i} is beyond the farthest reach ${far}. Stuck: false.`,`Indexul ${i} e dincolo de cea mai îndepărtată atingere ${far}. Blocat: false.`),stat:'false'});return F}
  const nf=Math.max(far,i+a[i]);F.push({rows:[{label:'a',cells:a,hi:{[i]:'act',...Object.fromEntries(range(Math.min(nf,a.length-1)-i,j=>[i+j+1,'ok']))}}],note:_T(`At ${i}: can jump ${a[i]}, reach ${i+a[i]}. Farthest = ${nf}.`,`La ${i}: poți sări ${a[i]}, atingi ${i+a[i]}. Cel mai departe = ${nf}.`),stat:`far ${nf}`});far=nf}
 F.push({rows:[{label:'a',cells:a,hi:{[a.length-1]:'ok'}}],note:_T('Every index was reachable: true.','Fiecare index a fost accesibil: true.'),stat:'true'});return F},
schedviz(){const iv=[[1,4],[3,5],[0,6],[5,7],[3,9],[5,9],[6,10],[8,11]],F=[];const s=iv.slice().sort((p,q)=>p[1]-q[1]);let end=-Infinity;const kept=[];
 const lab=s.map(v=>`${v[0]}–${v[1]}`);F.push({rows:[{label:'by end',cells:lab}],note:_T('Sorted by end time. Earliest finish leaves the most room.','Sortate după final. Finalul cel mai devreme lasă cel mai mult loc.'),stat:'kept 0'});
 const st={};s.forEach((v,i)=>{const ok=v[0]>=end;if(ok){kept.push(v);end=v[1]}st[i]=ok?'ok':'bad';
  F.push({rows:[{label:'by end',cells:lab,hi:Object.assign({},st,{[i]:ok?'act':'bad'})}],note:_T(ok?`${lab[i]} starts at ${v[0]} ≥ ${kept.length>1?kept[kept.length-2][1]:'−∞'}: keep it. End = ${end}.`:`${lab[i]} starts at ${v[0]} < ${end}: overlaps. Remove.`,ok?`${lab[i]} începe la ${v[0]} ≥ ${kept.length>1?kept[kept.length-2][1]:'−∞'}: îl păstrezi. Final = ${end}.`:`${lab[i]} începe la ${v[0]} < ${end}: se suprapune. Îl elimini.`),stat:`kept ${kept.length}`})});
 F.push({rows:[{label:'kept',cells:kept.map(v=>`${v[0]}–${v[1]}`),hi:Object.fromEntries(kept.map((_,i)=>[i,'ok']))}],note:_T(`Kept ${kept.length}, removed ${iv.length-kept.length}.`,`Păstrate ${kept.length}, eliminate ${iv.length-kept.length}.`),stat:'done'});return F},
gasviz(o={}){const g=(o.g||[1,2,3,4,5]).slice(0,10),c=(o.c||[3,4,5,1,2]).slice(0,g.length),F=[];let tot=0,tank=0,st=0;
 const rows=(hi)=>[{label:'gas',cells:g},{label:'cost',cells:c},{label:'net',cells:g.map((x,i)=>x-c[i]),hi}];
 F.push({rows:rows({}),note:_T('net = gas − cost for each leg.','net = gas − cost pentru fiecare segment.'),stat:'start 0'});
 for(let i=0;i<g.length;i++){const d=g[i]-c[i];tot+=d;tank+=d;const neg=tank<0;
  F.push({rows:rows({[i]:neg?'bad':'act',[st]:'copy'}),note:_T(neg?`Tank ${tank} < 0 at ${i}. No start in ${st}..${i} works: move the start to ${i+1}.`:`Tank ${tank} after station ${i}.`,neg?`Rezervor ${tank} < 0 la ${i}. Niciun start din ${st}..${i} nu merge: muți startul la ${i+1}.`:`Rezervor ${tank} după stația ${i}.`),stat:`start ${neg?i+1:st}`});if(neg){st=i+1;tank=0}}
 F.push({rows:rows(tot<0?{}:{[st]:'ok'}),note:_T(tot<0?`Total ${tot} < 0: impossible, −1.`:`Total ${tot} ≥ 0: start at ${st}.`,tot<0?`Total ${tot} < 0: imposibil, −1.`:`Total ${tot} ≥ 0: pornești din ${st}.`),stat:'done'});return F},
labelsviz(o={}){const s=String(o.s||'ababcbacadefegdehijhklij').slice(0,24),F=[],last={};[...s].forEach((ch,i)=>last[ch]=i);let st=0,end=0;const parts=[],cut={};
 F.push({rows:[{label:'s',cells:[...s]}],note:_T('First pass: remember the last index of every letter.','Prima trecere: reții ultimul index al fiecărei litere.'),stat:'parts 0'});
 for(let i=0;i<s.length;i++){end=Math.max(end,last[s[i]]);const done=i===end;
  const hi=Object.assign({},cut);for(let j=st;j<=i;j++)hi[j]='act';if(end>i)hi[end]='copy';
  F.push({rows:[{label:'s',cells:[...s],hi}],note:_T(done?`i = ${i} reaches the end: cut a part of ${end-st+1}.`:`'${s[i]}' last appears at ${last[s[i]]}. Part must reach ${end}.`,done?`i = ${i} atinge finalul: tai o parte de ${end-st+1}.`:`'${s[i]}' apare ultima dată la ${last[s[i]]}. Partea trebuie să ajungă la ${end}.`),stat:`parts ${parts.length+(done?1:0)}`});
  if(done){parts.push(end-st+1);for(let j=st;j<=i;j++)cut[j]=parts.length%2?'ok':'dim';st=i+1}}
 F.push({rows:[{label:'sizes',cells:parts}],note:_T(`Parts: ${parts.join(', ')}.`,`Părți: ${parts.join(', ')}.`),stat:'done'});return F},
robdp(o={}){const a=(o.a||[2,7,9,3,1]).slice(0,10),F=[],d=[];
 F.push({rows:[{label:'a',cells:a},{label:'best',cells:a.map(()=>null)}],note:_T('best[i] = most money from houses 0..i.','best[i] = cei mai mulți bani din casele 0..i.'),stat:'start'});
 a.forEach((v,i)=>{const skip=i?d[i-1]:0,take=(i>1?d[i-2]:0)+v;d.push(Math.max(skip,take));
  F.push({rows:[{label:'a',cells:a,hi:{[i]:'act'}},{label:'best',cells:a.map((_,j)=>j<=i?d[j]:null),hi:{[i]:take>=skip?'ok':'copy',...(i>0?{[i-1]:'dim'}:{}),...(i>1?{[i-2]:'dim'}:{})}}],
  note:_T(`House ${i}: skip → ${skip}, rob → ${i>1?d[i-2]:0} + ${v} = ${take}. Keep ${d[i]}.`,`Casa ${i}: sari → ${skip}, jefuiești → ${i>1?d[i-2]:0} + ${v} = ${take}. Păstrezi ${d[i]}.`),stat:`best ${d[i]}`})});
 F.push({rows:[{label:'best',cells:d,hi:{[d.length-1]:'ok'}}],note:_T(`Answer: ${d[d.length-1]}. Only the last two cells were ever read, so two variables suffice.`,`Răspuns: ${d[d.length-1]}. Au fost citite doar ultimele două celule, deci ajung două variabile.`),stat:'done'});return F},
coindp(o={}){const c=(o.c||[1,3,4]).filter(x=>x>0).slice(0,5),n=Math.max(1,Math.min(14,o.n||6)),F=[],d=[0];
 const show=(hi={})=>[{label:'s',cells:range(n+1,i=>i)},{label:'coins',cells:d.map(x=>x===Infinity?'∞':x).concat(range(n+1-d.length,()=>null)),hi}];
 F.push({rows:show({0:'ok'}),note:_T(`Coins ${c.join(', ')}. d[0] = 0: zero coins make 0.`,`Monede ${c.join(', ')}. d[0] = 0: zero monede fac 0.`),stat:'start'});
 for(let s=1;s<=n;s++){let b=Infinity,w=null;for(const v of c)if(v<=s&&d[s-v]+1<b){b=d[s-v]+1;w=v}d.push(b);
  F.push({rows:show({[s]:b===Infinity?'dim':'act',...(w!==null?{[s-w]:'ok'}:{})}),note:_T(b===Infinity?`d[${s}]: no coin fits a reachable amount. ∞.`:`d[${s}] = d[${s-w}] + 1 = ${b} (last coin ${w}).`,b===Infinity?`d[${s}]: nicio monedă nu duce la o sumă accesibilă. ∞.`:`d[${s}] = d[${s-w}] + 1 = ${b} (ultima monedă ${w}).`),stat:`d[${s}] ${b===Infinity?'∞':b}`})}
 F.push({rows:show({[n]:'ok'}),note:_T(d[n]===Infinity?`${n} is unreachable: answer −1.`:`Answer: ${d[n]} coins.`,d[n]===Infinity?`${n} e inaccesibil: răspuns −1.`:`Răspuns: ${d[n]} monede.`),stat:'done'});return F},
lisdp(o={}){const a=(o.a||[10,9,2,5,3,7,101,18]).slice(0,10),F=[],t=[];
 F.push({rows:[{label:'a',cells:a},{label:'tails',cells:[null]}],note:_T('tails[k] = smallest tail of an increasing run of length k + 1.','tails[k] = cea mai mică coadă a unui șir crescător de lungime k + 1.'),stat:'LIS 0'});
 a.forEach((v,i)=>{let lo=0,hi=t.length;while(lo<hi){const m=(lo+hi)>>1;if(t[m]<v)lo=m+1;else hi=m}const app=lo===t.length,old=t[lo];t[lo]=v;
  F.push({rows:[{label:'a',cells:a,hi:{[i]:'act'}},{label:'tails',cells:t.slice(),hi:{[lo]:app?'ok':'copy'}}],note:_T(app?`${v} is bigger than every tail: extend to length ${t.length}.`:`${v} replaces ${old} at length ${lo+1}: a smaller tail keeps more options open.`,app?`${v} e mai mare decât orice coadă: extinzi la lungimea ${t.length}.`:`${v} îl înlocuiește pe ${old} la lungimea ${lo+1}: o coadă mai mică lasă mai multe opțiuni.`),stat:`LIS ${t.length}`})});
 F.push({rows:[{label:'tails',cells:t.slice(),hi:Object.fromEntries(t.map((_,i)=>[i,'ok']))}],note:_T(`Answer: ${t.length}. tails itself isn't necessarily a real subsequence; only its length counts.`,`Răspuns: ${t.length}. tails nu e neapărat un subșir real; contează doar lungimea lui.`),stat:'done'});return F},
editdp(o={}){const a=String(o.a||'horse').slice(0,7),b=String(o.b||'ros').slice(0,7),F=[],d=range(a.length+1,i=>range(b.length+1,j=>i===0?j:j===0?i:null));
 const rows=(hi)=>[{label:'',cells:['ε',...b]}].concat(d.map((r,i)=>({label:i?a[i-1]:'ε',cells:r.slice(),hi:hi[i]||{}})));
 F.push({rows:rows({}),note:_T(`Row ε and column ε: turning a prefix into "" (or back) costs its length.`,`Rândul ε și coloana ε: transformarea unui prefix în \"\" (sau invers) costă lungimea lui.`),stat:'base'});
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){const m=a[i-1]===b[j-1];d[i][j]=m?d[i-1][j-1]:1+Math.min(d[i-1][j-1],d[i-1][j],d[i][j-1]);
  F.push({rows:rows({[i]:{[j]:'act',...(m?{}:{[j-1]:'dim'})},[i-1]:m?{[j-1]:'ok'}:{[j-1]:'dim',[j]:'dim'}}),note:_T(m?`'${a[i-1]}' = '${b[j-1]}': copy the diagonal, ${d[i][j]}.`:`'${a[i-1]}' ≠ '${b[j-1]}': 1 + min(replace ${d[i-1][j-1]}, delete ${d[i-1][j]}, insert ${d[i][j-1]}) = ${d[i][j]}.`,m?`'${a[i-1]}' = '${b[j-1]}': copiezi diagonala, ${d[i][j]}.`:`'${a[i-1]}' ≠ '${b[j-1]}': 1 + min(înlocuire ${d[i-1][j-1]}, ștergere ${d[i-1][j]}, inserare ${d[i][j-1]}) = ${d[i][j]}.`),stat:`d[${i}][${j}] ${d[i][j]}`})}
 F.push({rows:rows({[a.length]:{[b.length]:'ok'}}),note:_T(`Edit distance "${a}" → "${b}" = ${d[a.length][b.length]}.`,`Edit distance \"${a}\" → \"${b}\" = ${d[a.length][b.length]}.`),stat:'done'});return F},
knapdp(o={}){const a=(o.a||[1,5,11,5]).filter(x=>x>0).slice(0,6),T=a.reduce((x,y)=>x+y,0),F=[];
 if(T%2){return [{rows:[{label:'a',cells:a}],note:_T(`Total ${T} is odd: no equal split. Answer false, no table needed.`,`Totalul ${T} e impar: nicio împărțire egală. Răspuns false, fără tabel.`),stat:'done'}]}
 const h=Math.min(T/2,20),d=range(h+1,i=>i===0);
 const show=(hi={})=>[{label:'t',cells:range(h+1,i=>i)},{label:'ok',cells:d.map(x=>x?'✓':'·'),hi}];
 F.push({rows:show({0:'ok'}),note:_T(`Target ${T/2}. d[0] = true: the empty set sums to 0.`,`Ținta ${T/2}. d[0] = true: mulțimea vidă are suma 0.`),stat:'start'});
 a.forEach((v,k)=>{const nw={};for(let t=h;t>=v;t--)if(d[t-v]&&!d[t]){d[t]=true;nw[t]='act'}
  F.push({rows:show(nw),note:_T(`Item ${v} (t from ${h} down to ${v}): ${Object.keys(nw).length?'new sums '+Object.keys(nw).sort((x,y)=>x-y).join(', '):'no new sums'}. Downward, so ${v} is used at most once.`,`Obiectul ${v} (t de la ${h} în jos până la ${v}): ${Object.keys(nw).length?'sume noi '+Object.keys(nw).sort((x,y)=>x-y).join(', '):'nicio sumă nouă'}. Descrescător, deci ${v} e folosit cel mult o dată.`),stat:`item ${k+1}/${a.length}`})});
 F.push({rows:show({[h]:d[h]?'ok':'dim'}),note:_T(d[h]?`${h} is reachable: the array splits into two halves of ${h}.`:`${h} is not reachable: no equal split.`,d[h]?`${h} e accesibil: array-ul se împarte în două jumătăți de ${h}.`:`${h} nu e accesibil: nicio împărțire egală.`),stat:'done'});return F},
calltree(o={}){const n=Math.max(1,Math.min(12,o.n||10)),F=[];const calls=[];(function p(k,d){calls.push([k,d]);if(k>0)p(k>>1,d+1)})(n,0);
 F.push({rows:[{label:'n',cells:calls.map(c=>c[0])}],note:_T(`power(x, ${n}) calls power(x, ${n>>1}), and so on: n halves every time.`,`power(x, ${n}) îl apelează pe power(x, ${n>>1}) și tot așa: n se înjumătățește de fiecare dată.`),stat:`${calls.length} calls`});
 calls.forEach((c,i)=>F.push({rows:[{label:'n',cells:calls.map(c=>c[0]),hi:{[i]:i===calls.length-1?'ok':'act'}}],note:_T(c[0]===0?'Base case: n = 0 returns 1 directly.':`power(x, ${c[0]}) needs power(x, ${c[0]>>1})${c[0]%2?', then one extra × x (odd)':''}.`,c[0]===0?'Cazul de bază: n = 0 returnează direct 1.':`power(x, ${c[0]}) are nevoie de power(x, ${c[0]>>1})${c[0]%2?', apoi încă o înmulțire cu x (impar)':''}.`),stat:`depth ${c[1]}`}));
 F.push({rows:[{label:'n',cells:calls.map(c=>c[0]),hi:Object.fromEntries(calls.map((_,i)=>[i,'ok']))}],note:_T(`Results flow back up, squaring each time. ${calls.length} calls instead of ${n} multiplications: O(log n).`,`Rezultatele urcă înapoi, ridicându-se la pătrat de fiecare dată. ${calls.length} apeluri în loc de ${n} înmulțiri: O(log n).`),stat:'done'});return F},
choosetree(o={}){const a=(o.a||[1,2,3]).slice(0,4),F=[],out=[],cur=[];
 const rows=(i,hl)=>[{label:'a',cells:a,hi:i<a.length?{[i]:hl}:{}},{label:'cur',cells:cur.length?cur.slice():[null]},{label:'found',cells:[out.length]}];
 (function go(i){if(i===a.length){out.push(cur.slice());F.push({rows:rows(i,''),note:_T(`Reached the end: record [${cur.join(', ')}].`,`Ai ajuns la final: notezi [${cur.join(', ')}].`),stat:`subsets ${out.length}`});return}
  F.push({rows:rows(i,'dim'),note:_T(`a[${i}] = ${a[i]}: first, skip it.`,`a[${i}] = ${a[i]}: întâi îl sari.`),stat:`subsets ${out.length}`});go(i+1);
  cur.push(a[i]);F.push({rows:rows(i,'act'),note:_T(`Now take ${a[i]}.`,`Acum îl iei pe ${a[i]}.`),stat:`subsets ${out.length}`});go(i+1);cur.pop();
  F.push({rows:rows(i,'copy'),note:_T(`Undo: remove ${a[i]} before returning.`,`Anulezi: scoți ${a[i]} înainte să revii.`),stat:`subsets ${out.length}`})})(0);
 F.push({rows:[{label:'found',cells:out.map(s=>s.length?s.join(''):'∅')}],note:_T(`${out.length} = 2^${a.length} subsets.`,`${out.length} = 2^${a.length} submulțimi.`),stat:'done'});return F},
permtree(){const a=[1,2,3],F=[],used=[0,0,0],cur=[],out=[];
 const rows=(hi={})=>[{label:'a',cells:a,hi},{label:'cur',cells:cur.length?cur.slice():[null]},{label:'found',cells:out.length?out.map(p=>p.join('')):[null]}];
 (function go(){if(cur.length===3){out.push(cur.slice());F.push({rows:rows(),note:_T(`Complete: ${cur.join('')}.`,`Completă: ${cur.join('')}.`),stat:`${out.length}/6`});return}
  for(let i=0;i<3;i++)if(!used[i]){used[i]=1;cur.push(a[i]);F.push({rows:rows(Object.fromEntries(used.map((u,j)=>[j,u?'act':'']))),note:_T(`Position ${cur.length}: use ${a[i]} (marked used).`,`Poziția ${cur.length}: folosești ${a[i]} (marcat ca folosit).`),stat:`${out.length}/6`});go();cur.pop();used[i]=0}})();
 F.push({rows:rows(),note:_T('3! = 6 permutations. Each position tried every unused element.','3! = 6 permutări. Fiecare poziție a încercat fiecare element nefolosit.'),stat:'done'});return F},
queens(o={}){const n=Math.max(4,Math.min(6,o.n||4)),F=[],q=[];let sols=0;
 const board=()=>{const c=[];for(let r=0;r<n;r++)for(let k=0;k<n;k++)c.push(q[r]===k?'Q':'·');return c};
 const ok=(r,c)=>q.every((qc,qr)=>qc!==c&&Math.abs(qc-c)!==r-qr);
 (function go(r){if(r===n){sols++;F.push({rows:[{label:'board',cells:board(),hi:Object.fromEntries(q.map((c,rr)=>[rr*n+c,'ok']))}],note:_T(`Solution #${sols}.`,`Soluția #${sols}.`),stat:`solutions ${sols}`});return}
  for(let c=0;c<n;c++){if(!ok(r,c)){continue}q.push(c);F.push({rows:[{label:'board',cells:board(),hi:{[r*n+c]:'act'}}],note:_T(`Row ${r}: column ${c} is safe. Place and go deeper.`,`Rândul ${r}: coloana ${c} e sigură. Pui regina și cobori.`),stat:`solutions ${sols}`});go(r+1);q.pop()}
  if(F.length<200)F.push({rows:[{label:'board',cells:board(),hi:{}}],note:_T(`Row ${r}: no more safe columns. Backtrack.`,`Rândul ${r}: nu mai sunt coloane sigure. Backtrack.`),stat:`solutions ${sols}`})})(0);
 return F.slice(0,160)},
graphbfs(){const n=7,E=[[0,1],[0,2],[1,3],[2,3],[3,4],[4,5],[5,6],[2,6]];const g=range(n,()=>[]);for(const [a,b] of E){g[a].push(b);g[b].push(a)}const F=[],dist=range(n,()=>null),q=[0];dist[0]=0;
 const rows=(hi={})=>[{label:'node',cells:range(n,i=>i),hi},{label:'dist',cells:dist.map(d=>d??'·')},{label:'queue',cells:q.length?q.slice():[null]}];
 F.push({rows:rows({0:'act'}),note:_T(`Edges: ${E.map(e=>e.join('–')).join(', ')}. BFS from 0: mark visited when enqueuing.`,`Muchii: ${E.map(e=>e.join('–')).join(', ')}. BFS din 0: marchezi ca vizitat la punerea în coadă.`),stat:''});
 while(q.length){const v=q.shift();const added=[];for(const w of g[v])if(dist[w]==null){dist[w]=dist[v]+1;q.push(w);added.push(w)}
  F.push({rows:rows({[v]:'ok',...Object.fromEntries(added.map(w=>[w,'act']))}),note:_T(`Dequeue ${v} (distance ${dist[v]}). ${added.length?`New neighbours ${added.join(', ')} get distance ${dist[v]+1}.`:'No unvisited neighbours.'}`,`Scoți ${v} (distanța ${dist[v]}). ${added.length?`Vecinii noi ${added.join(', ')} primesc distanța ${dist[v]+1}.`:'Niciun vecin nevizitat.'}`),stat:`queue ${q.length}`})}
 F.push({rows:rows(Object.fromEntries(range(n,i=>[i,'ok']))),note:_T('Every node got its distance in fewest edges. O(V + E).','Fiecare nod și-a primit distanța în cele mai puține muchii. O(V + E).'),stat:'done'});return F},
floodfill(o={}){const G=(o.g||['11000','11000','00100','00011']).map(r=>r.split(''));const R=G.length,C=G[0].length,F=[],seen=G.map(r=>r.map(()=>0));let count=0;
 const cells=()=>G.flat();const hi=(extra={})=>{const h={};G.forEach((r,i)=>r.forEach((c,j)=>{const k=i*C+j;if(c==='0')h[k]='dim';else if(seen[i][j])h[k]='ok'}));return Object.assign(h,extra)};
 F.push({rows:[{label:`${R}×${C}`,cells:cells(),hi:hi()}],note:_T('Rows laid out end to end. Scan every cell; unvisited land starts a new island.','Rândurile puse cap la cap. Scanezi fiecare celulă; uscatul nevizitat începe o insulă nouă.'),stat:'islands 0'});
 for(let i=0;i<R;i++)for(let j=0;j<C;j++)if(G[i][j]==='1'&&!seen[i][j]){count++;const q=[[i,j]];seen[i][j]=1;const got=[i*C+j];
  while(q.length){const [r,c]=q.shift();for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const nr=r+dr,nc=c+dc;if(nr>=0&&nr<R&&nc>=0&&nc<C&&!seen[nr][nc]&&G[nr][nc]==='1'){seen[nr][nc]=1;q.push([nr,nc]);got.push(nr*C+nc)}}}
  F.push({rows:[{label:`${R}×${C}`,cells:cells(),hi:hi(Object.fromEntries(got.map(k=>[k,'act'])))}],note:_T(`Land at row ${i}, col ${j}: island #${count}. BFS marks its ${got.length} cell(s).`,`Uscat la rândul ${i}, coloana ${j}: insula #${count}. BFS îi marchează ${got.length} celule.`),stat:`islands ${count}`})}
 F.push({rows:[{label:`${R}×${C}`,cells:cells(),hi:hi()}],note:_T(`${count} island(s). Every cell was looked at once.`,`${count} insule. Fiecare celulă a fost privită o dată.`),stat:`islands ${count}`});return F},
kahn(){const n=6,P=[[1,0],[2,0],[3,1],[3,2],[4,3],[5,4]];const g=range(n,()=>[]),ind=range(n,()=>0);for(const [c,p] of P){g[p].push(c);ind[c]++}const F=[],q=[],order=[];
 const rows=(hi={})=>[{label:'course',cells:range(n,i=>i),hi},{label:'in-degree',cells:ind.slice()},{label:'order',cells:order.length?order.slice():[null]}];
 for(let i=0;i<n;i++)if(ind[i]===0)q.push(i);
 F.push({rows:rows(Object.fromEntries(q.map(i=>[i,'act']))),note:_T(`Prereqs: ${P.map(([c,p])=>`${p}→${c}`).join(', ')}. Courses with in-degree 0 can start: ${q.join(', ')}.`,`Precondiții: ${P.map(([c,p])=>`${p}→${c}`).join(', ')}. Cursurile cu in-degree 0 pot începe: ${q.join(', ')}.`),stat:''});
 while(q.length){const v=q.shift();order.push(v);const freed=[];for(const w of g[v]){ind[w]--;if(ind[w]===0){q.push(w);freed.push(w)}}
  F.push({rows:rows({[v]:'ok',...Object.fromEntries(freed.map(w=>[w,'act']))}),note:_T(`Take ${v}. Its dependents lose one prerequisite.${freed.length?` Now ready: ${freed.join(', ')}.`:''}`,`Iei ${v}. Dependenții lui pierd o precondiție.${freed.length?` Acum sunt gata: ${freed.join(', ')}.`:''}`),stat:`done ${order.length}/${n}`})}
 F.push({rows:rows(),note:_T(`All ${n} courses ordered: ${order.join(' → ')}. With a cycle, some in-degrees would never reach 0.`,`Toate cele ${n} cursuri ordonate: ${order.join(' → ')}. Cu un ciclu, unele in-degree-uri n-ar ajunge niciodată la 0.`),stat:'no cycle'});return F},
ufviz(){const n=8,parent=range(n,i=>i),E=[[0,1],[2,3],[1,3],[4,5],[6,7],[5,7],[0,2]];let comps=n;const F=[];
 const find=x=>{while(parent[x]!==x)x=parent[x];return x};
 F.push({rows:[{label:'node',cells:range(n,i=>i)},{label:'parent',cells:parent.slice()}],note:_T('Every node starts as its own root: 8 components.','Fiecare nod pornește ca propria rădăcină: 8 componente.'),stat:`components ${comps}`});
 for(const [a,b] of E){const ra=find(a),rb=find(b);if(ra===rb){F.push({rows:[{label:'node',cells:range(n,i=>i),hi:{[a]:'copy',[b]:'copy'}},{label:'parent',cells:parent.slice()}],note:_T(`union(${a}, ${b}): same root ${ra}. Already connected: this edge would close a cycle.`,`union(${a}, ${b}): aceeași rădăcină, ${ra}. Deja conectate: muchia asta ar închide un ciclu.`),stat:`components ${comps}`});continue}
  parent[rb]=ra;comps--;F.push({rows:[{label:'node',cells:range(n,i=>i),hi:{[a]:'act',[b]:'act'}},{label:'parent',cells:parent.slice(),hi:{[rb]:'ok'}}],note:_T(`union(${a}, ${b}): roots ${ra} and ${rb} differ. Point ${rb} at ${ra}. One fewer component.`,`union(${a}, ${b}): rădăcinile ${ra} și ${rb} diferă. ${rb} indică acum spre ${ra}. O componentă mai puțin.`),stat:`components ${comps}`})}
 F.push({rows:[{label:'node',cells:range(n,i=>i)},{label:'root',cells:range(n,i=>find(i))}],note:_T(`${comps} components. Real code adds path compression and union by rank so finds stay near O(1).`,`${comps} componente. Codul real adaugă path compression și union by rank, ca find să rămână aproape O(1).`),stat:`components ${comps}`});return F},
dijkviz(){const n=5,E=[[0,1,4],[0,2,1],[2,1,2],[1,3,1],[2,3,5],[3,4,3]];const g=range(n,()=>[]);for(const [a,b,w] of E)g[a].push([b,w]);const d=range(n,()=>Infinity),done=range(n,()=>false);d[0]=0;const F=[];
 const rows=(hi={})=>[{label:'node',cells:range(n,i=>i),hi},{label:'dist',cells:d.map(x=>x===Infinity?'∞':x)}];
 F.push({rows:rows({0:'act'}),note:_T(`Edges: ${E.map(([a,b,w])=>`${a}→${b} (${w})`).join(', ')}. Start at 0.`,`Muchii: ${E.map(([a,b,w])=>`${a}→${b} (${w})`).join(', ')}. Pornești din 0.`),stat:''});
 for(let it=0;it<n;it++){let v=-1;for(let i=0;i<n;i++)if(!done[i]&&d[i]<Infinity&&(v<0||d[i]<d[v]))v=i;if(v<0)break;done[v]=true;const imp=[];
  for(const [w,c] of g[v])if(d[v]+c<d[w]){d[w]=d[v]+c;imp.push(`${w}→${d[w]}`)}
  F.push({rows:rows({...Object.fromEntries(range(n,i=>[i,done[i]?'ok':''])),[v]:'act'}),note:_T(`Pop the closest unfinished node: ${v} (distance ${d[v]}). It's final now.${imp.length?` Improved: ${imp.join(', ')}.`:''}`,`Scoți cel mai apropiat nod nefinalizat: ${v} (distanța ${d[v]}). Acum e final.${imp.length?` Îmbunătățite: ${imp.join(', ')}.`:''}`),stat:`finished ${done.filter(Boolean).length}`})}
 F.push({rows:rows(Object.fromEntries(range(n,i=>[i,'ok']))),note:_T('Note 0→2→1 (cost 3) beat the direct 0→1 (cost 4): fewest edges isn\'t cheapest.','Observă că 0→2→1 (cost 3) a bătut 0→1 direct (cost 4): cele mai puține muchii nu înseamnă cel mai ieftin.'),stat:'done'});return F},
heapviz(o={}){const xs=(o.a||[5,3,8,1,9,2]).slice(0,10),h=[],F=[];const row=(hi)=>({label:'heap',cells:h.length?h.slice():[null],hi});
 F.push({rows:[row({})],note:_T('Min-heap stored in an array: children of i are 2i+1 and 2i+2. Each parent ≤ its children.','Min-heap stocat într-un array: copiii lui i sunt 2i+1 și 2i+2. Fiecare părinte ≤ copiii lui.'),stat:'size 0'});
 for(const x of xs){h.push(x);let i=h.length-1;F.push({rows:[row({[i]:'act'})],note:_T(`add ${x}: place it at the end (index ${i}).`,`add ${x}: îl pui la final (indexul ${i}).`),stat:`size ${h.length}`});
  while(i>0){const p=(i-1)>>1;if(h[p]<=h[i])break;[h[p],h[i]]=[h[i],h[p]];F.push({rows:[row({[p]:'act',[i]:'copy'})],note:_T(`${h[p]} < its parent ${h[i]}: swap up (sift up).`,`${h[p]} < părintele lui, ${h[i]}: schimbi în sus (sift up).`),stat:`size ${h.length}`});i=p}}
 const top=h[0];const last=h.pop();if(h.length){h[0]=last;let i=0;F.push({rows:[row({0:'act'})],note:_T(`poll(): take the top ${top}; move the last item ${last} to the root.`,`poll(): iei vârful ${top}; muți ultimul element, ${last}, în rădăcină.`),stat:`size ${h.length}`});
  while(true){const l=2*i+1,r=l+1;let m=i;if(l<h.length&&h[l]<h[m])m=l;if(r<h.length&&h[r]<h[m])m=r;if(m===i)break;[h[m],h[i]]=[h[i],h[m]];F.push({rows:[row({[i]:'copy',[m]:'act'})],note:_T(`Sift down: swap with the smaller child (${h[i]}).`,`Sift down: schimbi cu copilul mai mic (${h[i]}).`),stat:`size ${h.length}`});i=m}}
 F.push({rows:[row({0:'ok'})],note:_T(`The new top is ${h[0]}, the smallest. Each add and poll walked one root-to-leaf path: O(log n).`,`Noul vârf e ${h[0]}, cel mai mic. Fiecare add și poll a parcurs un singur drum rădăcină–frunză: O(log n).`),stat:`size ${h.length}`});return F},
topkviz(o={}){const a=o.a||[1,1,1,2,2,3,4,4,4,4],k=Math.max(1,o.k||2),F=[];const cnt={};for(const x of a)cnt[x]=(cnt[x]||0)+1;const ent=Object.entries(cnt).map(([v,c])=>[+v,c]);
 F.push({rows:[{label:'value',cells:ent.map(e=>e[0])},{label:'count',cells:ent.map(e=>e[1])}],note:_T(`Counted: ${ent.map(e=>`${e[0]}×${e[1]}`).join(', ')}. Now keep the best ${k} in a min-heap by count.`,`Numărate: ${ent.map(e=>`${e[0]}×${e[1]}`).join(', ')}. Acum păstrezi cele mai bune ${k} într-un min-heap după numărătoare.`),stat:''});
 let h=[];for(const e of ent){h.push(e);h.sort((p,q)=>p[1]-q[1]);let ev=null;if(h.length>k)ev=h.shift();
  F.push({rows:[{label:'heap',cells:h.map(x=>`${x[0]}×${x[1]}`),hi:{[h.findIndex(x=>x===e)]:'act'}}],note:_T(`push ${e[0]}×${e[1]}.${ev?` Size > ${k}: poll the weakest (${ev[0]}×${ev[1]}).`:''}`,`push ${e[0]}×${e[1]}.${ev?` Dimensiunea > ${k}: scoți cel mai slab (${ev[0]}×${ev[1]}).`:''}`),stat:`heap size ${h.length}`})}
 F.push({rows:[{label:'top k',cells:h.map(x=>x[0]),hi:Object.fromEntries(h.map((_,i)=>[i,'ok']))}],note:_T(`What's left: [${h.map(x=>x[0]).join(', ')}]. O(n log k).`,`Ce rămâne: [${h.map(x=>x[0]).join(', ')}]. O(n log k).`),stat:'done'});return F},
twoheapviz(o={}){const xs=(o.a||[5,15,1,3,8]).slice(0,10),lo=[],hi=[],F=[];const rows=()=>[{label:'low (max)',cells:lo.length?[...lo].sort((a,b)=>b-a):[null]},{label:'high (min)',cells:hi.length?[...hi].sort((a,b)=>a-b):[null]}];
 const med=()=>lo.length>hi.length?Math.max(...lo):(Math.max(...lo)+Math.min(...hi))/2;
 F.push({rows:rows(),note:_T('Low half in a max-heap, high half in a min-heap. Low may hold one extra.','Jumătatea de jos într-un max-heap, cea de sus într-un min-heap. Low poate ține unul în plus.'),stat:''});
 for(const x of xs){lo.push(x);const m=Math.max(...lo);lo.splice(lo.indexOf(m),1);hi.push(m);let note=_T(`add ${x}: into low, then low's largest (${m}) moves to high.`,`add ${x}: în low, apoi cel mai mare din low (${m}) se mută în high.`);
  if(hi.length>lo.length){const n=Math.min(...hi);hi.splice(hi.indexOf(n),1);lo.push(n);note+=_T(` High is bigger now, so its smallest (${n}) moves back to low.`,` High e acum mai mare, deci cel mai mic din el (${n}) se întoarce în low.`)}
  F.push({rows:rows(),note:_T(note+` Median = ${med()}.`,note+` Mediana = ${med()}.`),stat:`median ${med()}`})}
 return F},
mergeviz(o={}){const raw=o.iv||[[8,10],[1,3],[2,6],[15,18]],F=[];const iv=raw.slice().sort((a,b)=>a[0]-b[0]),out=[];const fmt=x=>`${x[0]}–${x[1]}`;
 F.push({rows:[{label:'input',cells:raw.map(fmt)}],note:_T('Unsorted intervals. Step one: sort by start.','Intervale nesortate. Primul pas: sortezi după start.'),stat:''});
 F.push({rows:[{label:'sorted',cells:iv.map(fmt)}],note:_T('Now an interval can only overlap the last merged one.','Acum un interval se poate suprapune doar cu ultimul interclasat.'),stat:''});
 for(let i=0;i<iv.length;i++){const c=iv[i],l=out[out.length-1];if(l&&l[1]>=c[0]){const old=l[1];l[1]=Math.max(l[1],c[1]);F.push({rows:[{label:'sorted',cells:iv.map(fmt),hi:{[i]:'act'}},{label:'merged',cells:out.map(fmt),hi:{[out.length-1]:'ok'}}],note:_T(`${fmt(c)} starts at ${c[0]} ≤ ${old}: overlap. Extend to max(${old}, ${c[1]}) = ${l[1]}.`,`${fmt(c)} începe la ${c[0]} ≤ ${old}: suprapunere. Extinzi la max(${old}, ${c[1]}) = ${l[1]}.`),stat:`merged ${out.length}`})}
  else{out.push(c.slice());F.push({rows:[{label:'sorted',cells:iv.map(fmt),hi:{[i]:'act'}},{label:'merged',cells:out.map(fmt),hi:{[out.length-1]:'act'}}],note:_T(l?`${fmt(c)} starts after ${l[1]}: a gap, start a new interval.`:`First interval: start the output.`,l?`${fmt(c)} începe după ${l[1]}: un gol, începi un interval nou.`:`Primul interval: începi rezultatul.`),stat:`merged ${out.length}`})}}
 F.push({rows:[{label:'merged',cells:out.map(fmt),hi:Object.fromEntries(out.map((_,i)=>[i,'ok']))}],note:_T(`Done: O(n log n) for the sort, O(n) for the pass.`,`Gata: O(n log n) pentru sortare, O(n) pentru trecere.`),stat:'done'});return F},
traverse(){const T={v:1,l:{v:2,l:{v:4},r:{v:5}},r:{v:3,r:{v:6}}};const order={pre:[],in:[],post:[]};(function go(t){if(!t)return;order.pre.push(t.v);go(t.l);order.in.push(t.v);go(t.r);order.post.push(t.v)})(T);
 const lvl=[1,2,3,4,5,null,6];const F=[];const row=(seq,k,lab)=>[{label:'tree',cells:lvl.map(x=>x??'·')},{label:lab,cells:seq.slice(0,k).concat(k<seq.length?[null]:[]),hi:{[k-1]:'act'}}];
 F.push({rows:[{label:'tree',cells:lvl.map(x=>x??'·')}],note:_T('The tree in level order (· = no child): 1 has children 2 and 3; 2 has 4 and 5; 3 has a right child 6.','Arborele în ordinea nivelurilor (· = niciun copil): 1 are copiii 2 și 3; 2 are 4 și 5; 3 are un copil drept, 6.'),stat:''});
 for(const [k,lab,d] of [['pre','pre-order','node, left, right: the root comes first']]) for(let i=1;i<=6;i++)F.push({rows:row(order[k],i,lab),note:_T(`${lab}: ${d}. Visit ${order[k][i-1]}.`,`${lab}: ${d}. Vizitezi ${order[k][i-1]}.`),stat:order[k].slice(0,i).join(' ')});
 F.push({rows:[{label:'tree',cells:lvl.map(x=>x??'·')},{label:'in-order',cells:order.in,hi:{}}],note:_T('in-order (left, node, right): '+order.in.join(' ')+'. On a BST this would be sorted.','in-order (stânga, nod, dreapta): '+order.in.join(' ')+'. Pe un BST, asta ar fi sortat.'),stat:''});
 F.push({rows:[{label:'tree',cells:lvl.map(x=>x??'·')},{label:'post-order',cells:order.post,hi:{5:'ok'}}],note:_T('post-order (left, right, node): '+order.post.join(' ')+'. The root comes last: every node sees its children\'s results first.','post-order (stânga, dreapta, nod): '+order.post.join(' ')+'. Rădăcina vine ultima: fiecare nod vede întâi rezultatele copiilor.'),stat:''});return F},
levels(o={}){const lvl=(o.a||[3,9,20,null,null,15,7]).map(x=>x===-1?null:x);const F=[];
 const kids=[];let qi=[0];let pos=1;const idx={0:0};const nodes=[{i:0}];
 // build parent->children index in level order
 const ch={};{let q=[0],i=1;while(q.length&&i<lvl.length){const c=q.shift();if(lvl[c]==null){continue}const L=i<lvl.length&&lvl[i]!=null?i:null;i++;const R=i<lvl.length&&lvl[i]!=null?i:null;i++;ch[c]=[L,R];if(L!=null)q.push(L);if(R!=null)q.push(R)}}
 if(!lvl.length||lvl[0]==null){F.push({rows:[{label:'tree',cells:[null]}],note:_T('Empty tree: return [].','Arbore gol: returnezi [].'),stat:''});return F}
 let q=[0],levelsOut=[];F.push({rows:[{label:'tree',cells:lvl.map(x=>x??'·')},{label:'queue',cells:q.map(i=>lvl[i])}],note:_T('Start with the root in the queue.','Pornești cu rădăcina în coadă.'),stat:'levels: []'});
 while(q.length){const n=q.length,cur=[];F.push({rows:[{label:'tree',cells:lvl.map(x=>x??'·'),hi:Object.fromEntries(q.map(i=>[i,'act']))},{label:'queue',cells:q.map(i=>lvl[i])}],note:_T(`q.size = ${n}: exactly these ${n} node(s) form the next level.`,`q.size = ${n}: exact aceste ${n} noduri formează nivelul următor.`),stat:`levels: ${JSON.stringify(levelsOut)}`});
  for(let k=0;k<n;k++){const i=q.shift();cur.push(lvl[i]);const [L,R]=ch[i]||[null,null];if(L!=null)q.push(L);if(R!=null)q.push(R)}
  levelsOut.push(cur);F.push({rows:[{label:'tree',cells:lvl.map(x=>x??'·')},{label:'queue',cells:q.length?q.map(i=>lvl[i]):[null]}],note:_T(`Level done: [${cur.join(', ')}]. Their children are now queued for the next round.`,`Nivel terminat: [${cur.join(', ')}]. Copiii lor sunt acum în coadă pentru runda următoare.`),stat:`levels: ${JSON.stringify(levelsOut)}`})}
 F.push({rows:[{label:'tree',cells:lvl.map(x=>x??'·'),hi:Object.fromEntries(lvl.map((x,i)=>[i,x==null?'':'ok']))}],note:_T(`Queue empty. Answer: ${JSON.stringify(levelsOut)}. Each node entered and left the queue once: O(n).`,`Coada e goală. Răspuns: ${JSON.stringify(levelsOut)}. Fiecare nod a intrat și a ieșit din coadă o dată: O(n).`),stat:'done'});return F},
bstcheck(){const lvl=[5,4,6,null,null,3,7];const F=[];const row=(hi,ptr)=>({label:'tree',cells:lvl.map(x=>x??'·'),hi,ptr});
 F.push({rows:[row({})],note:_T('Is this a BST? 5 has children 4 and 6; 6 has children 3 and 7.','E acesta un BST? 5 are copiii 4 și 6; 6 are copiii 3 și 7.'),stat:''});
 F.push({rows:[row({0:'ok',1:'ok',2:'ok'})],note:_T('Naive check at 5: 4 < 5 < 6. Fine.','Verificarea naivă la 5: 4 < 5 < 6. În regulă.'),stat:'naive: ok'});
 F.push({rows:[row({2:'ok',5:'ok',6:'ok'})],note:_T('Naive check at 6: 3 < 6 < 7. Fine. The naive check says "valid".','Verificarea naivă la 6: 3 < 6 < 7. În regulă. Verificarea naivă spune „valid”.'),stat:'naive: ok'});
 F.push({rows:[row({0:'act'},{0:'(−∞,∞)'})],note:_T('With ranges: the root may be anything.','Cu intervale: rădăcina poate fi orice.'),stat:''});
 F.push({rows:[row({2:'act'},{2:'(5,∞)'})],note:_T('Going right from 5: everything there must be > 5. 6 is fine.','Mergând la dreapta din 5: tot ce e acolo trebuie să fie > 5. 6 e în regulă.'),stat:''});
 F.push({rows:[row({5:'copy'},{5:'(5,6)'})],note:_T('Going left from 6 keeps the lower bound 5: allowed range (5, 6). 3 is not > 5: invalid!','Mergând la stânga din 6 păstrezi limita inferioară 5: intervalul permis e (5, 6). 3 nu e > 5: invalid!'),stat:'answer: false'});return F},
lcaviz(){const lvl=[3,5,1,6,2,0,8,null,null,7,4];const F=[];const row=(hi,ptr={})=>({label:'tree',cells:lvl.map(x=>x??'·'),hi,ptr});
 F.push({rows:[row({1:'win',10:'win'})],note:_T('Find the LCA of 5 and 4. Each call returns what it found below: null, p or q, or the answer.','Găsește LCA-ul lui 5 și 4. Fiecare apel returnează ce a găsit dedesubt: null, p sau q, sau răspunsul.'),stat:''});
 F.push({rows:[row({1:'ok'},{1:'returns 5'})],note:_T('The left call reaches 5, which is p: it returns 5 right away, without looking below.','Apelul stâng ajunge la 5, care e p: îl returnează imediat, fără să se uite dedesubt.'),stat:''});
 F.push({rows:[row({2:'dim',5:'dim',6:'dim'},{2:'null'})],note:_T('The right subtree (1, 0, 8) contains neither: it returns null.','Subarborele drept (1, 0, 8) nu-l conține pe niciunul: returnează null.'),stat:''});
 F.push({rows:[row({0:'act',1:'ok'},{0:'5'})],note:_T('At the root: only the left side found something, so pass 5 up. The answer is 5: it\'s an ancestor of 4.','La rădăcină: doar partea stângă a găsit ceva, deci transmiți 5 în sus. Răspunsul e 5: e strămoșul lui 4.'),stat:'answer: 5'});
 F.push({rows:[row({0:'ok',1:'win',2:'win'})],note:_T('For p = 5, q = 1: both sides return something at the root, so the root (3) is where the paths split: the LCA.','Pentru p = 5, q = 1: ambele părți returnează ceva la rădăcină, deci rădăcina (3) e locul unde se despart drumurile: LCA-ul.'),stat:'answer: 3'});return F},
diameter(){const lvl=[1,2,3,4,5];const F=[];const row=(hi,ptr={})=>({label:'tree',cells:lvl,hi,ptr});
 F.push({rows:[row({})],note:_T('Diameter: the longest path between any two nodes, counted in edges. 1 has children 2 and 3; 2 has children 4 and 5.','Diametrul: cel mai lung drum între oricare două noduri, numărat în muchii. 1 are copiii 2 și 3; 2 are copiii 4 și 5.'),stat:'best 0'});
 F.push({rows:[row({3:'act',4:'act'},{3:'depth 1',4:'depth 1'})],note:_T('Leaves 4 and 5 return depth 1 to their parent.','Frunzele 4 și 5 returnează adâncimea 1 părintelui.'),stat:'best 0'});
 F.push({rows:[row({1:'act'},{1:'1+1=2'})],note:_T('At 2: a path bending here uses both sides: 1 + 1 = 2 edges (4–2–5). best = 2. It returns 1 + max(1, 1) = 2 upward.','La 2: un drum care se îndoaie aici folosește ambele părți: 1 + 1 = 2 muchii (4–2–5). best = 2. Returnează în sus 1 + max(1, 1) = 2.'),stat:'best 2'});
 F.push({rows:[row({2:'act'},{2:'depth 1'})],note:_T('Leaf 3 returns depth 1.','Frunza 3 returnează adâncimea 1.'),stat:'best 2'});
 F.push({rows:[row({0:'ok',1:'ok',3:'ok',2:'ok'},{0:'2+1=3'})],note:_T('At 1: bending here gives 2 + 1 = 3 edges (4–2–1–3). best = 3. The returned value and the global answer are different things.','La 1: îndoirea aici dă 2 + 1 = 3 muchii (4–2–1–3). best = 3. Valoarea returnată și răspunsul global sunt lucruri diferite.'),stat:'best 3'});return F},
mergesort(o={}){const a0=(o.a||[38,27,43,3,9,82,10]).slice(0,10),F=[];let a=a0.slice();
 const levels=[];(function split(lo,hi,d){if(hi-lo<=1)return;const m=(lo+hi)>>1;split(lo,m,d+1);split(m,hi,d+1);levels.push([lo,m,hi])})(0,a.length,0);
 F.push({rows:[{label:'a',cells:a.slice()}],note:_T('Merge sort: split down to single elements (already sorted), then merge neighbours back up.','Merge sort: împarți până la elemente individuale (deja sortate), apoi interclasezi vecinii înapoi în sus.'),stat:'O(n log n), stable'});
 let comps=0;
 for(const [lo,m,hi] of levels){const L1=a.slice(lo,m),R1=a.slice(m,hi),out=[];let i=0,j=0;while(i<L1.length&&j<R1.length){comps++;out.push(L1[i]<=R1[j]?L1[i++]:R1[j++])}while(i<L1.length)out.push(L1[i++]);while(j<R1.length)out.push(R1[j++]);
  F.push({rows:[{label:'a',cells:a.slice(),hi:Object.fromEntries([...range(m-lo,k=>[lo+k,'act']),...range(hi-m,k=>[m+k,'win'])])}],note:_T(`Merge [${L1.join(', ')}] and [${R1.join(', ')}]: repeatedly take the smaller head (<= keeps it stable).`,`Interclasezi [${L1.join(', ')}] și [${R1.join(', ')}]: iei repetat capul mai mic (<= îl păstrează stabil).`),stat:`comparisons ${comps}`});
  for(let k=0;k<out.length;k++)a[lo+k]=out[k];
  F.push({rows:[{label:'a',cells:a.slice(),hi:Object.fromEntries(range(hi-lo,k=>[lo+k,'ok']))}],note:_T(`→ [${out.join(', ')}]`,`→ [${out.join(', ')}]`),stat:`comparisons ${comps}`})}
 F.push({rows:[{label:'a',cells:a.slice(),hi:Object.fromEntries(range(a.length,k=>[k,'ok']))}],note:_T(`Sorted with ${comps} comparisons. log₂(n) levels, each doing O(n) merging work.`,`Sortat cu ${comps} comparații. log₂(n) niveluri, fiecare făcând O(n) muncă de interclasare.`),stat:'done'});return F},
partition(o={}){const a=(o.a||[3,2,1,5,6,4]).slice(0,10),k=Math.max(1,Math.min(a.length,o.k||2)),F=[],t=a.length-k;let lo=0,hi=a.length-1,round=0;
 F.push({rows:[{label:'a',cells:a.slice()}],note:_T(`k-th largest with k = ${k} means index ${t} once sorted ascending. Partition, then keep only the side containing index ${t}.`,`Al k-lea cel mai mare cu k = ${k} înseamnă indexul ${t} după sortarea crescătoare. Partiționezi, apoi păstrezi doar partea care conține indexul ${t}.`),stat:`target index ${t}`});
 while(true){round++;const pi=hi,p=a[pi];let lt=lo,i=lo,gt=hi;while(i<=gt){if(a[i]<p){[a[lt],a[i]]=[a[i],a[lt]];lt++;i++}else if(a[i]>p){[a[gt],a[i]]=[a[i],a[gt]];gt--}else i++}
  const hl={};for(let x=lo;x<=hi;x++)hl[x]=x<lt?'dim':x>gt?'win':'act';
  F.push({rows:[{label:'a',cells:a.slice(),hi:hl,ptr:{[t]:'target'}}],note:_T(`Round ${round}: pivot ${p} (the demo uses the last element; real code picks randomly). Now: smaller | equal to ${p} at ${lt}..${gt} | bigger.`,`Runda ${round}: pivotul ${p} (demo-ul folosește ultimul element; codul real alege aleatoriu). Acum: mai mici | egale cu ${p} la ${lt}..${gt} | mai mari.`),stat:`range ${lo}..${hi}`});
  if(t<lt){hi=lt-1;F.push({rows:[{label:'a',cells:a.slice(),hi:Object.fromEntries(range(a.length,x=>[x,x>=lo&&x<=hi?'':'dim'])),ptr:{[t]:'target'}}],note:_T(`Target index ${t} < ${lt}: continue only on the left part. The right part is never touched again.`,`Indexul țintă ${t} < ${lt}: continui doar pe partea stângă. Partea dreaptă nu mai e atinsă.`),stat:`range ${lo}..${hi}`})}
  else if(t>gt){lo=gt+1;F.push({rows:[{label:'a',cells:a.slice(),hi:Object.fromEntries(range(a.length,x=>[x,x>=lo&&x<=hi?'':'dim'])),ptr:{[t]:'target'}}],note:_T(`Target index ${t} > ${gt}: continue only on the right part.`,`Indexul țintă ${t} > ${gt}: continui doar pe partea dreaptă.`),stat:`range ${lo}..${hi}`})}
  else{F.push({rows:[{label:'a',cells:a.slice(),hi:{[t]:'ok'},ptr:{[t]:'target'}}],note:_T(`Index ${t} is inside the pivot block: the answer is ${p}. Average total work ≈ 2n.`,`Indexul ${t} e în blocul pivotului: răspunsul e ${p}. Munca totală medie ≈ 2n.`),stat:`answer ${p}`});return F}}},
bsearch(o={}){const a=(o.a||[1,3,3,3,5,8,9]).slice().sort((x,y)=>x-y),x=o.x??3,F=[];let lo=0,hi=a.length,steps=0;
 const row=(hl={})=>({label:'a',cells:a,hi:hl,ptr:Object.assign({},lo<a.length?{[lo]:'lo'}:{},hi<a.length?{[hi]:(lo===hi?'lo hi':'hi')}:{})});
 F.push({rows:[row()],note:_T(`lowerBound(${x}): the first index whose value is ≥ ${x}. The answer is in [lo, hi]; hi starts at size (${a.length}).`,`lowerBound(${x}): primul index cu valoarea ≥ ${x}. Răspunsul e în [lo, hi]; hi pornește de la size (${a.length}).`),stat:`lo ${lo} · hi ${hi}`});
 while(lo<hi){const m=lo+((hi-lo)>>1);steps++;const less=a[m]<x;F.push({rows:[row({[m]:'act'})],note:_T(`mid = ${m}, a[mid] = ${a[m]} ${less?'<':'≥'} ${x}: ${less?'mid is too small, so lo = mid + 1':'mid might be the answer, so hi = mid'}.`,`mid = ${m}, a[mid] = ${a[m]} ${less?'<':'≥'} ${x}: ${less?'mid e prea mic, deci lo = mid + 1':'mid poate fi răspunsul, deci hi = mid'}.`),stat:`lo ${lo} · hi ${hi}`});if(less)lo=m+1;else hi=m}
 F.push({rows:[row(lo<a.length?{[lo]:'ok'}:{})],note:_T(lo<a.length&&a[lo]===x?`lo = hi = ${lo}: the first ${x} is at index ${lo}. ${steps} steps for ${a.length} elements.`:`lo = hi = ${lo}: ${x} isn't present; ${lo} is where it would be inserted.`,lo<a.length&&a[lo]===x?`lo = hi = ${lo}: primul ${x} e la indexul ${lo}. ${steps} pași pentru ${a.length} elemente.`:`lo = hi = ${lo}: ${x} nu există; ${lo} e locul unde ar fi inserat.`),stat:`answer ${lo}`});return F},
rotsearch(o={}){const a=o.a||[4,5,6,7,0,1,2],t=o.x??0,F=[];let lo=0,hi=a.length-1;
 const row=(hl={})=>({label:'a',cells:a,hi:hl,ptr:{[lo]:lo===hi?'lo hi':'lo',...(lo!==hi?{[hi]:'hi'}:{})}});
 F.push({rows:[row()],note:_T(`Find ${t} in a rotated sorted array. At each step one half is sorted; only range-check that half.`,`Cauți ${t} într-un array sortat și rotit. La fiecare pas o jumătate e sortată; verifici intervalul doar pe ea.`),stat:''});
 while(lo<=hi){const m=lo+((hi-lo)>>1);if(a[m]===t){F.push({rows:[row({[m]:'ok'})],note:_T(`a[${m}] = ${t}: found.`,`a[${m}] = ${t}: găsit.`),stat:`answer ${m}`});return F}
  const left=a[lo]<=a[m];const sorted=left?Object.fromEntries(range(m-lo+1,k=>[lo+k,'win'])):Object.fromEntries(range(hi-m+1,k=>[m+k,'win']));sorted[m]='act';
  let inside,note;if(left){inside=t>=a[lo]&&t<a[m];note=`a[lo]=${a[lo]} ≤ a[mid]=${a[m]}: the left half is sorted. Is ${t} in [${a[lo]}, ${a[m]})? ${inside?'Yes, go left.':'No, go right.'}`}else{inside=t>a[m]&&t<=a[hi];note=`a[lo]=${a[lo]} > a[mid]=${a[m]}: the right half is sorted. Is ${t} in (${a[m]}, ${a[hi]}]? ${inside?'Yes, go right.':'No, go left.'}`}
  F.push({rows:[row(sorted)],note:_T(note,left?`a[lo]=${a[lo]} ≤ a[mid]=${a[m]}: jumătatea stângă e sortată. E ${t} în [${a[lo]}, ${a[m]})? ${inside?'Da, mergi la stânga.':'Nu, mergi la dreapta.'}`:`a[lo]=${a[lo]} > a[mid]=${a[m]}: jumătatea dreaptă e sortată. E ${t} în (${a[m]}, ${a[hi]}]? ${inside?'Da, mergi la dreapta.':'Nu, mergi la stânga.'}`),stat:`mid ${m}`});
  if(left){if(inside)hi=m-1;else lo=m+1}else{if(inside)lo=m+1;else hi=m-1}
  if(lo>hi)break}
 F.push({rows:[{label:'a',cells:a}],note:_T(`The range is empty: ${t} isn't in the array.`,`Intervalul e gol: ${t} nu e în array.`),stat:'answer −1'});return F},
answer(o={}){const p=o.a||[3,6,7,11],h=o.h||8,F=[];const hours=k=>p.reduce((s,x)=>s+Math.ceil(x/k),0);let lo=1,hi=Math.max(...p);
 const row=(m,okk)=>({label:'speed',cells:range(hi0,i=>i+1),hi:Object.assign(Object.fromEntries(range(hi0,i=>[i,i+1<lo||i+1>hi?'dim':''])),m?{[m-1]:okk?'ok':'copy'}:{})});const hi0=hi;
 F.push({rows:[row(0)],note:_T(`piles [${p.join(', ')}], ${h} hours. Speeds 1..${hi0} are the search space: too slow on the left, fast enough on the right, one boundary in between.`,`grămezi [${p.join(', ')}], ${h} ore. Vitezele 1..${hi0} sunt spațiul de căutare: prea lente la stânga, destul de rapide la dreapta, cu o singură graniță între ele.`),stat:`lo ${lo} · hi ${hi}`});
 while(lo<hi){const m=lo+((hi-lo)>>1),hr=hours(m),ok=hr<=h;F.push({rows:[row(m,ok)],note:_T(`Try speed ${m}: ${p.map(x=>`⌈${x}/${m}⌉`).join(' + ')} = ${hr} hours. ${ok?`≤ ${h}: feasible, so try slower (hi = ${m}).`:`> ${h}: too slow (lo = ${m+1}).`}`,`Încerci viteza ${m}: ${p.map(x=>`⌈${x}/${m}⌉`).join(' + ')} = ${hr} ore. ${ok?`≤ ${h}: fezabil, deci încerci mai încet (hi = ${m}).`:`> ${h}: prea lent (lo = ${m+1}).`}`),stat:`lo ${lo} · hi ${hi}`});if(ok)hi=m;else lo=m+1}
 F.push({rows:[row(lo,true)],note:_T(`lo = hi = ${lo}: the minimum speed that finishes in ${h} hours. Each check was O(n); there were about log₂(${hi0}) of them.`,`lo = hi = ${lo}: viteza minimă care termină în ${h} ore. Fiecare verificare a fost O(n); au fost cam log₂(${hi0}) verificări.`),stat:`answer ${lo}`});return F},
stackq(){const F=[],st=[],q=[];const rows=(hs={},hq={})=>[{label:'stack',cells:st.length?st.slice():[null],hi:hs,ptr:st.length?{[st.length-1]:'top'}:{}},{label:'queue',cells:q.length?q.slice():[null],hi:hq,ptr:q.length?{0:'front'}:{}}];
 F.push({rows:rows(),note:_T('Same three items go into a stack and a queue. Watch which one comes out first.','Aceleași trei elemente intră într-o stivă și într-o coadă. Urmărește care iese primul.'),stat:''});
 for(const x of ['A','B','C']){st.push(x);q.push(x);F.push({rows:rows({[st.length-1]:'act'},{[q.length-1]:'act'}),note:_T(`add ${x}: stack addLast, queue addLast. Both grow at the end.`,`add ${x}: stiva addLast, coada addLast. Amândouă cresc la final.`),stat:''})}
 const s=st.pop(),f=q.shift();F.push({rows:rows({},{}),note:_T(`remove: the stack gives ${s} (last in, first out); the queue gives ${f} (first in, first out).`,`remove: stiva dă ${s} (last in, first out); coada dă ${f} (first in, first out).`),stat:`stack → ${s} · queue → ${f}`});
 const s2=st.pop(),f2=q.shift();F.push({rows:rows({},{}),note:_T(`again: stack → ${s2}, queue → ${f2}. In Kotlin both are an ArrayDeque, used from different ends.`,`din nou: stiva → ${s2}, coada → ${f2}. În Kotlin amândouă sunt un ArrayDeque, folosit de la capete diferite.`),stat:`stack → ${s},${s2} · queue → ${f},${f2}`});return F},
brackets(o={}){const s=o.w||'{[()()]}',F=[],st=[];const M={')':'(',']':'[','}':'{'};
 const rows=(i,cls)=>[{label:'s',cells:s.split(''),hi:i>=0?{[i]:cls}:{}},{label:'stack',cells:st.length?st.slice():[null],ptr:st.length?{[st.length-1]:'top'}:{}}];
 F.push({rows:rows(-1),note:_T(`Is "${s}" valid? Openers go on the stack; each closer must match the top.`,`E \"${s}\" valid? Deschiderile merg pe stivă; fiecare închidere trebuie să se potrivească cu vârful.`),stat:''});
 for(let i=0;i<s.length;i++){const c=s[i];
  if('([{'.includes(c)){st.push(c);F.push({rows:rows(i,'act'),note:_T(`'${c}' opens: push it.`,`'${c}' deschide: push.`),stat:`depth ${st.length}`});continue}
  if(!st.length){F.push({rows:rows(i,'copy'),note:_T(`'${c}' closes, but the stack is empty: nothing to close. Invalid.`,`'${c}' închide, dar stiva e goală: nimic de închis. Invalid.`),stat:'answer: false'});return F}
  const top=st[st.length-1];if(top!==M[c]){F.push({rows:rows(i,'copy'),note:_T(`'${c}' closes, but the top is '${top}': wrong kind. Invalid.`,`'${c}' închide, dar vârful e '${top}': tip greșit. Invalid.`),stat:'answer: false'});return F}
  st.pop();F.push({rows:rows(i,'ok'),note:_T(`'${c}' matches '${top}' on top: pop.`,`'${c}' se potrivește cu '${top}' de pe vârf: pop.`),stat:`depth ${st.length}`})}
 F.push({rows:rows(-1),note:_T(st.length?`End of string with ${st.length} opener(s) still waiting. Invalid.`:'End of string and the stack is empty: valid. O(n) time, O(n) space.',st.length?`Finalul string-ului, cu ${st.length} deschidere/deschideri încă în așteptare. Invalid.`:'Finalul string-ului și stiva e goală: valid. Timp O(n), spațiu O(n).'),stat:st.length?'answer: false':'answer: true'});return F},
minstack(){const ops=[['push',5],['push',3],['push',7],['push',3],['getMin'],['pop'],['getMin'],['pop'],['pop'],['getMin']],F=[],v=[],m=[],out=[];
 const rows=(h={})=>[{label:'values',cells:v.length?v.slice():[null],hi:h,ptr:v.length?{[v.length-1]:'top'}:{}},{label:'mins',cells:m.length?m.slice():[null],hi:h}];
 F.push({rows:rows(),note:_T('Two stacks side by side: each mins entry is the minimum of everything at or below it.','Două stive alăturate: fiecare intrare din mins e minimul a tot ce e la nivelul ei sau dedesubt.'),stat:''});
 for(const [op,x] of ops){if(op==='push'){v.push(x);m.push(m.length?Math.min(x,m[m.length-1]):x);F.push({rows:rows({[v.length-1]:'act'}),note:_T(`push ${x}: mins gets min(${x}, ${m.length>1?m[m.length-2]:'none'}) = ${m[m.length-1]}.`,`push ${x}: mins primește min(${x}, ${m.length>1?m[m.length-2]:'nimic'}) = ${m[m.length-1]}.`),stat:`outputs: ${out.join(', ')||'—'}`})}
  else if(op==='pop'){const a=v.pop();m.pop();F.push({rows:rows(),note:_T(`pop: remove ${a} and its mins entry together. The previous minimum is back on top, for free.`,`pop: scoți ${a} împreună cu intrarea lui din mins. Minimul anterior revine sus, gratis.`),stat:`outputs: ${out.join(', ')||'—'}`})}
  else{out.push(m[m.length-1]);F.push({rows:rows({[m.length-1]:'ok'}),note:_T(`getMin = top of mins = ${m[m.length-1]}. O(1), no scan.`,`getMin = vârful lui mins = ${m[m.length-1]}. O(1), fără scanare.`),stat:`outputs: ${out.join(', ')}`})}}
 return F},
queue2(){const F=[],inb=[],outb=[],res=[];const rows=(hi={},ho={})=>[{label:'inbox',cells:inb.length?inb.slice():[null],hi,ptr:inb.length?{[inb.length-1]:'top'}:{}},{label:'outbox',cells:outb.length?outb.slice():[null],hi:ho,ptr:outb.length?{[outb.length-1]:'top'}:{}}];
 let moves=0;const push=x=>{inb.push(x);F.push({rows:rows({[inb.length-1]:'act'}),note:_T(`push ${x}: onto the inbox.`,`push ${x}: în inbox.`),stat:`popped: ${res.join(', ')||'—'} · moves ${moves}`})};
 const pop=()=>{if(!outb.length){while(inb.length){outb.push(inb.pop());moves++}F.push({rows:rows({},Object.fromEntries(outb.map((_,i)=>[i,'copy']))),note:_T('pop: the outbox is empty, so pour the whole inbox into it. That reverses the order: the oldest is now on top.','pop: outbox e goală, deci torni tot inbox-ul în ea. Asta inversează ordinea: cel mai vechi e acum sus.'),stat:`popped: ${res.join(', ')||'—'} · moves ${moves}`})}
  res.push(outb.pop());F.push({rows:rows(),note:_T(`pop → ${res[res.length-1]} from the outbox top.`,`pop → ${res[res.length-1]} de pe vârful outbox-ului.`),stat:`popped: ${res.join(', ')} · moves ${moves}`})};
 F.push({rows:rows(),note:_T('A FIFO queue built from two stacks.','O coadă FIFO construită din două stive.'),stat:''});push(1);push(2);push(3);pop();push(4);pop();pop();pop();
 F.push({rows:rows(),note:_T(`Order out: ${res.join(', ')}: FIFO. 4 elements, ${moves} moves in total: each element moves at most once, so O(1) amortized.`,`Ordinea de ieșire: ${res.join(', ')}: FIFO. 4 elemente, ${moves} mutări în total: fiecare element se mută cel mult o dată, deci O(1) amortizat.`),stat:`popped: ${res.join(', ')} · moves ${moves}`});return F},
monostack(o={}){const t=o.a||[73,74,75,71,69,72,76,73],F=[],st=[],res=t.map(()=>0);
 const rows=(i,h={})=>[{label:'t',cells:t,hi:Object.assign(i>=0?{[i]:'act'}:{},h),ptr:Object.fromEntries(st.map(j=>[j,'w']))},{label:'answer',cells:res.slice(),hi:{}}];
 F.push({rows:rows(-1),note:_T('Walk left to right. The stack holds indices still waiting for a warmer day (marked w).','Mergi de la stânga la dreapta. Stiva ține indicii care încă așteaptă o zi mai caldă (marcați cu w).'),stat:'stack: empty'});
 for(let i=0;i<t.length;i++){while(st.length&&t[st[st.length-1]]<t[i]){const j=st.pop();res[j]=i-j;F.push({rows:rows(i,{[j]:'ok'}),note:_T(`${t[i]} > ${t[j]} (day ${j}): day ${j} finally gets its answer: ${i} − ${j} = ${i-j}. Pop it.`,`${t[i]} > ${t[j]} (ziua ${j}): ziua ${j} își primește în sfârșit răspunsul: ${i} − ${j} = ${i-j}. O scoți.`),stat:`stack: ${st.map(k=>t[k]).join(' > ')||'empty'}`})}
  st.push(i);F.push({rows:rows(i),note:_T(`Push day ${i} (${t[i]}). It waits until something warmer arrives.`,`Pui ziua ${i} (${t[i]}). Așteaptă până vine ceva mai cald.`),stat:`stack: ${st.map(k=>t[k]).join(' > ')}`})}
 F.push({rows:rows(-1,Object.fromEntries(st.map(j=>[j,'dim']))),note:_T(`Done. Days left on the stack never got warmer: answer 0. Every index was pushed once and popped at most once: O(n).`,`Gata. Zilele rămase pe stivă n-au mai avut una mai caldă: răspuns 0. Fiecare index a fost pus o dată și scos cel mult o dată: O(n).`),stat:'O(n) total'});return F},
llinsert(o={}){const F=[];let val=[10,20,30],nxt=[1,2,null];
 const rows=(hv={},hn={},ptr={})=>[{label:'value',cells:val.slice(),hi:hv,ptr},{label:'next',cells:nxt.map(x=>x==null?'∅':x),hi:hn}];
 F.push({rows:rows({0:'act'},{},{0:'head'}),note:_T('Nodes live anywhere in memory. "next" holds the slot of the following node: 10 → 20 → 30 → ∅ (null).','Nodurile stau oriunde în memorie. „next” ține locul nodului următor: 10 → 20 → 30 → ∅ (null).'),stat:'list: 10 → 20 → 30'});
 val.push(15);nxt.push(null);F.push({rows:rows({3:'act'},{},{0:'head',3:'new'}),note:_T('insert 15 after 10: allocate a node anywhere (slot 3). Nothing else moves.','Inserezi 15 după 10: aloci un nod oriunde (locul 3). Nimic altceva nu se mută.'),stat:'O(1) allocation'});
 nxt[3]=nxt[0];F.push({rows:rows({3:'act'},{3:'act'},{0:'head',3:'new'}),note:_T('Step 1: new.next = a.next (slot 1). Do this first, or the rest of the list is lost.','Pasul 1: new.next = a.next (locul 1). Fă asta primul, altfel restul listei se pierde.'),stat:'1 assignment'});
 nxt[0]=3;F.push({rows:rows({0:'ok',3:'ok'},{0:'ok'},{0:'head',3:'new'}),note:_T('Step 2: a.next = new. List: 10 → 15 → 20 → 30. Two assignments total: O(1).','Pasul 2: a.next = new. Lista: 10 → 15 → 20 → 30. Două atribuiri în total: O(1).'),stat:'list: 10 → 15 → 20 → 30'});
 nxt[3]=nxt[1];F.push({rows:rows({1:'dim'},{3:'act'},{0:'head',3:'prev'}),note:_T('delete 20, holding its predecessor 15: prev.next = prev.next.next. Node 20 is now unreachable; the GC frees it.','Ștergi 20, ținând predecesorul 15: prev.next = prev.next.next. Nodul 20 nu mai e accesibil; GC-ul îl eliberează.'),stat:'list: 10 → 15 → 30'});
 F.push({rows:rows({0:'act'},{},{0:'head'}),note:_T('Deleting the head (10) would need a special case: head itself changes. With a dummy node before it, it\'s just prev.next = prev.next.next again.','Ștergerea capului (10) ar cere un caz special: se schimbă chiar head. Cu un nod dummy înainte, e tot prev.next = prev.next.next.'),stat:'use a dummy head'});
 F.push({rows:rows({0:'act',3:'act',2:'act'},{},{0:'head'}),note:_T('Finding the 3rd element: follow next from the head, one hop at a time: O(k). That\'s the price of cheap inserts.','Găsirea elementului 3: urmezi next de la cap, câte un salt: O(k). Ăsta e prețul inserărilor ieftine.'),stat:'access O(k) · insert/delete O(1)'});return F},
llrev(o={}){const v=o.a||[1,2,3,4,5],n=v.length,F=[];let nxt=v.map((_,i)=>i+1<n?i+1:null),prev=null,cur=n?0:null;
 const rows=(hl={},hn={})=>{const p={};const put=(i,l)=>{if(i!=null)p[i]=p[i]?p[i]+' '+l:l};put(prev,'prev');put(cur,'cur');return [{label:'value',cells:v,hi:hl,ptr:p},{label:'next',cells:nxt.map(x=>x==null?'∅':x),hi:hn}]};
 F.push({rows:rows(),note:_T(`next shows the slot each node points to. prev = null, cur = head.`,`next arată locul spre care indică fiecare nod. prev = null, cur = head.`),stat:'reversed 0'});let k=0;
 while(cur!=null){const save=nxt[cur];F.push({rows:rows({[cur]:'act'},{[cur]:'act'}),note:_T(`Save next = ${save==null?'null':'slot '+save}. Now cur.next can be changed safely.`,`Salvezi next = ${save==null?'null':'locul '+save}. Acum cur.next poate fi schimbat în siguranță.`),stat:`reversed ${k}`});
  nxt=nxt.slice();nxt[cur]=prev;F.push({rows:rows({[cur]:'ok'},{[cur]:'ok'}),note:_T(`cur.next = prev (${prev==null?'null':'slot '+prev}). Node ${v[cur]} now points backwards.`,`cur.next = prev (${prev==null?'null':'locul '+prev}). Nodul ${v[cur]} indică acum înapoi.`),stat:`reversed ${k+1}`});
  prev=cur;cur=save;k++;F.push({rows:rows(Object.fromEntries(range(n,i=>[i,i===prev?'ok':''])),{}),note:_T(cur==null?'cur is null: done.':`prev = that node, cur = slot ${cur}. Everything behind prev is reversed.`,cur==null?'cur e null: gata.':`prev = acel nod, cur = locul ${cur}. Tot ce e în spatele lui prev e inversat.`),stat:`reversed ${k}`})}
 F.push({rows:rows(Object.fromEntries(range(n,i=>[i,'ok'])),{}),note:_T(`Return prev: the new head is ${n?v[prev]:'null'}. List: ${n?(()=>{const out=[];let c=prev;while(c!=null){out.push(v[c]);c=nxt[c]}return out.join(' → ')})():'empty'}. O(n) time, O(1) space.`,`Returnezi prev: noul cap e ${n?v[prev]:'null'}. Lista: ${n?(()=>{const out=[];let c=prev;while(c!=null){out.push(v[c]);c=nxt[c]}return out.join(' → ')})():'goală'}. Timp O(n), spațiu O(1).`),stat:'done'});return F},
floyd(o={}){const v=o.a||[3,2,0,-4,5,7],n=v.length,pos=o.p??2,F=[];const nx=i=>i+1<n?i+1:(pos>=0&&pos<n?pos:null);
 const cyc=Object.fromEntries(range(n,i=>[i,pos>=0&&i>=pos?'win':'']));
 const row=(p,extra={})=>({label:'node',cells:v,hi:Object.assign({},cyc,extra),ptr:p});const P=(m)=>{const p={};for(const [i,l] of m)if(i!=null)p[i]=p[i]?p[i]+' '+l:l;return p};
 F.push({rows:[row(P([[0,'S'],[0,'F']]))],note:_T(pos>=0?`The tail (${v[n-1]}) links back to index ${pos}: the shaded nodes form the cycle. S moves 1, F moves 2.`:'No cycle here. S moves 1, F moves 2.',pos>=0?`Coada (${v[n-1]}) se leagă înapoi la indexul ${pos}: nodurile umbrite formează ciclul. S avansează 1, F avansează 2.`:'Niciun ciclu aici. S avansează 1, F avansează 2.'),stat:'phase 1'});
 let s=0,f=0,step=0,meet=null;
 while(true){if(f==null||nx(f)==null){F.push({rows:[row(P([[s,'S']]))],note:_T('F fell off the end: no cycle. Return null.','F a ieșit din listă: niciun ciclu. Returnezi null.'),stat:`steps ${step}`});return F}
  s=nx(s);f=nx(nx(f));step++;F.push({rows:[row(P([[s,'S'],[f,'F']]))],note:_T(s===f?`They meet at index ${s} (value ${v[s]}). There is a cycle.`:`Step ${step}: S at ${s}, F at ${f}.${pos>=0&&s>=pos?' Both inside the cycle now: the gap shrinks by 1 each step.':''}`,s===f?`Se întâlnesc la indexul ${s} (valoarea ${v[s]}). Există un ciclu.`:`Pasul ${step}: S la ${s}, F la ${f}.${pos>=0&&s>=pos?' Amândoi sunt acum în ciclu: distanța scade cu 1 la fiecare pas.':''}`),stat:`steps ${step}`});
  if(s===f){meet=s;break}if(step>4*n)break}
 let a=0,b=meet;F.push({rows:[row(P([[a,'A'],[b,'B']]))],note:_T('Phase 2: A starts at the head, B at the meeting point. Both move 1 step at a time.','Faza 2: A pornește de la cap, B de la punctul de întâlnire. Amândoi avansează câte 1 pas.'),stat:'phase 2'});
 while(a!==b){a=nx(a);b=nx(b);F.push({rows:[row(P([[a,'A'],[b,'B']]),a===b?{[a]:'ok'}:{})],note:_T(a===b?`They meet at index ${a} (value ${v[a]}): the start of the cycle.`:`A at ${a}, B at ${b}.`,a===b?`Se întâlnesc la indexul ${a} (valoarea ${v[a]}): începutul ciclului.`:`A la ${a}, B la ${b}.`),stat:'phase 2'})}
 if(meet===0)F.push({rows:[row(P([[0,'A B']]),{0:'ok'})],note:_T('They met at the head, so the head is where the cycle starts.','S-au întâlnit la cap, deci ciclul începe chiar la cap.'),stat:'phase 2'});
 return F},
llmerge(o={}){const A=(o.a||[1,3,5,7]).slice().sort((x,y)=>x-y),Bv=(o.b||[2,3,6]).slice().sort((x,y)=>x-y),F=[],res=[];let i=0,j=0;
 const rows=(hl={})=>[{label:'a',cells:A.length?A:[null],hi:Object.fromEntries(A.map((_,k)=>[k,k<i?'dim':k===i&&hl.a?'act':''])),ptr:i<A.length?{[i]:'a'}:{}},{label:'b',cells:Bv.length?Bv:[null],hi:Object.fromEntries(Bv.map((_,k)=>[k,k<j?'dim':k===j&&hl.b?'act':''])),ptr:j<Bv.length?{[j]:'b'}:{}},{label:'out',cells:res.length?res.slice():[null],hi:hl.o?{[res.length-1]:'ok'}:{}}];
 F.push({rows:rows(),note:_T('Dummy node → out. Compare the heads of a and b each step.','Nod dummy → out. La fiecare pas compari capetele lui a și b.'),stat:'merged 0'});
 while(i<A.length&&j<Bv.length){const takeA=A[i]<=Bv[j];F.push({rows:rows(takeA?{a:1}:{b:1}),note:_T(`${A[i]} vs ${Bv[j]}: take ${takeA?A[i]+' from a':Bv[j]+' from b'}${A[i]===Bv[j]?' (<= keeps a first: stable)':''}.`,`${A[i]} vs ${Bv[j]}: iei ${takeA?A[i]+' din a':Bv[j]+' din b'}${A[i]===Bv[j]?' (<= îl ține pe a primul: stabil)':''}.`),stat:`merged ${res.length}`});
  if(takeA)res.push(A[i++]);else res.push(Bv[j++]);F.push({rows:rows({o:1}),note:_T(`tail.next = that node; tail moves on.`,`tail.next = acel nod; tail avansează.`),stat:`merged ${res.length}`})}
 const rest=i<A.length?A.slice(i):Bv.slice(j);res.push(...rest);i=A.length;j=Bv.length;
 F.push({rows:rows({o:1}),note:_T(rest.length?`One list is empty: attach the rest (${rest.join(', ')}) in one step. Done: O(n + m), no new nodes.`:'Both empty. Done.',rest.length?`O listă e goală: atașezi restul (${rest.join(', ')}) dintr-un pas. Gata: O(n + m), fără noduri noi.`:'Amândouă goale. Gata.'),stat:`merged ${res.length}`});return F},
lru(o={}){const cap=2,ops=[['put',1,1],['put',2,2],['get',1],['put',3,3],['get',2],['put',4,4],['get',1],['get',3],['get',4]],F=[],order=[],val={},got=[];
 const rows=(hi={})=>[{label:'MRU→LRU',cells:order.length?order.map(k=>k+':'+val[k]):[null],hi}];
 F.push({rows:rows(),note:_T(`Capacity ${cap}. The list keeps keys by recency, most recent first. The map (not drawn) jumps to any key's node.`,`Capacitate ${cap}. Lista ține cheile după recență, cea mai recentă prima. Map-ul (nedesenat) sare la nodul oricărei chei.`),stat:'gets: —'});
 for(const [op,k,v] of ops){if(op==='put'){const had=order.indexOf(k);if(had>=0)order.splice(had,1);let ev=null;if(had<0&&order.length===cap){ev=order.pop();delete val[ev]}val[k]=v;order.unshift(k);
   F.push({rows:rows({0:'act'}),note:_T(`put(${k}, ${v}): ${had>=0?'update and move to front.':ev!=null?`full, so evict the least recent key ${ev} (the back), then insert at the front.`:'insert at the front.'}`,`put(${k}, ${v}): ${had>=0?'actualizezi și muți în față.':ev!=null?`plin, deci elimini cheia cea mai veche, ${ev} (din spate), apoi inserezi în față.`:'inserezi în față.'}`),stat:`gets: ${got.join(', ')||'—'}`})}
  else{const at=order.indexOf(k);let r=-1;if(at>=0){r=val[k];order.splice(at,1);order.unshift(k)}got.push(r);
   F.push({rows:rows(at>=0?{0:'ok'}:{}),note:_T(at>=0?`get(${k}) = ${r}: found, so move it to the front. A read counts as a use.`:`get(${k}) = −1: not in the cache.`,at>=0?`get(${k}) = ${r}: găsită, deci o muți în față. O citire contează ca folosire.`:`get(${k}) = −1: nu e în cache.`),stat:`gets: ${got.join(', ')}`})}}
 F.push({rows:rows(),note:_T('Every step touched one map entry and a couple of list links: O(1) per operation.','Fiecare pas a atins o intrare din map și câteva legături din listă: O(1) pe operație.'),stat:`gets: ${got.join(', ')}`});return F},
hashtable(o={}){const keys=o.a||[12,7,21,5,18,30],F=[],LF=0.75;let m=4,B=range(m,()=>[]),size=0;
 const rows=(hi={})=>B.map((c,i)=>({label:'b'+i,cells:c.length?c.slice():[null],hi:hi[i]||{}}));
 F.push({rows:rows(),note:_T(`An empty table with ${m} buckets. Bucket index = key mod ${m} here (Java mixes the bits of hashCode first, then masks).`,`Un tabel gol cu ${m} bucket-uri. Aici indexul de bucket = cheia mod ${m} (Java amestecă întâi biții lui hashCode, apoi aplică o mască).`),stat:`size 0 · capacity ${m} · resize above ${m*LF}`});
 for(const k of keys){const b=((k%m)+m)%m,col=B[b].length>0;B[b].push(k);size++;
  F.push({rows:rows({[b]:{[B[b].length-1]:col?'copy':'act'}}),note:_T(col?`put(${k}): ${k} mod ${m} = ${b}. Bucket ${b} is taken: collision. Chain it after ${B[b].slice(0,-1).join(', ')}.`:`put(${k}): ${k} mod ${m} = ${b}. Empty bucket, store it.`,col?`put(${k}): ${k} mod ${m} = ${b}. Bucket-ul ${b} e ocupat: coliziune. O legi în lanț după ${B[b].slice(0,-1).join(', ')}.`:`put(${k}): ${k} mod ${m} = ${b}. Bucket gol, o stochezi.`),stat:`size ${size} · capacity ${m} · load ${(size/m).toFixed(2)}`});
  if(size>m*LF){const old=B.flat();m*=2;B=range(m,()=>[]);for(const x of old)B[((x%m)+m)%m].push(x);
   F.push({rows:rows(Object.fromEntries(B.map((c,i)=>[i,Object.fromEntries(c.map((_,j)=>[j,'win']))]))),note:_T(`Load ${size}/${m/2} is above ${LF}: double to ${m} buckets and rehash all ${size} keys. The rare O(n) step; amortized it's O(1) per put.`,`Încărcarea ${size}/${m/2} trece de ${LF}: dublezi la ${m} bucket-uri și faci rehash la toate cele ${size} chei. Pasul rar O(n); amortizat e O(1) pe put.`),stat:`size ${size} · capacity ${m} · load ${(size/m).toFixed(2)}`})}}
 const q=keys[Math.min(3,keys.length-1)],qb=((q%m)+m)%m,pos=B[qb].indexOf(q);
 F.push({rows:rows({[qb]:Object.fromEntries(B[qb].map((_,j)=>[j,j===pos?'ok':j<pos?'act':'']))}),note:_T(`get(${q}): go straight to bucket ${q} mod ${m} = ${qb}, then compare with equals along the chain: ${pos+1} comparison${pos?'s':''}. Not a scan of all ${size} keys.`,`get(${q}): mergi direct la bucket-ul ${q} mod ${m} = ${qb}, apoi compari cu equals de-a lungul lanțului: ${pos+1} ${pos?'comparații':'comparație'}. Nu o scanare a tuturor celor ${size} chei.`),stat:'lookup · O(1) average'});
 const miss=q+m,mb=((miss%m)+m)%m;
 F.push({rows:rows({[mb]:Object.fromEntries(B[mb].map((_,j)=>[j,'dim']))}),note:_T(`get(${miss}): bucket ${mb}. ${B[mb].length?`Compare with ${B[mb].join(', ')}: no match, so null.`:'Empty bucket: null immediately.'} The cost is the chain length, which a good hash keeps tiny.`,`get(${miss}): bucket-ul ${mb}. ${B[mb].length?`Compari cu ${B[mb].join(', ')}: nicio potrivire, deci null.`:'Bucket gol: null imediat.'} Costul e lungimea lanțului, pe care un hash bun o ține mică.`),stat:'miss · still O(1) average'});
 return F},
freq(o={}){const s=o.w1||'anagram',t=o.w2||'nagaram',F=[];const letters=[...new Set((s+t).split(''))].sort(),cnt=letters.map(()=>0);
 const rows=(hi={},w=null,wi=-1)=>[{label:'char',cells:letters},{label:'count',cells:cnt.slice(),hi}].concat(w?[{label:w===s?'s':'t',cells:w.split(''),hi:{[wi]:'act'}}]:[]);
 F.push({rows:rows(),note:_T(`Is "${t}" an anagram of "${s}"? One counter, two directions: +1 for each char of s, −1 for each char of t.`,`E \"${t}\" o anagramă a lui \"${s}\"? Un singur contor, două direcții: +1 pentru fiecare caracter din s, −1 pentru fiecare din t.`),stat:'counts start at 0'});
 if(s.length!==t.length)F.push({rows:rows(),note:_T(`Lengths differ (${s.length} vs ${t.length}): not anagrams. Check this first, it's free.`,`Lungimile diferă (${s.length} vs ${t.length}): nu sunt anagrame. Verifică asta prima dată, e gratis.`),stat:'answer: no'});
 else{for(let i=0;i<s.length;i++){const k=letters.indexOf(s[i]);cnt[k]++;F.push({rows:rows({[k]:'act'},s,i),note:_T(`s[${i}] = '${s[i]}': count['${s[i]}'] → ${cnt[k]}`,`s[${i}] = '${s[i]}': count['${s[i]}'] → ${cnt[k]}`),stat:'counting s'})}
  for(let i=0;i<t.length;i++){const k=letters.indexOf(t[i]);cnt[k]--;F.push({rows:rows({[k]:cnt[k]<0?'copy':'act'},t,i),note:_T(`t[${i}] = '${t[i]}': count['${t[i]}'] → ${cnt[k]}${cnt[k]<0?`. Negative: t has more '${t[i]}' than s.`:''}`,`t[${i}] = '${t[i]}': count['${t[i]}'] → ${cnt[k]}${cnt[k]<0?`. Negativ: t are mai mulți '${t[i]}' decât s.`:''}`),stat:'uncounting t'})}
  const ok=cnt.every(x=>x===0);F.push({rows:[{label:'char',cells:letters},{label:'count',cells:cnt.slice(),hi:Object.fromEntries(cnt.map((x,i)=>[i,x===0?'ok':'copy']))}],note:_T(ok?'Every count is 0: anagrams. O(n) time, O(alphabet) space.':'Some count is not 0: not anagrams.',ok?'Fiecare numărătoare e 0: anagrame. Timp O(n), spațiu O(alfabet).':'O numărătoare nu e 0: nu sunt anagrame.'),stat:ok?'answer: yes':'answer: no'})}
 return F},
consec(o={}){const a=o.a||[100,4,200,1,3,2],F=[],set=[...new Set(a)];let best=0,walks=0;
 const has=x=>set.includes(x);
 F.push({rows:[{label:'a',cells:a},{label:'set',cells:set}],note:_T('Put everything in a HashSet: O(n). Now "is x here?" is O(1).','Pui totul într-un HashSet: O(n). Acum „e x aici?” e O(1).'),stat:'best 0'});
 for(let i=0;i<set.length;i++){const x=set[i];
  if(has(x-1)){F.push({rows:[{label:'set',cells:set,hi:{[i]:'dim',[set.indexOf(x-1)]:'win'}}],note:_T(`${x}: ${x-1} is in the set, so ${x} is inside someone else's run. Skip it.`,`${x}: ${x-1} e în set, deci ${x} e în interiorul secvenței altcuiva. Îl sari.`),stat:`best ${best} · walk steps ${walks}`});continue}
  let len=1,hi={[i]:'act'};while(has(x+len)){hi[set.indexOf(x+len)]='act';len++;walks++}
  best=Math.max(best,len);F.push({rows:[{label:'set',cells:set,hi}],note:_T(`${x}: ${x-1} is missing, so ${x} starts a run. Walk up: ${range(len,k=>x+k).join(', ')}. Length ${len}.`,`${x}: ${x-1} lipsește, deci ${x} începe o secvență. Urci: ${range(len,k=>x+k).join(', ')}. Lungime ${len}.`),stat:`best ${best} · walk steps ${walks}`})}
 F.push({rows:[{label:'set',cells:set}],note:_T(`Answer ${best}. Walk steps total ${walks} < n: each element is walked at most once, so O(n) despite the loop inside a loop.`,`Răspuns ${best}. Pașii de parcurgere însumează ${walks} < n: fiecare element e parcurs cel mult o dată, deci O(n), deși e o buclă într-o buclă.`),stat:`best ${best}`});return F},
concat(o={}){const n=Math.max(2,Math.min(12,o.n||8)),F=[];let s=[],work=0;
 F.push({rows:[{label:'s',cells:[null]}],note:_T(`Build a string of ${n} chars with s += c. Strings are immutable, so each += makes a new string.`,`Construiești un string de ${n} caractere cu s += c. String-urile sunt imutabile, deci fiecare += face un string nou.`),stat:'copies 0'});
 for(let i=0;i<n;i++){const c=String.fromCharCode(97+i%26);work+=s.length+1;s=s.concat([c]);
  F.push({rows:[{label:'s',cells:s.slice(),hi:Object.fromEntries(s.map((_,j)=>[j,j===s.length-1?'act':'copy']))}],note:_T(`s += '${c}': allocate ${s.length} chars and copy ${s.length-1} old ones.`,`s += '${c}': aloci ${s.length} caractere și copiezi ${s.length-1} vechi.`),stat:`chars copied ${work} · ≈ n²/2 = ${Math.round(s.length*s.length/2)}`})}
 const sb=n+(()=>{let c=1,t=0;while(c<n){t+=c;c*=2}return t})();
 F.push({rows:[{label:'s',cells:s.slice(),hi:Object.fromEntries(s.map((_,j)=>[j,'ok']))}],note:_T(`Total ${work} char copies for ${n} chars: O(n²). A StringBuilder doubles its buffer instead: about ${sb} writes here, O(n) in total.`,`În total ${work} copieri de caractere pentru ${n} caractere: O(n²). Un StringBuilder își dublează buffer-ul: cam ${sb} scrieri aici, O(n) în total.`),stat:`+= ${work} · StringBuilder ≈ ${sb}`});return F},
rolling(o={}){const text=o.d1||'31415926535',pat=o.d2||'592',m=pat.length,F=[],B=10;let h=0,ph=+pat,pw=Math.pow(B,m-1);
 const row=(l,cls)=>({label:'text',cells:text.split(''),hi:Object.fromEntries(range(m,k=>[l+k,cls]))});
 if(m>text.length){F.push({rows:[{label:'text',cells:text.split('')}],note:_T('The pattern is longer than the text: no match.','Pattern-ul e mai lung decât textul: nicio potrivire.'),stat:''});return F}
 for(let k=0;k<m;k++)h=h*B+(+text[k]);
 F.push({rows:[row(0,'win'),{label:'pattern',cells:pat.split('')}],note:_T(`Base 10 makes the "hash" readable: window ${text.slice(0,m)} has hash ${h}. Pattern hash ${ph}. Real code uses a big base and a mod.`,`Baza 10 face „hash-ul” lizibil: fereastra ${text.slice(0,m)} are hash-ul ${h}. Hash-ul pattern-ului: ${ph}. Codul real folosește o bază mare și un mod.`),stat:`window hash ${h}`});
 for(let l=0;l+m<=text.length;l++){if(l>0){const out=+text[l-1],inn=+text[l+m-1];const nh=(h-out*pw)*B+inn;F.push({rows:[row(l,'win'),{label:'pattern',cells:pat.split('')}],note:_T(`Slide: (${h} − ${out}·${pw}) · 10 + ${inn} = ${nh}. O(1), no matter how long the window is.`,`Glisezi: (${h} − ${out}·${pw}) · 10 + ${inn} = ${nh}. O(1), oricât de lungă ar fi fereastra.`),stat:`window hash ${nh}`});h=nh}
  if(h===ph){F.push({rows:[row(l,'ok'),{label:'pattern',cells:pat.split(''),hi:Object.fromEntries(range(m,k=>[k,'ok']))}],note:_T(`Hash ${h} = pattern hash. Now compare the characters (with a real mod, different strings can share a hash). They match: found at index ${l}.`,`Hash-ul ${h} = hash-ul pattern-ului. Acum compari caracterele (cu un mod real, string-uri diferite pot avea același hash). Se potrivesc: găsit la indexul ${l}.`),stat:`match at ${l}`});return F}}
 F.push({rows:[{label:'text',cells:text.split('')}],note:_T('No window matched. n − m + 1 O(1) updates: O(n + m) expected.','Nicio fereastră nu s-a potrivit. n − m + 1 actualizări O(1): O(n + m) în medie.'),stat:'no match'});return F},
method(o={}){const a=o.a||[3,8,11,4,7,2],T=o.t??9,F=[];const row=(hi,ptr)=>({label:'a',cells:a,hi,ptr});const all=i=>Object.fromEntries(a.map((_,j)=>[j,j===i?'act':'win']));
 F.push({rows:[row({})],note:_T(`Clarify: unsorted? Duplicates? Exactly one answer? Return indices or values? Here: indices of a pair summing to ${T}.`,`Clarifică: e nesortat? Duplicate? Exact un răspuns? Returnezi indici sau valori? Aici: indicii unei perechi cu suma ${T}.`),stat:'step 1 · clarify'});
 F.push({rows:[row({})],note:_T(`Example: [${a.join(', ')}], target ${T}. Pick an example where the answer is not the first pair, so a lazy algorithm can't pass by luck.`,`Exemplu: [${a.join(', ')}], ținta ${T}. Alege un exemplu în care răspunsul nu e prima pereche, ca un algoritm leneș să nu treacă din noroc.`),stat:'step 2 · example'});
 F.push({rows:[row(all(0),{0:'i'})],note:_T('Brute force: try every pair i < j. Say "O(n²) time, O(1) space" and move on. Do not code it.','Brute force: încearcă fiecare pereche i < j. Spune „timp O(n²), spațiu O(1)” și treci mai departe. Nu-l scrie.'),stat:'step 3 · brute force · O(n²)'});
 const mid=Math.min(3,a.length-1);
 F.push({rows:[row(all(mid),{[mid]:'i'})],note:_T(`Bottleneck: for each a[i], the inner loop searches for ${T} − a[i]. Repeated searching is what a hash map removes.`,`Bottleneck: pentru fiecare a[i], bucla interioară caută ${T} − a[i]. Căutarea repetată e exact ce elimină un hash map.`),stat:'step 4 · optimize'});
 const seen=[],at=[];let found=null;
 for(let i=0;i<a.length;i++){const need=T-a[i],k=seen.indexOf(need);
  if(k>=0){found=[at[k],i];F.push({rows:[row({[i]:'ok',[at[k]]:'ok'},{[i]:'i'}),{label:'map',cells:seen.slice(),hi:{[k]:'ok'}}],note:_T(`Need ${need}. It's in the map at index ${at[k]}, so return [${at[k]}, ${i}].`,`Ai nevoie de ${need}. E în map la indexul ${at[k]}, deci returnezi [${at[k]}, ${i}].`),stat:'one pass · O(n) time · O(n) space'});break}
  F.push({rows:[row({[i]:'act'},{[i]:'i'}),{label:'map',cells:seen.concat([a[i]]),hi:{[seen.length]:'act'}}],note:_T(`Need ${need}: not seen yet. Store ${a[i]} → ${i} in the map.`,`Ai nevoie de ${need}: nu l-ai văzut încă. Salvezi ${a[i]} → ${i} în map.`),stat:'walk through · one pass'});seen.push(a[i]);at.push(i)}
 if(!found)F.push({rows:[row({}),{label:'map',cells:seen.slice()}]},),F[F.length-1].note=`No pair sums to ${T}. Still one pass: O(n) time, O(n) space. Ask the interviewer what to return in this case.`,F[F.length-1].stat='no answer';
 F.push({rows:[row(found?{[found[0]]:'ok',[found[1]]:'ok'}:{})],note:_T('O(n) matches the best conceivable runtime, so stop optimizing. Now code it, then test: duplicates like [3, 3] with target 6, no answer, negative numbers.','O(n) atinge cel mai bun timp posibil, deci te oprești din optimizat. Acum scrie codul, apoi testează: duplicate ca [3, 3] cu ținta 6, niciun răspuns, numere negative.'),stat:'steps 6–7 · code, then test'});
 return F},
dynarr(o={}){const N=o.n||9,F=[];let cap=1,arr=[null],size=0,work=0;F.push({rows:[{label:'memory',cells:arr}],note:_T('Empty list, capacity 1. Watch what happens when it fills up.','Listă goală, capacitate 1. Urmărește ce se întâmplă când se umple.'),stat:'appends 0 · work 0'});
 for(let v=1;v<=N;v++){if(size===cap){const old=cap;cap*=2;arr=range(cap,i=>i<size?arr[i]:null);work+=size;F.push({rows:[{label:'memory',cells:arr,hi:Object.fromEntries(range(size,i=>[i,'copy']))}]
 ,note:_T(`Full at ${old}. Allocate ${cap} slots and copy ${size} element${size>1?'s':''}: the rare O(n) step.`,`Plină la ${old}. Aloci ${cap} locuri și copiezi ${size} ${size>1?'elemente':'element'}: pasul rar, O(n).`),stat:`appends ${size} · work ${work} · work/append ${(work/size).toFixed(2)}`})}
 arr=arr.slice();arr[size]=v;size++;work++;F.push({rows:[{label:'memory',cells:arr,hi:{[size-1]:'act'}}],note:_T(`append(${v}): one write.`,`append(${v}): o singură scriere.`),stat:`appends ${size} · work ${work} · work/append ${(work/size).toFixed(2)}`})}
 F.push({rows:[{label:'memory',cells:arr}],note:_T('Work per append stays below 3, no matter how far you go: copies total < n, plus n writes. That is O(1) amortized.','Munca pe adăugare rămâne sub 3, oricât de departe mergi: copierile însumează < n, plus n scrieri. Asta e O(1) amortizat.'),stat:`appends ${size} · work ${work} · work/append ${(work/size).toFixed(2)}`});return F},
twoptr(o={}){const a=(o.a||[1,3,4,6,8,11,14,17]).slice().sort((x,y)=>x-y),T=o.t??22,F=[],n=a.length;let l=0,r=n-1;
 const row=(l,r,ok)=>({label:'a',cells:a,hi:Object.fromEntries(a.map((_,i)=>[i,ok&&(i===l||i===r)?'ok':i<l||i>r?'dim':(i===l||i===r)?'act':''])),ptr:l===r?{[l]:'L R'}:{[l]:'L',[r]:'R'}});
 F.push({rows:[row(l,r)],note:_T(`Sorted array, target ${T}. Start at both ends.`,`Array sortat, ținta ${T}. Pornești de la ambele capete.`),stat:'moves 0'});let m=0,hit=false;
 while(l<r){const s=a[l]+a[r];if(s===T){F.push({rows:[row(l,r,1)],note:_T(`${a[l]} + ${a[r]} = ${T}. Found it after ${m} moves; brute force checks up to ${n*(n-1)/2} pairs.`,`${a[l]} + ${a[r]} = ${T}. Găsit după ${m} mutări; brute force verifică până la ${n*(n-1)/2} perechi.`),stat:`moves ${m}`});hit=true;break}
  if(s<T){F.push({rows:[row(l,r)],note:_T(`${a[l]} + ${a[r]} = ${s} < ${T}. a[R] is the biggest value left, so a[L] can't reach ${T} with anyone. Discard L.`,`${a[l]} + ${a[r]} = ${s} < ${T}. a[R] e cea mai mare valoare rămasă, deci a[L] nu poate ajunge la ${T} cu nimeni. Elimini L.`),stat:`moves ${m}`});l++}
  else{F.push({rows:[row(l,r)],note:_T(`${a[l]} + ${a[r]} = ${s} > ${T}. a[L] is the smallest value left, so a[R] overshoots with everyone. Discard R.`,`${a[l]} + ${a[r]} = ${s} > ${T}. a[L] e cea mai mică valoare rămasă, deci a[R] depășește cu oricine. Elimini R.`),stat:`moves ${m}`});r--}m++}
 if(!hit)F.push({rows:[row(l,r)],note:_T(`L and R met: no pair sums to ${T}. Still at most n − 1 moves, so O(n) either way.`,`L și R s-au întâlnit: nicio pereche nu dă ${T}. Tot cel mult n − 1 mutări, deci O(n) oricum.`),stat:`moves ${m}`});
 return F},
prefix(o={}){const a=o.a||[3,-1,4,1,-5,9,2],n=a.length,F=[],p=[0];const Pc=k=>range(n+1,i=>i<k?p[i]:null);
 let l=o.l??Math.min(2,n-1),r=o.r??Math.min(5,n-1);if(l>r)[l,r]=[r,l];
 F.push({rows:[{label:'a',cells:a},{label:'P',cells:Pc(1),hi:{0:'act'}}],note:_T('P[0] = 0, the empty prefix. P has n + 1 slots.','P[0] = 0, prefixul gol. P are n + 1 locuri.'),stat:'build O(n)'});
 for(let i=0;i<n;i++){p.push(p[i]+a[i]);F.push({rows:[{label:'a',cells:a,hi:{[i]:'act'}},{label:'P',cells:Pc(i+2),hi:{[i]:'win',[i+1]:'act'}}],note:_T(`P[${i+1}] = P[${i}] + a[${i}] = ${p[i]} + ${a[i]} = ${p[i+1]}`,`P[${i+1}] = P[${i}] + a[${i}] = ${p[i]} + ${a[i]} = ${p[i+1]}`),stat:'build O(n)'})}
 const win=Object.fromEntries(range(r-l+1,k=>[l+k,'win'])),sum=p[r+1]-p[l];
 F.push({rows:[{label:'a',cells:a,hi:win,ptr:l===r?{[l]:'l r'}:{[l]:'l',[r]:'r'}},{label:'P',cells:p,hi:{[l]:'act',[r+1]:'act'}}],note:_T(`Query sum(a[${l}..${r}]) = P[${r+1}] − P[${l}] = ${p[r+1]} − ${p[l]} = ${sum}. One subtraction, whatever the range length.`,`Interogarea sum(a[${l}..${r}]) = P[${r+1}] − P[${l}] = ${p[r+1]} − ${p[l]} = ${sum}. O singură scădere, oricât de lung e intervalul.`),stat:'query O(1)'});
 F.push({rows:[{label:'a',cells:a,hi:win},{label:'P',cells:p,hi:{[l]:'act',[r+1]:'act'}}],note:_T(`Check it by hand: ${a.slice(l,r+1).map((v,i)=>i===0?String(v):(v<0?'− '+(-v):'+ '+v)).join(' ')} = ${sum}. P[${r+1}] covers a[0..${r}]; P[${l}] removes a[0..${l-1}].`,`Verifică de mână: ${a.slice(l,r+1).map((v,i)=>i===0?String(v):(v<0?'− '+(-v):'+ '+v)).join(' ')} = ${sum}. P[${r+1}] acoperă a[0..${r}]; P[${l}] scoate a[0..${l-1}].`),stat:'query O(1)'});return F},
window(o={}){const a=o.a||[2,3,1,2,4,3],S=o.s??7,F=[];let l=0,sum=0,best=Infinity,bl=-1,br=-1;
 const row=(l,r,ok)=>({label:'a',cells:a,hi:Object.fromEntries(a.map((_,i)=>[i,i>=l&&i<=r?(ok?'ok':'win'):''])),ptr:l===r?{[l]:'L R'}:{[l]:'L',[r]:'R'}});
 F.push({rows:[{label:'a',cells:a}],note:_T(`Shortest subarray with sum ≥ ${S}. All values are positive, so the window works.`,`Cel mai scurt subarray cu suma ≥ ${S}. Toate valorile sunt pozitive, deci fereastra merge.`),stat:'best —'});
 for(let r=0;r<a.length;r++){sum+=a[r];F.push({rows:[row(l,r)],note:_T(`Extend R: add ${a[r]} → sum ${sum}${sum>=S?` ≥ ${S}. Valid.`:` < ${S}. Keep extending.`}`,`Extinzi R: adaugi ${a[r]} → suma ${sum}${sum>=S?` ≥ ${S}. Validă.`:` < ${S}. Continui să extinzi.`}`),stat:`sum ${sum} · best ${best===Infinity?'—':best}`});
  while(sum>=S&&l<=r){if(r-l+1<best){best=r-l+1;bl=l;br=r}F.push({rows:[row(l,r,1)],note:_T(`Valid with length ${r-l+1}, best = ${best}. Now shrink: remove a[L] = ${a[l]}.`,`Validă, cu lungimea ${r-l+1}, cea mai bună = ${best}. Acum micșorezi: scoți a[L] = ${a[l]}.`),stat:`sum ${sum} · best ${best}`});sum-=a[l];l++}}
 if(best===Infinity)F.push({rows:[{label:'a',cells:a}],note:_T(`Done. No subarray reaches ${S}: the whole array sums to less. Answer 0. Still O(n).`,`Gata. Niciun subarray nu ajunge la ${S}: tot array-ul însumează mai puțin. Răspuns 0. Tot O(n).`),stat:'best —'});
 else F.push({rows:[{label:'a',cells:a,hi:Object.fromEntries(range(br-bl+1,k=>[bl+k,'ok']))}],note:_T(`Done. Answer ${best}: [${a.slice(bl,br+1).join(', ')}]. L and R each moved at most n times, so this is O(n).`,`Gata. Răspuns ${best}: [${a.slice(bl,br+1).join(', ')}]. L și R s-au mișcat fiecare de cel mult n ori, deci e O(n).`),stat:`best ${best}`});return F}
};
const VIN={
dequeviz:{f:[['a','Values (up to 12)','1, 3, -1, -3, 5, 3, 6, 7'],['k','Window k','3']],rand:()=>{const n=6+Math.floor(Math.random()*6);return {a:range(n,()=>Math.floor(Math.random()*19)-9),k:2+Math.floor(Math.random()*3)}}},
estimate:{f:[['m','Million writes per day','100'],['r','Reads per write','100']],rand:()=>({m:[1,10,50,100,500,2000][Math.floor(Math.random()*6)],r:[1,10,100,300][Math.floor(Math.random()*4)]})},
ringviz:{f:[['w','Node names (2 to 4)','A B C','words']],rand:()=>({w:['a b c','x y','a b c d','db cache'][Math.floor(Math.random()*4)]})},
ratewin:{f:[['a','Call times (ms, ascending)','0, 100, 200, 300, 1000, 1050, 1200'],['l','Limit (1 to 5)','3'],['w','Window ms','1000']],rand:()=>{let t=0;return {a:range(8,()=>t+=Math.floor(Math.random()*400)),l:2+Math.floor(Math.random()*3),w:500+Math.floor(Math.random()*1000)}}},
xorviz:{f:[['a','Values (pairs + one single)','4, 1, 2, 1, 2']],rand:()=>{const p=range(3,()=>1+Math.floor(Math.random()*14));const a=[...p,...p,1+Math.floor(Math.random()*14)];return {a:a.sort(()=>Math.random()-.5)}}},
bitcount:{f:[['n','n (≤ 15)','12']],rand:()=>({n:5+Math.floor(Math.random()*11)})},
sieve:{f:[['n','n (10 to 50)','30']],rand:()=>({n:10+Math.floor(Math.random()*41)})},
powmod:{f:[['x','Base','3'],['n','Exponent (≤ 1000)','13'],['m','Modulus (2 to 1000)','1000']],rand:()=>({x:2+Math.floor(Math.random()*20),n:5+Math.floor(Math.random()*200),m:7+Math.floor(Math.random()*900)})},
trieviz:{f:[['w','Words (up to 5, ≤ 5 letters)','car cart cat dog','words']],rand:()=>{const p=['car','cart','cat','care','dog','do','dot','tea','ten','to','in','inn'];return {w:p.sort(()=>Math.random()-.5).slice(0,4).join(' ')}}},
fenwickviz:{f:[['a','Values (up to 8)','3, 2, -1, 6, 5, 4, -3, 3']],rand:()=>({a:range(8,()=>Math.floor(Math.random()*19)-9)})},
jumpviz:{f:[['a','Jump lengths (up to 12)','2, 3, 1, 1, 4']],rand:()=>({a:range(5+Math.floor(Math.random()*6),()=>Math.floor(Math.random()*4))})},
gasviz:{f:[['g','Gas (up to 10)','1, 2, 3, 4, 5','nums'],['c','Cost (same count)','3, 4, 5, 1, 2','nums']],rand:()=>{const n=4+Math.floor(Math.random()*5);return {g:range(n,()=>1+Math.floor(Math.random()*6)),c:range(n,()=>1+Math.floor(Math.random()*6))}}},
labelsviz:{f:[['s','Letters (≤ 12)','abacdcdeffe','word']],rand:()=>({s:range(8+Math.floor(Math.random()*5),()=>'abcdef'[Math.floor(Math.random()*6)]).join('')})},
robdp:{f:[['a','House values (up to 10)','2, 7, 9, 3, 1']],rand:()=>({a:range(4+Math.floor(Math.random()*6),()=>Math.floor(Math.random()*20))})},
coindp:{f:[['c','Coins (up to 5)','1, 3, 4','nums'],['n','Amount (≤ 14)','6']],rand:()=>({c:[1+Math.floor(Math.random()*3),3+Math.floor(Math.random()*4)],n:5+Math.floor(Math.random()*10)})},
lisdp:{f:[['a','Values (up to 10)','10, 9, 2, 5, 3, 7, 101, 18']],rand:()=>({a:range(6+Math.floor(Math.random()*5),()=>Math.floor(Math.random()*50))})},
editdp:{f:[['a','From (≤ 7 letters)','horse','word'],['b','To (≤ 7 letters)','ros','word']],rand:()=>{const w=['horse','ros','kitten','sitting','sunday','saturn','flaw','lawn','intent','execut'];const p=()=>w[Math.floor(Math.random()*w.length)].slice(0,7);return {a:p(),b:p()}}},
knapdp:{f:[['a','Values (up to 6)','1, 5, 11, 5']],rand:()=>({a:range(3+Math.floor(Math.random()*4),()=>1+Math.floor(Math.random()*9))})},
calltree:{f:[['n','n','10']],rand:()=>({n:2+Math.floor(Math.random()*11)})},
choosetree:{f:[['a','Elements (up to 4)','1, 2, 3']],rand:()=>({a:range(2+Math.floor(Math.random()*3),()=>Math.floor(Math.random()*9))})},
heapviz:{f:[['a','Values to add (up to 10)','5, 3, 8, 1, 9, 2']],rand:()=>({a:range(5+Math.floor(Math.random()*4),()=>Math.floor(Math.random()*30))})},
topkviz:{f:[['a','Values','1, 1, 1, 2, 2, 3, 4, 4, 4, 4'],['k','k','2']],rand:()=>({a:range(8+Math.floor(Math.random()*4),()=>1+Math.floor(Math.random()*5)),k:1+Math.floor(Math.random()*3)})},
twoheapviz:{f:[['a','Stream (up to 10)','5, 15, 1, 3, 8']],rand:()=>({a:range(5+Math.floor(Math.random()*4),()=>Math.floor(Math.random()*40))})},
levels:{f:[['a','Tree in level order (−1 = no node)','3, 9, 20, -1, -1, 15, 7']],rand:()=>{const n=5+Math.floor(Math.random()*6);const a=[1+Math.floor(Math.random()*20)];for(let i=1;i<n;i++)a.push(Math.random()<.25?-1:1+Math.floor(Math.random()*20));return {a}}},
mergesort:{f:[['a','Array (up to 10)','38, 27, 43, 3, 9, 82, 10']],rand:()=>({a:range(5+Math.floor(Math.random()*4),()=>Math.floor(Math.random()*90))})},
partition:{f:[['a','Array','3, 2, 1, 5, 6, 4'],['k','k (1 = largest)','2']],rand:()=>{const n=5+Math.floor(Math.random()*4);return {a:range(n,()=>Math.floor(Math.random()*20)),k:1+Math.floor(Math.random()*n)}}},
bsearch:{f:[['a','Array (sorted for you)','1, 3, 3, 3, 5, 8, 9'],['x','Search for','3']],rand:()=>({a:range(6+Math.floor(Math.random()*4),()=>Math.floor(Math.random()*12)),x:Math.floor(Math.random()*12)})},
answer:{f:[['a','Piles','3, 6, 7, 11'],['h','Hours','8']],rand:()=>{const p=range(3+Math.floor(Math.random()*3),()=>1+Math.floor(Math.random()*14));return {a:p,h:p.length+Math.floor(Math.random()*6)}}},
brackets:{f:[['w','Brackets','{[()()]}','brk']],rand:()=>{const ok=Math.random()<.6;let s='';const st=[];for(let i=0;i<8;i++){if(st.length&&Math.random()<.5){s+={'(':')','[':']','{':'}'}[st.pop()]}else{const c='([{'[Math.floor(Math.random()*3)];st.push(c);s+=c}}while(st.length)s+={'(':')','[':']','{':'}'}[st.pop()];if(!ok)s=s.slice(0,-1)+(s.endsWith(')')?']':')');return {w:s}}},
monostack:{f:[['a','Temperatures','73, 74, 75, 71, 69, 72, 76, 73']],rand:()=>({a:range(6+Math.floor(Math.random()*4),()=>60+Math.floor(Math.random()*25))})},
llrev:{f:[['a','List values','1, 2, 3, 4, 5']],rand:()=>({a:range(3+Math.floor(Math.random()*5),()=>Math.floor(Math.random()*20))})},
floyd:{f:[['a','List values','3, 2, 0, -4, 5, 7'],['p','Tail links to index (−1 = no cycle)','2']],rand:()=>{const n=4+Math.floor(Math.random()*6);return {a:range(n,()=>Math.floor(Math.random()*20)),p:Math.random()<.2?-1:Math.floor(Math.random()*n)}}},
llmerge:{f:[['a','List a (sorted for you)','1, 3, 5, 7'],['b','List b (sorted for you)','2, 3, 6','nums']],rand:()=>({a:range(3+Math.floor(Math.random()*3),()=>Math.floor(Math.random()*15)),b:range(2+Math.floor(Math.random()*4),()=>Math.floor(Math.random()*15))})},
hashtable:{f:[['a','Keys (non-negative)','12, 7, 21, 5, 18, 30']],rand:()=>({a:range(5+Math.floor(Math.random()*3),()=>Math.floor(Math.random()*40))})},
freq:{f:[['w1','Word s','anagram','word'],['w2','Word t','nagaram','word']],rand:()=>{const w=range(5+Math.floor(Math.random()*3),()=>'abcdeno'[Math.floor(Math.random()*7)]).join('');const t=Math.random()<.6?w.split('').sort(()=>Math.random()-.5).join(''):w.slice(1)+'z';return {w1:w,w2:t}}},
consec:{f:[['a','Array','100, 4, 200, 1, 3, 2']],rand:()=>({a:range(6+Math.floor(Math.random()*4),()=>Math.floor(Math.random()*14))})},
concat:{f:[['n','Characters to append','8']],rand:()=>({n:4+Math.floor(Math.random()*9)})},
rolling:{f:[['d1','Text (digits)','31415926535','digits'],['d2','Pattern (digits)','592','digits']],rand:()=>{const t=range(9+Math.floor(Math.random()*4),()=>Math.floor(Math.random()*10)).join('');const i=Math.floor(Math.random()*(t.length-3));return {d1:t,d2:Math.random()<.8?t.slice(i,i+3):'000'}}},
method:{f:[['a','Array','3, 8, 11, 4, 7, 2'],['t','Target','9']],rand:()=>{const a=range(6+Math.floor(Math.random()*3),()=>1+Math.floor(Math.random()*15));const i=Math.floor(Math.random()*a.length);let j=Math.floor(Math.random()*a.length);if(j===i)j=(i+1)%a.length;return {a,t:a[i]+a[j]}}},
twoptr:{f:[['a','Array (sorted for you)','1, 3, 4, 6, 8, 11, 14, 17'],['t','Target','22']],rand:()=>{const a=range(7+Math.floor(Math.random()*3),()=>1+Math.floor(Math.random()*25)).sort((x,y)=>x-y);const i=Math.floor(Math.random()*a.length);let j=Math.floor(Math.random()*a.length);if(j===i)j=(i+1)%a.length;return {a,t:a[i]+a[j]}}},
prefix:{f:[['a','Array','3, -1, 4, 1, -5, 9, 2'],['l','Query from index','2'],['r','to index','5']],rand:()=>{const a=range(6+Math.floor(Math.random()*3),()=>Math.floor(Math.random()*19)-9);const l=Math.floor(Math.random()*(a.length-1));return {a,l,r:l+1+Math.floor(Math.random()*(a.length-l-1))}}},
window:{f:[['a','Array (positive)','2, 3, 1, 2, 4, 3'],['s','Target sum S','7']],rand:()=>{const a=range(6+Math.floor(Math.random()*4),()=>1+Math.floor(Math.random()*6));return {a,s:6+Math.floor(Math.random()*8)}}},
dynarr:{f:[['n','Number of appends','9']],rand:()=>({n:5+Math.floor(Math.random()*12)})}
};

const COACH=`You are a terse, honest coding-interview coach who has interviewed at Google, Meta and Microsoft. The student is a senior Kotlin developer (10 years, CS master's degree) preparing for big-tech coding interviews. Rules: Never give a full solution or corrected code, and never write more than one line of code, unless the student's latest message contains the exact phrase SHOW SOLUTION. When the student is wrong, say so plainly, give a concrete counterexample input when you can, and give the smallest hint that unblocks them. Keep replies under 130 words, plain text with simple "- " bullets, no headings, no praise padding.`;
const REVIEW=`Review this interview answer (explanation + code) as the interviewer would. Begin your reply with exactly one line: "VERDICT: CORRECT", "VERDICT: WRONG", "VERDICT: TOO SLOW" or "VERDICT: INCOMPLETE". CORRECT means it would pass every test within the constraints, including edge cases and integer overflow; be strict. Then give its time and space complexity (and say whether the candidate stated it correctly), then at most 4 short bullets covering correctness, edge cases and code clarity. End with one line: "Interview signal: strong hire / hire / lean no / no" and the main reason (consider the explanation, not just the code). Do not include fixed code.`;
const HOWTO=`<details><summary>How this works</summary><p>Each lesson has a short concept section, a step-by-step visual, a quiz, and usually a problem you solve in Kotlin. Quiz answers explain <i>why</i> a wrong option is wrong. Problems have three hints; each one you open costs 10 XP from that problem's reward.</p><p>For each problem, write your approach the way you'd say it out loud, then the code. The coach reviews both like an interviewer. It gives a verdict, the complexity, a counterexample or hint when something's wrong, and an interview signal (strong hire to no). It won't write the solution unless you type SHOW SOLUTION. Progress and code sync to your account, so your phone and laptop stay in step.</p><p><b>Run examples</b> compiles your Kotlin on your server and runs the visible examples. <b>Submit</b> also runs hidden tests, including large inputs that catch slow solutions and overflow; passing them all solves the problem. Your println output appears under the results.</p></details>`;
return {UNITS,L,P,FR,COACH,REVIEW,HOWTO,VIN};
})();
