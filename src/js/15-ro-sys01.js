/* Romanian: System Design Unit 1 */
RO.sys.U[1]={t:'Interviul de design și arhitectura aplicației',k:'Cum decurge runda, cerințe și estimări pe mobil, straturi și unidirectional data flow'};
Object.assign(RO.sys.L,{
sdframe:{t:'Cum decurge runda de design',cards:`
<p>O rundă de system design pe mobil durează 45–60 de minute și pornește de la un enunț deschis: „Proiectează feed-ul Instagram”, „Proiectează o aplicație de chat” sau, pentru roluri de platformă, „Proiectează un system service care…”. Nimeni nu așteaptă un design terminat. Intervievatorul urmărește cum <b>structurezi o problemă ambiguă</b> și cum <b>argumentezi compromisurile</b>.</p>
<table><thead><tr><th>Etapă</th><th>Timp</th><th>Ce produci</th></tr></thead><tbody>
<tr><td>Clarificare</td><td>5–10 min</td><td>Funcționalitățile de bază, constrângerile, ce rămâne în afara scopului, cifre aproximative</td></tr>
<tr><td>Nivel înalt</td><td>10–15 min</td><td>Componentele clientului, contractul API, modelul de date</td></tr>
<tr><td>Deep dive</td><td>15–20 min</td><td>Una sau două părți grele în detaliu: sync, paginare, caching, un API Binder</td></tr>
<tr><td>Încheiere</td><td>5 min</td><td>Compromisuri, moduri de eșec, monitorizare, ce ai face mai departe</td></tr></tbody></table>
<p><b>Mobilul nu e design de backend.</b> Backend-ul e de obicei o cutie în spatele unui contract API pe care îl definești <i>tu</i>. Profunzimea e pe client: comportament offline, data layer, sync, eficiență în rețea, performanță și baterie. Dacă intervievatorul vrea detalii de server, le va cere.</p>
<p><b>Rundele de platformă (AOSP)</b> mută profunzimea la granițele dintre procese: ce proces deține starea, interfața Binder, verificările de permisiuni, threading-ul, ce se întâmplă când moare un client și cum rămâne API-ul compatibil de la un release la altul.</p>
<p><b>Ce te angajează:</b> conduci discuția, fiecare alegere vine cu un motiv și un cost, și verifici direcția („Aș intra mai adânc în sync, sau preferi paginarea?”). <b>Ce te scufundă:</b> să numești biblioteci în loc de decizii, 20 de minute pe sharding de server și nicio cifră.</p>`,
quiz:[
{q:'Enunțul e „Proiectează o aplicație ca Instagram”. Care e primul pas?',o:[['Întrebi ce funcționalități intră în scop, ce trebuie să meargă offline și care e scala aproximativă','Scopul decide tot restul, iar intervievatorul are adesea o zonă anume în minte.'],['Desenezi MVVM cu Compose, Hilt și Retrofit','Ăsta e un stack de implementare, nu un design. Sare peste cerințele care l-ar justifica.'],['Începi cu schema bazei de date pentru postări','Schema vine după ce știi ce funcționalități și ce comportament offline îți trebuie.']]},
{q:'Într-o rundă de design mobil, backend-ul e de obicei:',o:[['O cutie în spatele unui contract API pe care îl definești, explorată doar la cerere','Profunzimea e așteptată pe client. Contractul API contează totuși mult.'],['Proiectat în detaliu, cu sharding și load balancere','Asta e o rundă de backend. Timpul pierdut acolo lasă clientul superficial.'],['Ignorat complet','Forma API-ului (paginare, delte, idempotență) dictează designul clientului, deci trebuie să fie pe tablă.']]},
{q:'Spui „Aș folosi Room aici.” Ce face răspunsul puternic?',o:[['Motivul și costul: interogări și Flow-uri observabile, cu prețul migrărilor de schemă','Intervievatorii notează compromisul, nu numele bibliotecii.'],['Să pomenești cea mai nouă versiune de Room','Numerele de versiune nu spun nimic despre design.'],['Să spui că o recomandă Google','Un apel la autoritate nu e un motiv. Spune ce problemă rezolvă aici.']]}
]},
sdreqs:{t:'Cerințe, constrângeri și cifre',cards:`
<p><b>Cerințele funcționale</b> sunt ce pot face utilizatorii. Alege trei până la cinci pentru fluxul de bază și spune-le cu voce tare: „văd un feed, dau like unei postări, postez o poză”. Tot restul merge pe o listă explicită <b>în afara scopului</b>, ca intervievatorul să te poată redirecționa devreme.</p>
<p><b>Cerințele non-funcționale</b> sunt locul unde trăiește designul mobil:</p>
<ul><li><b>Offline:</b> doar citire, sau și scriere offline cu sync mai târziu?</li>
<li><b>Latența percepută:</b> timpul până la primul conținut la cold start, servit adesea dintr-un cache local.</li>
<li><b>Baterie și date:</b> fără bucle de polling; respectă rețelele cu plată la volum; grupează munca.</li>
<li><b>Gama de dispozitive:</b> min SDK, dispozitive cu puțin RAM, ecrane mici, stocare lentă.</li>
<li><b>Mărimea aplicației, confidențialitate, securitate, accesibilitate, localizare.</b></li></ul>
<p><b>Estimările rapide</b> privesc dispozitivul la fel de mult ca serverul. O pagină de feed cu 20 de elemente a ~1 KB JSON fiecare înseamnă 20 KB. Treizeci de miniaturi a câte 60 KB pe ecran, zece ecrane pe sesiune, fac cam 18 MB descărcați. Asta justifică un cache de imagini pe disc cu buget (să zicem 250 MB) și variante mai mici ale imaginilor. DAU și QPS-ul de vârf contează pentru API și pentru fan-out-ul de push, nu pentru designul clientului în sine.</p>
<p><b>Constrângerile schimbă designul.</b> „Trebuie să meargă pe 2G” înseamnă payload-uri mici, caching agresiv și poate protobuf. „Tabletă și pliabil” înseamnă layout-uri adaptive și stare care supraviețuiește schimbărilor de configurație. Întreabă de ele în loc să ghicești.</p>`,
quiz:[
{q:'Care dintre acestea e o cerință non-funcțională?',o:[['Feed-ul afișează conținut din cache în maximum 1 s la cold start','Constrânge calitatea (latența), nu funcționalitățile.'],['Utilizatorii pot da like unei postări','E o cerință funcțională: ceva ce poate face un utilizator.'],['UI-ul e construit cu Jetpack Compose','E o alegere de implementare, nu o cerință.']]},
{q:'30 de miniaturi pe ecran a câte 60 KB, iar un utilizator derulează 10 ecrane pe sesiune. Cât se descarcă, aproximativ?',o:[['Cam 18 MB','30 × 60 KB = 1,8 MB pe ecran, înmulțit cu 10 ecrane.'],['Cam 1,8 MB','Asta e un singur ecran.'],['Cam 180 MB','Greșit cu un factor de zece.']]},
{q:'De ce spui cu voce tare lista „în afara scopului”?',o:[['Intervievatorul te poate corecta devreme, iar timpul tău merge unde se dau notele','Presupunerile tăcute sunt felul în care oamenii pierd 20 de minute pe lucrul greșit.'],['Scurtează designul ca să termini la timp','Scopul nu e să termini, ci să-ți țintești timpul.'],['Intervievatorii cer un document formal de scop','Nu există document formal. E un instrument de conversație.']]}
]},
sdarch:{t:'Arhitectura aplicației și fluxul datelor',cards:`
<p>Majoritatea răspunsurilor de design Android pornesc de la același schelet. Desenează-l repede, apoi petrece timpul pe ce e specific problemei.</p>
<ul><li><b>Stratul UI:</b> ecrane (Compose sau View-uri) și state holders (ViewModel-uri) care expun un singur <code>StateFlow&lt;UiState&gt;</code>.</li>
<li><b>Stratul domain</b> (opțional): use case-uri care combină repository-uri. Adaugă-l când logica e partajată sau complexă, nu implicit.</li>
<li><b>Data layer:</b> repository-uri care dețin un tip de date și decid de unde vin, plus surse de date (Room, DataStore, clientul API).</li></ul>
<p><b>Unidirectional data flow:</b> starea curge în jos, evenimentele în sus. UI-ul nu modifică niciodată datele direct. Trimite un eveniment, ViewModel-ul apelează repository-ul, repository-ul scrie, iar noua stare se întoarce printr-un stream observat. UI-ul devine o funcție de stare și există un singur loc care poate greși.</p>
<p><b>Single source of truth:</b> fiecare bucată de date are un singur proprietar. Pentru aplicațiile care merg offline, proprietarul e baza de date locală, iar rețeaua doar scrie în ea. Mai multe în unitatea următoare.</p>
<p><b>Detalii de lifecycle care apar:</b> ViewModel-urile supraviețuiesc schimbărilor de configurație, dar <i>nu</i> morții procesului, așa că ții argumentele de navigare și starea mică de UI în <code>SavedStateHandle</code> și reîncarci restul din repository. Repository-urile sunt main-safe și primesc dispatcher-ele prin injecție, ceea ce le face testabile. Dependency injection (Hilt) îți permite să schimbi sursele de date în teste și în modulele de feature.</p>`,
quiz:[
{q:'Cine ar trebui să decidă „datele din cache sunt prea vechi ca să le arăt”?',o:[['Repository-ul din data layer','Politica de prospețime ține de proprietarul datelor, ca fiecare ecran să primească același răspuns.'],['ViewModel-ul fiecărui ecran','Atunci două ecrane pot să nu fie de acord asupra acelorași date.'],['Composable-ul, pe baza unui timestamp','Codul de UI trebuie să afișeze starea, nu să facă politică de date.']]},
{q:'Procesul e omorât cât utilizatorul e pe un ecran de detalii. Ce readuce id-ul elementului?',o:[['SavedStateHandle (argumentele de navigare), apoi o reîncărcare din repository','SavedStateHandle e restaurat după moartea procesului; datele vin din sursa de adevăr.'],['ViewModel-ul, care supraviețuiește morții procesului','ViewModel-urile supraviețuiesc doar schimbărilor de configurație.'],['Un câmp static într-un singleton','Starea statică moare odată cu procesul.']]},
{q:'Utilizatorul apasă Like. Care flux e unidirecțional?',o:[['Eveniment UI → ViewModel → repository-ul scrie → datele observate emit → stare UI nouă','O singură direcție, un singur proprietar al datelor.'],['UI-ul colorează inima local și apelează singur API-ul','Când apelul eșuează, UI-ul și datele nu mai sunt de acord.'],['ViewModel-ul își modifică propria listă, apoi apelează API-ul','Asta creează o a doua sursă de adevăr care se depărtează de repository.']]}
]},
x1:{t:'Checkpoint: scopul unei aplicații de podcast',cards:`
<p>Primele zece minute ale unei runde reale: cerințe, constrângeri, cifre aproximative și o imagine de ansamblu. Când coach-ul acceptă schița, unitatea e completă.</p>`}
});
RO.sys.P.p1={t:'Scopul și schița unui player de podcast',fn:`Funcționale (3-5):
-

Non-funcționale:
-

În afara scopului:
-

Cifre (arată calculul):
-

Componente (UI / date / fundal):
-

Flux: utilizatorul apasă Play pe un episod descărcat, fără rețea:
- `,s:`<p>„Proiectează o aplicație de podcast pentru Android.” Intervievatorul adaugă: utilizatorii se abonează la emisiuni, ascultă episoade în streaming sau le descarcă și se așteaptă ca redarea să continue cu ecranul stins. Mulți ascultă la metrou, fără semnal.</p><p>Scrie partea de scop și schița de nivel înalt pe care ai spune-o în primele 10–15 minute. Include cel puțin o estimare de stocare sau de date, cu calculul ei.</p>`,
c:['10–25 de rânduri, fără cod','Numește o componentă doar împreună cu motivul pentru care există'],
h:['Ascultatul la metrou înseamnă offline. Ce anume trebuie să meargă offline: redarea, lista de episoade, poziția de redare sau toate trei?','Redarea cu ecranul stins cere un anumit tip de componentă Android care rămâne pornită și afișează o notificare. Care, și ce bibliotecă media ajută?','Estimează stocarea: o oră de audio la 64 kbps are cam 28 MB. Câte descărcări ai permite înainte să ștergi ceva, și cum alegi ce ștergi?']};
