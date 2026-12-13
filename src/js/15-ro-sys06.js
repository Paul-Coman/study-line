/* Romanian: System Design Unit 6 */
RO.sys.U[6]={t:'Mesagerie',k:'Trimitere local-first, stările mesajelor, ordine și goluri, push și notificări'};
Object.assign(RO.sys.L,{
chatmodel:{t:'Trimitere local-first și stările mesajului',cards:`
<p>Într-o aplicație de chat bună, mesajul apare în conversație în clipa în care apeși Trimite, chiar și într-un tunel. Asta e trimiterea local-first și ea modelează tot modelul de date.</p>
<p><b>Rândul unui mesaj:</b> <code>clientId</code> (UUID generat pe dispozitiv), <code>serverId</code> și <code>seq</code> (date de server, null până la confirmare), <code>conversationId</code>, <code>senderId</code>, <code>body</code>, <code>status</code>, <code>localCreatedAt</code>, <code>serverTime</code>.</p>
<p><b>Stări:</b></p>
<ol><li><b>Sending:</b> scris în Room și pus în coadă. UI-ul arată un ceas.</li>
<li><b>Sent:</b> serverul a confirmat clientId-ul și a întors serverId și seq. O bifă.</li>
<li><b>Delivered:</b> un dispozitiv destinatar l-a salvat. Două bife.</li>
<li><b>Read:</b> destinatarul a deschis conversația. Bife albastre.</li>
<li><b>Failed:</b> o respingere permanentă (blocat, prea mare). Arăți reîncercare și ștergere.</li></ol>
<p><b>Trimiterea e idempotentă:</b> clientId-ul pleacă cu fiecare încercare, așa că o reîncercare după o confirmare pierdută nu creează al doilea mesaj. Serverul deduplică după (expeditor, clientId).</p>
<p><b>Atașamente:</b> încarci întâi fișierul media (reluabil, cu progres afișat pe un mesaj placeholder local), primești un media id, apoi trimiți mesajul care îl referă. Un upload eșuat nu produce niciodată un mesaj care arată spre nimic.</p>
<p><b>Confirmările sunt evenimente, nu editări.</b> „Livrat la 3 din 5” într-un grup e un tabel separat de confirmări, cu cheia mesaj și membru; bula arată un agregat.</p>`,
quiz:[
{q:'Utilizatorul apasă Trimite într-un tunel. Ce trebuie să vadă?',o:[['Mesajul în conversație imediat, cu un ceas de „se trimite”','Local-first: scrii în Room, îl arăți, îl trimiți când se poate.'],['Un spinner până răspunde serverul','Într-un tunel asta poate dura minute.'],['O eroare care îi cere să încerce mai târziu','Aplicația îl poate pune în coadă; utilizatorul n-ar trebui s-o facă.']]},
{q:'Serverul a salvat un mesaj, dar confirmarea s-a pierdut. Clientul reîncearcă. Ce previne un duplicat?',o:[['Același clientId, pe care serverul îl folosește la deduplicare','Id-urile generate pe client fac trimiterea idempotentă.'],['O întârziere scurtă înainte de reîncercare','Momentul nu previne duplicatele.'],['Trimiterea reîncercării prin FCM','Transportul nu schimbă idempotența.']]},
{q:'Un mesaj cu poză: care e ordinea corectă?',o:[['Încarci fișierul media, primești id-ul, apoi trimiți mesajul care îl referă','Mesajul pleacă doar când există lucrul spre care arată.'],['Trimiți întâi mesajul, apoi încarci poza','Destinatarii primesc un mesaj fără poză dacă upload-ul eșuează.'],['Pui octeții pozei în mesaj','Payload-urile mari pe calea mesajelor încetinesc toate celelalte mesaje.']]}
]},
chatorder:{t:'Ordine, goluri și reconectare',cards:`
<p>Ceasurile dispozitivelor nu sunt de acord, rețelele reordonează pachetele, iar push-urile ajung târziu sau deloc. Clientul trebuie totuși să arate aceeași ordine pe fiecare dispozitiv.</p>
<p><b>Ordinea o dă serverul.</b> Atribuie fiecărui mesaj un <code>seq</code> care crește cu unu în cadrul conversației. Clienții sortează după seq. Mesajele locale încă în curs de trimitere stau jos, ordonate după timpul local, până le sosește seq-ul.</p>
<p><b>Detectarea golurilor:</b> clientul reține ultimul seq pe care îl are pentru fiecare conversație. Dacă are 102 și primește 105, știe că lipsesc 103 și 104 și le cere: <code>GET /conversations/c7/messages?after=102</code>. Până sosesc, arăți ce ai; nu blochezi UI-ul.</p>
<p><b>Sync la reconectare:</b> un utilizator cu 200 de conversații nu poate apela câte un endpoint per conversație la fiecare reconectare. Ții un <b>inbox cursor</b> per utilizator (o secvență globală de evenimente „s-a întâmplat ceva”: mesaje noi, editări, ștergeri, confirmări) și aduci tot ce e după el într-un singur apel. Apoi umpli golurile per conversație leneș, când se deschide conversația.</p>
<p><b>Deduplică peste tot.</b> Același mesaj poate sosi prin WebSocket, printr-un sync declanșat de push și prin sync-ul de reconectare. Faci upsert după serverId (sau clientId pentru mesajele tale) și nu mai contează.</p>
<p><b>Editările și ștergerile</b> sunt evenimente cu propriul număr de secvență, care actualizează rândul original; originalul își păstrează seq-ul și locul.</p>`,
quiz:[
{q:'Doi utilizatori trimit mesaje în aceeași secundă. Al cui timestamp decide ordinea?',o:[['Al niciunuia; decide numărul de secvență dat de server','O singură autoritate înseamnă că fiecare dispozitiv arată aceeași ordine.'],['Ora de pe dispozitivul expeditorului','Ceasurile dispozitivelor greșesc și pot fi schimbate.'],['Ora de pe dispozitivul destinatarului','Atunci destinatari diferiți ar vedea ordini diferite.']]},
{q:'Ultimul seq pe care îl ai e 102, iar socket-ul livrează 105. Ce faci?',o:[['Arăți 105 și ceri 103 și 104 cu o cerere „after=102”','Detectezi golul, îl umpli, nu blochezi.'],['Ascunzi 105 până sosesc 103 și 104','Să ascunzi un mesaj pe care îl ai deja nu ajută pe nimeni.'],['Ceri un resync complet al conversației','Risipitor; golul are două mesaje.']]},
{q:'De ce un inbox cursor per utilizator la reconectare, în loc să sincronizezi fiecare conversație?',o:[['O singură cerere recuperează toate conversațiile, în loc de sute','Costul radioului și al serverului crește cu numărul de cereri, nu cu datele schimbate.'],['Conversațiile nu pot fi sincronizate individual','Pot; doar că e scump să le faci pe toate.'],['Cursorul criptează mesajele','Un cursor e o poziție, nu criptare.']]}
]},
chatpush:{t:'Push, notificări și confidențialitate',cards:`
<p><b>În prim-plan:</b> un WebSocket livrează mesajele în timp real. <b>În fundal:</b> un mesaj de date FCM trezește aplicația, care face sync și postează o notificare. Dacă utilizatorul se uită deja la acea conversație, nicio notificare; doar inserezi mesajul.</p>
<p><b>Ce pui în push?</b> Fie mesajul însuși (rapid, dar furnizorul de push îl vede și ai doar 4 KB), fie doar „mesaj nou în c7, sincronizează” (privat și mic, dar cere un drum prin rețea înainte de notificare). Aplicațiile cu criptare end-to-end trimit text cifrat sau doar un id și decriptează pe dispozitiv.</p>
<p><b>Notificări bine făcute:</b></p>
<ul><li><code>MessagingStyle</code> cu numele și avatarul expeditorului, o notificare per conversație, grupate.</li>
<li><b>Direct reply</b> cu <code>RemoteInput</code>. Răspunsul trece prin același outbox local-first ca un mesaj tastat în aplicație.</li>
<li><b>Marchează ca citit</b> din notificare, ceea ce trimite și o confirmare de citire.</li>
<li>Canale de notificare separate (mesaje, grupuri, apeluri), ca utilizatorii să poată opri unul fără celelalte.</li>
<li>Android 13+ cere permisiunea runtime <code>POST_NOTIFICATIONS</code>. Ceri în context, nu la prima pornire.</li></ul>
<p><b>Baterie și Doze:</b> un FCM de prioritate mare poate trezi un dispozitiv din Doze pentru scurt timp, destul cât să faci sync și să notifici. Nu porni un serviciu de lungă durată dintr-un push. Dacă sync-ul durează mai mult de câteva secunde, dă-l lui WorkManager (work expedited).</p>
<p><b>Mai multe dispozitive:</b> un mesaj citit pe laptop trebuie să șteargă notificarea de pe telefon. E încă un eveniment pe inbox cursor („citit până la seq 230”), livrat ca oricare altul.</p>`,
quiz:[
{q:'O aplicație de chat cu criptare end-to-end trimite un push pentru un mesaj nou. Ce poate conține?',o:[['Doar un id sau textul cifrat; decriptarea are loc pe dispozitiv','Furnizorul de push nu trebuie să vadă textul în clar.'],['Mesajul în clar, pentru viteză','Asta anulează criptarea end-to-end.'],['Nimic; aplicațiile E2EE nu pot folosi push','Pot; doar trimit payload-uri opace.']]},
{q:'Un direct reply din notificare trebuie trimis:',o:[['Prin același outbox local-first ca mesajele tastate în aplicație','O singură cale de trimitere înseamnă aceleași reîncercări, idempotență și ordine.'],['Cu un apel HTTP direct din receiver-ul notificării, fără reîncercare','Dacă rețeaua e căzută, răspunsul se pierde.'],['Deschizând aplicația și lipind textul','Asta anulează rostul lui direct reply.']]},
{q:'Utilizatorul citește o conversație pe laptop. Ce se întâmplă pe telefon?',o:[['Se sincronizează un eveniment „citit până la seq N” și telefonul închide notificarea','Starea de citire e un eveniment pe care îl aplică fiecare dispozitiv.'],['Nimic; notificările sunt per dispozitiv','Notificările rămase pe alte dispozitive par stricate.'],['Telefonul întreabă direct laptopul','Dispozitivele vorbesc prin server, nu între ele.']]}
]},
x6:{t:'Checkpoint: proiectează un client de chat',cards:`
<p>Proiectează clientul Android al unui messenger ca WhatsApp: trimitere, primire, ordine, confirmări și notificări.</p>`}
});
RO.sys.P.p6={t:'Proiectează un client de mesagerie (1:1 și grupuri)',fn:`Cerințe și scop:
-

Schema locală:
-

Calea de trimitere (offline, reîncercări, atașamente):
-

Calea de primire (prim-plan / fundal):
-

Ordine, goluri, reconectare:
-

Confirmări și mai multe dispozitive:
-

Notificări:
- `,s:`<p>Proiectează clientul Android al unui messenger cu conversații 1:1 și de grup (până la 256 de membri), mesaje text și foto, confirmări trimis/livrat/citit și notificări. Mesajele tastate offline trebuie trimise automat mai târziu. Un utilizator poate fi autentificat în același timp pe un telefon și pe un laptop.</p><p>Acoperă schema locală, căile de trimitere și primire, ordinea și golurile, confirmările, mai multe dispozitive și notificările.</p>`,
c:['15–35 de rânduri, fără cod','Spune ce componentă stabilește ordinea mesajelor și de ce'],
h:['Un mesaj trebuie să apară instantaneu și să supraviețuiască unui crash înainte să fie trimis. Ce scrii întâi și ce id face retrimiterile sigure?','Prim-planul și fundalul au nevoie de transporturi diferite. Care când aplicația e deschisă, care când nu e, și ce umple golurile dintre ele?','Citit pe laptop: cum află telefonul, și ce face cu notificarea lui?']};
