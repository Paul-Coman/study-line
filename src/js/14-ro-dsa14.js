/* Romanian: DSA World 14 */
RO.dsa.U[14]={t:'Design orientat pe obiecte',k:'Modelarea claselor, design patterns, parcare, rate limiter'};
Object.assign(RO.dsa.L,{
oopl:{t:'Modelare cu clase',cards:`<p>Interviurile de low-level design („proiectează o parcare”) testează dacă poți transforma cerințe vagi în clase curate și extensibile. Procesul contează mai mult decât diagrama finală.</p>
<p><b>1. Clarifici scopul:</b> ce funcționalități, câte din fiecare, ce e în afara scopului. <b>2. Găsești entitățile:</b> substantivele devin clase (Lot, Level, Spot, Vehicle, Ticket). <b>3. Atribui responsabilitățile:</b> verbele devin metode pe clasa care deține datele. <b>4. Relațiile:</b> has-a (compoziție) vs is-a (moștenire). <b>5. Parcurgi un caz de utilizare</b> cap-coadă prin clasele tale.</p>
{{K1}}
<p><b>Principii pe care le ascultă intervievatorii:</b> responsabilitate unică; depinzi de interfețe, nu de clase concrete; <b>compoziție în loc de moștenire</b> (un Spot <i>are</i> un vehicul; un Car nu e un fel de Spot); deschis pentru extindere (un nou tip de vehicul n-ar trebui să ceară modificări peste tot în cod). În Kotlin, ierarhiile sealed și data class-urile fac aceste modele scurte și exhaustive în <code>when</code>.</p>`,
quiz:[{q:'Primul pas într-un interviu de design:',o:[['Clarifici cerințele și scopul','Proiectezi pentru problema pe care au cerut-o de fapt.'],['Desenezi diagrama de clase','Prea devreme: încă nu știi scopul.'],['Alegi design patterns','Pattern-urile servesc cerințele, nu invers.']]},
{q:'Un ParkingSpot ține un Vehicle. Relația este:',o:[['Compoziție (has-a)','Un loc de parcare nu e un fel de vehicul.'],['Moștenire (is-a)','Spot și Vehicle sunt tipuri fără legătură.'],['Un design pattern','E o relație de bază.']]},
{q:'De ce o interfață sealed pentru Vehicle în Kotlin?',o:[['Un when pe ea e verificat ca exhaustiv','Adăugarea unui tip semnalează fiecare when netratat.'],['E mai rapidă','Performanța e irelevantă aici.'],['Previne data class-urile','Data class-urile o pot implementa.']]}]},
patternsl:{t:'Pattern-uri care apar',cards:`<p>Nu ai nevoie de tot Gang of Four. Aceste cinci acoperă majoritatea design-urilor de interviu:</p>
<p>• <b>Strategy:</b> schimbi un algoritm în spatele unei interfețe (reguli de preț, alocarea locurilor). În Kotlin, adesea doar un tip funcție.<br>
• <b>Observer:</b> abonații sunt notificați de schimbări (panouri de afișaj, evenimente). În Kotlin, <code>Flow</code> e versiunea idiomatică.<br>
• <b>Factory:</b> centralizezi crearea când tipul concret depinde de intrare.<br>
• <b>State:</b> un obiect al cărui comportament depinde de starea lui (automat de vânzare, lift, ciclul de viață al unei comenzi); o clasă sealed pe stare păstrează tranzițiile explicite.<br>
• <b>Singleton:</b> o singură instanță (<code>object</code>). Folosește-l cu măsură: e stare globală și îngreunează testarea; preferă injectarea unei singure instanțe.</p>
<p><b>Sfat de interviu:</b> numește un pattern doar când rezolvă o cerință pe care ai enunțat-o. „Folosesc un strategy pentru preț pentru că prețurile din zilele lucrătoare și de la evenimente diferă” sună mult mai bine decât o listă de pattern-uri.</p>`,
quiz:[{q:'Prețul diferă pentru zile lucrătoare, weekend și evenimente. Potrivirea cea mai bună:',o:[['Strategy','O interfață, reguli interschimbabile.'],['Singleton','Nu rezolvă comportamentul variabil.'],['Observer','Ăsta e pentru notificări.']]},
{q:'Un automat de vânzare se comportă diferit când e inactiv, are bani sau livrează. Pattern:',o:[['State','Comportamentul depinde de starea curentă.'],['Factory','Ăsta e pentru crearea obiectelor.'],['Builder','Ăsta e pentru construcția pas cu pas.']]},
{q:'Principalul dezavantaj al unui Singleton:',o:[['Stare globală ascunsă care îngreunează testarea','Injectează în schimb o singură instanță.'],['Folosește prea multă memorie','O instanță e ieftină.'],['Kotlin nu-l poate exprima','object face exact asta.']]}]},
ratelimitl:{t:'Proiectarea unui rate limiter',cards:`<p>Un rate limiter e o problemă mică de design preferată pentru că are compromisuri reale și încape într-o singură clasă.</p>
<p>• <b>Fixed window</b> (numărare pe secundă calendaristică): cel mai simplu, memorie O(1), dar permite rafale de 2× la marginile ferestrelor.<br>
• <b>Sliding window log:</b> ții timestamp-urile cererilor acceptate într-un deque; le elimini pe cele mai vechi decât fereastra. Exact, memorie O(limit).<br>
• <b>Token bucket:</b> token-urile se reîncarcă într-un ritm constant până la o capacitate; fiecare cerere consumă unul. Permite rafale controlate, memorie O(1). Ce folosesc majoritatea API-urilor.</p>
{{K1}}
<p><b>Întrebări de continuare la care să te aștepți:</b> limite per utilizator (un map de limitatoare, cu evacuare); thread safety (un lock pe cheie sau atomics pentru un token bucket); limite distribuite (un store partajat ca Redis, cu incrementări atomice, acceptând o oarecare aproximare).</p>`,
quiz:[{q:'Principalul defect al numărării pe fereastră fixă:',o:[['Rafale de până la 2× limita în jurul granițelor ferestrelor','Finalul unei ferestre plus începutul următoarei.'],['Folosește memorie O(n)','De fapt e O(1).'],['Nu poate respinge cereri','Respinge odată ce numărul atinge limita.']]},
{q:'Ar trebui stocate cererile respinse în log-ul glisant?',o:[['Nu: doar cererile acceptate contează la limită','Altfel un val de cereri blochează utilizatorul pentru totdeauna.'],['Da, toate cererile','Respingerile ar prelungi blocarea.'],['Doar prima respingere','Arbitrar.']]},
{q:'Avantajul token bucket:',o:[['Memorie O(1) cu rafale controlate','Capacitatea limitează rafala.'],['Numărări glisante exacte','Asta face log-ul.'],['Fără configurare','Are nevoie de rată și capacitate.']]}]},
parkingl:{t:'Studiu de caz: parcarea',cards:`<p>Întrebarea clasică de low-level design. Un răspuns solid, în ordine:</p>
<p><b>Cerințe:</b> mai multe niveluri; mărimi de locuri (mic, normal, mare); tipurile de vehicule corespund mărimilor; emiți un tichet la intrare, calculezi o taxă la ieșire; afișezi locurile libere pe nivel. În afara scopului: integrarea plăților, rezervări.</p>
<p><b>Clasele de bază:</b> <code>ParkingLot</code> (niveluri, intrare/ieșire), <code>Level</code> (locuri, numărul celor libere), <code>Spot</code> (mărime, ocupant), <code>Vehicle</code> (sealed), <code>Ticket</code> (loc, vehicul, ora intrării), <code>FeePolicy</code> (strategy), <code>SpotFinder</code> (strategy: cel mai apropiat, umple întâi nivelul cel mai de jos).</p>
<p><b>Decizii cheie de spus cu voce tare:</b> unde stă starea locurilor libere (pe nivel, ca set-uri pe mărime, ca găsirea să fie O(1)); ce se întâmplă când parcarea e plină; concurența la bariere (două mașini nu trebuie să primească același loc: lock sau compare-and-set atomic pe loc); cum se conectează un nou tip de vehicul sau o nouă regulă de preț fără să editezi clasele existente.</p>
<p>Acum scrie-ți propriul design mai jos. Coach-ul (sau răspunsul model) notează gândirea, nu sintaxa.</p>`,
quiz:[{q:'Două bariere alocă locuri în același timp. Riscul:',o:[['Ambele mașini primesc același loc','Protejezi revendicarea cu un lock sau CAS.'],['O ieșire mai lentă','Bugul e de corectitudine.'],['Niciunul, e single-threaded','Barierele sunt concurente.']]},
{q:'Unde ar trebui să stea logica „găsește un loc liber”?',o:[['În spatele unui strategy SpotFinder folosit de parcare','Politică interschimbabilă, testabilă separat.'],['În Vehicle','Vehiculele n-ar trebui să știe de parcări.'],['În Ticket','Responsabilitate greșită.']]}]},
check14:{t:'Verificare: proiectează un sistem de lifturi',cards:`<p>Un low-level design complet, în condiții de interviu. Acoperă cerințele, clasele, strategia de programare, starea și concurența. Treci de evaluare și unitatea e terminată.</p>`}
});
Object.assign(RO.dsa.P,{
ratelimit:{t:'Rate limiter cu fereastră glisantă',s:`<p><code>allow(t)</code> e apelat cu timestamp-uri nedescrescătoare (ms). Accepți apelul dacă au avut loc mai puțin de <code>limit</code> apeluri acceptate în <code>(t − windowMs, t]</code>; apelurile respinse nu contează.</p>`,c:['1 ≤ limit ≤ 1000, 1 ≤ windowMs ≤ 10⁶','Până la 10⁵ apeluri; O(1) amortizat fiecare'],e:[['limit 3, window 1000: allow 0, 100, 200, 300, 1000','true, true, true, false, true','la 1000, apelul de la 0 a ieșit din fereastră'],['limit 1, window 10: allow 5, 14, 15, 15','true, false, true, false','']],h:['Ce apeluri trecute contează la momentul t?','Doar apelurile acceptate mai noi decât t − windowMs.','Ții timestamp-urile acceptate într-un deque; scoți pe cele vechi din față înainte să decizi.']},
parking:{t:'Proiectează o parcare',s:`<p>Proiectează clasele pentru o parcare cu mai multe niveluri, cu locuri mici, normale și mari; motociclete, mașini și dube; tichete la intrare și taxe la ieșire; și un număr de locuri libere pe nivel. Folosește semnături în stil Kotlin unde ajută.</p>`,c:['Numește fiecare clasă și ce deține','Explică cum sunt găsite și revendicate locurile','Spune cum ar fi adăugat un nou tip de vehicul sau o nouă regulă de preț'],e:[],h:['Începe cu substantivele: parcare, nivel, loc, vehicul, tichet. Cine deține ce date?','Unde primește răspuns rapid întrebarea „există un loc normal liber pe nivelul 2?”','Două mașini la două bariere: ce le oprește să ia amândouă același loc?'],
fn:`Cerințe (și ce e în afara scopului):

Clase și responsabilități:

Fluxuri cheie (parcare, plecare):

Concurență și extensibilitate:
`,
ref:'Răspuns solid: clarifică scopul (niveluri, mărimi, maparea vehicul→mărime, inclusiv dubă→mare, tichet/taxă, afișarea numărului de locuri; plățile în afara scopului). Clase: ParkingLot (niveluri, park(vehicle): Ticket?, leave(ticket): Fee), Level (locuri grupate pe mărime, cu set-uri/cozi de locuri libere pentru găsire în O(1), numărul celor libere), Spot (id, mărime, ocupant), Vehicle sealed (Motorbike/Car/Van cu mărime; poate o motocicletă să folosească un loc mai mare? enunță regula), Ticket (id, loc, vehicul, ora intrării), strategy FeePolicy (pe oră, weekend), strategy SpotFinder (întâi nivelul cel mai de jos / cel mai apropiat). Fluxuri: park → finder alege locul → revendicare atomică → tichet; leave → taxa din politică și durată → eliberezi locul → actualizezi numărătorile/afișajul (observer). Concurență: revendicarea unui loc trebuie să fie atomică (lock pe nivel sau CAS pe loc); numărătorile consistente. Extensibilitate: vehicul nou = subtip sealed nou + mărime; preț nou = FeePolicy nou, fără să schimbi ParkingLot. Marchează WEAK dacă nu există o poveste de concurență, dacă totul stă într-o singură god class sau dacă Vehicle extinde Spot (sau o moștenire greșită similară).'},
elevator:{t:'Proiectează un sistem de lifturi',s:`<p>Proiectează sistemul de control pentru o clădire cu N etaje și M lifturi. Pasagerii apasă sus/jos pe un etaj (apeluri de hol) și aleg un etaj în cabină (apeluri de cabină). Explică cum sunt alocate și servite cererile.</p>`,c:['Clase cu responsabilități clare','O strategie de programare numită, cu compromisul ei','Stările liftului și tranzițiile permise','Concurența și ce se întâmplă când un lift e scos din funcțiune'],e:[],h:['Separă decizia (dispatcher-ul) de execuție (controller-ul fiecărui lift).','Caută ideea SCAN/LOOK: continui într-o direcție cât timp există cereri în față.','Modelează starea explicit: inactiv, urcă, coboară, uși deschise, mentenanță.'],
fn:`Cerințe și presupuneri:

Clase și responsabilități:

Strategia de programare (și de ce):

Starea fiecărui lift și tranzițiile:

Concurență, defecte și extensibilitate:
`,
ref:'Răspuns solid: cerințe (N etaje, M cabine, apeluri de hol cu direcție, apeluri de cabină, limită de capacitate, mod de mentenanță; în afara scopului: modurile VIP/incendiu, dacă nu sunt menționate). Clase: ElevatorSystem/Dispatcher (primește apelurile de hol, alocă printr-un DispatchStrategy), Elevator (id, etaj curent, direcție, stare, opriri în așteptare: două set-uri sortate pentru sus/jos sau un TreeSet), ElevatorController (mișcă cabina, deschide ușile), Request (etaj, direcție sau destinație), Door, Display (observer). Strategie: LOOK/SCAN pe cabină (servești opririle în direcția curentă, inversezi când nu mai e nimic în față) ca să eviți înfometarea; alocare după o estimare de cost (distanță + dacă cabina se mișcă spre etaj în aceeași direcție + încărcare); compromis: cea mai apropiată cabină e simplu, dar duce la aglomerare. Mașina de stări: IDLE → MOVING_UP/MOVING_DOWN → DOORS_OPEN → înapoi; MAINTENANCE exclude cabina de la alocare și îi realocă apelurile de hol. Concurență: cererile vin concurent de la multe butoane — folosești o coadă thread-safe sau un singur thread/actor dispatcher; starea fiecărui lift e modificată doar de controller-ul lui. Extensibilitate: interfață strategy pentru alocare (economie de energie, ore de vârf). Marchează WEAK dacă nu există nicio strategie dincolo de FIFO, niciun model de stare sau nicio tratare a unei cabine scoase din funcțiune.'}
});
Object.assign(RO.terms.dsa,{
oopl:[['Compoziție','Construirea unei clase din alte obiecte pe care le deține (has-a), în loc de moștenire.'],['Ierarhie sealed','Un set închis de subtipuri, astfel încât expresiile when sunt verificate ca exhaustive.']],
patternsl:[[0,'O interfață ale cărei implementări sunt algoritmi interschimbabili.'],[0,'Comportament care depinde de starea curentă a obiectului, câte o clasă pe stare.']],
ratelimitl:[[0,'Rate limiting prin consumarea de token-uri care se reîncarcă într-un ritm constant.']],
parkingl:[[0,'Proiectarea claselor, interfețelor și interacțiunilor pentru o singură componentă.']]
});
