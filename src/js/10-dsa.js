const DSA_C=(()=>{
const UNITS=[
{n:1,t:'Problem solving & arrays',k:'Interview method, Big-O, amortized cost, two pointers, prefix sums, sliding window',ls:['method','bigo','dynarr','twoptr','prefix','window','check1']},
{n:2,t:'Hashing & strings',k:'Hash maps and sets, frequency counting, anagrams, string building',ls:[]},
{n:3,t:'Linked lists',k:'Runner technique, reversal, cycle detection, merging, LRU cache',ls:[]},
{n:4,t:'Stacks & queues',k:'Monotonic stack, min-stack, queue via stacks, bracket problems',ls:[]},
{n:5,t:'Sorting & binary search',k:'Merge and quick sort, binary search on the answer, rotated arrays',ls:[]},
{n:6,t:'Trees & BST',k:'Traversals, recursion on trees, BST validation, LCA, serialization',ls:[]},
{n:7,t:'Heaps & intervals',k:'Top-k, k-way merge, two-heap median, merging intervals, meeting rooms',ls:[]},
{n:8,t:'Graphs',k:'BFS, DFS, grids, topological sort, union-find, Dijkstra',ls:[]},
{n:9,t:'Recursion & backtracking',k:'Subsets, permutations, combinations, pruning',ls:[]},
{n:10,t:'Dynamic programming',k:'Memoization vs tabulation, 1D/2D DP, knapsack, LIS, edit distance',ls:[]},
{n:11,t:'Greedy',k:'Exchange arguments, jump game, scheduling',ls:[]},
{n:12,t:'Tries & advanced structures',k:'Tries, word search, LRU/LFU design, iterators',ls:[]},
{n:13,t:'Bit manipulation & math',k:'Bit tricks, masks, primes, gcd, overflow-safe arithmetic',ls:[]},
{n:14,t:'Object-oriented design',k:'Class modeling, design patterns, parking lot, rate limiter',ls:[]},
{n:15,t:'System design basics',k:'Scalability, caching, sharding, queues, consistency trade-offs',ls:[]},
{n:16,t:'Mock interviews',k:'Timed 45-minute problems, the coach as interviewer, feedback',ls:[]}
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
h:['Same window skeleton as before, but "valid" now means "covers t". If a window covers t, does every bigger window cover it too? So what do you minimize, and when?','Keep need[c] (from t) and one counter, missing = |t|. When you add a character, decrement missing only if need[c] > 0 before the decrement. The window is valid exactly when missing == 0.','While missing == 0: record the window, then remove s[L]. If that makes need[s[L]] go above 0, missing goes back up and you resume extending R. An IntArray(128) indexed by char code is enough.']}
};


const FR={
method(o={}){const a=o.a||[3,8,11,4,7,2],T=o.t??9,F=[];const row=(hi,ptr)=>({label:'a',cells:a,hi,ptr});const all=i=>Object.fromEntries(a.map((_,j)=>[j,j===i?'act':'win']));
 F.push({rows:[row({})],note:`Clarify: unsorted? Duplicates? Exactly one answer? Return indices or values? Here: indices of a pair summing to ${T}.`,stat:'step 1 · clarify'});
 F.push({rows:[row({})],note:`Example: [${a.join(', ')}], target ${T}. Pick an example where the answer is not the first pair, so a lazy algorithm can't pass by luck.`,stat:'step 2 · example'});
 F.push({rows:[row(all(0),{0:'i'})],note:'Brute force: try every pair i < j. Say "O(n²) time, O(1) space" and move on. Do not code it.',stat:'step 3 · brute force · O(n²)'});
 const mid=Math.min(3,a.length-1);
 F.push({rows:[row(all(mid),{[mid]:'i'})],note:`Bottleneck: for each a[i], the inner loop searches for ${T} − a[i]. Repeated searching is what a hash map removes.`,stat:'step 4 · optimize'});
 const seen=[],at=[];let found=null;
 for(let i=0;i<a.length;i++){const need=T-a[i],k=seen.indexOf(need);
  if(k>=0){found=[at[k],i];F.push({rows:[row({[i]:'ok',[at[k]]:'ok'},{[i]:'i'}),{label:'map',cells:seen.slice(),hi:{[k]:'ok'}}],note:`Need ${need}. It's in the map at index ${at[k]}, so return [${at[k]}, ${i}].`,stat:'one pass · O(n) time · O(n) space'});break}
  F.push({rows:[row({[i]:'act'},{[i]:'i'}),{label:'map',cells:seen.concat([a[i]]),hi:{[seen.length]:'act'}}],note:`Need ${need}: not seen yet. Store ${a[i]} → ${i} in the map.`,stat:'walk through · one pass'});seen.push(a[i]);at.push(i)}
 if(!found)F.push({rows:[row({}),{label:'map',cells:seen.slice()}]},),F[F.length-1].note=`No pair sums to ${T}. Still one pass: O(n) time, O(n) space. Ask the interviewer what to return in this case.`,F[F.length-1].stat='no answer';
 F.push({rows:[row(found?{[found[0]]:'ok',[found[1]]:'ok'}:{})],note:'O(n) matches the best conceivable runtime, so stop optimizing. Now code it, then test: duplicates like [3, 3] with target 6, no answer, negative numbers.',stat:'steps 6–7 · code, then test'});
 return F},
dynarr(o={}){const N=o.n||9,F=[];let cap=1,arr=[null],size=0,work=0;F.push({rows:[{label:'memory',cells:arr}],note:'Empty list, capacity 1. Watch what happens when it fills up.',stat:'appends 0 · work 0'});
 for(let v=1;v<=N;v++){if(size===cap){const old=cap;cap*=2;arr=range(cap,i=>i<size?arr[i]:null);work+=size;F.push({rows:[{label:'memory',cells:arr,hi:Object.fromEntries(range(size,i=>[i,'copy']))}]
 ,note:`Full at ${old}. Allocate ${cap} slots and copy ${size} element${size>1?'s':''}: the rare O(n) step.`,stat:`appends ${size} · work ${work} · work/append ${(work/size).toFixed(2)}`})}
 arr=arr.slice();arr[size]=v;size++;work++;F.push({rows:[{label:'memory',cells:arr,hi:{[size-1]:'act'}}],note:`append(${v}): one write.`,stat:`appends ${size} · work ${work} · work/append ${(work/size).toFixed(2)}`})}
 F.push({rows:[{label:'memory',cells:arr}],note:'Work per append stays below 3, no matter how far you go: copies total < n, plus n writes. That is O(1) amortized.',stat:`appends ${size} · work ${work} · work/append ${(work/size).toFixed(2)}`});return F},
twoptr(o={}){const a=(o.a||[1,3,4,6,8,11,14,17]).slice().sort((x,y)=>x-y),T=o.t??22,F=[],n=a.length;let l=0,r=n-1;
 const row=(l,r,ok)=>({label:'a',cells:a,hi:Object.fromEntries(a.map((_,i)=>[i,ok&&(i===l||i===r)?'ok':i<l||i>r?'dim':(i===l||i===r)?'act':''])),ptr:l===r?{[l]:'L R'}:{[l]:'L',[r]:'R'}});
 F.push({rows:[row(l,r)],note:`Sorted array, target ${T}. Start at both ends.`,stat:'moves 0'});let m=0,hit=false;
 while(l<r){const s=a[l]+a[r];if(s===T){F.push({rows:[row(l,r,1)],note:`${a[l]} + ${a[r]} = ${T}. Found it after ${m} moves; brute force checks up to ${n*(n-1)/2} pairs.`,stat:`moves ${m}`});hit=true;break}
  if(s<T){F.push({rows:[row(l,r)],note:`${a[l]} + ${a[r]} = ${s} < ${T}. a[R] is the biggest value left, so a[L] can't reach ${T} with anyone. Discard L.`,stat:`moves ${m}`});l++}
  else{F.push({rows:[row(l,r)],note:`${a[l]} + ${a[r]} = ${s} > ${T}. a[L] is the smallest value left, so a[R] overshoots with everyone. Discard R.`,stat:`moves ${m}`});r--}m++}
 if(!hit)F.push({rows:[row(l,r)],note:`L and R met: no pair sums to ${T}. Still at most n − 1 moves, so O(n) either way.`,stat:`moves ${m}`});
 return F},
prefix(o={}){const a=o.a||[3,-1,4,1,-5,9,2],n=a.length,F=[],p=[0];const Pc=k=>range(n+1,i=>i<k?p[i]:null);
 let l=o.l??Math.min(2,n-1),r=o.r??Math.min(5,n-1);if(l>r)[l,r]=[r,l];
 F.push({rows:[{label:'a',cells:a},{label:'P',cells:Pc(1),hi:{0:'act'}}],note:'P[0] = 0, the empty prefix. P has n + 1 slots.',stat:'build O(n)'});
 for(let i=0;i<n;i++){p.push(p[i]+a[i]);F.push({rows:[{label:'a',cells:a,hi:{[i]:'act'}},{label:'P',cells:Pc(i+2),hi:{[i]:'win',[i+1]:'act'}}],note:`P[${i+1}] = P[${i}] + a[${i}] = ${p[i]} + ${a[i]} = ${p[i+1]}`,stat:'build O(n)'})}
 const win=Object.fromEntries(range(r-l+1,k=>[l+k,'win'])),sum=p[r+1]-p[l];
 F.push({rows:[{label:'a',cells:a,hi:win,ptr:l===r?{[l]:'l r'}:{[l]:'l',[r]:'r'}},{label:'P',cells:p,hi:{[l]:'act',[r+1]:'act'}}],note:`Query sum(a[${l}..${r}]) = P[${r+1}] − P[${l}] = ${p[r+1]} − ${p[l]} = ${sum}. One subtraction, whatever the range length.`,stat:'query O(1)'});
 F.push({rows:[{label:'a',cells:a,hi:win},{label:'P',cells:p,hi:{[l]:'act',[r+1]:'act'}}],note:`Check it by hand: ${a.slice(l,r+1).map((v,i)=>i===0?String(v):(v<0?'− '+(-v):'+ '+v)).join(' ')} = ${sum}. P[${r+1}] covers a[0..${r}]; P[${l}] removes a[0..${l-1}].`,stat:'query O(1)'});return F},
window(o={}){const a=o.a||[2,3,1,2,4,3],S=o.s??7,F=[];let l=0,sum=0,best=Infinity,bl=-1,br=-1;
 const row=(l,r,ok)=>({label:'a',cells:a,hi:Object.fromEntries(a.map((_,i)=>[i,i>=l&&i<=r?(ok?'ok':'win'):''])),ptr:l===r?{[l]:'L R'}:{[l]:'L',[r]:'R'}});
 F.push({rows:[{label:'a',cells:a}],note:`Shortest subarray with sum ≥ ${S}. All values are positive, so the window works.`,stat:'best —'});
 for(let r=0;r<a.length;r++){sum+=a[r];F.push({rows:[row(l,r)],note:`Extend R: add ${a[r]} → sum ${sum}${sum>=S?` ≥ ${S}. Valid.`:` < ${S}. Keep extending.`}`,stat:`sum ${sum} · best ${best===Infinity?'—':best}`});
  while(sum>=S&&l<=r){if(r-l+1<best){best=r-l+1;bl=l;br=r}F.push({rows:[row(l,r,1)],note:`Valid with length ${r-l+1}, best = ${best}. Now shrink: remove a[L] = ${a[l]}.`,stat:`sum ${sum} · best ${best}`});sum-=a[l];l++}}
 if(best===Infinity)F.push({rows:[{label:'a',cells:a}],note:`Done. No subarray reaches ${S}: the whole array sums to less. Answer 0. Still O(n).`,stat:'best —'});
 else F.push({rows:[{label:'a',cells:a,hi:Object.fromEntries(range(br-bl+1,k=>[bl+k,'ok']))}],note:`Done. Answer ${best}: [${a.slice(bl,br+1).join(', ')}]. L and R each moved at most n times, so this is O(n).`,stat:`best ${best}`});return F}
};
const VIN={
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
