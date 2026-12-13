/* Romanian: System Design Unit 11 */
RO.sys.U[11]={t:'HAL-uri, boot și performanța platformei',k:'HAL-uri AIDL și Treble, init și timpul de boot, Perfetto, latența Binder și memoria'};
Object.assign(RO.sys.L,{
hal:{t:'Designul HAL-urilor și Treble',cards:`
<p><b>Project Treble</b> a împărțit Android într-un framework (partiția system) și o implementare de vendor (partiția vendor), cu interfețe stabile între ele. Asta permite actualizarea framework-ului fără recompilarea codului de vendor. Orice design de HAL stă pe această graniță.</p>
<p><b>HAL-urile moderne sunt AIDL.</b> HIDL e deprecated; HAL-urile noi folosesc stable AIDL cu backend NDK sau Rust. Un HAL rulează ca proces propriu, se înregistrează la <code>servicemanager</code> sub un nume ca <code>vendor.acme.airq.IAirQuality/default</code> și e declarat în <b>manifestul VINTF</b> al dispozitivului. <b>Matricea de compatibilitate</b> a framework-ului spune ce versiuni de HAL acceptă, iar build-ul verifică potrivirea dintre ele.</p>
<p><b>Ține HAL-urile subțiri.</b> Un HAL expune ce poate face hardware-ul: citește o valoare, setează un mod, raportează un eveniment. <b>Politica</b> (cine o poate citi, cât de des, ce faci când valoarea e proastă) ține de serviciul de framework de deasupra. Un HAL gros, cu politică înăuntru, trebuie rescris pentru fiecare produs și nu poate fi actualizat odată cu framework-ul.</p>
<p><b>Modele de evenimente:</b> valori la schimbare (s-a deschis o ușă), valori continue cu o rată de eșantionare (viteza, calitatea aerului) și valori statice (VIN). Vehicle HAL-ul codifică exact asta prin modurile de schimbare ale proprietăților și configurațiile per zonă; un HAL nou poate urma aceeași formă: <code>getConfigs()</code>, <code>get()</code>, <code>subscribe(rate)</code> și un callback oneway.</p>
<p><b>Erori și lifecycle:</b> întoarce coduri <code>ServiceSpecificException</code> pe care framework-ul le poate trata (încă indisponibil, încearcă din nou, argument invalid). Framework-ul se leagă de decesul HAL-ului și se reabonează când acesta repornește.</p>
<p><b>Testează contractul:</b> testele VTS rulează pe interfața HAL pe dispozitive reale, așa că orice implementare de vendor e verificată la fel.</p>`,
quiz:[
{q:'Unde trebuie să stea „eșantionează senzorul la 1 Hz, dacă o aplicație privilegiată nu cere 10 Hz”?',o:[['În serviciul de framework de deasupra HAL-ului','Politica ține de framework; HAL-ul doar expune ratele suportate.'],['În implementarea HAL','Atunci fiecare vendor reimplementează politica, iar actualizările de framework n-o pot schimba.'],['În fiecare aplicație','Nu te poți baza pe aplicații să-și impună limite unele altora.']]},
{q:'De ce trebuie un HAL nou de vendor să folosească stable AIDL cu backend NDK (sau Rust)?',o:[['Interfața traversează granița system/vendor, care cere un ABI stabil și versionat','Ăsta e contractul Treble.'],['Pentru că backend-ul Java e prea lent','Viteza nu e motivul; procesele de vendor nu rulează Java.'],['Pentru că HIDL e mai rapid','HIDL e deprecated pentru HAL-urile noi.']]},
{q:'Procesul HAL crapă și repornește. Ce trebuie să facă serviciul de framework?',o:[['Să detecteze decesul (linkToDeath), să se reconecteze și să se reaboneze','Abonamentele trăiau în procesul mort.'],['Nimic; Binder restaurează abonamentele','Binder nu reia starea.'],['Să repornească dispozitivul','Repornirea unui HAL nu trebuie să oprească mașina.']]}
]},
boot:{t:'Secvența de boot și timpul de boot',cards:`
<p>Designurile de platformă au adesea o cerință de timp: „disponibil în 2 secunde de la contact”, „înainte de ecranul principal”. Trebuie să știi unde poate porni codul tău.</p>
<p><b>Secvența:</b> bootloader, kernel, apoi <b>init</b>. Prima etapă din init montează partițiile și încarcă politica SELinux; a doua etapă citește fișierele <code>.rc</code> și pornește serviciile native pe clase (<code>early_hal</code>, <code>hal</code>, <code>core</code>, <code>main</code>…). <code>servicemanager</code> pornește devreme, HAL-urile se înregistrează la el, apoi pornește <b>zygote</b>, care creează <b>system_server</b>, care pornește serviciile Java pe <b>faze de boot</b> (servicii de sistem gata, aplicațiile terțe pot porni, boot finalizat). Abia apoi rulează launcher-ul și aplicațiile.</p>
{{K1}}
<p><b>Regulă practică:</b> cu cât ceva trebuie să meargă mai devreme, cu atât stă mai jos în stivă. O cameră de marșarier care trebuie să apară în câteva secunde nu poate aștepta system_server sau o aplicație; stiva EVS din Android Automotive există exact din acest motiv, ca servicii native pornite devreme de init.</p>
<p><b>Cum faci boot-ul mai rapid:</b> întâi măsori (un trace Perfetto de boot, bootchart). Apoi pornești în paralel, pornești leneș (declari un serviciu <code>disabled</code> și îl pornești la cerere, sau folosești HAL-uri AIDL lazy), nu blochezi niciodată init-ul în așteptarea unei proprietăți care vine târziu, preîncarci mai puțin în zygote și te asiguri că aplicațiile de pe calea de boot sunt compilate dinainte.</p>
<p><b>Nu-i pune pe toți să te aștepte.</b> Un serviciu care face muncă lentă în <code>onStart</code> întârzie fiecare serviciu de după el. Te înregistrezi repede, faci munca lentă pe un thread de fundal și raportezi când ești gata.</p>`,
quiz:[
{q:'Un semnal sonor de avertizare trebuie să poată suna în 2 secunde de la pornire. Unde trebuie să pornească serviciul lui?',o:[['Ca serviciu nativ timpuriu pornit de init (într-o clasă timpurie)','system_server și aplicațiile pornesc mult mai târziu în boot.'],['În faza boot-completed din system_server','Boot completed vine mult după 2 secunde.'],['Într-o aplicație care pornește la BOOT_COMPLETED','Ăsta e cel mai târziu moment dintre toate.']]},
{q:'Un HAL de diagnoză folosit rar încetinește boot-ul. O soluție curată?',o:[['Îl faci lazy: pornit la cerere când un client îl cere prima dată','Nu costă nimic la boot și merge totuși când e nevoie.'],['Îl muți în system_server','Asta îngreunează system_server și le leagă soarta.'],['Îl scoți din manifestul VINTF','Atunci framework-ul nu-l mai găsește deloc.']]},
{q:'System service-ul tău descarcă o configurație în onStart(), ceea ce durează 3 s. Problema?',o:[['Serviciile de după el din acea fază așteaptă, deci boot-ul încetinește pentru toți','Fă munca lentă asincron și raportează când ești gata.'],['Niciuna; serviciile de sistem pot dura cât au nevoie','Boot-ul e un buget comun, serial.'],['Descărcarea va eșua pentru că la boot nu e rețea','Posibil, dar întârzierea boot-ului e defectul de design oricum.']]}
]},
sysperf:{t:'Performanța platformei: trace-uri, Binder și memorie',cards:`
<p>Munca de performanță pe platformă începe cu un <b>trace de sistem</b>. Perfetto înregistrează pe aceeași axă de timp, pentru toate procesele, planificarea, frecvența CPU, tranzacțiile Binder, contenția pe lock-uri, contoarele de memorie și propriile secțiuni de trace. E răspunsul la „cum ai afla de ce X e lent?”.</p>
<p><b>Ce cauți:</b></p>
<ul><li><b>Binder:</b> un thread client blocat într-o tranzacție, cu răspunsul sosind târziu. Urmezi săgeata în server și vezi ce făcea binder thread-ul lui. API-urile vorbărețe (cincizeci de apeluri mici per cadru) trebuie să devină un singur apel grupat.</li>
<li><b>Contenția pe lock-uri:</b> felii „monitor contention” în system_server arată cine a ținut un lock și cât. Secțiunile critice lungi din serviciile partajate încetinesc fiecare aplicație care le apelează.</li>
<li><b>Planificare:</b> runnable dar nu running înseamnă lipsă de CPU sau prioritate greșită; cpusets și uclamp dau muncii din prim-plan nucleele mari.</li>
<li><b>Epuizarea pool-ului de thread-uri:</b> toate binder threads ale unui serviciu ocupate, apelurile noi în coadă.</li></ul>
<p><b>Memorie:</b> fiecare serviciu persistent e memorie luată de la aplicații pe fiecare dispozitiv, pentru totdeauna. Pe dispozitivele cu puțin RAM, daemon-ul low memory killer (<b>lmkd</b>) folosește presiunea pe memorie (PSI) și <code>oom_score_adj</code> ca să omoare întâi aplicațiile din fundal. Un system service umflat înseamnă mai multe reporniri de aplicații. Măsori cu <code>dumpsys meminfo</code> și ții cache-urile limitate.</p>
<p><b>Baterie:</b> wakelock-urile, alarmele dese și HAL-urile cu polling țin sistemul departe de somnul adânc. Preferă designuri bazate pe evenimente (întreruperi, callback-uri la schimbare) și grupare.</p>
<p><b>Pune bugete în design:</b> „acest API răspunde în sub 5 ms la p99”, „acest serviciu rămâne sub 20 MB”. Bugetele fac regresiile vizibile în CI.</p>`,
quiz:[
{q:'UI thread-ul unei aplicații e blocat într-un apel Binder către un system service. Ce verifici mai departe în trace?',o:[['Ce făcea binder thread-ul serviciului în timpul acelei tranzacții','Cauza e de cealaltă parte a apelului.'],['Munca GPU a aplicației','Aplicația așteaptă Binder-ul, nu desenează.'],['Doar frecvența CPU a aplicației','Timpul se consumă în alt proces.']]},
{q:'Un ecran de setări face 60 de apeluri Binder mici la deschidere. Un design de API mai bun?',o:[['Un singur apel care întoarce toate valorile într-un parcelable','Gruparea reduce costul tranzacțiilor și salturile între thread-uri.'],['Faci toate cele 60 de apeluri oneway','Apelurile oneway nu pot întoarce valorile.'],['Nu păstrezi nimic în cache și apelezi mai repede','Costul e per tranzacție.']]},
{q:'Un serviciu nou, mereu pornit, folosește 60 MB pe un dispozitiv cu 2 GB. Efectul probabil?',o:[['Mai multe aplicații din fundal omorâte de lmkd, deci mai multe cold start-uri','Memoria sistemului vine din ce pot păstra aplicațiile în cache.'],['Niciunul; serviciile de sistem au memorie proprie','Împart aceeași memorie fizică.'],['Serviciul e omorât primul','Procesele de sistem persistente sunt protejate; aplicațiile pleacă primele.']]}
]},
x11:{t:'Checkpoint: un senzor nou, de la HAL la aplicație',cards:`
<p>Aduci un hardware nou în Android: interfața HAL, serviciul de framework, API-ul pentru aplicații, momentul în boot și bugetele de performanță.</p>`}
});
RO.sys.P.p11={t:'Integrează un senzor de calitate a aerului în habitaclu',fn:`Interfața HAL (metode, callback-uri, erori):
-

Procesul HAL și boot-ul (rc, VINTF):
-

Serviciul de framework și politica:
-

API-ul pentru aplicații și permisiuni:
-

Rate, grupare, consum:
-

Tratarea eșecurilor:
-

Bugete și cum le-ai măsura:
- `,s:`<p>O mașină primește un senzor nou de calitate a aerului în habitaclu (CO₂ și PM2.5) pe o magistrală de vendor. Cerințe: aplicația de climatizare are nevoie de citiri de până la 10 ori pe secundă cât utilizatorul se uită la ecranul de climă, o politică de fundal trebuie să pornească recircularea în 3 secunde de la contact când poluarea e mare, aplicațiile terțe pot citi un „indice de calitate a aerului” grosier o dată pe minut, iar senzorul nu trebuie să descarce bateria de 12 V când mașina e parcată.</p><p>Proiectează HAL-ul, pornirea lui, serviciul de framework, API-ul pentru aplicații și permisiunile, ratele și consumul, tratarea eșecurilor și bugetele.</p>`,
c:['15–35 de rânduri; schițele de interfață sunt binevenite','Separă ce face HAL-ul de ce decide framework-ul'],
h:['Trei consumatori vor rate și precizii diferite. Știe HAL-ul de aplicații, sau ceva de deasupra lui alege rata?','„În 3 secunde de la contact” exclude orice așteaptă system_server și aplicațiile. Ce pornește devreme și de ce are nevoie politica timpurie?','Mașină parcată: ce oprește eșantionarea și care strat ia decizia?']};
