/* Romanian: System Design Unit 5 */
RO.sys.U[5]={t:'Feed-uri',k:'Modelul de date și paginarea feed-ului, conținut nou fără pierderea poziției, performanța derulării'};
Object.assign(RO.sys.L,{
feedarch:{t:'Modelul de date al feed-ului și încărcarea',cards:`
<p>„Proiectează feed-ul Twitter / Instagram / LinkedIn” e cel mai des întâlnit enunț de design mobil. Partea de client are patru bucăți: modelul de date, încărcarea și paginarea, actualizările și performanța la afișare.</p>
<p><b>Separă conținutul de poziționare.</b> O postare poate apărea în feed-ul principal, pe un profil și în rezultatele căutării. Salvezi postările o singură dată într-un tabel <code>posts</code>, iar ordinea fiecărei liste într-un tabel <code>feed_items</code> (id-ul feed-ului, poziție sau rang, id-ul postării, cursorul următor). Actualizarea numărului de like-uri repară atunci postarea în toate listele deodată.</p>
<p><b>Datele autorului:</b> incluzi un rezumat mic al autorului (nume, URL de avatar) în fiecare postare, ca o pagină de feed să se afișeze fără cereri suplimentare, și reîmprospătezi profilurile complete separat. E o denormalizare deliberată; spune asta.</p>
<p><b>Tipuri mixte de elemente:</b> postări, reclame, carusele „persoane pe care le-ai putea cunoaște”. Le modelezi ca un câmp de tip plus un payload, mapat la o sealed class în UI. Tipurile necunoscute venite de la un server mai nou sunt sărite, nu provoacă crash.</p>
<p><b>Feed clasat vs cronologic:</b> un feed clasat e calculat pe server. Clientul nu poate insera singur elemente noi în el, așa că refresh-ul înlocuiește prima pagină. Un feed cronologic se poate îmbina după timestamp. Întreabă care e: schimbă designul actualizărilor.</p>
<p><b>Cold start:</b> afișezi imediat prima pagină din cache, din Room, apoi faci refresh în fundal. Timpul până la primul conținut e metrica pe care o simt utilizatorii și nu trebuie să depindă de rețea.</p>`,
quiz:[
{q:'Aceeași postare apare în feed-ul principal și pe un profil. Unde e salvat numărul ei de like-uri?',o:[['O singură dată, într-un tabel posts; listele o referă prin id','O singură actualizare repară fiecare listă care afișează postarea.'],['În copia proprie a postării din fiecare feed','Atunci cele două liste nu mai sunt de acord după un like.'],['Doar în memorie, în ViewModel','Dispare odată cu procesul și nu e partajat între ecrane.']]},
{q:'Serverul trimite un tip nou de element, „poll”, pe care această versiune a aplicației nu-l știe. Feed-ul trebuie:',o:[['Să sară elementul (sau să arate un card generic „actualizează aplicația”) și să afișeze restul','Clienții toleranți supraviețuiesc experimentelor de pe server.'],['Să eșueze toată pagina','Un singur element necunoscut nu trebuie să golească un feed.'],['Să crape, ca bugul să fie raportat','Să crapi pe date de server pe care nu le controlezi nu e niciodată acceptabil.']]},
{q:'De ce un feed clasat înlocuiește de obicei prima pagină la refresh în loc să îmbine elementele noi?',o:[['Doar serverul știe clasamentul, deci clientul nu poate poziționa corect elementele noi','Îmbinarea cere o ordine pe care clientul s-o poată calcula; scorurile de clasare de obicei nu sunt trimise.'],['Room nu poate insera în capul unui tabel','Tabelele n-au cap; poziția e o dată.'],['Îmbinarea ar consuma prea multă baterie','Bateria nu e problema.']]}
]},
feedupdates:{t:'Conținut proaspăt fără să-ți pierzi locul',cards:`
<p>Conținutul nou care sosește cât utilizatorul citește e o problemă de design, nu doar una de date. Să inserezi zece postări deasupra celei pe care o citește utilizatorul face lista să sară.</p>
<ul><li><b>Butonul „Postări noi”:</b> aduci elementele mai noi în fundal și afișezi un buton mic. Abia când utilizatorul îl apasă (sau e deja sus) le inserezi și derulezi în capul listei.</li>
<li><b>Chei stabile:</b> listele fac diff după id-ul elementului (DiffUtil cu id-uri stabile, <code>key</code> în <code>LazyColumn</code>). Cu chei bazate pe poziție, fiecare inserare refolosește și animă rândurile greșite.</li>
<li><b>Ancoră la refresh:</b> când un refresh înlocuiește datele, reții id-ul primului element vizibil și offset-ul lui și restaurezi poziția dacă elementul încă există.</li></ul>
<p><b>Actualizări pe loc:</b> numărul de like-uri, de comentarii și editările schimbă câmpuri izolate. Actualizezi rândul postării; lista redesenează doar acel element. Like-urile optimiste scriu întâi local și revin dacă serverul respinge cererea.</p>
<p><b>Ștergeri și moderare:</b> o postare ștearsă pe server dispare din următoarea pagină sau la următorul refresh. Dacă utilizatorul se uită chiar la ea, o înlocuiești cu un placeholder „postare indisponibilă” în loc să o smulgi din mijlocul lecturii.</p>
<p><b>Cât de des verifici:</b> la revenirea aplicației în prim-plan, la pull to refresh și, eventual, un apel ieftin „e ceva nou?” la câteva minute cât feed-ul e vizibil. Nu un polling în fundal.</p>`,
quiz:[
{q:'Sosesc douăzeci de postări noi cât utilizatorul citește elementul 15. Cel mai bun comportament?',o:[['Afișezi un buton „Postări noi”; le inserezi când utilizatorul îl apasă sau derulează sus','Utilizatorul își păstrează locul și decide când sare.'],['Le inserezi imediat sus','Conținutul de sub degetul utilizatorului fuge.'],['Le ignori până la următoarea pornire a aplicației','Utilizatorul poate aștepta ore întregi conținut proaspăt.']]},
{q:'Elementele se animă ciudat și rândurile greșite clipesc după o inserare. Cauza probabilă?',o:[['Cheile listei sunt poziții în loc de id-uri stabile','Diff-ul are nevoie de identitate; pozițiile se schimbă la fiecare inserare.'],['Imaginile sunt prea mari','Mărimea imaginilor nu schimbă ce rând e refolosit.'],['ViewModel-ul e legat de activity','Scope-ul nu afectează diff-ul.']]},
{q:'Un like eșuează pe server după ce inima s-a făcut roșie. Ce trebuie să se întâmple?',o:[['Anulezi modificarea locală și afișezi o eroare scurtă','Actualizările optimiste au nevoie de un drum de întoarcere.'],['Rămâne roșie; utilizatorul nu observă','Atunci aplicația și serverul nu sunt de acord până la următorul refresh.'],['Reîncerci la nesfârșit în fundal','Dacă a fost respins (de exemplu 403 sau 404), reîncercarea nu ajută.']]}
]},
feedperf:{t:'Performanța derulării',cards:`
<p>La 60 Hz un cadru are 16,6 ms; la 120 Hz, 8,3 ms. Measure, input, layout și draw se întâmplă toate în acest buget, pe main thread. Un feed care pierde cadre pare stricat chiar dacă toate funcționalitățile merg.</p>
<p><b>Păstrează main thread-ul doar pentru UI.</b> Parsarea JSON, citirile din baza de date, decodarea imaginilor și formatarea datelor calendaristice merg pe dispatcher-e de fundal. Mapezi datele în modele de UI gata de afișat înainte să ajungă în listă.</p>
<p><b>Liste:</b></p>
<ul><li><code>LazyColumn</code>: <code>key</code>-uri stabile, <code>contentType</code> ca compozițiile elementelor să fie refolosite între tipuri, clase de elemente imutabile și stabile ca elementele neschimbate să sară peste recompoziție, și nicio muncă grea în lambdele elementelor.</li>
<li><code>RecyclerView</code>: <code>setHasFixedSize</code>, un <code>RecycledViewPool</code> partajat pentru caruselele orizontale imbricate și <code>DiffUtil</code> calculat în afara main thread-ului.</li>
<li>Rezervă spațiu pentru imagini cu un raport de aspect cunoscut, ca layout-urile să nu sară când sosesc imaginile.</li></ul>
<p><b>Pornirea și prima derulare:</b> livrezi <b>Baseline Profiles</b>, ca codul pentru pornirea aplicației și prima derulare a feed-ului să fie compilat dinainte, în loc să fie interpretat sau compilat JIT la prima rulare.</p>
<p><b>Video:</b> redai automat doar elementul cel mai vizibil, ții un pool mic de playere (adesea unul sau două) și le refolosești, și preîncarci doar primele secunde.</p>
<p><b>Măsoară, nu ghici:</b> JankStats sau FrameMetrics în producție, Macrobenchmark pentru pornire și derulare în CI, și trace-uri Perfetto ca să găsești ce blochează un cadru.</p>`,
quiz:[
{q:'Cât e bugetul unui cadru pe un ecran de 120 Hz?',o:[['Cam 8,3 ms','1000 ms / 120 de cadre.'],['Cam 16,6 ms','Asta e la 60 Hz.'],['Cam 33 ms','Asta e la 30 Hz.']]},
{q:'Un feed sacadează la prima derulare după instalare, dar e fluid mai târziu. Ce ajută cel mai mult?',o:[['Baseline Profiles, ca acel cod să fie compilat dinainte','Sacadarea la prima rulare vine adesea din cod interpretat sau compilat JIT.'],['Un cache de disc mai mare','Caching-ul nu schimbă compilarea codului.'],['Eliminarea ViewModel-ului','ViewModel-ul nu e cauza.']]},
{q:'Un feed redă automat videoclipuri. Câte playere ții?',o:[['Un pool mic, refolosit, care redă doar elementul cel mai vizibil','Fiecare player ține decodoare și buffere; sunt scumpe.'],['Câte unul pentru fiecare video din listă','Zeci de playere epuizează decodoarele hardware și memoria.'],['Niciunul; deschizi un player nou la fiecare redare','Crearea playerelor din mers adaugă întârziere și agitație.']]}
]},
x5:{t:'Checkpoint: proiectează un feed principal',cards:`
<p>Clasicul complet: un feed social principal, partea de client, de la modelul de date până la primul cadru. Alege-ți deep dive-urile și spune de ce.</p>`}
});
RO.sys.P.p5={t:'Proiectează un feed principal ca Instagram (client)',fn:`Cerințe și cifre:
-

Modelul de date (tabele):
-

Încărcare și paginare (cold start, derulare, refresh):
-

Postări noi și actualizări pe loc:
-

Like-uri (offline, eșecuri):
-

Imagini și video:
-

Performanță și metrici:
- `,s:`<p>Proiectează clientul Android al unui feed principal clasat, cu postări foto și video, like-uri și număr de comentarii. Cerințe: conținut din cache la cold start în sub o secundă, derulare fluidă pe dispozitive de gamă medie, like-uri care merg pe rețele instabile și postări noi care nu fac lista să sară.</p><p>Acoperă modelul de date, paginarea, actualizările, like-urile, media și metricile pe care le-ai urmări.</p>`,
c:['15–35 de rânduri, fără cod','Numește cel puțin două metrici, cu o țintă'],
h:['Cold start sub o secundă nu poate aștepta rețeaua. De unde vine prima pagină și cum o actualizează rețeaua?','Feed clasat: poate clientul să insereze singur postări noi în listă? Ce se întâmplă în schimb la refresh, și cum își păstrează utilizatorul locul?','Ce metrici îți spun că feed-ul e rapid: una pentru pornire, una pentru derulare?']};
