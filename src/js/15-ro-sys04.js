/* Romanian: System Design Unit 4 */
RO.sys.U[4]={t:'Caching și imagini',k:'Cache în memorie, pe disc și HTTP, pipeline-ul de imagini, paginare și prefetch'};
Object.assign(RO.sys.L,{
cachelayers:{t:'Straturi de cache și invalidare',cards:`
<p>O aplicație mobilă are de obicei trei cache-uri, fiecare cu alt cost și altă durată de viață:</p>
<table><thead><tr><th>Strat</th><th>Viteză</th><th>Supraviețuiește</th><th>Mărime tipică</th></tr></thead><tbody>
<tr><td>Memorie (LruCache)</td><td>Nanosecunde</td><td>Nimic; dispare odată cu procesul</td><td>O felie din heap, măsurată în octeți</td></tr>
<tr><td>Disc (DiskLruCache, OkHttp Cache, Room)</td><td>Milisecunde</td><td>Repornirile; sistemul poate goli directorul de cache</td><td>Zeci sau sute de MB</td></tr>
<tr><td>HTTP / CDN</td><td>Un drum dus-întors, dar poate fără corp</td><td>Pe server</td><td>Nu e problema ta</td></tr></tbody></table>
<p><b>Caching-ul HTTP e gratuit dacă serverul cooperează.</b> <code>Cache-Control: max-age=60</code> îi permite lui OkHttp să răspundă de pe disc timp de un minut. După aceea revalidează cu <code>If-None-Match: "etag"</code>, iar un <code>304 Not Modified</code> costă un drum dus-întors, dar fără corp. URL-urile adresate prin conținut (hash-ul în cale) pot sta în cache pentru totdeauna, pentru că o schimbare înseamnă un URL nou.</p>
<p><b>Invalidarea</b> e partea grea. Variantele: pe timp (TTL), pe eveniment (o scriere sau un mesaj push invalidează chei) și chei versionate (crești o versiune, intrările vechi expiră singure). Pune în cache ce e scump de adus și ieftin să fie puțin vechi; nu pune niciodată în cache ce trebuie să fie exact fără un pas de revalidare.</p>
<p><b>Dimensionează cache-urile în octeți, nu în intrări.</b> 100 de avatare mici și 100 de poze pe tot ecranul înseamnă cantități de memorie foarte diferite. Eliberează cache-urile din memorie în <code>onTrimMemory</code> când aplicația trece în fundal, ca sistemul să fie mai puțin tentat s-o omoare.</p>
<p><b>Cheile de cache trebuie să includă tot ce schimbă rezultatul:</b> URL-ul, mărimea țintă, transformările și utilizatorul, dacă conținutul e personalizat.</p>`,
quiz:[
{q:'Serverul întoarce ETag "v12" și max-age=0. La cererea următoare, ce economisește date?',o:[['Să trimiți If-None-Match: "v12" și să primești 304 Not Modified','O revalidare costă un drum dus-întors, dar fără corp.'],['Nimic; max-age=0 dezactivează caching-ul','max-age=0 înseamnă „revalidează de fiecare dată”, nu „nu păstra”.'],['Să citești copia din cache fără să întrebi','Asta ignoră max-age=0 și poate afișa conținut vechi.']]},
{q:'De ce dimensionezi un cache de bitmap-uri în octeți, nu în număr de intrări?',o:[['Intrările variază enorm ca mărime, deci un număr nu dă nicio limită de memorie','Zece bitmap-uri pe tot ecranul pot folosi mai multă memorie decât o mie de avatare.'],['LruCache acceptă doar mărimi în octeți','Acceptă orice sizeOf; tu alegi octeții.'],['Numărarea intrărilor e mai lentă','Viteza nu e motivul.']]},
{q:'Un avatar se schimbă, dar URL-ul lui rămâne același. Care e cea mai curată soluție?',o:[['Versionezi URL-ul (hash de conținut sau ?v=), ca o imagine nouă să însemne o cheie nouă','Cheile versionate fac invalidarea automată.'],['Dezactivezi cache-ul de disc pentru avatare','Asta aruncă un câștig mare ca să rezolve o problemă de chei.'],['Golești toate cache-urile la fiecare pornire','Brutal și lent, și tot arată avatare vechi în timpul unei sesiuni.']]}
]},
imgload:{t:'Pipeline-ul de încărcare a imaginilor',cards:`
<p>„Proiectează un loader de imagini ca Glide sau Coil” e un enunț clasic pe mobil. Pipeline-ul:</p>
<ol><li><b>Cererea:</b> URL, mărimea țintă, transformări și ținta (un view sau un composable) căreia îi aparține.</li>
<li>Căutare în <b>cache-ul din memorie</b> după o cheie formată din URL + mărime + transformări. Un hit desenează în același cadru.</li>
<li>Căutare în <b>cache-ul de pe disc</b>, de obicei a fișierului original sau a unuia redimensionat, încă codat.</li>
<li><b>Descărcare din rețea</b>, cu deduplicarea cererilor în curs: zece celule care cer același URL împart o singură descărcare.</li>
<li><b>Decodare la mărimea țintă (downsampling)</b>, pe un thread de fundal (<code>ImageDecoder</code> cu mărime țintă, sau <code>inSampleSize</code>).</li>
<li><b>Transformare</b> (crop, colțuri rotunjite), rezultatul pus în cache-ul din memorie și livrat pe main thread, dacă ținta îl mai vrea.</li></ol>
<p><b>De ce contează downsampling-ul:</b> o poză de 4000×3000 decodată ca ARGB_8888 ocupă 4000 × 3000 × 4 octeți = 48 MB. Afișată într-o miniatură de 300×300 px îi trebuie 0,36 MB. Decodarea la mărime completă e felul în care aplicațiile cu multe imagini rămân fără memorie.</p>
<p><b>Lifecycle:</b> când o celulă de listă e reciclată sau ecranul se închide, anulezi cererea ei. Altfel un răspuns lent pentru un element vechi aterizează într-o celulă care arată acum alt element: clasicul bug „clipește imaginea greșită”. Cererile sunt legate de țintă și de lifecycle.</p>
<p><b>Alte pârghii:</b> priorități (întâi celulele vizibile), un pool limitat de thread-uri de decodare, hardware bitmaps ca să ții pixelii în afara heap-ului Java, placeholder-e dimensionate ca să eviți săriturile de layout și variante pe server (WebP sau AVIF, mai multe mărimi), ca clientul să descarce mai puțin.</p>`,
quiz:[
{q:'O poză de 4000×3000 e decodată la mărime completă ca ARGB_8888. Cam câtă memorie?',o:[['48 MB','4000 × 3000 pixeli × 4 octeți.'],['12 MB','Asta ar fi 1 octet pe pixel.'],['4,8 MB','Greșit cu un factor de zece.']]},
{q:'La derulare rapidă, celulele arată scurt imaginea altei postări. Cauza cea mai probabilă?',o:[['Cererile nu sunt anulate când o celulă e reciclată, deci un răspuns vechi aterizează în celula refolosită','Leagă fiecare cerere de ținta ei și anuleaz-o la rebind.'],['Cache-ul de pe disc e prea mic','Un cache mic duce la descărcări repetate, nu la imagini greșite.'],['Imaginile sunt în WebP','Formatul nu schimbă ce celulă primește bitmap-ul.']]},
{q:'Ce intră în cheia cache-ului din memorie?',o:[['URL-ul, mărimea țintă și transformările','Fiecare combinație e alt bitmap.'],['Doar URL-ul','Atunci o miniatură și versiunea pe tot ecranul se ciocnesc.'],['Poziția celulei în listă','Pozițiile se schimbă; aceeași imagine pe o poziție nouă trebuie să dea hit.']]}
]},
paging:{t:'Paginare și prefetch',cards:`
<p>Listele infinite trebuie să încarce datele pe pagini, să țină memoria sub control și să pară instantanee. Jetpack <b>Paging 3</b> codifică designul standard, iar intervievatorilor le place când poți explica ce face pe dedesubt.</p>
<ul><li><b>PagingSource</b> încarcă pagini după cheie (un cursor) dintr-o singură sursă.</li>
<li><b>RemoteMediator</b> îl face offline-first: UI-ul paginează din Room, iar când ajunge la capătul datelor locale, mediatorul aduce următoarea pagină din rețea și o scrie în Room. Invalidarea din Room livrează apoi rândurile noi.</li>
<li><b>Distanța de prefetch:</b> începi să încarci pagina următoare când utilizatorul e, să zicem, la 20 de elemente de capăt, ca majoritatea derulărilor să nu dea niciodată de un spinner.</li>
<li><b>Mărimea maximă:</b> renunți la paginile departe de viewport, ca o sesiune lungă să nu țină mii de elemente în memorie.</li></ul>
<p><b>Remote keys:</b> salvezi cursorul următor per element sau per pagină într-un tabel mic, ca paginarea să poată continua după moartea procesului fără să o ia de la capăt.</p>
<p><b>Refresh-ul</b> șterge paginile din cache pentru acea listă și inserează din nou prima pagină, într-o singură tranzacție. Fă-o în tranzacție, altfel UI-ul arată scurt o listă goală.</p>
<p><b>Fă prefetch la lucrurile scumpe, nu doar la date.</b> Când sosește pagina următoare, pornește cererile de imagini pentru primele câteva elemente, cu prioritate mică. Nu face prefetch pe rețele cu plată la volum cu Data Saver pornit (<code>ConnectivityManager.getRestrictBackgroundStatus</code>), și nu face prefetch la video.</p>`,
quiz:[
{q:'Într-un feed offline-first cu RemoteMediator, de unde citește UI-ul paginile?',o:[['Din Room; mediatorul umple Room din rețea','Baza de date rămâne singura sursă de adevăr, deci derularea offline merge.'],['Din rețea, cu Room ca rezervă','Asta e network-first; strică paginarea offline.'],['Dintr-o listă în memorie din ViewModel','Dispare odată cu procesul și nu poate pagina offline.']]},
{q:'De ce salvezi remote keys (cursoarele următoare) în baza de date?',o:[['Ca paginarea să poată continua de unde a rămas după moartea procesului','Fără ele, mediatorul nu știe ce pagină din rețea urmează.'],['Pentru că Paging 3 nu poate stoca întregi','Nu e o limitare reală.'],['Ca să cripteze cursoarele','N-are legătură cu criptarea.']]},
{q:'Utilizatorul are Data Saver pornit, pe date mobile. Prefetch-ul de imagini trebuie:',o:[['Oprit sau redus la ce e vizibil','Respecți alegerea utilizatorului privind datele; încarci la cerere.'],['Continuat, pentru că îmbunătățește derularea','Utilizatorul a cerut explicit mai puține date în fundal.'],['Înlocuit cu prefetch de video','Video e cel mai scump lucru la care poți face prefetch.']]}
]},
x4:{t:'Checkpoint: proiectează un loader de imagini',cards:`
<p>Proiectează o bibliotecă de încărcare a imaginilor pentru o aplicație plină de poze, așa cum sunt construite Glide și Coil. Acoperă pipeline-ul, cache-urile, memoria și lifecycle-ul.</p>`}
});
RO.sys.P.p4={t:'Proiectează o bibliotecă de încărcare a imaginilor',fn:`API (ce scrie un apelant):
-

Pașii pipeline-ului:
-

Cache-ul din memorie (cheie, mărime, evacuare):
-

Cache-ul de pe disc:
-

Thread-uri, deduplicare, priorități:
-

Lifecycle și anulare:
-

Siguranța memoriei (cifre):
- `,s:`<p>Echipa ta vrea propriul loader de imagini pentru o aplicație de partajat poze (intervievatorul spune „presupune că Glide și Coil nu există”). Listele afișează sute de miniaturi pătrate; o atingere deschide poza pe tot ecranul, cu pinch zoom. Trebuie să meargă pe dispozitive cu 2 GB RAM fără să rămână fără memorie.</p><p>Descrie API-ul public, pipeline-ul, ambele cache-uri, threading-ul, anularea și cum ții memoria sub control. Folosește cifre.</p>`,
c:['Cel puțin o estimare de memorie, cu calculul','Explică cum evită o celulă reciclată să arate imaginea greșită'],
h:['Scrie mărimea în octeți a bitmap-ului unei miniaturi și a unei poze pe tot ecranul. Ce îți spune asta despre decodare?','Două celule și ecranul de detaliu pot vrea același URL la mărimi diferite. Ce intră în cheia de cache, și câte descărcări trebuie să aibă loc?','O celulă iese din ecran înainte să-i sosească imaginea. Ce trebuie să se întâmple cu cererea ei, și de unde știe biblioteca?']};
