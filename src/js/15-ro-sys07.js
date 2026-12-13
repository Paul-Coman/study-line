/* Romanian: System Design Unit 7 */
RO.sys.U[7]={t:'Muncă în fundal și baterie',k:'WorkManager, foreground services, Doze și standby buckets, locație, upload-uri reluabile'};
Object.assign(RO.sys.L,{
bgwork:{t:'Alegerea API-ului potrivit pentru fundal',cards:`
<p>Android limitează munca în fundal tot mai mult cu aproape fiecare release, ca să protejeze bateria. Un răspuns de design care spune „un serviciu de fundal rulează în fiecare minut” pică pe orice dispozitiv modern. Alegi API-ul după două întrebări: <b>știe utilizatorul că se întâmplă chiar acum?</b> și <b>trebuie să ruleze la o oră exactă?</b></p>
<table><thead><tr><th>Nevoie</th><th>API</th></tr></thead><tbody>
<tr><td>Amânabil, dar garantat (sync, încărcare de loguri, backup)</td><td>WorkManager cu constrângeri și backoff; supraviețuiește repornirilor și reboot-urilor</td></tr>
<tr><td>Scurt și important, să înceapă curând (trimiterea unui mesaj)</td><td>Work expedited în WorkManager (limitat de o cotă)</td></tr>
<tr><td>Continuu și vizibil pentru utilizator (muzică, navigație, un antrenament)</td><td>Foreground service cu tipul potrivit și o notificare</td></tr>
<tr><td>Transfer mare pornit de utilizator (Android 14+)</td><td>User-initiated data transfer job</td></tr>
<tr><td>Oră exactă (un ceas deșteptător, un memento de calendar)</td><td>Alarmă exactă cu AlarmManager, care cere o permisiune specială pe 12+</td></tr></tbody></table>
<p><b>Foreground services</b> trebuie să declare un tip (<code>mediaPlayback</code>, <code>location</code>, <code>dataSync</code>, …) pe Android 14+, cu o permisiune pe măsură, și în cele mai multe cazuri nu pot fi pornite cât aplicația e în fundal (Android 12+). Release-urile recente limitează și cât timp pot rula unele tipuri. Folosește-le doar pentru munca pe care utilizatorul ar observa-o dacă s-ar opri.</p>
<p><b>Doze și App Standby Buckets:</b> când ecranul e stins și dispozitivul stă nemișcat, job-urile și alarmele așteaptă ferestre de mentenanță. Fiecare aplicație stă într-un bucket (active, working set, frequent, rare, restricted) după cât de recent a fost folosită, iar bucket-ul limitează cât de des îi rulează job-urile. Proiectează pentru „va rula, cândva”, și folosește push când serverul trebuie să te trezească.</p>
<p>Regulile se schimbă de la o versiune de Android la alta; la interviu spune pentru ce interval de versiuni proiectezi.</p>`,
quiz:[
{q:'Încarci rapoarte de crash cândva, doar pe rețele fără plată la volum. Ce API?',o:[['WorkManager cu constrângere de rețea unmetered','Amânabil, garantat și atent la constrângeri.'],['Un foreground service','Utilizatorul n-are nevoie să vadă asta; o notificare ar fi zgomot.'],['O alarmă exactă la fiecare oră','Nu e nevoie de timp exact, iar bateria se irosește.']]},
{q:'O aplicație de antrenament înregistrează GPS o oră cu ecranul stins. Ce API?',o:[['Un foreground service de tip location (sau health), cu notificare','Muncă continuă, vizibilă pentru utilizator, care nu trebuie să se oprească.'],['Un job periodic WorkManager la fiecare 15 minute','Mult prea grosier, iar job-urile pot fi amânate în Doze.'],['Un serviciu de fundal obișnuit','Serviciile de fundal sunt oprite în câteva minute pe Android-ul modern.']]},
{q:'O aplicație n-a fost deschisă de săptămâni, iar job-urile ei rulează rar. De ce?',o:[['App Standby Buckets au mutat-o într-un bucket mai jos, cu limite mai strânse','Plasarea în bucket urmărește cât de recent a folosit-o utilizatorul.'],['WorkManager are un bug cu aplicațiile vechi','E politica sistemului, prin design.'],['Aplicația și-a pierdut permisiunea de rețea','Accesul la rețea nu se revocă aplicațiilor nefolosite.']]}
]},
location:{t:'Urmărirea locației fără să omori bateria',cards:`
<p>GPS-ul e unul dintre cei mai scumpi senzori ai telefonului. Designul pentru locație înseamnă să ceri exact precizia și frecvența de care are nevoie funcționalitatea.</p>
<p><b>Fused Location Provider:</b> combină GPS, Wi-Fi, rețeaua celulară și senzorii. Pârghiile lui sunt adevăratele decizii de design:</p>
<ul><li><b>Prioritate:</b> high accuracy (GPS, metri) pentru navigație și antrenamente; balanced (cam cât un cvartal, Wi-Fi și celular) pentru „restaurante lângă mine”; low power sau passive pentru context grosier.</li>
<li><b>Intervalul</b> și <b>intervalul minim de actualizare:</b> o poziție pe secundă pentru o alergare, una pe minut pentru poziția unui curier pe hartă.</li>
<li><b>Batching</b> (<code>maxUpdateDelay</code>): hardware-ul de locație adună pozițiile și le livrează mai multe deodată, ca procesorul aplicației să doarmă între ele. Ideal când nimeni nu urmărește punctul live.</li></ul>
<p><b>Nu urmări când nu e nevoie:</b> geofence-uri pentru „ai ajuns la magazin” (sistemul urmărește, aplicația ta doarme) și activity recognition ca să pui urmărirea pe pauză când utilizatorul stă pe loc.</p>
<p><b>Permisiuni:</b> locația în prim-plan (precisă sau aproximativă) e o cerere; locația în fundal (<code>ACCESS_BACKGROUND_LOCATION</code>) e alta, pe care utilizatorii o acordă din Setări, iar Google Play o verifică. Urmărirea continuă pornită de utilizator e mai bine făcută ca foreground service de tip <code>location</code>, care are nevoie doar de permisiunea de prim-plan cât rulează.</p>
<p><b>Date:</b> salvezi pozițiile în Room în loturi mici, nu câte o scriere per poziție, și le încarci tot în loturi. 7.200 de puncte pentru o alergare de două ore, la unul pe secundă, de circa 32 de octeți fiecare, înseamnă doar cam 230 KB.</p>`,
quiz:[
{q:'„Arată cafenele lângă mine” când se deschide ecranul. Ce prioritate?',o:[['Balanced power (precizie de cam un cvartal)','Câteva sute de metri sunt de ajuns și mult mai ieftin decât GPS-ul.'],['High accuracy cu o poziție pe secundă','Precizie scumpă de care nu are nevoie nimeni aici.'],['Actualizări de locație în fundal în fiecare minut','Funcționalitatea are nevoie doar de o locație cât e deschis ecranul.']]},
{q:'O aplicație de livrări înregistrează traseul curierului; serverul are nevoie de el doar la câteva minute. Ce economisește cea mai multă baterie?',o:[['Batching cu maxUpdateDelay, ca pozițiile să fie livrate în grupuri','Procesorul aplicației poate dormi între loturi.'],['Să ceri o poziție pe secundă și să le arunci pe cele mai multe','Plătești pentru fiecare poziție pe care ai cerut-o.'],['Să pornești high accuracy ca să ai poziții mai puține, dar mai bune','Precizia și frecvența sunt pârghii separate; asta costă mai mult.']]},
{q:'„Anunță-mă când ajung la sală.” Cel mai bun design?',o:[['Un geofence în jurul sălii','Sistemul îl urmărește; aplicația rulează doar la tranziție.'],['Urmărești locația continuu și compari distanțele','Ore de urmărire pentru un singur eveniment.'],['Polling de locație la 15 minute cu WorkManager','Întârziat, imprecis și tot risipitor.']]}
]},
uploads:{t:'Upload-uri mari care supraviețuiesc orice',cards:`
<p>Un video de 500 MB pe date mobile va fi întrerupt: tuneluri, schimbări de rețea, aplicația omorâtă, telefonul repornit. Dacă o iei de la zero de fiecare dată, nu se termină niciodată.</p>
<p><b>Upload-uri reluabile, pe bucăți:</b></p>
<ol><li>Creezi o sesiune de upload: <code>POST /uploads</code> cu mărimea și checksum-ul întoarce un URL de upload. Protocolul tus și API-urile de cloud storage funcționează toate așa.</li>
<li>Trimiți bucăți (să zicem 4–8 MB). După fiecare, serverul știe offset-ul confirmat.</li>
<li>După orice întrerupere, întrebi serverul de offset (<code>HEAD</code>) și continui de acolo. Nu te baza pe contorul local; ultima bucată poate să fi ajuns sau nu.</li>
<li>Termini creând postarea care referă id-ul upload-ului, cu o cheie de idempotență.</li></ol>
<p><b>Salvezi sesiunea</b> (URI-ul fișierului, URL-ul de upload, mărimea, checksum-ul) în Room, ca să supraviețuiască morții procesului și reboot-ului.</p>
<p><b>Rulează-l unde trebuie:</b> long-running work în WorkManager cu <code>setForeground</code> și o notificare de progres, sau pe Android 14+ un user-initiated data transfer job. Întreabă utilizatorul dacă datele mobile sunt permise pentru fișiere mari și pune o constrângere de rețea pe măsură.</p>
<p><b>Micșorează înainte să trimiți:</b> transcodarea unui video 4K la 1080p (Media3 Transformer) îi poate reduce mărimea de câteva ori, dar costă CPU și baterie. Fă-o la încărcare, sau lasă serverul să transcodeze și încarcă originalul pe Wi-Fi. Spune ce compromis alegi.</p>
<p><b>Păstrează accesul la fișier:</b> un content URI ales de utilizator poate să nu mai fie lizibil mai târziu. Ia o permisiune persistentă sau copiază fișierul în stocarea aplicației înainte să-l pui în coadă.</p>`,
quiz:[
{q:'Un upload de 300 MB se oprește la 210 MB când aplicația e omorâtă. La repornire, clientul trebuie:',o:[['Să ceară serverului offset-ul confirmat și să continue de acolo','Doar serverul știe ce a salvat cu adevărat.'],['Să continue de la propriul contor de octeți trimiși','Ultima bucată poate să nu fi ajuns; serverul e autoritatea.'],['Să o ia de la 0','Upload-urile mari nu s-ar termina niciodată pe rețele instabile.']]},
{q:'Unde ții sesiunea de upload (URL, mărime, referința la fișier)?',o:[['În Room, ca să supraviețuiască morții procesului și reboot-urilor','Worker-ul o citește când rulează din nou.'],['În ViewModel','Dispare odată cu procesul.'],['Într-o variabilă statică în worker','Dispare și ea odată cu procesul.']]},
{q:'Utilizatorul a ales un video din picker-ul sistemului. Înainte să pui în coadă un upload în fundal trebuie:',o:[['Să iei o permisiune URI persistentă sau să copiezi fișierul în stocarea aplicației','Permisiunile URI temporare pot expira înainte să ruleze upload-ul.'],['Să salvezi doar numele fișierului','Numele de fișiere nu sunt căi; scoped storage nu le va rezolva.'],['Să încarci imediat, pe main thread','I/O mare pe main thread provoacă ANR-uri.']]}
]},
x7:{t:'Checkpoint: proiectează un tracker de alergare',cards:`
<p>Proiectează un tracker de antrenamente care înregistrează o alergare de două ore cu ecranul stins, apoi o încarcă. Aici contează bateria, moartea procesului și permisiunile.</p>`}
});
RO.sys.P.p7={t:'Proiectează un tracker GPS de alergare',fn:`Cerințe și cifre:
-

Înregistrare (componentă, setări de locație):
-

Stocare în timpul înregistrării:
-

Moartea procesului, crash-uri, reboot:
-

Permisiuni și experiența utilizatorului:
-

Upload după alergare:
-

Decizii de baterie:
- `,s:`<p>Proiectează clientul Android al unei aplicații de alergare. Utilizatorul apasă Start, pune telefonul în buzunar cu ecranul stins și aleargă până la două ore. Aplicația trebuie să înregistreze un traseu și un ritm precise, să arate statistici live într-o notificare, să meargă și cu semnal slab și să încarce alergarea la final. Consumul de baterie trebuie să fie rezonabil.</p><p>Acoperă componenta de înregistrare, setările de locație, stocarea, tratarea crash-urilor și a morții procesului, permisiunile, upload-ul și compromisurile de baterie. Include cel puțin o estimare.</p>`,
c:['15–30 de rânduri, fără cod','Cel puțin o estimare de mărime sau de baterie'],
h:['Continuu, pornit de utilizator, nu trebuie să se oprească cu ecranul stins: ce componentă Android, de ce tip, și ce trebuie să afișeze?','Înregistrare la 1 Hz timp de două ore: câte puncte, cât de mari, și cât de des le scrii în Room?','Procesul moare la minutul 50. Ce pierde utilizatorul cu designul tău, și ce se întâmplă cu upload-ul dacă nu e rețea când termină?']};
