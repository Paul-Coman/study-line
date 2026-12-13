/* Romanian: System Design Unit 3 */
RO.sys.U[3]={t:'Rețea și API-uri',k:'REST, GraphQL și gRPC pe mobil, paginare, canale în timp real, reîncercări și idempotență'};
Object.assign(RO.sys.L,{
apis:{t:'Stilul API-ului, paginare și payload-uri',cards:`
<p>Pe mobil proiectezi API-ul <i>pentru client</i>: puține drumuri dus-întors pe rețele lente, payload-uri mici și schimbări pe care versiunile vechi ale aplicației le suportă, pentru că utilizatorii nu actualizează.</p>
<table><thead><tr><th>Stil</th><th>Puncte forte pe mobil</th><th>Costuri</th></tr></thead><tbody>
<tr><td>REST + JSON</td><td>Simplu, caching HTTP, orice unealtă îl înțelege</td><td>Prea multe sau prea puține date, mai multe apeluri pe ecran</td></tr>
<tr><td>GraphQL</td><td>O cerere per ecran, clientul alege câmpurile</td><td>Caching-ul HTTP e mai greu; serverul are nevoie de limite de cost pe interogări</td></tr>
<tr><td>gRPC + protobuf</td><td>Payload-uri binare mici, contracte tipizate, streaming</td><td>Cere HTTP/2, mai greu de depanat și de pus în cache</td></tr></tbody></table>
<p>Un endpoint <b>backend for frontend</b> (BFF), care întoarce exact ce îi trebuie unui ecran, e un compromis des întâlnit cu REST.</p>
<p><b>Paginare:</b> paginarea cu offset (<code>?offset=40&amp;limit=20</code>) se strică atunci când apar elemente noi sus: pagina următoare repetă elemente sau sare peste unele. <b>Paginarea cu cursor</b> (<code>?after=c_9f2&amp;limit=20</code>, cursorul din ultimul răspuns) rămâne stabilă și e ce folosesc feed-urile și chat-urile. Întoarce <code>nextCursor: null</code> la final.</p>
<p><b>Evoluția contractului:</b> doar schimbări aditive (câmpuri noi opționale), parsare tolerantă pe client (ignori câmpurile necunoscute, valori implicite pentru cele lipsă), valori enum necunoscute mapate la o valoare de rezervă și o versiune minimă suportată, dictată de server, ca să forțezi un update când chiar trebuie să strici ceva.</p>
<p><b>Igiena payload-ului:</b> gzip sau brotli, URL-uri de imagini cu variante de mărime în loc de o singură imagine mare, și timestamp-uri în UTC ISO-8601 sau în milisecunde epoch.</p>`,
quiz:[
{q:'Postări noi apar sus în feed cât utilizatorul derulează. Ce paginare evită duplicatele?',o:[['Cu cursor: „elementele de după acest cursor”','Cursorul se ancorează de un element, nu de o poziție, deci inserările de sus nu mută paginile.'],['Cu offset: „elementele de la 40 la 60”','Inserările mută toate pozițiile, așa că pagina 3 repetă acum elemente din pagina 2.'],['Numere de pagină cu pagini mai mari','Aceeași problemă ca la offset, doar mai rar.']]},
{q:'Serverul adaugă o valoare enum nouă, „REEL”, la tipurile de postări. Versiunile vechi ale aplicației trebuie:',o:[['Să mapeze valorile necunoscute la o rezervă și să meargă mai departe','Parsarea tolerantă e ce permite serverului să evolueze fără să strice instalările vechi.'],['Să crape, ca utilizatorii să fie forțați să actualizeze','Să strici versiunile vechi e rețeta pentru un val de recenzii de o stea.'],['Să refuze tot răspunsul','O singură valoare necunoscută nu trebuie să golească un feed.']]},
{q:'Un ecran are nevoie de date de la 4 endpoint-uri, pe o conexiune 3G. O soluție bună e:',o:[['Un endpoint agregat pentru ecran (BFF) sau o interogare GraphQL','Un drum dus-întors în loc de patru; pe rețelele lente latența domină.'],['Apelezi cele 4 endpoint-uri unul după altul','Patru drumuri secvențiale sunt varianta cea mai lentă.'],['Pui cele 4 răspunsuri în cache pentru totdeauna','Cache-ul ajută la vizitele repetate, dar nu la prospețime sau la prima încărcare.']]}
]},
realtime:{t:'Actualizări în timp real: de la polling la push',cards:`
<p>„Cum află clientul că s-a schimbat ceva?” apare în orice design de chat, feed sau urmărire de livrări. Cunoaște variantele și costul lor în baterie.</p>
<table><thead><tr><th>Mecanism</th><th>Bun pentru</th><th>Atenție</th></tr></thead><tbody>
<tr><td>Short polling</td><td>Verificări rare cât un ecran e deschis</td><td>Trezește radioul de fiecare dată; risipitor și lent în a observa</td></tr>
<tr><td>Long polling</td><td>Servere simple, firewall-uri care blochează WebSocket-urile</td><td>O cerere agățată per client; logică de reconectare</td></tr>
<tr><td>Server-sent events</td><td>Stream-uri într-un singur sens (scoruri, prețuri)</td><td>Doar de la server la client</td></tr>
<tr><td>WebSocket</td><td>Chat, colaborare, urmărire live în prim-plan</td><td>Heartbeat-uri, reconectări; menținerea lui costă baterie</td></tr>
<tr><td>Push FCM</td><td>Trezirea aplicației în fundal, notificări</td><td>Negarantat, neordonat, limitat ca rată; payload de maximum 4 KB</td></tr></tbody></table>
<p><b>Răspunsul uzual pe mobil le combină:</b> un WebSocket cât aplicația e în prim-plan, FCM când nu e, și un sync REST care umple golurile după orice reconectare. Push-ul e un indiciu că trebuie făcut sync, niciodată sursa de adevăr.</p>
<p><b>Baterie:</b> fiecare rafală de rețea ține radioul celular într-o stare de consum mare încă câteva secunde după. Zece cereri mici răsfirate costă mult mai mult decât o cerere grupată. Grupează, profită de conexiunile existente și închide socket-urile inactive când aplicația trece în fundal.</p>
<p><b>Prioritățile FCM:</b> prioritatea mare poate trezi un dispozitiv din Doze, dar Android poate coborî prioritatea aplicațiilor ale căror mesaje de prioritate mare nu duc la o notificare vizibilă. Folosește prioritate normală pentru tickle-urile de sync tăcute.</p>`,
quiz:[
{q:'Urmărire live a livrării cât ecranul comenzii e deschis, și o notificare când ajunge curierul. Cea mai bună combinație?',o:[['WebSocket (sau SSE) cât ecranul e deschis, FCM pentru notificarea de sosire','Fiecare mecanism unde se potrivește: stream în prim-plan, push în fundal.'],['Polling în fiecare secundă dintr-un foreground service','Baterie consumată și o notificare permanentă pentru ceva ce poate face push-ul.'],['Mesaje de date FCM pentru fiecare actualizare de locație','FCM nu e făcut pentru stream-uri cu rată mare și e limitat.']]},
{q:'WebSocket-ul se reconectează după 2 minute fără semnal. Ce mai trebuie să facă clientul?',o:[['Să sincronizeze intervalul pierdut prin REST (de la ultimul cursor sau seq)','Mesajele trimise în pauză n-au trecut niciodată prin socket.'],['Nimic; serverul retrimite automat totul','Majoritatea serverelor de socket nu păstrează un buffer per client; presupune că nu.'],['Să golească cache-ul local și să reîncarce tot','Risipitor; un delta sync acoperă golul.']]},
{q:'De ce nu poate FCM să fie sursa de adevăr pentru mesajele de chat?',o:[['Livrarea nu e garantată nici ordonată, iar mesajele pot fi comasate sau limitate','Tratează push-ul ca „du-te și sincronizează”; serverul e registrul.'],['Mesajele FCM sunt mereu criptate','Criptarea nu are legătură cu fiabilitatea.'],['FCM merge doar pe Wi-Fi','Merge pe orice rețea.']]}
]},
resilience:{t:'Timeout-uri, reîncercări și idempotență',cards:`
<p>Rețelele mobile cad în mijlocul cererilor. Un design care merge doar pe o rețea perfectă nu e un design.</p>
<p><b>Timeout-uri:</b> setează explicit timeout-urile de conectare, de citire și pe tot apelul, mai scurte pentru apelurile interactive decât pentru upload-uri. Leagă fiecare cerere de un scope de corutină, ca plecarea de pe ecran să anuleze munca pe care n-o va mai vedea nimeni.</p>
<p><b>Reîncearcă doar ce e sigur de repetat.</b> GET, PUT și DELETE sunt idempotente prin definiție. Un POST care creează ceva nu e: dacă răspunsul se pierde, o reîncercare creează a doua comandă sau al doilea mesaj. Rezolvi cu o <b>cheie de idempotență</b>, un UUID pe care clientul îl generează o singură dată per acțiune logică și îl trimite ca header. Serverul salvează cheia cu rezultatul și întoarce același rezultat la o repetare.</p>
<p><b>Backoff:</b> aștepți 1 s, 2 s, 4 s, 8 s… cu un plafon și adaugi <b>jitter aleator</b>. Fără jitter, un milion de telefoane care au pierdut același turn celular reîncearcă în aceeași secundă și dărâmă din nou serverul. Respectă <code>Retry-After</code> la 429 și 503.</p>
<p><b>Ce erori reîncerci:</b> timeout-uri, conexiuni resetate, 429, 502, 503, 504: da. 400, 401, 403, 404, 409, 422: nu. Ele cer o corectură, un refresh de token sau o decizie a utilizatorului, nu o repetare.</p>
<p><b>Conectivitate:</b> ascultă cu <code>ConnectivityManager.NetworkCallback</code> și verifică <code>NET_CAPABILITY_VALIDATED</code>. Un captive portal e „conectat”, dar n-are internet. Folosește-l ca să reiei munca din coadă, dar tratează în continuare orice eșec; rețeaua poate cădea în secunda următoare.</p>`,
quiz:[
{q:'POST /orders dă timeout. Comanda poate exista sau nu. Cum faci reîncercarea sigură?',o:[['Trimiți aceeași cheie de idempotență, generată pe client, la reîncercare','Serverul recunoaște cheia și întoarce rezultatul original în loc să creeze a doua comandă.'],['Reîncerci imediat, de trei ori','Fiecare reîncercare poate crea încă o comandă.'],['Nu reîncerci niciodată cererile POST','Atunci un răspuns pierdut devine un eșec pe care utilizatorul trebuie să-l rezolve de mână.']]},
{q:'De ce adaugi jitter la backoff-ul exponențial?',o:[['Ca să răsfiri reîncercările multor clienți care au eșuat în același moment','Reîncercările sincronizate creează vârfuri de încărcare care provoacă următoarea pană.'],['Ca reîncercările individuale să fie mai rapide','Jitter-ul face momentul aleator, nu mai rapid.'],['Pentru că serverele resping cererile venite la intervale exacte','Nu le resping; problema e turma.']]},
{q:'Ce răspuns trebuie reîncercat de client cu backoff?',o:[['503 Service Unavailable','O condiție temporară a serverului; reîncerci, respectând Retry-After.'],['422 Unprocessable Entity','Cererea e invalidă; repetată, eșuează la fel.'],['403 Forbidden','Permisiunea nu se schimbă prin reîncercare.']]}
]},
x3:{t:'Checkpoint: contractul API pentru un feed',cards:`
<p>Proiectează endpoint-urile de care are nevoie un client mobil de feed: încărcarea paginilor, refresh, like-uri și postare, cu comportamentul pe rețele proaste descris explicit.</p>`}
});
RO.sys.P.p3={t:'Proiectează contractul API pentru un feed social',fn:`Endpoint-uri (metodă, cale, parametri cheie):
-

Forma răspunsului de feed:
-

Paginare și refresh:
-

Like / unlike:
-

Crearea unei postări cu poză:
-

Erori, reîncercări, versionare:
- `,s:`<p>Ești responsabil de API-ul unui client Android de feed. Utilizatorii derulează un feed infinit, fac pull to refresh, dau like postărilor și creează postări cu o poză. Utilizatorii sunt des pe rețele mobile lente sau instabile, iar 20% dintre instalări rulează versiuni ale aplicației mai vechi de trei luni.</p><p>Definește endpoint-urile și formele răspunsurilor și explică cum se comportă paginarea, refresh-ul, like-urile și crearea postărilor când cererile dau timeout sau sunt reîncercate.</p>`,
c:['Arată cel puțin un exemplu de cerere și de răspuns','Explică de ce fiecare scriere e sigură la reîncercare'],
h:['Inserările din capul feed-ului strică un tip de paginare. Care, și ce întorci în schimb?','Like-ul e un comutator. Ce formă HTTP face o cerere repetată inofensivă: „comută like-ul” sau „setează liked = true”?','Upload-ul unei poze e mare și lent. Trebuie să împartă cererea cu metadatele postării? Ce face „creează postarea” sigur dacă răspunsul se pierde?']};
