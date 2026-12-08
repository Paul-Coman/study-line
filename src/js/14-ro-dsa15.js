/* Romanian: DSA World 15 */
RO.dsa.U[15]={t:'Bazele system design',k:'Scalabilitate, caching, sharding, cozi, compromisuri de consistență'};
Object.assign(RO.dsa.L,{
sdframe:{t:'Un cadru pentru interviurile de design',cards:`<p>Rundele de system design (45–60 min) răsplătesc structura. Intervievatorii notează cum <b>conduci conversația</b>, nu dacă numești baza de date „corectă”.</p>
<p><b>1. Cerințe (5 min):</b> funcționale (ce fac utilizatorii) și non-funcționale (scară, latență, disponibilitate, consistență). Notează cifrele.<br>
<b>2. Estimări (5 min):</b> cereri pe secundă, stocare pe an, raportul citiri/scrieri. Ordinul de mărime e de ajuns.<br>
<b>3. API și model de date:</b> câteva endpoint-uri, tabelele sau documentele principale și tiparele de acces.<br>
<b>4. Design de ansamblu:</b> clienți → load balancer → servicii stateless → cache → bază de date, plus cozi pentru munca asincronă.<br>
<b>5. Aprofundări:</b> cele 1–2 părți cele mai grele (chei fierbinți, fan-out, ordonare). <b>6. Blocaje și compromisuri.</b></p>
<p><b>Cifre utile:</b> o zi ≈ 86.400 s ≈ 10⁵ s. 1 M cereri/zi ≈ 12 RPS. Citire din memorie ~100 ns, citire de pe SSD ~100 µs, dus-întors în același datacenter ~0,5 ms, între continente ~100 ms.</p>`,
quiz:[{q:'100 de milioane de cereri pe zi înseamnă aproximativ:',o:[['~1.200 pe secundă','10⁸ / 10⁵ ≈ 10³.'],['~100 pe secundă','Greșit de 10×.'],['~100.000 pe secundă','Greșit de 100×.']]},
{q:'Ce ar trebui să vină înainte să desenezi cutii?',o:[['Cerințele și estimările aproximative','Ele decid ce cutii contează.'],['Alegerea bazei de date','Prematur fără tiparele de acces.'],['Scrierea codului','Nu într-o rundă de design.']]},
{q:'Aprofundările ar trebui să meargă la:',o:[['Părțile cele mai grele și cele mai sensibile la scară','Acolo stau compromisurile.'],['Pagina de login','De obicei nu e partea interesantă.'],['Fiecare componentă în mod egal','Nu e timp pentru asta.']]}]},
cachingl:{t:'Caching',cards:`<p>Cache-urile schimbă prospețimea pe viteză. Întrebările sunt <b>unde</b>, <b>ce</b> și <b>cât de vechi e acceptabil</b>.</p>
<p>• <b>Cache-aside</b> (cel mai des): citești din cache; la un miss, citești din DB și populezi cache-ul. Scrierile merg în DB și <b>invalidează</b> (șterg) cheia din cache.<br>
• <b>Write-through:</b> scrii în cache și în DB împreună. Date mai proaspete, scrieri mai lente.<br>
• <b>Write-back:</b> scrii în cache, golești mai târziu. Rapid, riscă pierderi de date.</p>
<p><b>Evacuare:</b> LRU e implicit; TTL-urile limitează vechimea. <b>Moduri de eșec de menționat:</b> <i>stampede</i> (o cheie fierbinte expiră și mii de cereri lovesc DB-ul: folosești request coalescing sau reîmprospătare timpurie), <i>chei fierbinți</i> (o cheie de celebritate supraîncarcă un shard: o replici sau adaugi un cache local) și <i>inconsistență</i> (ștergi după scrierea în DB, nu înainte).</p>
<p>Straturi: browser și CDN pentru conținut static, cache-uri în proces pentru date mici și fierbinți, un cache partajat (Redis/Memcached) pentru tot restul.</p>`,
quiz:[{q:'La cache-aside, după actualizarea DB-ului ar trebui să:',o:[['Ștergi (invalidezi) cheia din cache','Următoarea citire o repopulează.'],['Lași cache-ul în pace','Cititorii ar vedea date vechi până la TTL.'],['Scrii întâi noua valoare în cache','Cursele pot lăsa valori vechi.']]},
{q:'O cheie populară expiră și DB-ul e inundat. Asta e:',o:[['Un cache stampede','Unești cererile sau reîmprospătezi devreme.'],['O partiție fierbinte','Înrudit, dar aici e vorba de expirare.'],['Pierdere la write-back','Nu sunt implicate scrieri.']]},
{q:'Caching-ul write-back riscă:',o:[['Pierderea scrierilor dacă cache-ul cade înainte de golire','Viteză schimbată pe durabilitate.'],['Citiri lente','Citirile sunt rapide.'],['Nimic','Riscă pierderi de date.']]}]},
shardingl:{t:'Replicare, sharding, consistent hashing',cards:`<p><b>Replicarea</b> copiază datele pentru disponibilitate și scalarea citirilor: un leader preia scrierile, follower-ii servesc citirile (cu întârziere de replicare). <b>Sharding</b>-ul împarte datele pe mai multe mașini pentru scalarea scrierilor și a volumului.</p>
<p><b>Alegerea unui shard:</b> <code>hash(key) % N</code> e simplu, dar schimbarea lui N remapează aproape fiecare cheie. <b>Consistent hashing</b> pune nodurile și cheile pe un inel; o cheie aparține primului nod în sensul acelor de ceasornic. Adăugarea sau eliminarea unui nod mută doar cheile de lângă el: aproximativ 1/N dintre ele.</p>
<p><b>Noduri virtuale:</b> fiecare server apare în multe poziții pe inel, ceea ce echilibrează încărcarea și lasă cheile unui nod eliminat să se împrăștie pe toți supraviețuitorii în loc să cadă pe un singur vecin.</p>
{{K1}}
<p><b>Alegerea cheii de shard</b> e adevărata decizie: ar trebui să împrăștie încărcarea uniform și să țină datele înrudite împreună. Un user id e adesea bun; un timestamp e o greșeală clasică de shard fierbinte.</p>`,
quiz:[{q:'Cu hash % N, trecerea de la 10 la 11 servere mută:',o:[['Aproape toate cheile','Majoritatea cheilor își schimbă restul.'],['Aproximativ 1/11 din chei','Asta e la consistent hashing.'],['Nicio cheie','Modulul se schimbă.']]},
{q:'Nodurile virtuale ajută în principal la:',o:[['Încărcare uniformă și împrăștierea cheilor unui nod căzut','Multe arcuri mici în loc de câteva mari.'],['Hashing mai rapid','Adaugă puncte, nu viteză.'],['Consistență puternică','Nu are legătură.']]},
{q:'De ce un timestamp e o cheie de shard proastă?',o:[['Toate scrierile curente ajung pe același shard','Un shard fierbinte.'],['Timestamp-urile nu pot fi hash-uite','Ba se poate.'],['E prea mic','Mărimea nu e problema.']]}]},
queuesl:{t:'Cozi și muncă asincronă',cards:`<p>O <b>coadă de mesaje</b> (Kafka, SQS, RabbitMQ) decuplează producătorii de consumatori: absoarbe vârfurile, lasă munca lentă să se facă mai târziu și lasă serviciile să cadă independent.</p>
<p>• <b>Livrare:</b> majoritatea sistemelor sunt <b>at-least-once</b>. Vor apărea duplicate, deci consumatorii trebuie să fie <b>idempotenți</b>: stochezi un id de mesaj procesat sau faci operația repetabilă natural (set, nu increment).<br>
• <b>Ordonare:</b> de obicei garantată doar per partiție. Partiționezi după cheia a cărei ordine contează (de ex. user id).<br>
• <b>Reîncercări</b> cu backoff exponențial și jitter; după N eșecuri, o <b>dead-letter queue</b> pentru inspecție.<br>
• <b>Back-pressure:</b> urmărești întârzierea consumatorilor; scalezi consumatorii până la numărul de partiții.</p>
<p><b>Fan-out</b>-ul (un eveniment → multe livrări, ca notificările sau un news feed) e locul unde cozile strălucesc: scrii o dată, lași worker-ii să-l extindă.</p>`,
quiz:[{q:'Livrarea at-least-once înseamnă că consumatorii trebuie să fie:',o:[['Idempotenți','Procesarea unui duplicat trebuie să fie inofensivă.'],['Single-threaded','Nu e necesar.'],['Sincroni','Nu are legătură.']]},
{q:'Kafka garantează ordonarea:',o:[['În interiorul unei partiții','Partiționezi după cheia a cărei ordine contează.'],['În tot topic-ul','Doar per partiție.'],['Niciodată','Per partiție o garantează.']]},
{q:'Un mesaj eșuează mereu. După N reîncercări ar trebui să meargă în:',o:[['O dead-letter queue','Îl inspectezi fără să blochezi restul.'],['Fața cozii','Ar bloca totul pentru totdeauna.'],['Nicăieri: îl arunci','Pierzi date pe tăcute.']]}]},
consistl:{t:'Consistență și disponibilitate',cards:`<p><b>CAP</b>, enunțat precis: în timpul unei <b>partiții</b> de rețea, un store distribuit trebuie să aleagă între <b>consistență</b> (fiecare citire vede ultima scriere, sau dă eroare) și <b>disponibilitate</b> (fiecare cerere primește un răspuns, posibil vechi). Fără partiție le poți avea pe amândouă; compromisul de zi cu zi e <b>latență vs consistență</b> (PACELC).</p>
<p><b>Niveluri de consistență:</b> puternică (linearizabilă), read-your-writes, citiri monotone, eventuală. Alegi per funcționalitate: soldul unui cont bancar cere consistență puternică; un contor de like-uri e în regulă eventual.</p>
<p><b>Quorum-uri:</b> cu N replici, scrierea în W și citirea din R unde <code>R + W &gt; N</code> garantează că o citire se suprapune cu ultima scriere.</p>
<p><b>Tranzacții distribuite:</b> two-phase commit e lent și se blochează la căderea coordonatorului; majoritatea sistemelor preferă <b>saga</b>-uri (o secvență de tranzacții locale cu acțiuni de compensare) plus chei de idempotență.</p>`,
quiz:[{q:'Alegerea din CAP contează doar:',o:[['În timpul unei partiții de rețea','Atunci alegi C sau A.'],['Tot timpul','Fără partiții le poți avea pe amândouă.'],['Când cade un disc','Asta ține de durabilitate.']]},
{q:'N = 3 replici. Ce R/W garantează citirea ultimei scrieri?',o:[['R = 2, W = 2','2 + 2 > 3: mulțimile se suprapun.'],['R = 1, W = 1','1 + 1 ≤ 3: o poate rata.'],['R = 1, W = 2','1 + 2 = 3: nu e strict mai mare.']]},
{q:'Saga-urile înlocuiesc tranzacțiile distribuite cu:',o:[['Tranzacții locale plus acțiuni de compensare','Pași de anulare în loc de un lock global.'],['Un singur lock global','Exact ce evită.'],['Ștergeri eventuale','Nu e o tehnică reală; saga-urile compensează.']]}]},
check15:{t:'Verificare: proiectează un URL shortener',cards:`<p>Clasica primă rundă de system design. Treci prin cerințe, estimări, API, model de date, generarea ID-urilor, caching și scalare. Treci de evaluare și unitatea e terminată.</p>`}
});
Object.assign(RO.dsa.P,{
ring:{t:'Inel de consistent hashing',s:`<p>Fiecare nod e plasat în <code>replicas</code> puncte: <code>"$id#$i".hashCode()</code> pentru i în 0 until replicas. Poziția unei chei e <code>key.hashCode()</code>. Proprietarul ei e nodul din primul punct ≥ acea poziție (ordine Int cu semn), revenind la cel mai mic punct. Dacă două noduri au același punct, câștigă id-ul mai mic lexicografic. Returnează "none" când inelul e gol.</p>`,c:['1 ≤ replicas ≤ 100','Până la 10⁵ operații; căutări O(log puncte)'],e:[['replicas 3: add A; add B; get alice; remove A; get alice','A, B','eliminarea lui A mută doar cheile lui A'],['replicas 2: get x; add A; remove A; get x','none, none','']],h:['Ai nevoie de „primul punct la sau după p”: ce structură răspunde rapid la asta?','Un TreeMap<Int, …> îți dă ceilingEntry; dacă e null, revii la firstEntry.','Stochezi un set sortat de id-uri pe punct, ca coliziunile și eliminările să se comporte corect.']},
notify:{t:'Proiectează un sistem de notificări',s:`<p>Proiectează un serviciu pe care alte echipe îl apelează ca să trimită notificări (push, email, SMS) utilizatorilor. Așteaptă-te la 10 milioane de utilizatori și vârfuri de 50.000 de notificări pe secundă în timpul campaniilor. Utilizatorii pot renunța per canal.</p>`,c:['Cifre aproximative pentru debit și stocare','Drumul unei notificări cap-coadă','Cum sunt tratate duplicatele, eșecurile și căderile furnizorilor'],e:[],h:['Separă acceptarea unei cereri de livrarea ei. Ce stă între ele?','Fiecare canal are propriul furnizor și propriile moduri de eșec: o coadă pe canal?','Un worker cade după ce a trimis, dar înainte de confirmare. Ce vede utilizatorul și cum previi asta?'],
fn:`Cerințe și scară:

API și model de date:

Arhitectură (componente și flux):

Fiabilitate: reîncercări, duplicate, ordonare:

Preferințele utilizatorilor, rate limits și blocaje:
`,
ref:'Răspuns solid: cerințe (API de trimitere, canale push/email/SMS, template-uri, preferințe de canal per utilizator/opt-out, programare opțională; non-funcționale: vârfuri de debit de 50k/s, at-least-once cu deduplicare, latență mică pentru push, audit). Estimări: vârf de 50k/s; stocarea log-ului de notificări ~ mărime × volum, cu TTL. API: POST /notifications {userIds|segment, template, params, channels, idempotencyKey}. Flux: serviciul API validează + persistă cererea (cheie de idempotență) → pune în coadă → worker-ii de fan-out extind segmentele la utilizatori, verifică preferințele/opt-out și rate limit-urile per utilizator → cozi per canal (push/email/SMS) → worker-ii de canal apelează furnizorii (APNs/FCM, furnizori de email/SMS) → actualizări de stare/log. Fiabilitate: cozi at-least-once, trimiteri idempotente prin deduplicare pe notificationId+canal, reîncercări cu backoff exponențial + jitter, DLQ, circuit breakers și failover între furnizori, rate limit per furnizor. Ordonarea de obicei nu e necesară. Scalare: partiționezi cozile, autoscalezi worker-ii, pui preferințele în cache. Marchează WEAK dacă API-ul apelează furnizorii sincron, nu există coadă sau duplicatele/reîncercările nu sunt tratate.'},
urlshort:{t:'Proiectează un URL shortener',s:`<p>Proiectează un serviciu ca bit.ly: creezi un link scurt pentru un URL lung și redirecționezi vizitatorii. Presupune 100 de milioane de linkuri noi pe lună și un raport citiri/scrieri de 100:1.</p>`,c:['Cifre pentru scrieri/s, citiri/s și stocarea pe 5 ani','Cum sunt generate codurile scurte fără coliziuni','Cum rămân redirecționările rapide la vârf'],e:[],h:['100 M pe lună înseamnă câte pe secundă? Iar citirile sunt de 100× mai multe.','7 caractere base-62 dau 62⁷ ≈ 3,5·10¹² coduri. Hash și verificare, sau un contor?','Drumul de citire e drumul fierbinte: ce poate servi o redirecționare fără să atingă baza de date?'],
fn:`Cerințe (funcționale, non-funcționale):

Estimări (QPS, stocare):

API:

Model de date și generarea ID-urilor:

Drumul de citire, caching, scalare:

Compromisuri și extra (analytics, expirare, abuz):
`,
ref:'Răspuns solid: cerințe (creare URL scurt, redirecționare, opțional alias personalizat/expirare/analytics; non-funcționale: redirecționări cu latență mică, disponibilitate mare, coduri opțional greu de ghicit). Estimări: 10^8/lună ≈ 40 scrieri/s, ~4.000 citiri/s (vârfuri de câteva ori mai mari); 5 ani ≈ 6·10^9 linkuri × ~500 B ≈ 3 TB. API: POST /links {longUrl, alias?, expiry?} → shortCode; GET /{code} → redirecționare 301/302 (302 dacă vrei analytics). Date: code → longUrl, createdAt, expiry, owner; key-value store sau SQL shardat după code. Generarea ID-urilor: base62 de 7 caractere (spațiu de 3,5·10^12); opțiuni: contor/intervale de ID-uri alocate per server (fără coliziuni, dar secvențial/ghicibil → poți amesteca/codifica), sau hash(longUrl)+verificare de coliziune, sau aleator + verificare de unicitate. Drumul de citire: CDN/edge + cache (Redis) în fața DB-ului, cache-aside, rată mare de hit pentru linkurile fierbinți; replici de citire ale DB-ului; shard după code. Extra: analytics printr-o coadă de evenimente asincronă (nu bloca redirecționarea), expirare cu TTL/curățare, verificări de abuz/malware, rate limit la creare. Marchează WEAK dacă estimările lipsesc sau sunt complet greșite, coliziunile de ID sunt ignorate sau redirecționările lovesc DB-ul sincron, fără cache.'}
});
Object.assign(RO.terms.dsa,{
sdframe:[[0,'Interogări pe secundă: cereri pe zi ÷ ~10⁵.'],['Cerințe non-funcționale','Ținte de scară, latență, disponibilitate și consistență.']],
cachingl:[[0,'Citești prin cache, îl umpli la miss-uri, îl invalidezi la scrieri.'],[0,'Multe cereri care lovesc baza de date deodată când expiră o cheie fierbinte.']],
shardingl:[[0,'Maparea cheilor la noduri pe un inel, astfel încât schimbările de membri mută puține chei.'],['Nod virtual','Una dintre multele poziții de pe inel deținute de un singur server.']],
queuesl:[['Idempotent','Sigur de aplicat de mai multe ori, cu același rezultat.'],[0,'Locul unde ajung mesajele după eșecuri repetate de procesare.']],
consistl:[[0,'R + W > N: mulțimile de replici de citire și scriere se suprapun.'],[0,'Tranzacții locale înlănțuite cu acțiuni de compensare în loc de un commit global.']]
});
