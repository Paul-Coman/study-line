/* Romanian: DSA World 11 */
RO.dsa.U[11]={t:'Greedy',k:'Argumente de interschimbare, jump game, programare de intervale'};
Object.assign(RO.dsa.L,{
greedyl:{t:'Când funcționează greedy',cards:`<p>Un algoritm greedy face alegerea cea mai bună local la fiecare pas și nu o mai revizuiește. E rapid și scurt, și <b>adesea greșit</b>. Priceperea e să știi când e sigur.</p>
<p><b>Jump game:</b> ții evidența celui mai îndepărtat index accesibil până acum. Dacă ajungi vreodată pe un index dincolo de el, ești blocat. O singură trecere, spațiu O(1).</p>
{{K1}}
<p><b>Cum justifici greedy (argument de interschimbare):</b> iei orice soluție optimă, arăți că poți înlocui prima ei alegere cu alegerea greedy fără s-o înrăutățești, apoi repeți. Dacă nu poți construi argumentul ăsta, bănuiește un contraexemplu și încearcă cazuri mici. Coin change cu [1,3,4] e exemplul standard în care greedy eșuează.</p>
<p>La interviu, spune-o cu voce tare: „Greedy merge aici pentru că…”. Dacă nu poți termina propoziția, treci la DP.</p>`,
quiz:[{q:'Starea greedy la jump game:',o:[['Cel mai îndepărtat index accesibil până acum','Dacă i îl depășește, ești blocat.'],['Numărul de sărituri','Asta e jump game II.'],['Un tabel DP de booleene','Merge, dar e O(n²).']]},
{q:'Un argument de interschimbare arată că:',o:[['Înlocuirea alegerii unei soluții optime cu cea greedy nu o înrăutățește niciodată','Deci greedy e optim.'],['Greedy e mereu rapid','Viteza nu înseamnă corectitudine.'],['Două rulări greedy dau același rezultat','Irelevant.']]},
{q:'Nu poți justifica alegerea greedy. Cea mai bună mișcare:',o:[['Testezi contraexemple mici, apoi treci la DP','Greedy fără demonstrație e un pariu.'],['Trimiți și speri','Intervievatorii observă.'],['Sortezi intrarea','Sortarea nu face greedy corect.']]}]},
schedl:{t:'Programarea intervalelor',cards:`<p><b>Activity selection:</b> păstrezi cât mai multe intervale care nu se suprapun (echivalent, elimini cât mai puține).</p>
<p><b>Greedy:</b> sortezi după <b>momentul de final</b>; iei fiecare interval care începe la sau după ultimul final păstrat.</p>
{{K1}}
<p><b>De ce după final?</b> Intervalul care se termină primul lasă cel mai mult loc pentru tot restul. Argument de interschimbare: primul interval al oricărei programări optime poate fi înlocuit cu cel care se termină cel mai devreme, fără conflicte.</p>
<p><b>Capcane:</b> sortarea după început eșuează ([1,100] începe primul și blochează tot); și sortarea după lungime eșuează. Dacă capetele care se ating ([1,2],[2,3]) se suprapun depinde de problemă: citește enunțul.</p>`,
quiz:[{q:'După ce sortezi intervalele pentru maximul fără suprapuneri?',o:[['Momentul de final','Finalul cel mai devreme lasă cel mai mult loc.'],['Momentul de început','Un interval lung timpuriu blochează tot.'],['Lungime','Un interval scurt poate intra totuși în conflict cu două.']]},
{q:'Numărul minim de eliminări este egal cu:',o:[['n − maximul de intervale păstrate fără suprapuneri','Același greedy, altă formă a răspunsului.'],['Numărul de perechi care se suprapun','Un interval se poate suprapune cu multe.'],['n − 1','Multe intervale pot coexista fără suprapunere.']]},
{q:'De ce pornești end de la Long.MIN_VALUE și nu de la 0?',o:[['Intervalele pot avea coordonate negative','0 le-ar respinge greșit.'],['Pentru viteză','Corectitudine.'],['Trebuie să fie Long','Ideea e valoarea minimă.']]}]},
gasl:{t:'Sold curent: gas station',cards:`<p>Traseu circular; stația i dă <code>gas[i]</code>, iar segmentul următor costă <code>cost[i]</code>. Găsește startul care completează bucla, sau −1.</p>
<p><b>Două fapte îl fac O(n):</b><br>
1. Dacă totalul de benzină ≥ totalul costurilor, un start funcționează (iar răspunsul e unic aici).<br>
2. Dacă pornești din s și rămâi fără benzină înainte de j, <b>nicio stație dintre s și j nu funcționează nici ea</b>: fiecare a fost atinsă cu ≥ 0 combustibil și tot a eșuat. Deci muți startul la j + 1.</p>
{{K1}}
<p>Aceeași formă de „reset când suma curentă devine negativă” ca la maximum subarray al lui Kadane. Să recunoști tiparul e jumătate din luptă.</p>`,
quiz:[{q:'Rezervorul devine negativ la stația j (start în s). Următorul start:',o:[['j + 1','Nimic din s..j nu poate funcționa.'],['s + 1','Corect, dar O(n²).'],['0','A eșuat deja.']]},
{q:'Dacă totalul de benzină < totalul costurilor:',o:[['Niciun start nu merge: returnezi −1','Nu poți crea combustibil.'],['Pornești din stația cea mai mare','Tot nu e destul combustibil în total.'],['Pornești din 0','Orice start eșuează fără destul combustibil total.']]},
{q:'Ce algoritm clasic are aceeași formă de reset la negativ?',o:[['Maximum subarray al lui Kadane','Renunți la un prefix odată ce e negativ.'],['Dijkstra','Altă idee.'],['Căutare binară','Nu există aici un spațiu de căutare sortat.']]}]},
labelsl:{t:'Greedy cu privire înainte',cards:`<p>Unii algoritmi greedy au nevoie întâi de o precalculare rapidă. <b>Partition labels:</b> împarți un șir în cât mai multe părți astfel încât fiecare literă să apară într-o singură parte.</p>
<p>1. Notezi <b>ultimul index</b> al fiecărei litere.<br>
2. Parcurgi, extinzând finalul părții curente la <code>max(end, last[c])</code>.<br>
3. Când <code>i == end</code>, fiecare literă văzută s-a terminat: tai aici.</p>
<p>E interval merging deghizat: fiecare literă acoperă [first, last], iar părțile sunt grupurile unite. Multe probleme „greedy” sunt de fapt sortare + sweep, sau precalculare + sweep.</p>
<p><b>Alte tipare greedy de știut:</b> codarea Huffman (unești cele două minime cu un heap), task scheduler (întâi sarcina cea mai frecventă, numeri sloturile libere) și minimum platforms / meeting rooms (sweep pe momentele de început și final sortate).</p>`,
quiz:[{q:'Când poți închide partea curentă?',o:[['Când i e egal cu cea mai îndepărtată ultimă apariție văzută în parte','Toate literele ei s-au terminat.'],['Când o literă se repetă','Atunci trebuie să rămână în parte.'],['La fiecare 26 de caractere','Mărimea părții depinde de întinderea literelor.']]},
{q:'Partition labels seamănă cel mai mult cu:',o:[['Unirea intervalelor [first, last] ale fiecărei litere','Aceeași structură.'],['Edit distance','Nu are legătură.'],['Căutare binară','Nu se caută nimic prin înjumătățire.']]},
{q:'Complexitatea în timp:',o:[['O(n): două treceri','Ultimele poziții, apoi sweep-ul.'],['O(n log n)','Nu e nevoie de sortare.'],['O(26ⁿ)','Nu se enumeră nimic; e o parcurgere.']]}]},
check11:{t:'Verificare: treci testul Unității 11',cards:`<p>Împarte șirul în cât mai multe părți, fără ca vreo literă să treacă peste o graniță. Rezolv-o cu toate testele trecute și unitatea e terminată.</p>`}
});
Object.assign(RO.dsa.P,{
canjump:{t:'Jump game',s:`<p>Pornești de la indexul 0; <code>a[i]</code> e lungimea maximă a săriturii din i. Poți ajunge la ultimul index?</p>`,c:['1 ≤ n ≤ 10⁵, 0 ≤ a[i] ≤ 10⁵','Țintă: O(n), spațiu O(1)'],e:[['[2,3,1,1,4]','true','0 → 1 → 4'],['[3,2,1,0,4]','false','orice drum aterizează pe 0']],h:['Nu ai nevoie de drum, doar dacă există.','Ține evidența celui mai îndepărtat index la care poți ajunge.','Dacă indexul curent e dincolo de el, ești blocat.']},
eraseoverlap:{t:'Intervale fără suprapuneri',s:`<p>Returnează numărul minim de intervale de eliminat astfel încât restul să nu se suprapună. Capetele care se ating ([1,2] și [2,3]) nu se suprapun.</p>`,c:['1 ≤ n ≤ 10⁵','Țintă: O(n log n)'],e:[['[[1,2],[2,3],[3,4],[1,3]]','1','elimini [1,3]'],['[[1,2],[1,2],[1,2]]','2','']],h:['Întoarce problema: păstrează cât mai multe.','Ce interval ar trebui păstrat primul?','Sortezi după final; păstrezi orice interval care începe la sau după ultimul final păstrat.']},
gas:{t:'Gas station',s:`<p>Stații pe o buclă. La i primești <code>gas[i]</code>; drumul până la i + 1 costă <code>cost[i]</code>. Returnează indexul de start care completează bucla pornind cu rezervorul gol, sau −1. Răspunsul e unic dacă există.</p>`,c:['1 ≤ n ≤ 10⁵','Țintă: O(n); încercarea fiecărui start depășește timpul'],e:[['gas [1,2,3,4,5], cost [3,4,5,1,2]','3',''],['gas [2,3,4], cost [3,4,3]','-1','']],h:['Când e imposibil indiferent de unde pornești?','Dacă rămâi fără benzină între s și j, ar putea funcționa vreo stație dintre ele?','Resetezi startul la i + 1 ori de câte ori rezervorul devine negativ; verifici totalul la final.']},
labels:{t:'Partition labels',s:`<p>Împarte s (litere mici) în cât mai multe părți astfel încât fiecare literă să apară în cel mult o parte. Returnează mărimile părților, în ordine.</p>`,c:['1 ≤ |s| ≤ 5·10⁵','Țintă: O(n)'],e:[['"ababcbacadefegdehijhklij"','[9,7,8]',''],['"eccbbbbdec"','[10]','']],h:['O parte trebuie să includă fiecare apariție a fiecărei litere pe care o conține.','Precalculează ultimul index al fiecărei litere.','Extinzi finalul în timp ce parcurgi; tai când i ajunge la el.']}
});
Object.assign(RO.terms.dsa,{
greedyl:[['Algoritm greedy','Face alegerea cea mai bună local la fiecare pas și nu o anulează niciodată.'],['Argument de interschimbare','O demonstrație că înlocuirea alegerii unei soluții optime cu cea greedy nu o înrăutățește.']],
schedl:[[0,'Alegerea celor mai multe intervale fără suprapuneri: sortezi după momentul de final.']],
gasl:[['Algoritmul lui Kadane','Maximum subarray, renunțând la suma curentă odată ce devine negativă.']],
labelsl:[[0,'Parcurgerea o singură dată a pozițiilor sortate, menținând o stare mică.']]
});
