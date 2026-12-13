/* Romanian: System Design Unit 9 */
RO.sys.U[9]={t:'Scalarea aplicației și a echipei',k:'Modularizare, feature flags și lansări etapizate, observabilitate'};
Object.assign(RO.sys.L,{
modules:{t:'Modularizare pentru echipe mari',cards:`
<p>O aplicație cu 300 de ingineri într-un singur modul Gradle se compilează greu, se îmbină dureros și nu are granițe de ownership. Modularizarea e felul în care scalează echipele mari de Android, iar candidații de senior sunt întrebați cum ar împărți o aplicație.</p>
<p><b>O formă des întâlnită:</b></p>
<ul><li><code>:app</code> leagă totul (graful DI, gazda de navigare). Subțire.</li>
<li><code>:feature:*</code>, câte unul pentru fiecare funcționalitate vizibilă (feed, profil, checkout), deținut de o singură echipă.</li>
<li><code>:core:*</code> pentru piesele comune: rețea, bază de date, design system, analytics.</li></ul>
<p><b>Reguli care îl țin sănătos:</b> feature-urile nu depind niciodată de alte feature-uri; vorbesc prin rute de navigare sau contracte mici. Dependențele merg într-o singură direcție, spre core.</p>
<p><b>Împărțirea api/impl:</b> un feature publică un modul mic <code>:feature:x:api</code> (interfețe, rute, modele) și își ascunde <code>:impl</code>-ul. Ceilalți depind doar de api. O schimbare în impl recompilează atunci doar acel modul, nu tot ce îl folosește, pentru că semnătura publică a api-ului (ABI-ul lui) nu s-a schimbat. De acolo vine cea mai mare parte din câștigul la timpul de build.</p>
<p><b>Viteza build-ului dincolo de module:</b> build cache-ul Gradle (local și remote), configuration cache, convention plugins în loc de scripturi de build copiate și clase R netranzitive.</p>
<p><b>Costuri:</b> mai multă configurație Gradle, navigare mai grea între feature-uri și cablaj DI peste module. O aplicație de trei oameni n-are nevoie de patruzeci de module. Dimensionează împărțirea după echipă și după durerea de build.</p>`,
quiz:[
{q:'Feature-ul de checkout trebuie să deschidă ecranul de profil. Cum?',o:[['Printr-o rută de navigare sau un contract din modulul api al profilului','Feature-urile rămân independente; doar api-ul mic e partajat.'],['checkout depinde direct de :feature:profile','Dependențele feature-la-feature cresc într-un ghem și omoară build-urile paralele.'],['Copiezi ecranul de profil în checkout','Două copii se depărtează una de alta.']]},
{q:'De ce o împărțire api/impl accelerează build-urile incrementale?',o:[['Schimbările dintr-un impl nu schimbă ABI-ul api-ului, deci dependenții nu se recompilează','Gradle recompilează consumatorii doar când se schimbă semnătura publică pe care o văd.'],['Modulele mai mici folosesc mai puțin RAM','Memoria nu e efectul principal.'],['Modulele impl sunt sărite în build-urile de debug','Se compilează; doar că nu sunt dependențe ale altor feature-uri.']]},
{q:'O echipă de 4 oameni, cu un clean build de 2 minute, cere 30 de module. Sfatul tău?',o:[['Împarți doar unde e o durere reală; costul poate depăși câștigul','Modularizarea e un instrument de scalare, cu costuri reale.'],['Da, modularizezi mereu la maximum','Costul de configurare și navigare crește cu fiecare modul.'],['Nu modularizezi niciodată aplicațiile mici','Câteva module core pot ajuta totuși la teste și la granițe.']]}
]},
flags:{t:'Feature flags și lansări etapizate',cards:`
<p>Un release mobil nu poate fi retras: odată ce un APK e pe un milion de telefoane, un fix ajunge la ele în câteva zile. Așa că echipele mobile livrează codul <b>stins</b> și îl pornesc separat.</p>
<p><b>Tipuri de flag-uri:</b> release toggles (funcționalitate neterminată, oprită), experimente (A/B, alocate per utilizator), kill switch-uri operaționale (oprești acum un procesator de plăți stricat) și flag-uri de permisiune (doar utilizatorii beta). Fiecare tip are altă durată de viață; release toggles trebuie șterse după ce funcționalitatea e lansată complet.</p>
<p><b>Cum merg flag-urile pe dispozitiv:</b> valori implicite compilate în aplicație, valori aduse de pe server (Firebase Remote Config sau un sistem propriu), păstrate în cache pe disc și aplicate la un <b>punct sigur</b>, de obicei la următoarea pornire a aplicației sau la intrarea pe ecran. Un ecran care își schimbă comportamentul în mijlocul unui flux pentru că a sosit un flag e o fabrică de buguri.</p>
<p><b>Două straturi de lansare:</b></p>
<ul><li><b>Lansarea etapizată din Play:</b> noul binar ajunge la 1%, 5%, 20%, 50%, 100% dintre utilizatori. O poți opri, dar nu o poți anula pentru cei care au actualizat deja.</li>
<li><b>Lansarea prin flag pe server:</b> funcționalitatea ajunge la 1%, 10%, 50% dintre utilizatori, pe orice versiune a aplicației care o conține, și poate fi oprită în câteva minute.</li></ul>
<p><b>Experimente:</b> alocarea trebuie să fie stabilă per utilizator (hash din id-ul utilizatorului și numele experimentului), expunerea se loghează când utilizatorul chiar vede varianta, iar metrica de succes se alege înainte de lansare.</p>
<p><b>Testează și calea de oprire.</b> Un kill switch care crapă aplicația când îl comuți e mai rău decât niciunul.</p>`,
quiz:[
{q:'Un procesator de plăți nou începe să eșueze la o oră după lansarea completă. Cea mai rapidă reparație sigură?',o:[['Comuți kill switch-ul înapoi pe procesatorul vechi','Flag-urile de pe server schimbă comportamentul în minute, fără build nou.'],['Oprești lansarea etapizată din Play','Utilizatorii care au actualizat deja păstrează codul stricat.'],['Livrezi un release de hotfix','Ajunge la majoritatea utilizatorilor în câteva zile.']]},
{q:'De ce aplici valorile noi ale flag-urilor la un punct sigur (ca următoarea pornire) și nu imediat?',o:[['Ca un ecran să nu-și schimbe comportamentul în mijlocul fluxului unui utilizator','Fluxurile pe jumătate vechi, pe jumătate noi creează buguri netestate de nimeni.'],['Pentru că flag-urile pot fi citite doar la pornire','Pot fi citite oricând; momentul e o alegere de design.'],['Ca să economisești baterie','Nu ăsta e motivul.']]},
{q:'Cum trebuie făcută alocarea A/B?',o:[['Determinist, din id-ul utilizatorului și numele experimentului, ca să rămână stabilă','Utilizatorii trebuie să vadă aceeași variantă la fiecare pornire și pe fiecare dispozitiv.'],['Aleator, la fiecare pornire a aplicației','Utilizatorii sar între variante, iar datele devin inutile.'],['După modelul dispozitivului','Asta amestecă rezultatul cu performanța dispozitivului.']]}
]},
observe:{t:'Observabilitate și sănătatea release-ului',cards:`
<p>Nu poți atașa un debugger la un milion de telefoane. Proiectezi ce raportează aplicația, ca problemele să apară într-un dashboard înainte să apară în recenzii.</p>
<p><b>Stabilitate:</b> crash-uri (Crashlytics, Sentry) și ANR-uri (input netratat timp de 5 secunde). <b>Android vitals</b> din Google Play stabilește praguri de „comportament rău” de circa 1,09% pentru rata de crash-uri percepute de utilizatori și 0,47% pentru rata de ANR-uri percepute; dacă rămâi peste ele, îți scade vizibilitatea în Play.</p>
<p><b>Performanță:</b> timpul de cold start până la prima afișare (TTID) și până la afișarea completă (TTFD, pe care îl raportezi cu <code>reportFullyDrawn</code>), cadre lente și înghețate și timpii de încărcare a ecranelor. Urmărești p50 și p90, pe clase de dispozitive.</p>
<p><b>Rețea:</b> latența și rata de erori per endpoint și per versiune a aplicației, mărimile payload-urilor, numărul de reîncercări. O versiune nouă care triplează reîncercările e o regresie chiar dacă nu crapă nimic.</p>
<p><b>Business:</b> pașii din pâlnie (a deschis checkout-ul, a plătit). Metricile tehnice care arată bine cât timp conversia scade înseamnă tot că ceva e stricat.</p>
<p><b>Logare cu grijă:</b> fără token-uri, fără date personale, eșantionare pentru evenimentele de volum mare și un kill switch pentru logurile gălăgioase. Logurile și analytics-ul sunt date de care răspunzi legal.</p>
<p><b>Închide bucla:</b> în timpul unei lansări etapizate compari versiunea nouă cu cea veche la rata de crash-uri, rata de ANR-uri, pornire și o metrică de business cheie, și oprești automat când se depășește un prag. Asta dă sens lui „livrăm la 1%”.</p>`,
quiz:[
{q:'Versiunea 8.2 are aceeași rată de crash-uri ca 8.1, dar conversia la checkout a scăzut cu 6%. Ce sugerează?',o:[['O regresie funcțională pe care metricile de stabilitate nu o prind','Metricile de business prind fluxurile stricate care nu crapă.'],['Nimic; crash-urile sunt singurul semnal de sănătate a release-ului','Multe buguri nu crapă niciodată.'],['O schimbare de clasament în Play Store','Posibil, dar n-ar apărea doar în 8.2.']]},
{q:'Ce eveniment NU trebuie trimis în analytics?',o:[['Access token-ul utilizatorului, pentru depanarea problemelor de autentificare','Secretele și datele personale nu au ce căuta în loguri sau în analytics.'],['Timpul de încărcare a ecranului în milisecunde','E o metrică utilă și anonimă.'],['Pasul de checkout atins','Un eveniment normal de pâlnie.']]},
{q:'Ce face o lansare etapizată la 1% utilă, nu doar ceremonială?',o:[['Compararea metricilor ei cu versiunea anterioară și oprirea la un prag','O lansare fără comparație doar amână pana.'],['Așteptarea a exact 24 de ore înainte de fiecare pas','Timpul fără măsurători nu dovedește nimic.'],['Alegerea acelui 1% doar dintre angajați','Nu e reprezentativ pentru dispozitive și rețele reale.']]}
]},
x9:{t:'Checkpoint: lansează o rescriere riscantă',cards:`
<p>Planifică felul în care un checkout rescris ajunge la zece milioane de utilizatori fără o pană: structura codului, flag-uri, pașii lansării și metricile care deschid fiecare pas.</p>`}
});
RO.sys.P.p9={t:'Planifică lansarea unui checkout rescris',fn:`Structura codului și a modulelor:
-

Flag-uri (care, valori implicite, punct sigur):
-

Pașii lansării și condițiile de trecere:
-

Metrici și praguri:
-

Kill switch și planul de rollback:
-

Curățenie după lansare:
- `,s:`<p>Echipa ta a rescris fluxul de checkout (UI nou și un client de plăți nou). Aplicația are 10 milioane de utilizatori lunari, lansează la două săptămâni, iar checkout-ul aduce cea mai mare parte din venituri. Conducerea îl vrea live într-o lună, fără niciun risc de pană a veniturilor.</p><p>Planifică structura, flag-urile, lansarea, metricile și rollback-ul. Fii concret cu procentele și pragurile.</p>`,
c:['10–30 de rânduri, fără cod','Numește metrica ce ar opri lansarea'],
h:['Un binar de pe telefon nu poate fi retras. Ce îți permite să trimiți utilizatorii înapoi la checkout-ul vechi în câteva minute?','Există două straturi de lansare. Care controlează cine primește binarul nou, și care controlează cine vede checkout-ul nou?','Rata de crash-uri singură poate arăta bine în timp ce se pierd bani. Ce metrică de business deschide fiecare pas, comparată cu ce?']};
