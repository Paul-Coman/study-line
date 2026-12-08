/* Romanian: DSA World 10 */
RO.dsa.U[10]={t:'Programare dinamică',k:'Memoizare vs tabulare, DP 1D/2D, knapsack, LIS, edit distance'};
Object.assign(RO.dsa.L,{
dpintro:{t:'De la recursivitate la DP',cards:`<p>Programare dinamică = recursivitate + <b>subprobleme suprapuse</b> + un cache. Dacă aceeași întrebare mai mică e pusă de multe ori, răspunzi o dată și refolosești răspunsul.</p>
<p><b>Rețeta</b> care merge la interviu:<br>
1. <b>Starea:</b> ce înseamnă <code>dp[i]</code>, într-o propoziție? („cea mai bună pradă din casele 0..i”)<br>
2. <b>Tranziția:</b> cum rezultă dp[i] din stări mai mici? (sari casa i → dp[i−1]; o jefuiești → dp[i−2] + a[i])<br>
3. <b>Cazurile de bază</b> și <b>ordinea</b> (completezi astfel încât dependențele să fie gata).<br>
4. <b>Răspunsul:</b> ce celulă? 5. <b>Spațiul:</b> poți păstra doar ultimele câteva?</p>
{{K1}}
<p><b>Top-down</b> (recursivitate memoizată) e adesea mai rapid de scris și vizitează doar stările necesare. <b>Bottom-up</b> (o buclă pe tabel) evită adâncimea stivei și face evidentă optimizarea spațiului. Oricare e în regulă; spui pe care o alegi și de ce.</p>`,
quiz:[{q:'DP se aplică atunci când o problemă are:',o:[['Substructură optimă și subprobleme suprapuse','Amândouă: răspunsurile mai mici se combină și se repetă.'],['Doar o intrare sortată','Nu are legătură.'],['Nicio recursivitate','DP e recursivitate cu cache.']]},
{q:'House robber: dp[i] =',o:[['max(dp[i−1], dp[i−2] + a[i])','Sari casa i, sau o jefuiești și o sari pe i − 1.'],['dp[i−1] + a[i]','Asta jefuiește case vecine.'],['max(a[i], a[i−1])','Ignoră tot ce e mai devreme.']]},
{q:'Bottom-up față de top-down ajută în principal la:',o:[['Niciun risc de adâncime a recursivității și reducere ușoară a spațiului','Și de obicei constante mai mici.'],['Un big-O mai bun','Aceleași stări, aceleași tranziții.'],['Mai puține stări vizitate','Top-down poate vizita mai puține.']]}]},
coindp:{t:'Alegeri nelimitate: coin change',cards:`<p><b>Coin change:</b> cele mai puține monede pentru a forma o sumă. Greedy (întâi moneda cea mai mare) eșuează: monede [1,3,4], suma 6 → greedy dă 4+1+1, dar 3+3 e mai bine.</p>
<p><b>Starea:</b> <code>d[s]</code> = cele mai puține monede cu suma s. <b>Tranziția:</b> ultima monedă e un c oarecare, deci <code>d[s] = min după c din d[s − c] + 1</code>. <b>Baza:</b> d[0] = 0, restul ∞ (inaccesibil).</p>
{{K1}}
<p>Timp O(suma × monede), spațiu O(suma). Protejează verificarea de ∞: <code>INF + 1</code> face overflow la un număr negativ și câștigă pe tăcute orice min.</p>
<p><b>Varianta de numărare</b> (numărul de moduri): bucla pe monede afară, pe sume înăuntru, și aduni în loc de min. Inversarea buclelor numără ordonări în loc de combinări: o întrebare clasică de continuare.</p>`,
quiz:[{q:'Monede [1,3,4], suma 6. Greedy dă:',o:[['3 monede (4+1+1), dar optimul e 2 (3+3)','De aceea greedy e nesigur aici.'],['2 monede','Greedy alege întâi 4.'],['Optimul','Nu pentru setul ăsta de monede.']]},
{q:'De ce verifici d[s − c] != INF înainte să aduni 1?',o:[['Int.MAX_VALUE + 1 face overflow negativ și strică min-ul','Sau folosește amount + 1 ca „infinit”.'],['Pentru viteză','E vorba de corectitudine.'],['E inutil','Produce răspunsuri greșite.']]},
{q:'Coin change rulează în:',o:[['O(suma × numărul de monede)','Fiecare sumă încearcă fiecare monedă.'],['O(2^suma)','Asta e fără cache.'],['O(suma)','Fiecare sumă trece prin toate monedele.']]}]},
lisdp:{t:'Cel mai lung subșir crescător',cards:`<p><b>DP în O(n²):</b> <code>dp[i]</code> = cel mai lung subșir crescător care se termină la i = 1 + max dp[j] pentru j &lt; i cu a[j] &lt; a[i]. Ușor de explicat, prea lent pentru n = 10⁵.</p>
<p><b>Patience sorting în O(n log n):</b> păstrezi <code>tails[k]</code> = cea mai mică coadă posibilă a unui subșir crescător de lungime k + 1. Pentru fiecare valoare, cauți binar prima coadă ≥ ea și o înlocuiești (sau adaugi la final dacă nu există).</p>
{{K1}}
<p>Înlocuirea unei cozi cu o valoare mai mică nu strică niciodată: doar lasă mai mult loc pentru elementele viitoare. <b>Atenție:</b> tails nu e el însuși un subșir valid; doar lungimea lui e răspunsul. Pentru strict crescător folosești „primul ≥”; pentru nedescrescător, „primul &gt;”.</p>`,
quiz:[{q:'tails[k] stochează:',o:[['Cea mai mică coadă a oricărui subșir crescător de lungime k + 1','Cozile mici lasă opțiunile deschise.'],['LIS-ul propriu-zis','Doar lungimea lui are sens.'],['Al k-lea element din a','tails se schimbă pe măsură ce valorile înlocuiesc cozi vechi.']]},
{q:'Pentru LIS strict crescător, cauți în tails:',o:[['Primul element ≥ v','Valorile egale înlocuiesc, nu extind niciodată.'],['Primul element > v','Asta permite valori egale: nedescrescător.'],['Ultimul element < v','Aproape, dar înlocuiești slotul de după el.']]},
{q:'Complexitatea LIS rapid:',o:[['O(n log n)','O căutare binară pe element.'],['O(n)','Nu se cunoaște pentru comparații.'],['O(n²)','Asta e DP-ul simplu.']]}]},
dp2d:{t:'DP 2D: edit distance',cards:`<p>Două secvențe → un tabel 2D. <code>d[i][j]</code> = edit distance între primele i caractere din a și primele j caractere din b.</p>
<p><b>Tranziția:</b> dacă a[i−1] == b[j−1], <code>d[i][j] = d[i−1][j−1]</code> (gratuit). Altfel 1 + min dintre:<br>
• <code>d[i−1][j−1]</code> înlocuire • <code>d[i−1][j]</code> ștergere din a • <code>d[i][j−1]</code> inserare în a.<br>
<b>Baza:</b> d[i][0] = i, d[0][j] = j (doar ștergeri / doar inserări).</p>
<p>Fiecare rând citește doar rândul anterior, așa că păstrezi două rânduri: timp O(m·n), <b>spațiu O(n)</b>. Aceeași formă de tabel rezolvă <b>LCS</b> (potrivire → +1 pe diagonală, altfel max dintre sus/stânga), <b>wildcard / regex matching</b> și <b>unique paths</b> într-o grilă.</p>
<p>Sfat de interviu: desenează un tabel mic (3×3) și completează două celule de mână înainte de cod. Prinde de fiecare dată greșelile de indexare off-by-one.</p>`,
quiz:[{q:'d[i][j] citește ce celule?',o:[['Sus, stânga și diagonala sus-stânga','Ștergere, inserare, înlocuire/potrivire.'],['Doar diagonala','Doar când caracterele se potrivesc.'],['Tot rândul anterior','Doar trei vecini.']]},
{q:'d[i][0] este egal cu:',o:[['i: ștergi toate cele i caractere','Coloana de bază.'],['0','Transformarea a i caractere în "" costă i ștergeri.'],['j','j e 0 aici.']]},
{q:'Spațiul poate scădea la O(n) pentru că:',o:[['Fiecare rând depinde doar de rândul anterior','Păstrezi prev și cur.'],['Tabelul e simetric','Nu este.'],['Ai nevoie doar de diagonală','Și de sus și de stânga.']]}]},
knapsack:{t:'Knapsack 0/1 și subset sum',cards:`<p><b>Knapsack 0/1:</b> fiecare obiect cel mult o dată. Subset sum e forma lui da/nu: pot unele obiecte să dea exact suma T?</p>
<p><b>Starea:</b> <code>d[t]</code> = o submulțime a obiectelor văzute până acum are suma t. Pentru fiecare obiect v, <code>d[t] = d[t] || d[t − v]</code>.</p>
{{K1}}
<p><b>De ce descrescător?</b> Parcurgând t de sus în jos, <code>d[t − v]</code> încă păstrează valoarea de <i>dinainte</i> de acest obiect, deci fiecare obiect e folosit o dată. Parcurgerea crescătoare permite refolosirea lui v: asta e knapsack-ul <b>nelimitat</b> (ca la coin change). Direcția buclei e toată diferența, iar intervievatorii verifică dacă o știi.</p>
<p>Costul e O(n × T): <b>pseudo-polinomial</b>. În regulă când T e mic (≤ 10⁴–10⁵); fără speranță când valorile ajung la 10⁹.</p>`,
quiz:[{q:'La knapsack 0/1 în 1D, de ce parcurgi t descrescător?',o:[['Ca d[t − v] să fie de dinainte de acest obiect: fiecare obiect folosit o dată','Crescător ar permite refolosirea.'],['Pentru localitatea cache-ului','Corectitudine, nu viteză.'],['Nu contează','Schimbă răspunsul.']]},
{q:'O(n × T) se numește pseudo-polinomial pentru că:',o:[['E polinomial în valoarea T, exponențial în numărul de biți ai lui T','Un T mare îl omoară.'],['E de fapt exponențial în n','E liniar în n.'],['Folosește virgulă mobilă','E numai lucru cu întregi; problema e mărimea lui T.']]},
{q:'Împărțirea în două jumătăți cu sume egale se reduce la:',o:[['Subset sum cu ținta total / 2','Dacă totalul e impar, e imposibil.'],['Sortare și tăiere','Nu merge în general.'],['Coin change','Acolo monedele sunt nelimitate.']]}]},
check10:{t:'Verificare: treci testul Unității 10',cards:`<p>Poate fi împărțit array-ul în două părți cu sume egale? Brute force înseamnă 2²⁰⁰. Rezolv-o cu toate testele trecute și unitatea e terminată.</p>`}
});
Object.assign(RO.dsa.P,{
rob:{t:'House robber',s:`<p>Casele de pe un rând conțin <code>a[i]</code> bani. Nu poți jefui două case vecine. Returnează maximul pe care îl poți jefui.</p>`,c:['1 ≤ n ≤ 10⁵, 0 ≤ a[i] ≤ 400','Țintă: timp O(n), spațiu O(1)'],e:[['[1,2,3,1]','4','jefuiești 1 și 3'],['[2,7,9,3,1]','12','2 + 9 + 1']],h:['Casa i fie o jefuiești, fie nu.','Dacă o jefuiești, casa anterioară trebuie sărită.','Ține două numere: cel mai bun total dacă ultima casă a fost jefuită, și dacă n-a fost.']},
coinchange:{t:'Coin change',s:`<p>Returnează cele mai puține monede care formează <code>amount</code> (monede nelimitate din fiecare valoare), sau −1 dacă e imposibil.</p>`,c:['1 ≤ monede ≤ 12, 0 ≤ amount ≤ 10⁴','Țintă: O(amount × monede)'],e:[['[1,2,5], 11','3','5 + 5 + 1'],['[2], 3','-1','']],h:['Greedy (întâi cea mai mare) eșuează pentru [1,3,4], 6.','Fie d[s] = cele mai puține monede pentru suma s. Care ar putea fi ultima monedă?','d[s] = min după monedele c ≤ s din d[s − c] + 1. Atenție la overflow-ul „infinitului”.']},
lis:{t:'Cel mai lung subșir crescător',s:`<p>Returnează lungimea celui mai lung subșir strict crescător (nu neapărat contiguu).</p>`,c:['1 ≤ n ≤ 10⁵','Țintă: O(n log n); O(n²) depășește timpul'],e:[['[10,9,2,5,3,7,101,18]','4','2, 3, 7, 101'],['[7,7,7,7]','1','']],h:['Un DP în O(n²) merge: cel mai lung care se termină la fiecare index. Acum accelerează-l.','Păstrează cea mai mică coadă pentru fiecare lungime de subșir.','Caută binar prima coadă ≥ v și înlocuiește-o; adaugă la final dacă nu există.']},
editdist:{t:'Edit distance',s:`<p>Returnează numărul minim de inserări, ștergeri sau înlocuiri de câte un caracter care transformă a în b.</p>`,c:['0 ≤ |a|, |b| ≤ 2000','Țintă: timp O(|a|·|b|)'],e:[['"horse", "ros"','3','înlocuiești h→r, ștergi r, ștergi e'],['"intention", "execution"','5','']],h:['Folosește un tabel pe prefixe: d[i][j] pentru a[0..i) și b[0..j).','Ultimele caractere egale nu costă nimic: iei diagonala.','Altfel 1 + min(diagonală, sus, stânga). Rândul și coloana de bază sunt 0..n.']},
partition:{t:'Partition equal subset sum',s:`<p>Poate fi împărțit array-ul în două submulțimi cu sume egale? Fiecare element intră în exact o submulțime.</p>`,c:['1 ≤ n ≤ 200, 1 ≤ a[i] ≤ 100','Țintă: O(n × sumă)'],e:[['[1,5,11,5]','true','[1,5,5] și [11]'],['[1,2,3,5]','false','']],h:['Dacă totalul e impar, răspunsul e false. Altfel, ținta e total / 2.','Asta e subset sum: pot unele obiecte să atingă ținta?','Array boolean pe sume; pentru fiecare obiect parcurgi suma descrescător, ca să fie folosit o dată.']}
});
Object.assign(RO.terms.dsa,{
dpintro:[['Subprobleme suprapuse','Aceeași întrebare mai mică e pusă de multe ori, deci cache-ul merită.'],[0,'Recursivitate memoizată vs. completarea unui tabel în ordinea dependențelor.']],
coindp:[['Knapsack nelimitat','Fiecare obiect poate fi folosit de oricâte ori.']],
lisdp:[['Subșir','Elemente păstrate în ordine, nu neapărat vecine.'],[0,'Tehnica array-ului tails pentru LIS în O(n log n).']],
dp2d:[[0,'Numărul minim de inserări, ștergeri și înlocuiri care transformă un șir în altul (Levenshtein).']],
knapsack:[['Pseudo-polinomial','Polinomial într-o valoare numerică (de ex. o sumă țintă), nu în mărimea intrării în biți.']]
});
