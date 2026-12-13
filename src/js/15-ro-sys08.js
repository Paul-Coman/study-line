/* Romanian: System Design Unit 8 */
RO.sys.U[8]={t:'Securitate, autentificare și plăți',k:'Keystore și stocarea token-urilor, OAuth cu PKCE, TLS și integritate, fluxuri de cumpărare'};
Object.assign(RO.sys.L,{
secstore:{t:'Secrete, stocare și threat model',cards:`
<p>Începe orice discuție de securitate cu un <b>threat model</b>: de cine te aperi? Un hoț cu telefonul deblocat, malware pe un dispozitiv rootat, un atacator pe Wi-Fi-ul unei cafenele, cineva care îți decompilează APK-ul. Fiecare cere altă apărare, iar să spui pe care le acoperi (și pe care nu) e răspunsul de senior.</p>
<p><b>Tot ce e în APK e public.</b> Cheile de API, endpoint-urile și flag-urile „ascunse” pot fi scoase cu unelte standard în câteva minute. Cheile care dau putere reală rămân pe server; aplicația primește token-uri de scurtă durată, per utilizator.</p>
<p><b>Stocarea privată a aplicației</b> e deja izolată de celelalte aplicații. Criptarea peste ea protejează împotriva dispozitivelor rootate, a extragerii criminalistice și a backup-urilor. Pentru token-uri:</p>
<ul><li>Generezi o cheie AES în <b>Android Keystore</b> (susținută hardware pe majoritatea dispozitivelor, StrongBox unde există). Materialul cheii nu părăsește niciodată hardware-ul securizat.</li>
<li>Criptezi token-ul cu AES-GCM și salvezi textul cifrat în DataStore sau într-un fișier. Biblioteci ca Tink împachetează asta. (EncryptedSharedPreferences din Jetpack e deprecated; nu construi designuri noi pe el.)</li>
<li>Pentru acțiuni de mare valoare, ceri autentificarea utilizatorului pentru folosirea cheii (<code>setUserAuthenticationRequired</code>), ca un prompt biometric sau un PIN să deblocheze cheia.</li></ul>
<p><b>Backup-uri:</b> exclude token-urile și cheile din Auto Backup și din transferul între dispozitive (<code>dataExtractionRules</code>); un token restaurat pe un telefon nou e o sesiune pe care n-ai emis-o.</p>
<p><b>Scurgeri pe care le provoci singur:</b> token-uri și date personale în loguri, rapoarte de crash, evenimente de analytics, capturi de ecran ale ecranelor sensibile (<code>FLAG_SECURE</code>) și componente exportate fără permisiuni.</p>`,
quiz:[
{q:'Aplicația are nevoie de o cheie de API pentru hărți de la un terț. Unde trebuie să stea cheile puternice?',o:[['Pe serverul tău; aplicația folosește chei restricționate sau token-uri de scurtă durată','Orice e livrat în APK poate fi extras.'],['Obfuscate în APK cu R8','Obfuscarea îi întârzie pe atacatori cu câteva minute.'],['Într-o bibliotecă nativă','Și codul nativ se citește cu unelte standard.']]},
{q:'De ce folosești o cheie din Keystore ca să criptezi refresh token-ul, în loc să-l ții în clar în stocarea aplicației?',o:[['Materialul cheii rămâne în hardware securizat, deci un fișier copiat singur nu folosește la nimic','Protejează împotriva dispozitivelor rootate, a extragerii criminalistice și a backup-urilor.'],['Alte aplicații pot citi fișierele private în clar','Sandbox-ul previne deja asta.'],['Keystore face token-urile să dureze mai mult','Stocarea nu schimbă durata de viață a token-ului.']]},
{q:'Un utilizator își restaurează aplicațiile pe un telefon nou. Ce trebuie să se întâmple cu token-ul de sesiune?',o:[['Să nu fie restaurat; utilizatorul se autentifică din nou pe dispozitivul nou','Exclude token-urile din regulile de backup și transfer.'],['Să fie restaurat, pentru comoditate','Atunci o sesiune ajunge pe un dispozitiv pe care serverul nu l-a autorizat niciodată.'],['Să-i fie trimis utilizatorului pe email','Nu trimite niciodată token-uri prin preajmă.']]}
]},
authflow:{t:'Autentificare, token-uri și refresh',cards:`
<p><b>Autentificarea:</b> pentru furnizori OAuth/OpenID folosești <b>authorization code flow cu PKCE</b> într-un Custom Tab (AppAuth îl implementează). Niciodată un WebView: aplicația ar putea citi parola, iar utilizatorii nu pot avea încredere în bara de adresă. Pentru conturile proprii, <b>Credential Manager</b> oferă un singur API pentru parole, passkeys și Sign in with Google; passkey-urile elimină complet parolele.</p>
<p><b>PKCE</b> protejează schimbul codului: aplicația generează un verifier aleator, trimite hash-ul lui odată cu cererea și dovedește că are verifier-ul când schimbă codul pe token-uri. O aplicație rău intenționată care interceptează redirect-ul primește un cod pe care nu-l poate folosi.</p>
<p><b>Token-uri:</b> un <b>access token</b> de scurtă durată (minute) pleacă cu fiecare cerere; un <b>refresh token</b> de lungă durată obține access token-uri noi și e salvat criptat. Serverele pot roti refresh token-urile la fiecare folosire și le pot revoca la logout sau la furt.</p>
<p><b>Refresh la 401, exact o dată:</b> un <code>Authenticator</code> OkHttp vede 401, face refresh și reîncearcă cererea cu token-ul nou. Când zece cereri eșuează în același moment, doar <b>un</b> refresh are voie să ruleze; celelalte așteaptă rezultatul lui (un mutex plus „a făcut cineva deja refresh cât am așteptat?”). Zece refresh-uri în paralel cu un refresh token rotativ deloghează utilizatorul, pentru că nouă dintre ele folosesc un token deja consumat.</p>
<p><b>Când refresh-ul eșuează</b> cu o eroare de autentificare, ștergi credențialele locale și trimiți utilizatorul la autentificare, păstrând munca netrimisă (outbox-ul) dacă aparține aceluiași cont.</p>`,
quiz:[
{q:'De ce te autentifici printr-un Custom Tab și nu printr-un WebView?',o:[['Aplicația nu poate citi ce tastează utilizatorul, iar utilizatorul vede browserul real și URL-ul','Un WebView îi dă aplicației control total asupra paginii de login.'],['WebView-urile nu pot încărca pagini de login','Pot; exact asta e problema.'],['Custom Tabs se desenează mai repede','Viteza nu e motivul.']]},
{q:'Zece cereri primesc 401 în același timp, iar refresh token-urile se rotesc. Ce trebuie să se întâmple?',o:[['Un singur refresh; celelalte nouă așteaptă și folosesc access token-ul nou','Refresh-urile paralele consumă de mai multe ori token-ul rotativ și eșuează.'],['Zece refresh-uri în paralel, câștigă cel mai rapid','Nouă dintre ele prezintă un refresh token folosit și pot revoca sesiunea.'],['Eșuezi toate zece și arăți un ecran de login','O expirare obișnuită de token nu trebuie să delogheze utilizatorul.']]},
{q:'Împotriva a ce protejează PKCE?',o:[['Altă aplicație care interceptează redirect-ul și schimbă codul de autorizare','Fără verifier, codul furat e inutil.'],['Parole slabe ale utilizatorilor','PKCE e despre schimbul codului, nu despre parole.'],['Access token-uri expirate','Expirarea se tratează cu refresh token-uri.']]}
]},
payments:{t:'Cumpărături și entitlements',cards:`
<p>Bunurile digitale vândute într-o aplicație distribuită prin Play trec prin <b>Google Play Billing</b> (cu unele excepții regionale); bunurile fizice și serviciile folosesc un procesator de plăți ca Stripe sau Google Pay. În ambele cazuri regula e aceeași: <b>clientul nu decide niciodată că ceva a fost plătit</b>. Decide serverul.</p>
<p><b>Fluxul Play Billing:</b></p>
<ol><li>Aplicația pornește fluxul de billing; Play se ocupă de plată și întoarce un <b>purchase token</b>.</li>
<li>Aplicația trimite token-ul către backend-ul <i>tău</i>.</li>
<li>Backend-ul îl verifică prin Google Play Developer API (produs, stare, ce cont), îl salvează și acordă <b>entitlement-ul</b>.</li>
<li>Achiziția e <b>confirmată (acknowledged)</b>, sau consumată pentru consumabile, în trei zile, altfel Google o rambursează.</li></ol>
<p><b>Ce merge prost:</b> aplicația moare după plată, dar înainte de pasul 2. Așa că la fiecare pornire interoghezi achizițiile existente și le trimiți serverului pe cele neconfirmate. Achizițiile pot fi <b>pending</b> (plată cash la un magazin), deci nu acorzi nimic până nu se finalizează. Reînnoirile, anulările și rambursările ajung ca <b>Real-time developer notifications</b> la serverul tău, nu la aplicație.</p>
<p><b>Entitlement-urile</b> trăiesc pe server și sunt păstrate în cache pe dispozitiv pentru folosire offline, cu o expirare, ca un abonament să deblocheze premium pe fiecare dispozitiv pe care se autentifică utilizatorul.</p>
<p><b>Idempotență:</b> purchase token-ul e o cheie naturală. Verificarea aceluiași token de două ori trebuie să acorde o singură dată. Pentru plățile cu cardul, serverul creează payment intent-ul cu suma; clientul doar îl confirmă, ca o aplicație modificată să nu poată schimba prețul.</p>`,
quiz:[
{q:'Cine acordă un entitlement premium după o achiziție prin Play?',o:[['Backend-ul tău, după ce verifică purchase token-ul la Google Play','Verificările doar pe client se ocolesc ușor într-o aplicație modificată.'],['Aplicația, imediat ce fluxul de billing întoarce OK','Atunci o aplicație patch-uită primește premium gratis.'],['Google Play, direct în baza de date a aplicației tale','Play te anunță de achiziții; serverul tău decide entitlement-urile.']]},
{q:'Aplicația crapă imediat după ce utilizatorul plătește, înainte să anunțe serverul. Cum îți revii?',o:[['La fiecare pornire interoghezi achizițiile și le trimiți serverului pe cele neconfirmate','Achiziția e încă în Play, te așteaptă.'],['Îi ceri utilizatorului să trimită suportului un email cu chitanța','Cazul e destul de frecvent cât să trebuiască rezolvat automat.'],['Nimic; Play o rambursează automat','Ar fi rambursată după trei zile fără confirmare, și exact asta e problema.']]},
{q:'Un utilizator plătește la un magazin, deci achiziția e PENDING. Aplicația trebuie:',o:[['Să o arate ca în așteptare și să nu acorde nimic până devine PURCHASED','Banii n-au ajuns încă.'],['Să acorde premium acum și să-l revoce mai târziu dacă e cazul','Să revoci ce cred utilizatorii că au plătit aduce tichete la suport și abuzuri.'],['Să anuleze achiziția','Pending e o stare validă; doar aștepți.']]}
]},
x8:{t:'Checkpoint: abonamente premium',cards:`
<p>Proiectează un abonament premium cap-coadă: cumpărarea lui pe un telefon, deblocarea peste tot, și supraviețuirea la crash-uri, reînnoiri și rambursări.</p>`}
});
RO.sys.P.p8={t:'Proiectează un flux de abonament premium',fn:`Actori și granițe de încredere:
-

Fluxul de cumpărare (pas cu pas):
-

Verificarea pe server și stocarea entitlement-ului:
-

Cazurile de crash și pending:
-

Alte dispozitive și offline:
-

Reînnoiri, anulări, rambursări:
-

Note de securitate:
- `,s:`<p>O aplicație de notițe adaugă „Premium” ca abonament lunar vândut prin Google Play. Premium trebuie să se deblocheze pe fiecare dispozitiv pe care se autentifică utilizatorul, să meargă offline în avion și să se oprească după o anulare sau o rambursare. Așteaptă-te ca unii să încerce să-l deblocheze cu APK-uri modificate.</p><p>Descrie fluxul de cumpărare, verificarea, stocarea entitlement-ului, cazurile de eșec și cum rămâne starea corectă în timp.</p>`,
c:['15–30 de rânduri, fără cod','Marchează unde trece încrederea dintr-o parte în alta'],
h:['Un APK modificat poate face orice verificare pe client să întoarcă true. Ce componentă trebuie să decidă, și cu ce dovadă de la Play?','Ce se întâmplă dacă aplicația e omorâtă între „plata OK” și „serverul știe”? Unde e încă înregistrată achiziția?','Cum află serverul tău de reînnoiri și rambursări când aplicația nici măcar nu e deschisă?']};
