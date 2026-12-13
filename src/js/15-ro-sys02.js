/* Romanian: System Design Unit 2 */
RO.sys.U[2]={t:'Data layer și offline-first',k:'Repository-uri, baza de date locală ca sursă de adevăr, scrieri prin outbox, delta sync și conflicte'};
Object.assign(RO.sys.L,{
repo:{t:'Repository-uri și strategii de citire',cards:`
<p>Un <b>repository</b> deține un singur tip de date (postări, utilizatori, mesaje) și ascunde de unde vin. Apelanții primesc un stream de modele de domeniu și nu văd niciodată DTO-uri, entități Room sau erori HTTP.</p>
{{K1}}
<p><b>Strategii de citire</b> pe care trebuie să le poți numi și alege:</p>
<table><thead><tr><th>Strategie</th><th>Când se potrivește</th></tr></thead><tbody>
<tr><td>Cache, apoi rețea (stale-while-revalidate)</td><td>Feed-uri și profiluri: arăți imediat datele locale și faci refresh în fundal</td></tr>
<tr><td>Întâi rețeaua, cache-ul ca rezervă</td><td>Date care trebuie să fie proaspete: solduri, stocuri, locuri disponibile</td></tr>
<tr><td>Doar cache, cu un job de sync</td><td>Aplicații offline-first: UI-ul citește doar din baza de date</td></tr></tbody></table>
<p><b>Trei mapări</b> (DTO de rețea → entitate de bază de date → model de domeniu) par boilerplate, dar decuplează versiunea API-ului, versiunea schemei și UI-ul. La interviu spune de ce le păstrezi, sau de ce ai uni două dintre ele într-o aplicație mică.</p>
<p><b>Erorile sunt date.</b> Un refresh eșuat nu trebuie să golească ecranul. Întoarce un <code>Result</code> sau pune o stare de refresh lângă date, ca UI-ul să arate conținutul din cache cu un mesaj „nu s-a putut actualiza”. Refresh-urile concurente pentru aceeași cheie trebuie să împartă o singură cerere; un <code>Mutex</code> sau o hartă de cereri în curs face asta.</p>`,
quiz:[
{q:'O aplicație bancară afișează soldul contului. Ce strategie de citire?',o:[['Întâi rețeaua, cu valoarea din cache marcată clar ca veche dacă apelul eșuează','Un sold greșit afișat ca actual e mai rău decât o scurtă așteptare.'],['Cache, apoi rețea, fără niciun marcaj','Utilizatorii ar acționa pe o cifră veche fără să știe.'],['Doar cache, actualizat o dată pe zi','Mult prea vechi pentru bani.']]},
{q:'Un refresh eșuează cât utilizatorul se uită la postări din cache. Ce trebuie să arate UI-ul?',o:[['Postările din cache plus un mesaj discret „nu s-a putut actualiza”','Erorile sunt date; cache-ul e în continuare util.'],['O eroare pe tot ecranul, în locul postărilor','Asta aruncă date bune pe care utilizatorul le are deja.'],['Nimic; eșecurile trebuie să fie tăcute','Eșecurile tăcute fac datele vechi să pară actuale.']]},
{q:'Trei ecrane apelează refresh("u1") în același timp. Comportamentul cel mai bun?',o:[['O singură cerere de rețea, împărțită de toți trei apelanții','Deduplici cererile în curs per cheie.'],['Trei cereri, câștigă ultimul răspuns','Date și baterie irosite, iar răspunsurile se pot încurca.'],['Respingi al doilea și al treilea apel cu o eroare','Apelanții n-au greșit nimic; trebuie doar să împartă rezultatul.']]}
]},
offline:{t:'Offline-first: baza de date e adevărul',cards:`
<p>Într-o aplicație <b>offline-first</b>, UI-ul citește doar din baza de date locală. Rețeaua e un proces de fundal care aduce baza de date la zi și trimite modificările locale. Aplicația se comportă la fel în avion, în tunel și pe Wi-Fi rapid; doar prospețimea diferă.</p>
<p><b>Citiri:</b> ecranele observă interogări Room ca <code>Flow</code>-uri. Când un sync scrie rânduri, fiecare ecran care le afișează se actualizează singur.</p>
<p><b>Scrierile</b> trec printr-un <b>outbox</b>:</p>
<ol><li>Într-o singură tranzacție Room, aplici modificarea pe entitate (optimistic update) și inserezi o operație în așteptare într-un tabel <code>outbox</code>.</li>
<li>Pui în coadă un work unic cu WorkManager, cu constrângere de rețea și backoff exponențial.</li>
<li>Worker-ul trimite operațiile în ordine. La succes le șterge și salvează versiunea serverului; la o eroare permanentă marchează rândul ca eșuat, ca UI-ul să ofere reîncercare sau renunțare.</li></ol>
<p><b>Detalii de schemă pe care le caută intervievatorii:</b> un id generat pe client (UUID), ca un rând să existe înainte ca serverul să afle de el; un <code>syncState</code> (synced, pending, failed); o <code>version</code> sau un <code>updatedAt</code> de la server pentru verificarea conflictelor; și ștergeri soft (tombstones), ca o ștergere să se poată sincroniza în loc să dispară pur și simplu.</p>
<p><b>Cost:</b> mai mult cod, migrări de schemă și reguli de evacuare, ca baza de date să nu crească la nesfârșit. Pentru o aplicație care mai mult citește, un repository simplu cache-apoi-rețea e adesea de ajuns. Spune pe care îl justifică cerințele.</p>`,
quiz:[
{q:'De ce scrii modificarea entității și rândul din outbox într-o singură tranzacție?',o:[['Ca UI-ul să nu arate niciodată o modificare fără operație în așteptare în spate, sau invers','Atomicitatea ține starea vizibilă și coada de sync consistente dacă aplicația moare între ele.'],['Pentru că Room nu poate scrie două tabele separat','Poate; tranzacția e despre consistență.'],['Ca scrierea să fie mai rapidă','Viteza e un efect secundar. Scopul e atomicitatea.']]},
{q:'De ce generezi id-ul pe client?',o:[['Rândul are nevoie de un id înainte ca serverul să-l vadă, iar reîncercările nu trebuie să creeze duplicate','Un UUID de client face crearea idempotentă și permite altor rânduri să-l refere offline.'],['Id-urile de server sunt prea lungi','Lungimea nu contează.'],['Ca serverul să nu mai aibă nevoie de id-uri proprii','Serverul poate avea în continuare id-uri interne; id-ul clientului e cheia stabilă pentru sync.']]},
{q:'Utilizatorul șterge o notiță cât e offline. Ce salvezi?',o:[['Un tombstone (deleted = true, pending) care se sincronizează și apoi e curățat','O ștergere hard nu lasă nimic de spus serverului, iar notița revine la următorul sync.'],['Nimic; ștergi rândul imediat','Următorul sync ar readuce-o de pe server.'],['O copie a notiței doar într-un tabel separat de coș','Fără o operație în așteptare, serverul nu află niciodată de ștergere.']]}
]},
sync:{t:'Sync, delte și conflicte',cards:`
<p><b>Pull:</b> nu descărca totul la fiecare sync. Cere modificările de la un <b>change token</b> încoace (un cursor primit de la server data trecută): <code>GET /changes?since=tok_812</code> întoarce upsert-uri, tombstones și un token nou. Folosește token-uri sau numere de secvență date de server, nu ceasul dispozitivului, pentru că ceasurile dispozitivelor greșesc, iar utilizatorii le schimbă.</p>
<p><b>Când faci pull:</b> la pornirea aplicației, la pull-to-refresh, periodic cu WorkManager (15 minute e perioada minimă) și când un mesaj push spune „s-a schimbat ceva”. Un push care spune doar „sincronizează acum” (un tickle) e mic și nu scurge date prin furnizorul de push.</p>
<p><b>Push:</b> trimiți operațiile din outbox cu <b>versiunea de bază</b> de la care a pornit editarea. Serverul o aplică doar dacă versiunea încă se potrivește; altfel răspunde 409 Conflict cu versiunea curentă.</p>
<p><b>Politici de conflict</b>, de la simplu la complex:</p>
<ul><li><b>Last write wins</b> (în ordinea serverului): simplu, pierde editări fără să spună nimic. Bun pentru un flag „favorit”.</li>
<li><b>Îmbinare la nivel de câmp:</b> două editări pe câmpuri diferite câștigă amândouă. Bun pentru profiluri și setări.</li>
<li><b>Întrebi utilizatorul:</b> păstrezi ambele versiuni și arăți o copie de conflict. Notițe și documente.</li>
<li><b>CRDT-uri sau operational transforms:</b> editare concurentă a aceluiași text. Puternic și greu; numește-l, nu-l construi în 45 de minute.</li></ul>
<p>Alege per tip de date și spune ce trăiește utilizatorul când două dispozitive editează același lucru offline.</p>`,
quiz:[
{q:'De ce un change token de la server în loc de „modificările de la ultimul meu sync”?',o:[['Ceasurile dispozitivelor o iau razna și pot fi schimbate, deci interogările pe timp ratează sau repetă modificări','Ordinea serverului e singurul cursor de încredere.'],['Token-urile sunt mai scurte decât timestamp-urile','Mărimea nu e problema.'],['Timestamp-urile nu pot fi trimise într-un URL','Pot; doar că nu sunt de încredere.']]},
{q:'Telefonul și tableta editează amândouă offline titlul aceleiași notițe. Cu last-write-wins, ce se întâmplă?',o:[['Rămâne un singur titlu, iar cealaltă editare se pierde fără niciun mesaj','Ăsta e costul LWW. Acceptabil pentru un flag, adesea nu pentru textul utilizatorului.'],['Cele două titluri se combină','Asta e îmbinare pe câmp sau pe text, nu LWW.'],['Serverul respinge ambele editări','LWW o acceptă pe cea mai recentă.']]},
{q:'Serverul răspunde 409 Conflict la o operație din outbox. Un client bun:',o:[['Aduce versiunea curentă și aplică politica de conflict pentru acel tip de date','409 e un rezultat normal de sync, nu un crash.'],['Reîncearcă aceeași cerere cu backoff','Va intra în conflict la nesfârșit; versiunea de bază e tot veche.'],['Renunță în tăcere la editarea locală','Să pierzi în tăcere editările utilizatorului e cea mai proastă variantă.']]}
]},
x2:{t:'Checkpoint: notițe offline cu sync',cards:`
<p>Un deep dive clasic: o aplicație offline-first care se sincronizează între dispozitive. Descrie modelul de date, calea de scriere, protocolul de sync și politica de conflict.</p>`}
});
RO.sys.P.p2={t:'Proiectează notițe offline-first cu sync pe mai multe dispozitive',fn:`Schema locală (tabele, coloane cheie):
-

Calea de scriere (editare offline):
-

Protocolul de sync (pull + push, apeluri API):
-

Politica de conflict și ce vede utilizatorul:
-

Ștergeri:
-

Programare și tratarea eșecurilor:
- `,s:`<p>Proiectează partea de client a unei aplicații de notițe. Utilizatorii creează, editează și șterg notițe pe un telefon și o tabletă. Totul trebuie să meargă offline, iar modificările trebuie să ajungă pe celălalt dispozitiv în cel mult un minut când ambele sunt online. Notițele pot fi lungi; editările sunt de obicei mici.</p><p>Descrie schema locală, calea de scriere, protocolul de sync (cu exemple de apeluri API), politica de conflict, ștergerile și cum e programat și reîncercat sync-ul.</p>`,
c:['10–30 de rânduri, nu e nevoie de cod','Spune ce trăiește utilizatorul într-un conflict'],
h:['Fiecare editare trebuie să supraviețuiască dacă aplicația e omorâtă imediat după ce utilizatorul tastează. Unde se scrie întâi și ce reține că mai trebuie să ajungă la server?','Cum cere clientul doar ce s-a schimbat, și de ce ceasul dispozitivului e un cursor prost?','„În cel mult un minut când ambele sunt online” exclude minimul periodic de 15 minute. Ce face al doilea dispozitiv să se sincronizeze mai repede?']};
