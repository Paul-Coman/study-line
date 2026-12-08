/* Romanian: DSA World 13 */
RO.dsa.U[13]={t:'Manipularea biților și matematică',k:'Trucuri pe biți, măști, numere prime, gcd, aritmetică fără overflow'};
Object.assign(RO.dsa.L,{
bitsl:{t:'Trucuri pe biți',cards:`<p>Întregii au 32 (Int) sau 64 (Long) de biți în <b>complement față de doi</b>: −x = inv(x) + 1. Kotlin scrie operatorii ca cuvinte: <code>and or xor inv shl shr ushr</code>.</p>
<p><b>Trucuri de memorat:</b><br>
• <code>x and (x − 1)</code> șterge cel mai mic bit setat (test de putere a lui doi: rezultatul e 0).<br>
• <code>x and -x</code> izolează cel mai mic bit setat (Fenwick tree-urile îl folosesc).<br>
• <code>x xor x = 0</code>, <code>x xor 0 = x</code>, iar xor e comutativ: perechile se anulează.<br>
• <code>(x shr i) and 1</code> citește bitul i; <code>x or (1 shl i)</code> îl setează.<br>
• <code>shr</code> păstrează semnul; <code>ushr</code> umple cu zerouri.</p>
<p><b>Single number:</b> fiecare valoare apare de două ori, cu excepția uneia. Aplici XOR pe tot: perechile se anulează și rămâne cea singură. Timp O(n), spațiu O(1), fără hash set.</p>
<p><b>Bitmask ca mulțime:</b> pentru până la ~20 de elemente, un Int codifică o submulțime; <code>mask or (1 shl i)</code> adaugă elementul i. Util pentru DP pe submulțimi.</p>`,
quiz:[{q:'x and (x − 1) == 0 (pentru x > 0) înseamnă:',o:[['x e o putere a lui doi','Exact un bit setat.'],['x e par','6 and 5 = 4, nu 0.'],['x e zero','Aici x > 0.']]},
{q:'De ce XOR pe toate valorile găsește numărul singur?',o:[['Perechile egale se anulează la 0, iar ordinea XOR nu contează','Rămâne valoarea fără pereche.'],['XOR sortează valorile','XOR combină biți; nu reordonează.'],['Le adună','XOR e adunare fără transport, dar nu de aceea.']]},
{q:'−8 shr 1 vs −8 ushr 1 în Kotlin:',o:[['−4 vs un număr pozitiv uriaș','ushr bagă un zero în bitul de semn.'],['Amândouă −4','ushr nu păstrează semnul.'],['Amândouă 4','shr păstrează semnul.']]}]},
countbitsl:{t:'Numărarea biților cu DP',cards:`<p>Numeri biții de 1 ai fiecărui număr de la 0 la n. Apelul <code>Integer.bitCount</code> pentru fiecare număr e în regulă în practică, dar intervievatorii vor recurența în O(n):</p>
{{K1}}
<p>Deplasarea la dreapta elimină ultimul bit; știi deja numărul pentru acel număr mai mic, așa că adaugi înapoi bitul eliminat. O alternativă: <code>r[i] = r[i and (i − 1)] + 1</code> (elimini cel mai mic bit setat).</p>
<p>E DP în care „subproblema” se găsește printr-o operație pe biți. Aceeași gândire stă la baza <b>DP-ului pe submulțimi</b>: parcurgi măștile în ordine crescătoare și orice submulțime a unei măști e deja calculată.</p>
<p><b>Alte clasice:</b> inversarea biților (schimbi jumătățile cu măști), găsirea numărului lipsă (XOR între indici și valori), codul Gray (<code>i xor (i shr 1)</code>).</p>`,
quiz:[{q:'r[13] (13 = 1101) din recurență:',o:[['r[6] + 1 = 3','6 = 110 are doi biți, plus 1-ul eliminat.'],['r[12] + 1','Asta nu e recurența.'],['r[6]','Trebuie să adaugi bitul eliminat.']]},
{q:'Ce face i and (i − 1)?',o:[['Șterge cel mai mic bit setat al lui i','Deci merge și r[i] = r[i and (i − 1)] + 1.'],['Șterge cel mai mare bit','Pe cel mai mic.'],['Returnează i − 1','Doar uneori.']]},
{q:'Secvența codului Gray folosește:',o:[['i xor (i shr 1)','Codurile vecine diferă printr-un bit.'],['i and (i shr 1)','Nu e cod Gray.'],['inv(i)','Inversează toți biții: vecinii diferă prin mulți biți.']]}]},
primesl:{t:'Numere prime și ciurul',cards:`<p>Împărțirea de probă testează un număr în O(√n). Ca să găsești <b>toate</b> numerele prime sub n, folosești <b>ciurul lui Eratostene</b>: pentru fiecare prim p, tai multiplii lui începând de la <b>p²</b> (multiplii mai mici au fost tăiați de prime mai mici).</p>
{{K1}}
<p>Cost O(n log log n): practic liniar. Memorie: un boolean pe număr (un BitSet folosește de 8× mai puțin).</p>
<p><b>Unelte înrudite:</b> ciurul celui mai mic factor prim (factorizezi orice număr ≤ n în O(log n)); <b>gcd</b> prin Euclid, <code>gcd(a, b) = gcd(b, a mod b)</code>, O(log min); lcm = a / gcd · b (împarți întâi, ca să eviți overflow-ul).</p>`,
quiz:[{q:'De ce începi să tai de la p² și nu de la 2p?',o:[['Multiplii mai mici au fost deja tăiați de prime mai mici','2p de 2, 3p de 3 și tot așa.'],['Ca să eviți overflow-ul','p² e riscul de overflow.'],['E necesar pentru corectitudine','2p merge, doar repetă munca.']]},
{q:'lcm(a, b) în siguranță:',o:[['a / gcd(a, b) * b','Împarți întâi, ca produsul să nu facă overflow.'],['a * b / gcd(a, b)','a * b poate face overflow.'],['a * b','Doar când sunt prime între ele.']]},
{q:'Complexitatea ciurului:',o:[['O(n log log n)','Aproape liniar.'],['O(n²)','Mult mai bine de atât.'],['O(√n)','Asta e o singură împărțire de probă.']]}]},
overflowl:{t:'Aritmetică fără overflow',cards:`<p>Int ajunge maxim la 2³¹ − 1 ≈ 2,1·10⁹; Long la ≈ 9,2·10¹⁸. Kotlin și Java <b>dau overflow pe tăcute</b>: nicio excepție. Aici se ascund bugurile de interviu.</p>
<p>• <code>(lo + hi) / 2</code> poate face overflow: folosește <code>lo + (hi − lo) / 2</code> sau <code>(lo + hi) ushr 1</code>.<br>
• Produsul a doi Int: convertești întâi, <code>a.toLong() * b</code>, nu <code>(a * b).toLong()</code>.<br>
• Aritmetică modulară: reduci după fiecare înmulțire. Cu m &lt; 2³¹, <code>a * b % m</code> încape în Long.<br>
• Modulo negativ: <code>%</code> din Kotlin păstrează semnul deîmpărțitului (−3 % 7 = −3). Normalizezi cu <code>((x % m) + m) % m</code> sau folosești <code>mod</code>.<br>
• <code>Math.addExact</code>/<code>multiplyExact</code> aruncă excepție la overflow: utile pentru aserțiuni.</p>
<p><b>Exponențiere rapidă:</b> ridici baza la pătrat și înjumătățești exponentul; înmulțești în rezultat când bitul curent e 1. O(log n) înmulțiri chiar și pentru n = 10¹⁸.</p>`,
quiz:[{q:'−3 % 7 în Kotlin:',o:[['−3','Semnul urmează deîmpărțitul; folosește mod sau adaugă m.'],['4','Asta e (−3).mod(7).'],['3','Semnul deîmpărțitului se păstrează, deci e −3.']]},
{q:'a și b sunt Int de până la 10⁹. Produsul sigur:',o:[['a.toLong() * b','Lărgești înainte de înmulțire.'],['(a * b).toLong()','Întâi face overflow, apoi lărgește.'],['a * b','Face overflow pe Int.']]},
{q:'Exponențierea modulară rapidă pentru n = 10¹⁸ are nevoie de aproximativ:',o:[['60 de ridicări la pătrat','log₂(10¹⁸) ≈ 60.'],['10¹⁸ înmulțiri','Asta e bucla naivă.'],['10⁹ pași','Tot mult prea mulți.']]}]},
check13:{t:'Verificare: treci testul Unității 13',cards:`<p>Calculează xⁿ mod m cu n până la 10¹⁸, baze negative și moduli aproape de 2³¹. Rezolv-o cu toate testele trecute și unitatea e terminată.</p>`}
});
Object.assign(RO.dsa.P,{
singlenum:{t:'Single number',s:`<p>Fiecare valoare apare exact de două ori, cu excepția uneia, care apare o dată. Returneaz-o.</p>`,c:['1 ≤ n ≤ 3·10⁵ (impar)','Țintă: timp O(n), spațiu suplimentar O(1)'],e:[['[2,2,1]','1',''],['[4,1,2,1,2]','4','']],h:['Un hash set merge, dar folosește spațiu O(n).','Cât e x xor x?','Aplici XOR pe toate valorile.']},
countbits:{t:'Numărarea biților',s:`<p>Returnează un array r de mărime n + 1, unde r[i] e numărul de biți de 1 din i.</p>`,c:['0 ≤ n ≤ 10⁶','Țintă: O(n)'],e:[['n = 2','[0,1,1]',''],['n = 5','[0,1,1,2,1,2]','']],h:['Ce legătură are i cu i shr 1?','i shr 1 are aceiași biți, cu excepția ultimului.','r[i] = r[i shr 1] + (i and 1).']},
countprimes:{t:'Numără numerele prime',s:`<p>Returnează câte numere prime sunt strict mai mici decât n.</p>`,c:['0 ≤ n ≤ 5·10⁶','Împărțirea de probă a fiecărui număr e prea lentă'],e:[['n = 10','4','2, 3, 5, 7'],['n = 0','0','']],h:['Marchezi numerele compuse în loc să testezi primele.','Pentru fiecare prim p, tai multiplii lui p.','Începi de la p · p și îl calculezi ca Long.']},
modpow:{t:'Putere modulară',s:`<p>Returnează xⁿ mod m ca valoare în [0, m). x poate fi negativ.</p>`,c:['|x| ≤ 10¹¹, 0 ≤ n ≤ 10¹⁸, 1 ≤ m < 2³¹','Țintă: O(log n)'],e:[['x = 2, n = 10, m = 1000','24','1024 mod 1000'],['x = 7, n = 0, m = 1','0','orice mod 1 e 0']],h:['n e mult prea mare pentru o buclă.','Ridici baza la pătrat și înjumătățești exponentul la fiecare pas.','Normalizezi întâi x în [0, m); cu m < 2³¹ orice produs încape într-un Long.']}
});
Object.assign(RO.terms.dsa,{
bitsl:[['Complement față de doi','Codificarea întregilor cu semn în care −x = inv(x) + 1.'],[0,'Deplasare la dreapta fără semn: umple cu zerouri în loc de bitul de semn.']],
countbitsl:[[0,'Numărul de biți de 1 dintr-o valoare (Integer.bitCount).']],
primesl:[['Ciurul lui Eratostene','Găsește toate numerele prime sub n tăind multiplii.'],['Algoritmul lui Euclid','gcd(a, b) = gcd(b, a mod b).']],
overflowl:[['Exponențiere rapidă','Calculul lui xⁿ cu O(log n) înmulțiri, prin ridicări la pătrat.']]
});
