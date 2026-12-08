/* Romanian: DSA World 16 */
RO.dsa.U[16]={t:'Interviuri de probă',k:'Probleme de 45 de minute cu cronometru, coach-ul ca intervievator, feedback'};
Object.assign(RO.dsa.L,{
mockhow:{t:'Cum desfășori un interviu de probă',cards:`<p>O rundă de coding durează 45 de minute și ești notat pe patru lucruri: <b>rezolvarea problemei</b>, <b>codul</b>, <b>verificarea</b> și <b>comunicarea</b>. O soluție corectă livrată în tăcere ia o notă mai mică decât una puțin mai lentă, explicată clar.</p>
<p><b>Cei șase pași</b> (ceasul de interviu din fiecare problemă îi urmărește):<br>
1. <b>Clarifici</b> (2–3 min): mărimile intrării, cazurile limită, ce returnezi.<br>
2. <b>Exemple:</b> unul normal, un caz limită, lucrate de mână.<br>
3. <b>Brute force:</b> îl enunți împreună cu costul. Nu-l scrie decât dacă ți se cere.<br>
4. <b>Optimizezi:</b> numești blocajul, alegi un tipar, enunți noua complexitate.<br>
5. <b>Codezi</b> curat, explicând deciziile, nu tastele.<br>
6. <b>Testezi:</b> urmărești exemplul prin cod, apoi cazurile limită. Îți găsești singur bugul înaintea lor.</p>
<p><b>Cum exersezi aici:</b> Exerciții → Interviu de probă alege o problemă deblocată la întâmplare și pornește ceasul. Fă-l cu voce tare, chiar și singur. Apoi cere coach-ului feedback de interviu pe explicație și cod.</p>`,
quiz:[{q:'Vezi soluția optimă imediat. Ar trebui să:',o:[['Menționezi totuși, pe scurt, brute force-ul și de ce e lent','Arată raționamentul din spatele saltului.'],['Începi să scrii cod în tăcere','Comunicarea e notată.'],['Scrii întâi brute force-ul','Doar dacă ți se cere; pierzi timp.']]},
{q:'După ce ai scris codul, înainte să spui „gata”:',o:[['Urmărești un exemplu și cazurile limită prin el','Îți prinzi singur bugurile.'],['Întrebi dacă e corect','Verifică-l întâi singur.'],['Optimizezi mai departe','Întâi verifici.']]},
{q:'Ești blocat de 3 minute. Cea mai bună mișcare:',o:[['Spui ce iei în calcul și de ce nu merge; pui o întrebare precisă','Intervievatorii dau indicii celor care gândesc cu voce tare.'],['Taci până găsești','Tăcerea nu le dă nimic de notat.'],['Schimbi problema','Nu e permis.']]}]},
mock1:{t:'Proba 1: sliding window maximum',cards:`<p><b>Desfășoar-o ca pe o probă reală:</b> pornește ceasul de interviu de mai jos, vorbește cu voce tare și nu deschide indiciile în primele 15 minute.</p>
<p>Pe scurt: pentru fiecare fereastră de mărime k, raportezi maximul ei. Brute force-ul e O(n·k); un heap dă O(n log n). Răspunsul așteptat e O(n), cu un <b>deque monoton</b> de indici cu valori descrescătoare: fața e mereu maximul ferestrei.</p>
<p>Lucruri pe care le va sonda un intervievator: de ce stochezi indici și nu valori (ca să știi când fața iese din fereastră); de ce fiecare index e adăugat și scos cel mult o dată (O(n) amortizat); ce se întâmplă cu duplicatele (scoți la ≤ sau la &lt;, și contează?).</p>`,
quiz:[{q:'De ce deque-ul stochează indici, nu valori?',o:[['Ca să știi când fața a ieșit din fereastră','O compari cu i − k.'],['Indicii sunt mai mici','Nu ăsta e motivul.'],['Valorile pot fi negative','Irelevant.']]},
{q:'Numărul total de operații pe deque pe tot array-ul:',o:[['O(n): fiecare index e adăugat o dată și scos cel mult o dată','Analiză amortizată.'],['O(n·k)','Ăsta e brute force-ul.'],['O(n log n)','Asta e abordarea cu heap.']]}]},
mock2:{t:'Proba 2: word ladder',cards:`<p>Pornește ceasul și trateaz-o ca pe o rundă completă.</p>
<p>Pe scurt: cel mai scurt lanț de modificări de câte o literă de la un cuvânt de start la un cuvânt final, folosind doar cuvinte din dicționar. „Cel mai scurt” într-un graf neponderat înseamnă <b>BFS</b>. Partea interesantă e graful: cuvintele sunt noduri, dar compararea fiecărei perechi e O(n²·L).</p>
<p>Mai bine: din fiecare cuvânt generezi cele L × 25 variante cu o literă schimbată și le cauți într-un hash set: O(n · L · 26). Marchezi cuvintele ca vizitate când le <b>pui în coadă</b>, nu când le scoți, altfel coada se umple de duplicate.</p>
<p>Continuări: BFS bidirecțional (cauți din ambele capete, aproximativ extrăgând radicalul din frontieră); returnarea tuturor drumurilor celor mai scurte (straturi BFS plus liste de părinți).</p>`,
quiz:[{q:'De ce BFS și nu DFS?',o:[['BFS găsește cel mai scurt drum într-un graf neponderat','Strat cu strat.'],['DFS folosește mai multă memorie','De obicei mai puțină, dar nu găsește direct drumurile cele mai scurte.'],['DFS nu poate lucra cu șiruri','Tipul nodului nu contează pentru DFS.']]},
{q:'Marchezi un cuvânt ca vizitat când:',o:[['E pus în coadă','Previne punerea lui de două ori.'],['E scos din coadă','Duplicatele se adună în coadă.'],['Se termină căutarea','Prea târziu.']]}]},
behavioral:{t:'Runde comportamentale',cards:`<p>Buclele de interviuri big-tech includ cel puțin o rundă comportamentală, iar pentru candidații seniori ea decide adesea nivelul. Pregătește <b>5–6 povești</b> pe care le poți adapta la majoritatea întrebărilor: o problemă tehnică grea, un conflict, un eșec, leadership fără autoritate formală, un termen strâns, mentorat.</p>
<p><b>STAR</b>: <b>Situation</b> (2 propoziții de context), <b>Task</b> (responsabilitatea ta), <b>Action</b> (ce ai făcut <i>tu</i>: aici merge cea mai mare parte a timpului, și spui „eu”, nu „noi”), <b>Result</b> (cifre dacă se poate și ce ai învățat).</p>
<p><b>Greșeli frecvente:</b> prea mult context; descrii munca echipei; niciun rezultat măsurabil; un „eșec” care e de fapt o laudă deghizată; dai vina pe alții în poveștile despre conflicte.</p>
<p>Munca ta pe AAOS și SDV e o sursă puternică: migrări de platformă, debugging între echipe, câștiguri de performanță sau de timp de boot și constrângerile de siguranță sunt exact anvergura pe care o caută intervievatorii pentru seniori.</p>`,
quiz:[{q:'Unde ar trebui să meargă cea mai mare parte a timpului unui răspuns STAR?',o:[['Action: ce ai făcut tu concret','Asta se evaluează.'],['Situation','Ține contextul scurt.'],['Result','Important, dar scurt.']]},
{q:'„Am migrat serviciul și a mers bine.” Ce lipsește?',o:[['Acțiunile tale individuale și un rezultat măsurabil','Spune „eu” și dă cifre.'],['Mai multe nume de echipe','Nu asta e problema.'],['Jargon tehnic','Claritatea contează mai mult.']]}]},
check16:{t:'Verificare: costul minim pentru a conecta toate punctele',cards:`<p>Ultimul nivel. Pornește ceasul de interviu și rezolv-o ca pe ceva real: clarifici, brute force, optimizezi, codezi, testezi. Conectezi fiecare punct cu distanța Manhattan totală minimă: un arbore parțial de cost minim.</p>
<p>Rezolv-o cu toate testele trecute și întregul curs e terminat.</p>`}
});
Object.assign(RO.dsa.P,{
slidingmax:{t:'Sliding window maximum',s:`<p>Returnează maximul fiecărei ferestre contigue de mărime k, de la stânga la dreapta.</p>`,c:['1 ≤ k ≤ n ≤ 2·10⁵','Țintă: O(n)'],e:[['[1,3,-1,-3,5,3,6,7], k = 3','[3,3,5,5,6,7]',''],['[1], k = 1','[1]','']],h:['Când sosește o valoare nouă, ce valori mai vechi nu mai pot fi niciodată maxime?','Orice valoare mai mică din stânga ei, din fereastră, e dominată.','Ții un deque de indici cu valori descrescătoare; scoți fața când iese din fereastră.']},
ladder:{t:'Word ladder',s:`<p>Returnează numărul de cuvinte din cea mai scurtă secvență de la begin la end, schimbând câte o literă, unde fiecare cuvânt de după begin e în words. Returnează 0 dacă e imposibil. begin nu trebuie să fie în listă.</p>`,c:['1 ≤ |words| ≤ 20.000, toate cu litere mici, aceeași lungime ≤ 10','Compararea fiecărei perechi de cuvinte e prea lentă'],e:[['"hit" → "cog", [hot,dot,dog,lot,log,cog]','5','hit → hot → dot → dog → cog'],['la fel, fără "cog"','0','']],h:['Cel mai scurt drum, muchii neponderate: ce parcurgere?','Generezi vecinii schimbând fiecare poziție cu fiecare literă și verifici într-un hash set.','Marchezi cuvintele ca văzute când le pui în coadă.']},
star:{t:'Povestea ta STAR',s:`<p>Scrie o poveste reală din munca ta, în formă STAR, așa cum ai spune-o în aproximativ două minute. Alege ceva cu profunzime tehnică și un rezultat măsurabil.</p>`,c:['Sub ~300 de cuvinte','„Eu” pentru acțiunile tale, cifre în rezultat','O lecție învățată clară'],e:[],h:['Alege o poveste în care ai luat o decizie pe care alții n-au luat-o, nu doar una în care ai muncit mult.','Redu Situation la două propoziții. Cheltuie cuvintele pe acțiunile tale și pe motivele alegerilor.','Un rezultat are nevoie de o cifră: latență, rată de crash-uri, timp de boot, zile economisite, incidente evitate.'],
fn:`Întrebare: „Povestește-mi despre cea mai grea problemă tehnică pe care ai rezolvat-o recent.”

Situation:

Task:

Action (ce am făcut eu):

Result (cu cifre) și ce am învățat:
`,
ref:'Notează structura, nu tehnologia. Solid: Situation ≤ 2–3 propoziții, cu exact cât context trebuie; Task enunță responsabilitatea proprie a candidatului și de ce era grea; Action e partea majoritară, la persoana întâi, cu decizii concrete, alternative luate în calcul și compromisuri (de ex. cum a diagnosticat, ce a încercat întâi și de ce a eșuat, cum a obținut acordul celorlalți); Result cuantificat (de ex. „cold boot −1,8 s”, „rata de ANR de la 0,4% la 0,05%”, „am deblocat 3 echipe”) plus o lecție autentică. Marchează WEAK dacă e mai mult „noi”, fără cifre, peste o treime e context sau rezultatul e vag („a mers bine”). Dă 2–3 sugestii concrete de rescriere și pune o întrebare de continuare pe care probabil ar pune-o un intervievator.'},
mst:{t:'Costul minim pentru a conecta toate punctele',s:`<p>Puncte în plan; conectarea a două costă distanța lor Manhattan |x₁ − x₂| + |y₁ − y₂|. Returnează costul total minim pentru a conecta toate punctele (un drum între oricare două).</p>`,c:['1 ≤ n ≤ 2000, |x|, |y| ≤ 10⁹','Totalul poate depăși Int: returnează Long'],e:[['[[0,0],[2,2],[3,10],[5,2],[7,0]]','20',''],['[[3,12],[-2,5],[-4,1]]','18','']],h:['E un arbore parțial de cost minim peste un graf complet.','Kruskal are nevoie de toate cele n² muchii sortate. Prim cu un array simplu de distanțe e O(n²) și nu are nevoie de heap.','Ții dist[v] = cea mai ieftină muchie de la arbore la v; adaugi repetat cel mai apropiat punct din afară și relaxezi.']}
});
Object.assign(RO.terms.dsa,{
mockhow:[['Verificare','Testarea propriului cod urmărind exemple și cazuri limită înainte să-l declari gata.']],
mock1:[['Deque monoton','Un deque ținut sortat, astfel încât fața e mereu cea mai bună valoare a ferestrei.']],
mock2:[['BFS bidirecțional','Cauți din ambele capete și te oprești când frontierele se întâlnesc.']],
behavioral:[[0,'Situation, Task, Action, Result: o structură pentru răspunsurile comportamentale.']],
check16:[['Arbore parțial de cost minim','Cel mai ieftin set de muchii care conectează toate nodurile, fără cicluri.'],['Algoritmul lui Prim','Construiește un MST adăugând repetat cea mai ieftină muchie care iese din arbore.']]
});
