/* Romanian: System Design Unit 10 */
RO.sys.U[10]={t:'System services AOSP și Binder',k:'Separarea manager/service, verificări de permisiuni, threading Binder, callback-uri și decese, stable AIDL'};
Object.assign(RO.sys.L,{
syssvc:{t:'Anatomia unui system service',cards:`
<p>Rundele de design de platformă întreabă lucruri ca „proiectează un serviciu prin care aplicațiile citesc starea bateriei” sau „adaugă un API de diagnoză pentru flotă”. Răspunsul are aproape mereu aceleași straturi:</p>
<ol><li><b>Manager</b> (în procesul clientului): clasa publică sau <code>@SystemApi</code> pe care aplicațiile o primesc din <code>getSystemService</code>. Ascunde Binder-ul, convertește <code>RemoteException</code>, păstrează în cache valorile ieftine și multiplexează listener-ii.</li>
<li><b>Interfața AIDL:</b> contractul dintre procese.</li>
<li><b>Service</b> (în system_server sau într-un proces propriu): deține starea, verifică permisiunile, vorbește cu HAL-ul.</li>
<li><b>HAL</b> (într-un proces de vendor): partea specifică hardware-ului, în spatele unei interfețe stable AIDL.</li></ol>
<p><b>Unde rulează serviciul?</b> În system_server e ieftin de adăugat și aproape de celelalte servicii, dar le împarte soarta: dacă crapă sau intră în deadlock, framework-ul repornește. Un proces separat primește propriul domeniu SELinux și izolare la crash-uri, cu prețul memoriei și al timpului de pornire. Funcționalitățile auto și de vendor aleg adesea un proces propriu.</p>
<p><b>Securitatea se face în serviciu, niciodată în manager.</b> Manager-ul e în procesul atacatorului. Serviciul verifică <code>Binder.getCallingUid()</code>, impune permisiunile (<code>enforceCallingOrSelfPermission</code>) și nu are niciodată încredere într-un nume de pachet primit ca argument fără să verifice că aparține uid-ului apelant. Când serviciul apelează apoi alte servicii în nume propriu, încadrează asta cu <code>clearCallingIdentity</code> / <code>restoreCallingIdentity</code>.</p>
<p><b>Ține suprafața mică.</b> Fiecare metodă expusă trebuie păstrată, securizată și testată de la un release la altul. Preferă o metodă bine gândită în locul a cinci înguste.</p>`,
quiz:[
{q:'Unde trebuie să aibă loc verificarea de permisiune pentru o metodă sensibilă?',o:[['În serviciu, folosind uid-ul apelantului din Binder','Codul din procesul clientului, inclusiv manager-ul, poate fi ocolit.'],['În manager, înainte de apelul Binder','O aplicație poate apela direct interfața Binder, sărind peste manager.'],['În ambele, dar verificarea din manager e de ajuns','Doar verificarea din serviciu e o graniță de securitate.']]},
{q:'O metodă primește un argument packageName pentru atribuirea utilizării. Ce trebuie să facă serviciul?',o:[['Să verifice că pachetul aparține uid-ului apelant','Altfel orice aplicație se poate da drept alta.'],['Să aibă încredere; aplicațiile își trimit propriul nume','Aplicațiile rău intenționate îl trimit pe al altcuiva.'],['Să-l ignore și să logheze pid-ul','Pid-urile se refolosesc; identitatea de verificat e uid-ul.']]},
{q:'De ce ar rula un serviciu auto de vendor în propriul proces în loc de system_server?',o:[['Izolare la crash-uri și propriul domeniu SELinux','Un bug acolo nu trebuie să repornească tot framework-ul.'],['system_server nu poate găzdui servicii Binder','Găzduiește majoritatea lor.'],['Procesele separate au apeluri Binder mai rapide','Binder costă cam la fel în ambele cazuri.']]}
]},
binderdesign:{t:'Threading Binder, callback-uri și decese',cards:`
<p>Cele mai multe buguri de platformă care ajung în trace-uri de ANR vin din greșeli de design Binder. Intervievatorii le testează intenționat.</p>
<p><b>Apelurile care intră rulează pe binder threads.</b> Fiecare proces are un pool mic (system_server are mai multe thread-uri decât o aplicație, dar tot un număr fix). O metodă de serviciu care se blochează secunde întregi ține un thread; destule de felul ăsta și toți ceilalți apelanți ai procesului așteaptă. Fă munca lentă pe un handler sau executor propriu și întoarce-te repede, sau folosește un callback.</p>
<p><b>Serviciile sunt concurente.</b> Două aplicații pot apela aceeași metodă în același timp, pe binder threads diferite. Protejează starea cu lock-uri și nu apela niciodată în afară (alt serviciu, un HAL, un client) cât ții unul: așa apar inversiunile de lock-uri și deadlock-urile la nivel de sistem.</p>
<p><b>Callback-uri către clienți:</b></p>
<ul><li>Ține-le într-un <code>RemoteCallbackList</code>: elimină automat clienții morți și oferă o cale sigură de difuzare.</li>
<li>Fă interfețele de callback <code>oneway</code>. Un callback sincron îi permite unei aplicații lente sau rău intenționate să-ți blocheze thread-ul serviciului.</li>
<li>Folosește <code>linkToDeath</code> ca să eliberezi resursele ținute de un client (sesiuni, înregistrări) când îi moare procesul.</li></ul>
<p>Apelurile <b>oneway</b> revin imediat și sunt livrate în ordine pentru același obiect binder, dar nu primești înapoi nici rezultat, nici excepție.</p>
<p><b>Limita de mărime:</b> toate tranzacțiile în curs ale unui proces împart un buffer de circa 1 MB. Payload-urile mari (imagini, loguri, snapshot-uri) trec prin <code>SharedMemory</code> sau un <code>ParcelFileDescriptor</code>, nu printr-un Parcel.</p>
<p><b>Clienții</b> trebuie să trateze <code>DeadObjectException</code> și să se reconecteze când serviciul repornește; manager-ul e locul natural pentru asta.</p>`,
quiz:[
{q:'Serviciul tău anunță 40 de aplicații înregistrate despre o schimbare de stare. Cum declari interfața de callback?',o:[['oneway, apelată printr-un RemoteCallbackList','Niciun client nu poate bloca serviciul, iar clienții morți sunt curățați.'],['Sincronă, ca serviciul să știe că fiecare aplicație a primit-o','O singură aplicație blocată ține atunci thread-ul de difuzare pentru toți.'],['Ca un Intent de broadcast în loc de Binder','Posibil, dar mai lent, mai greu de securizat și pierzi contractul tipizat.']]},
{q:'O metodă de serviciu citește un snapshot de diagnoză de 5 MB. Cum întoarce datele?',o:[['Prin SharedMemory sau un ParcelFileDescriptor','Buffer-ul de tranzacții Binder are cam 1 MB per proces, împărțit de toate apelurile.'],['Ca un array de octeți în Parcel-ul de răspuns','Eșuează cu TransactionTooLargeException.'],['Împărțit în 5 apeluri de câte 1 MB','Tot la limita buffer-ului partajat, și trăncăneală inutilă.']]},
{q:'Ținând lock-ul de stare, un serviciu apelează sincron un callback al unui client. Riscul?',o:[['Clientul poate bloca serviciul, iar ordinea lock-urilor poate bloca tot sistemul','Nu apela niciodată în afara procesului cât ții un lock.'],['Callback-ul ajunge în ordinea greșită','Ordinea nu e pericolul principal aici.'],['Niciun risc dacă clientul e o aplicație de sistem','Și aplicațiile de sistem se blochează și crapă.']]}
]},
stableaidl:{t:'Stable AIDL și interfețe versionate',cards:`
<p>Când cele două părți ale unei interfețe se livrează separat (un framework și un HAL de vendor, un modul Mainline și platforma, o aplicație și un serviciu), interfața are nevoie de reguli despre ce se poate schimba. Asta e <b>stable AIDL</b>.</p>
{{K1}}
<p><b>Versiuni înghețate:</b> fiecare versiune lansată e salvată ca snapshot în <code>aidl_api/</code>. Build-ul eșuează dacă o versiune înghețată se schimbă. Munca nouă intră în următoarea versiune, neînghețată.</p>
<p><b>Schimbările permise</b> sunt doar aditive: metode noi la final, câmpuri noi la finalul parcelable-urilor (cu valori implicite), valori enum noi. <b>Nepermise:</b> ștergerea sau reordonarea metodelor ori câmpurilor, schimbarea tipurilor, schimbarea sensului unei metode.</p>
<p><b>Versiuni amestecate la runtime:</b> un client v2 poate vorbi cu un server v1. Apelează întâi <code>getInterfaceVersion()</code> și nu cheamă metode pe care serverul nu le are (un server v1 răspunde <code>UNKNOWN_TRANSACTION</code>). Un client v1 care vorbește cu un server v2 nu vede niciodată câmpurile noi.</p>
<p><b>Backend-uri:</b> Java, NDK, C++ și Rust. Interfețele folosite peste granița system/vendor folosesc backend-ul NDK (sau Rust), pentru că ABI-ul C++ al libbinder nu e stabil pentru vendori. Versiunile HAL sunt declarate în manifestele VINTF și verificate față de matricile de compatibilitate.</p>
<p><b>Proiectează pentru evoluție din prima zi:</b> parcelable-uri în loc de liste lungi de argumente, ca să poți adăuga câmpuri; un parcelable de opțiuni pentru flag-uri viitoare.</p>`,
quiz:[
{q:'Versiunea 1 a unei interfețe e înghețată. Ce schimbare e permisă în versiunea 2?',o:[['Adaugi o metodă nouă la final','Schimbările aditive țin clienții și serverele vechi funcționale.'],['Redenumești o metodă existentă','Apelanții existenți s-ar strica.'],['Schimbi un parametru int în long','Schimbările de tip strică formatul de pe fir.']]},
{q:'Un client v2 vrea să apeleze o metodă care există doar în v2. Serverul poate fi v1. Ce face clientul?',o:[['Verifică getInterfaceVersion() și sare peste ea sau folosește o alternativă când e 1','Un server v1 ar răspunde UNKNOWN_TRANSACTION.'],['O apelează și prinde orice crash','Să te bazezi pe erori pentru detectarea funcționalităților e fragil.'],['Cere ca fiecare dispozitiv să actualizeze întâi serverul','Imaginile de vendor și de sistem se actualizează pe calendare diferite.']]},
{q:'De ce preferi un argument parcelable în locul a cinci parametri separați?',o:[['Poți adăuga câmpuri mai târziu fără să schimbi semnătura metodei','Parcelable-urile cresc aditiv; semnăturile nu pot.'],['Parcelable-urile sunt mereu mai rapide','Viteza nu e ideea.'],['AIDL limitează metodele la un singur parametru','Nu există o asemenea limită.']]}
]},
x10:{t:'Checkpoint: proiectează un system service',cards:`
<p>O rundă de design de platformă: proiectează un system service nou și API-ul lui, de la manager până la HAL, inclusiv securitate, threading și versionare.</p>`}
});
RO.sys.P.p10={t:'Proiectează un system service de diagnoză pentru vehicul',fn:`Proces și componente:
-

API public / de sistem (metodele manager-ului):
-

Interfețe AIDL (metode, oneway?, parcelable-uri):
-

Permisiuni și verificarea apelanților:
-

Threading și date mari:
-

Decesul clientului și repornirea serviciului:
-

Versionare:
- `,s:`<p>Pe un build Android Automotive adaugi un <b>serviciu de diagnoză</b>. Un HAL de vendor raportează coduri de defect (DTC-uri) pe măsură ce apar. Aplicațiile OEM privilegiate se pot înregistra ca să primească evenimente DTC, iar o aplicație de service poate cere un snapshot complet (până la 8 MB de date freeze-frame). Aplicațiile terțe nu trebuie să aibă niciun acces. HAL-ul de vendor și serviciul vor fi actualizate pe calendare diferite.</p><p>Proiectează organizarea proceselor, API-ul, interfețele AIDL, permisiunile, threading-ul, tratarea datelor mari, tratarea eșecurilor și versionarea.</p>`,
c:['15–35 de rânduri; semnăturile AIDL sunt binevenite','Spune unde rulează fiecare verificare de securitate'],
h:['În care parte a graniței Binder poți avea încredere? Unde merge verificarea de permisiune și ce identitate folosește?','Patruzeci de aplicații își înregistrează listener-i. Ce fel de callback împiedică o aplicație lentă să blocheze serviciul, și ce elimină aplicațiile moarte?','8 MB nu încap într-o tranzacție Binder. Ce trece în schimb? Iar HAL-ul se livrează separat: ce ține versiunile vechi și noi compatibile?']};
