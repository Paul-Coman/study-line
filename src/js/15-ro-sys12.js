/* Romanian: System Design Unit 12 */
RO.sys.U[12]={t:'Update-uri de platformă și compatibilitate',k:'A/B și Virtual A/B, APEX și Mainline, permisiuni privilegiate și SELinux, compatibilitatea API-urilor'};
Object.assign(RO.sys.L,{
ota:{t:'Update-uri de sistem: A/B, Virtual A/B, APEX',cards:`
<p>Un update de platformă nu trebuie niciodată să transforme dispozitivul într-o cărămidă, nici dacă se ia curentul la jumătate, iar pe o mașină nu trebuie niciodată să încurce condusul.</p>
<p><b>Update-uri A/B (seamless):</b> dispozitivul are două sloturi pentru fiecare partiție actualizabilă. <code>update_engine</code> scrie versiunea nouă în slotul <i>inactiv</i> cât sistemul merge normal. La următorul reboot, bootloader-ul schimbă slotul. Dacă slotul nou nu pornește, HAL-ul boot control revine la cel vechi; odată ce sistemul nou e sănătos, marchează boot-ul ca reușit.</p>
<p><b>Virtual A/B</b> păstrează siguranța cu mult mai puțin spațiu: în loc de o a doua copie completă, update-ul e scris ca <b>snapshot</b> (date copy-on-write comprimate). După un boot reușit, snapshot-ul e <b>îmbinat (merge)</b> în partițiile de bază, în fundal. Până se termină îmbinarea, rollback-ul e încă posibil.</p>
<p><b>Payload-uri:</b> complete (toată imaginea) sau incrementale (o diferență față de un build sursă anume). Deltele sunt mult mai mici, deci contează pentru flotele mari pe date celulare. Payload-urile pot fi transmise în streaming în loc să fie descărcate întâi.</p>
<p><b>Update-uri modulare:</b> pachetele <b>APEX</b> conțin componente native și Java montate la boot sub <code>/apex</code>. Modulele Mainline sunt APEX-uri și APK-uri actualizate prin Google Play, între release-urile de platformă. Instalările etapizate se activează la următorul reboot și pot fi anulate automat dacă dispozitivul nu e sănătos după aceea.</p>
<p><b>Securitate:</b> payload-urile sunt semnate, <b>verified boot</b> verifică fiecare partiție, iar protecția la rollback (un rollback index) îl oprește pe un atacator să instaleze un build mai vechi, vulnerabil.</p>
<p><b>Flote:</b> etapizezi lansarea, o condiționezi de telemetria primelor cohorte și păstrezi posibilitatea de a o opri de pe server.</p>`,
quiz:[
{q:'Se ia curentul la jumătatea scrierii unui update A/B. Ce se întâmplă la următorul boot?',o:[['Dispozitivul pornește slotul vechi, neatins','Se scria doar slotul inactiv.'],['Pornește slotul scris pe jumătate și îl repară','Slotul nu e marcat ca bootabil până nu se termină scrierea.'],['Intră în recovery și are nevoie de un reflash complet','Ăsta e comportamentul non-A/B pe care A/B îl evită.']]},
{q:'Ce economisește Virtual A/B față de A/B clasic?',o:[['Spațiu: update-urile sunt scrise ca snapshot-uri comprimate în loc de un al doilea set complet de partiții','Aceeași siguranță, mult mai puțin spațiu.'],['Mărimea descărcării update-ului','Asta depinde de payload complet vs incremental.'],['Reboot-ul','Tot e nevoie de un reboot pentru schimbare.']]},
{q:'De ce ții un rollback index în verified boot?',o:[['Ca să refuzi build-uri mai vechi care pot avea vulnerabilități cunoscute','Downgrade-ul e un atac clasic.'],['Ca să faci rollback mai repede după un update prost','De asta se ocupă revenirea la slotul vechi; indexul blochează downgrade-urile.'],['Ca să numeri câte update-uri a primit un dispozitiv','E un prag de securitate, nu un contor de statistică.']]}
]},
privperm:{t:'Aplicații privilegiate, permisiuni și SELinux',cards:`
<p>Funcționalitățile de platformă au adesea nevoie de puteri pe care aplicațiile obișnuite nu le au. Să acorzi exact cât e nevoie, și nu mai mult, face parte din design.</p>
<p><b>Nivelurile de protecție ale permisiunilor</b> cu care proiectezi:</p>
<ul><li><b>normal</b> și <b>dangerous</b> (runtime): pentru aplicațiile terțe.</li>
<li><b>signature:</b> doar aplicațiile semnate cu aceeași cheie ca aplicația care a declarat permisiunea (pentru permisiunile de platformă, cheia platformei).</li>
<li><b>signature|privileged:</b> acordată și aplicațiilor preinstalate în <code>/system/priv-app</code> (sau priv-app din product sau vendor), dar doar dacă permisiunea e pe <b>allowlist</b> pentru acel pachet într-un XML <code>privapp-permissions</code>. Allowlist-urile lipsă pot împiedica dispozitivul să pornească în build-urile enforcing, așa că sunt revizuite.</li></ul>
<p><b>SELinux</b> e al doilea zid. Fiecare proces rulează într-un domeniu, iar politica spune ce domenii pot vorbi cu ce servicii, fișiere și proprietăți. Un system service nou are nevoie de un domeniu pentru procesul lui, o etichetă în <code>service_contexts</code> și reguli care spun cine îl poate găsi și apela. Regulile <code>neverallow</code> din politica de bază interzic direct combinațiile periculoase, iar CTS le verifică. Proiectezi așa încât nici un proces de aplicație compromis să nu poată ajunge la serviciul tău, indiferent de permisiuni.</p>
<p><b>Mai mulți utilizatori:</b> Android Automotive rulează adesea un utilizator de sistem headless (user 0) plus un utilizator curent pentru șofer. Un serviciu trebuie să decidă dacă e per utilizator sau la nivel de sistem, iar codul care trece între utilizatori are nevoie de <code>INTERACT_ACROSS_USERS</code> (privilegiată). Să salvezi datele unui șofer sub user 0 le scurge către următorul șofer.</p>
<p><b>Least privilege în practică:</b> împarți o funcționalitate astfel încât partea cu permisiuni puternice să fie mică și bine revizuită, iar UI-ul să stea într-o aplicație obișnuită care o apelează.</p>`,
quiz:[
{q:'O aplicație OEM preinstalată are nevoie de o permisiune signature|privileged. Ce mai e necesar?',o:[['O intrare în allowlist pentru acel pachet într-un XML privapp-permissions','Permisiunile privilegiate se acordă doar dacă sunt pe allowlist.'],['Nimic; e de ajuns să fie în priv-app','Fără allowlist, permisiunea nu se acordă.'],['Un prompt runtime către utilizator','Permisiunile privilegiate nu sunt permisiuni runtime.']]},
{q:'Serviciul tău nou are verificări de permisiuni corecte. De ce mai scrii și politică SELinux?',o:[['Limitează ce procese pot măcar ajunge la serviciu, ca al doilea zid independent','Apărare în adâncime: un bug într-un strat nu e sfârșitul.'],['Pentru că verificările de permisiuni nu merg fără SELinux','Merg; SELinux e un strat în plus.'],['Doar ca să treacă CTS','CTS îl verifică, dar scopul e protecția.']]},
{q:'În Android Automotive, unde trebuie salvate preferințele unui șofer?',o:[['Per utilizator, în utilizatorul șoferului, nu sub utilizatorul de sistem headless','Altfel următorul șofer le moștenește.'],['Sub user 0, ca fiecare utilizator să le poată citi','Asta scurge datele unei persoane către altele.'],['Într-un fișier lizibil de oricine','Orice aplicație l-ar putea citi, ceea ce nu e niciodată acceptabil.']]}
]},
compat:{t:'Compatibilitatea API-urilor între release-uri',cards:`
<p>API-urile de platformă trăiesc ani de zile și rulează sub aplicații scrise pentru release-uri mai vechi. Compatibilitatea e o constrângere de design de la primul rând.</p>
<p><b>Suprafețe de API:</b> SDK-ul public (toate aplicațiile, pentru totdeauna), <code>@SystemApi</code> (aplicații privilegiate și de sistem; tot o promisiune) și componentele interne <code>@hide</code> (nicio promisiune; accesul din aplicații e blocat de restricțiile hidden API). Pune o metodă pe cea mai mică suprafață care funcționează.</p>
<p><b>Schimbarea sigură a comportamentului:</b> o condiționezi de <code>targetSdkVersion</code>-ul aplicației. Aplicațiile care țintesc noul release primesc comportamentul nou; cele mai vechi îl păstrează pe cel vechi până se actualizează. Framework-ul de compatibilitate al platformei formalizează asta cu change id-uri (<code>@ChangeId</code>, <code>@EnabledAfter</code>) și le permite dezvoltatorilor să comute fiecare schimbare pentru teste.</p>
<p><b>Reguli de design de API care îmbătrânesc frumos:</b> builder-e sau parcelable-uri în loc de liste lungi de parametri; executori primiți pentru callback-uri, ca aplicațiile să-și aleagă thread-ul; nulabilitate adnotată; fără expunerea tipurilor interne; erori ca excepții documentate sau coduri de rezultat. Consiliul de API al Google revizuiește API-urile noi de platformă după reguli ca acestea.</p>
<p><b>Marchează ca deprecated, nu șterge.</b> Un API public deprecated merge în continuare; ștergerea strică aplicațiile care nu vor fi niciodată actualizate.</p>
<p><b>Suitele de teste sunt contractul:</b> CTS verifică pe ce se pot baza aplicațiile, VTS verifică interfețele de vendor (HAL-uri, kernel), iar ambele sunt cerute pentru certificare. Dacă designul tău schimbă un comportament, spune ce teste îl acoperă.</p>
<p><b>Vendor freeze:</b> interfețele de vendor sunt înghețate per release, așa că un framework dintr-un release mai nou trebuie să meargă cu imaginea de vendor mai veche de pe dispozitiv. Planifică matricea de versiuni HAL de la început.</p>`,
quiz:[
{q:'Un release nou face o permisiune mai strictă, în moduri care strică unele aplicații. Cea mai bună lansare?',o:[['O aplici doar aplicațiilor care țintesc noul SDK, folosind un compat change id','Aplicațiile vechi merg în continuare; cele noi aderă când își actualizează target-ul.'],['O aplici tuturor aplicațiilor la upgrade','Aplicațiile care nu vor fi niciodată actualizate se strică definitiv.'],['O ascunzi în spatele unei opțiuni pentru dezvoltatori','Atunci aproape nimeni nu primește protecția.']]},
{q:'O metodă internă ajutătoare îi trebuie unei singure aplicații de sistem OEM. Ce suprafață?',o:[['Cel mult @SystemApi, sau o păstrezi @hide și o folosești doar din codul platformei','Cea mai mică suprafață care funcționează.'],['SDK-ul public, ca să fie ușor de găsit','API-urile publice sunt o promisiune pe viață către fiecare aplicație.'],['O expui prin reflection','Restricțiile hidden API blochează asta și nu e suportat.']]},
{q:'De ce primești un Executor când o aplicație își înregistrează un callback?',o:[['Aplicația alege pe ce thread primește callback-urile','Fără muncă surpriză pe main thread și fără binder threads scurse în codul aplicației.'],['Executorii sunt ceruți de Binder','Nu sunt; e o alegere de design a API-ului.'],['Face callback-ul oneway','oneway e o proprietate AIDL, fără legătură.']]}
]},
x12:{t:'Checkpoint: OTA pentru o flotă de vehicule',cards:`
<p>Ultimul review de design: update-uri pentru o flotă de mașini, de la serverul de build până în clipa în care șoferul pornește mașina pe versiunea nouă.</p>`}
});
RO.sys.P.p12={t:'Proiectează update-uri OTA pentru 200.000 de vehicule',fn:`Mecanismul de update pe dispozitiv:
-

Payload-uri și descărcare:
-

Când instalezi și când comuți:
-

Siguranță, alimentare și șoferul:
-

Lansare, telemetrie, buton de oprire:
-

Eșec și rollback:
-

Securitate:
- `,s:`<p>Un OEM rulează Android Automotive pe 200.000 de mașini. Proiectează cum ajung la flotă update-urile de platformă (imaginile system și vendor) și update-urile mai mici de module. Mașinile stau adesea parcate zile întregi, multe sunt doar pe date celulare, bateria de 12 V nu trebuie descărcată, un update nu trebuie niciodată să întrerupă condusul, iar un update prost nu trebuie să lase șoferii blocați.</p><p>Acoperă mecanismul de pe dispozitiv, payload-urile, programarea, siguranța și alimentarea, lansarea și telemetria, rollback-ul și securitatea.</p>`,
c:['15–35 de rânduri, fără cod','Spune exact când începe să ruleze versiunea nouă'],
h:['Ce schemă de update îi permite mașinii să meargă în continuare cât se instalează update-ul, și ce se întâmplă dacă se ia curentul la jumătate?','Date celulare și 200.000 de mașini: ce fel de payload trimiți și cum eviți să trimiți totul deodată?','Cum ai observa că un build nou e prost după primele o mie de mașini, și ce face fiecare mașină dacă versiunea nouă nu pornește?']};
