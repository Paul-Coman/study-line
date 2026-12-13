const SYS_C=(()=>{
const UNITS=[
{n:1,t:'The design interview & app architecture',k:'How the round runs, mobile requirements and estimates, layers and unidirectional data flow',ls:['sdframe','sdreqs','sdarch','x1']},
{n:2,t:'Data layer & offline-first',k:'Repositories, the local database as source of truth, outbox writes, delta sync and conflicts',ls:['repo','offline','sync','x2']},
{n:3,t:'Networking & APIs',k:'REST, GraphQL and gRPC on mobile, pagination, real-time channels, retries and idempotency',ls:['apis','realtime','resilience','x3']},
{n:4,t:'Caching & images',k:'Memory, disk and HTTP caches, the image pipeline, paging and prefetch',ls:['cachelayers','imgload','paging','x4']},
{n:5,t:'Feeds',k:'Feed data model and paging, fresh content without losing scroll position, scroll performance',ls:['feedarch','feedupdates','feedperf','x5']},
{n:6,t:'Messaging',k:'Local-first send, message states, ordering and gaps, push and notifications',ls:['chatmodel','chatorder','chatpush','x6']},
{n:7,t:'Background work & battery',k:'WorkManager, foreground services, Doze and standby buckets, location, resumable uploads',ls:['bgwork','location','uploads','x7']},
{n:8,t:'Security, auth & payments',k:'Keystore and token storage, OAuth with PKCE, TLS and integrity, purchase flows',ls:['secstore','authflow','payments','x8']},
{n:9,t:'Scaling the app and the team',k:'Modularization, feature flags and staged rollouts, observability',ls:['modules','flags','observe','x9']},
{n:10,t:'AOSP system services & Binder',k:'Manager/service split, permission checks, Binder threading, callbacks and death, stable AIDL',ls:['syssvc','binderdesign','stableaidl','x10']},
{n:11,t:'HALs, boot & platform performance',k:'AIDL HALs and Treble, init and boot time, Perfetto, Binder latency and memory',ls:['hal','boot','sysperf','x11']},
{n:12,t:'Platform updates & compatibility',k:'A/B and Virtual A/B, APEX and Mainline, privileged permissions and SELinux, API compatibility',ls:['ota','privperm','compat','x12']}
];
const L={},P={},FR={};
const TRL=LANG==='ro'?{"2 of 3 set": "2 din 3 setate", "20 newer": "20 mai noi", "3 waiters": "3 în așteptare", "300 MB done": "300 MB gata", "39 alive": "39 în viață", "40 listeners": "40 de listener-i", "A holds lock": "A ține lock-ul", "App": "Aplicație", "Apps": "Aplicații", "B next": "B urmează", "Bubble": "Bulă", "Clarify": "Clarificare", "Conflict policy": "Politică de conflict", "Decode": "Decodare", "Dedup": "Deduplicare", "Disk LRU": "LRU pe disc", "Exact alarm": "Alarmă exactă", "Exact time?": "Oră exactă?", "Feed screen": "Ecran de feed", "Fetch": "Descărcare", "Framework service": "Serviciu framework", "High level": "Nivel înalt", "Key store": "Depozit de chei", "Memory LRU": "LRU în memorie", "Must finish?": "Trebuie să se termine?", "Network": "Rețea", "Note editor": "Editor de notițe", "OEM app": "Aplicație OEM", "Permission check": "Verificare permisiune", "Phone": "Telefon", "Recipient": "Destinatar", "Request": "Cerere", "Request A": "Cererea A", "Request B": "Cererea B", "Request C": "Cererea C", "Screen": "Ecran", "Slot A": "Slotul A", "Slot B": "Slotul B", "Tablet": "Tabletă", "Target": "Țintă", "Transform": "Transformare", "Upload server": "Server de upload", "Upload worker": "Worker de upload", "User sees it now?": "Utilizatorul vede acum?", "Wrap up": "Încheiere", "Your backend": "Backend-ul tău", "acknowledged": "confirmată", "active slot": "slot activ", "alarm clock": "ceas deșteptător", "already fresh": "deja proaspăt", "assigns seq": "atribuie seq", "base v7": "bază v7", "body edit": "editare corp", "boot completed": "boot finalizat", "boot phases": "faze de boot", "boxes + API": "căsuțe + API", "cached page": "pagină din cache", "calling uid": "uid apelant", "client process": "procesul clientului", "constraints + backoff": "constrângeri + backoff", "crop, round": "crop, rotunjire", "current version": "versiunea curentă", "dead": "mort", "device": "dispozitiv", "downsample": "downsampling", "edited": "editat", "event thread": "thread de evenimente", "fallback": "revenire", "fast": "rapid", "field merge": "îmbinare pe câmp", "flaky": "instabilă", "foreground": "prim-plan", "granted": "acordat", "in-flight map": "hartă de cereri în curs", "inactive": "inactiv", "killed": "oprit", "latest": "cel mai târziu", "messages": "mesaje", "music, run": "muzică, alergare", "names → binders": "nume → binder-e", "network/disk": "rețea/disc", "newer: 0": "mai noi: 0", "newer: 20": "mai noi: 20", "next cursor": "cursor următor", "notes table": "tabel notes", "order 900": "comanda 900", "orders": "comenzi", "outbox table": "tabel outbox", "own process": "proces propriu", "owns the data": "deține datele", "payment": "plată", "pending": "în așteptare", "per data type": "per tip de date", "pill: New posts": "buton: Postări noi", "policy": "politică", "premium until 12 Feb": "premium până pe 12 feb", "questions": "întrebări", "queued": "în coadă", "read DTCs": "citește DTC-uri", "reading item 15": "citește elementul 15", "recompile": "recompilare", "removed": "eliminat", "renders UiState": "afișează UiState", "retry, k-71": "reîncercare, k-71", "risks": "riscuri", "rotating refresh": "refresh rotativ", "routes, models": "rute, modele", "running v12": "rulează v12", "running v13": "rulează v13", "saved locally": "salvat local", "session": "sesiune", "several s": "câteva s", "source of truth": "sursa de adevăr", "special permission": "permisiune specială", "status icon": "iconiță de status", "still bound?": "încă legată?", "stored": "salvat", "stuck": "blocată", "sync, logs": "sync, loguri", "synced v8": "sincronizat v8", "title edit": "editare titlu", "top": "sus", "trade-offs": "compromisuri", "typed + notification": "cu tip + notificare", "v13 ready": "v13 gata", "vendor process": "proces de vendor", "verify + grant": "verifică + acordă", "waiting: network": "așteaptă: rețea", "wiring": "cablaj", "writes payload": "scrie payload-ul", "writing v13": "scrie v13", "your HAL": "HAL-ul tău", "~100s of ms": "~sute de ms", "✓✓ read": "✓✓ citit", "Service": "Serviciu", "App A": "Aplicația A", "App B": "Aplicația B", "App C": "Aplicația C"}:{};const tr=s=>(s&&TRL[s])||s;
const B=(id,b,s)=>({id,b:tr(b),s:tr(s)});
/* seq(cols,[[active ids, en, ro, tags, ok ids], ...]) → diagram frames; cod(lines,[[hi, en, ro], ...]) → code frames */
const seq=(cols,steps)=>{const all=cols.flat().map(x=>x.id);return steps.map(([on,en,ro,tags,ok,bad])=>({cols,hi:Object.fromEntries(all.map(i=>[i,(bad||[]).includes(i)?'bad':(ok||[]).includes(i)?'ok':(on||[]).includes(i)?'act':'dim'])),tags:Object.fromEntries(Object.entries(tags||{}).map(([k,v])=>[k,tr(v)])),note:_T(en,ro)}))};
const cod=(code,steps)=>steps.map(([hi,en,ro])=>({code,hi:Array.isArray(hi)?Object.fromEntries(hi.map(i=>[i,'act'])):hi,note:_T(en,ro)}));

/* ---------- Unit 1 ---------- */
L.sdframe={t:'How the design round runs',viz:'rounds',cards:`
<p>A mobile system design round is 45 to 60 minutes with an open prompt: "Design Instagram's feed", "Design a chat app", or, for platform roles, "Design a system service that…". Nobody expects a finished design. The interviewer watches how you <b>structure an ambiguous problem</b> and how you <b>reason about trade-offs</b>.</p>
<table><thead><tr><th>Phase</th><th>Time</th><th>What you produce</th></tr></thead><tbody>
<tr><td>Clarify</td><td>5–10 min</td><td>Core features, constraints, what's out of scope, rough numbers</td></tr>
<tr><td>High level</td><td>10–15 min</td><td>Client components, API contract, data model</td></tr>
<tr><td>Deep dive</td><td>15–20 min</td><td>One or two hard parts in detail: sync, paging, caching, a Binder API</td></tr>
<tr><td>Wrap up</td><td>5 min</td><td>Trade-offs, failure modes, monitoring, what you'd do next</td></tr></tbody></table>
<p><b>Mobile is not backend design.</b> The backend is usually a box behind an API contract that <i>you</i> define. The depth is on the client: offline behaviour, the data layer, sync, network efficiency, performance and battery. If the interviewer wants server details they'll ask.</p>
<p><b>Platform (AOSP) rounds</b> move the depth to process boundaries: which process owns the state, the Binder interface, permission checks, threading, what happens when a client dies, and how the API stays compatible across releases.</p>
<p><b>What gets you hired:</b> you drive the conversation, every choice comes with a reason and a cost, and you check in ("I'd go deeper on sync next, or would you rather see paging?"). <b>What sinks people:</b> naming libraries instead of decisions, 20 minutes on server sharding, and no numbers at all.</p>`,
quiz:[
{q:'The prompt is "Design an Instagram-like app." What do you do first?',o:[['Ask which features are in scope, what must work offline, and the rough scale',1,'Scope decides everything else, and the interviewer often has a specific area in mind.'],['Draw MVVM with Compose, Hilt and Retrofit',0,'That is an implementation stack, not a design. It skips the requirements that would justify it.'],['Start with the database schema for posts',0,'Schema comes after you know which features and which offline behaviour you need.']]},
{q:'In a mobile design round, the backend is usually:',o:[['A box behind an API contract you define, explored only if asked',1,'The client is where the depth is expected. The API contract still matters a lot.'],['Designed in detail with sharding and load balancers',0,'That is a backend round. Spending time there leaves the client shallow.'],['Ignored completely',0,'The API shape (pagination, deltas, idempotency) drives the client design, so it must be on the board.']]},
{q:'You say "I\'d use Room here." What makes that answer strong?',o:[['The reason and the cost: queries and observable Flows, at the price of schema migrations',1,'Interviewers grade the trade-off, not the library name.'],['Mentioning the newest Room version',0,'Version numbers carry no design signal.'],['Saying Google recommends it',0,'An appeal to authority is not a reason. Say what problem it solves here.']]}
]};
L.sdreqs={t:'Requirements, constraints and numbers',cards:`
<p><b>Functional requirements</b> are what users can do. Pick three to five for the core flow and say them out loud: "see a feed, like a post, post a photo". Everything else goes on an explicit <b>out of scope</b> list, so the interviewer can redirect you early.</p>
<p><b>Non-functional requirements</b> are where mobile design lives:</p>
<ul><li><b>Offline:</b> read only, or also write offline and sync later?</li>
<li><b>Perceived latency:</b> time to first content on a cold start, often served from a local cache.</li>
<li><b>Battery and data:</b> no polling loops; respect metered networks; batch work.</li>
<li><b>Device range:</b> min SDK, low-RAM devices, small screens, slow storage.</li>
<li><b>App size, privacy, security, accessibility, localization.</b></li></ul>
<p><b>Back-of-envelope numbers</b> are about the device as much as the server. A feed page of 20 items at about 1 KB of JSON each is 20 KB. Thirty thumbnails at 60 KB each per screen, ten screens per session, is about 18 MB of downloads. That justifies a disk image cache with a budget (say 250 MB) and smaller image variants. DAU and peak QPS matter for the API and for push fan-out, not for the client's own design.</p>
<p><b>Constraints change the design.</b> "Must work on 2G" means small payloads, aggressive caching and maybe protobuf. "Tablet and foldable" means adaptive layouts and state that survives configuration changes. Ask for these instead of guessing.</p>`,
quiz:[
{q:'Which of these is a non-functional requirement?',o:[['The feed shows cached content within 1 s of a cold start',1,'It constrains quality (latency), not features.'],['Users can like a post',0,'That is a functional requirement: something a user can do.'],['The UI is built with Jetpack Compose',0,'That is an implementation choice, not a requirement.']]},
{q:'30 thumbnails per screen at 60 KB each, and a user scrolls 10 screens per session. About how much is downloaded?',o:[['About 18 MB',1,'30 × 60 KB = 1.8 MB per screen, times 10 screens.'],['About 1.8 MB',0,'That is a single screen.'],['About 180 MB',0,'Off by a factor of ten.']]},
{q:'Why say the out-of-scope list out loud?',o:[['The interviewer can correct you early, so your time goes where they grade',1,'Silent assumptions are how people spend 20 minutes on the wrong thing.'],['It shortens the design so you finish on time',0,'Finishing isn\'t the goal; aiming the time is.'],['Interviewers require a formal scope document',0,'There\'s no formal document. It is a conversation tool.']]}
]};
L.sdarch={t:'App architecture and data flow',viz:'udf',cards:`
<p>Most Android design answers start from the same skeleton. Draw it fast, then spend your time on what's specific to the problem.</p>
<ul><li><b>UI layer:</b> screens (Compose or Views) and state holders (ViewModels) that expose a single <code>StateFlow&lt;UiState&gt;</code>.</li>
<li><b>Domain layer</b> (optional): use cases that combine repositories. Add it when logic is shared or complex, not by default.</li>
<li><b>Data layer:</b> repositories that own a data type and decide where it comes from, plus data sources (Room, DataStore, the API client).</li></ul>
<p><b>Unidirectional data flow:</b> state flows down, events flow up. The UI never edits data directly. It sends an event, the ViewModel calls the repository, the repository writes, and the new state comes back through an observed stream. That makes the UI a function of state and keeps one place that can be wrong.</p>
<p><b>Single source of truth:</b> each piece of data has one owner. For offline-capable apps that owner is the local database, and the network only writes into it. More in the next unit.</p>
<p><b>Lifecycle details that come up:</b> ViewModels survive configuration changes but <i>not</i> process death, so keep navigation arguments and small UI state in <code>SavedStateHandle</code> and reload the rest from the repository. Repositories are main-safe and take injected dispatchers, which keeps them testable. Dependency injection (Hilt) lets you swap data sources in tests and in feature modules.</p>`,
quiz:[
{q:'Who should decide "is this cached data too old to show"?',o:[['The repository in the data layer',1,'Freshness policy belongs with the data owner, so every screen gets the same answer.'],['The ViewModel of each screen',0,'Then two screens can disagree about the same data.'],['The composable, based on a timestamp',0,'UI code should render state, not make data policy.']]},
{q:'The process is killed while the user is on a detail screen. What brings back the item id?',o:[['SavedStateHandle (navigation arguments), then a reload from the repository',1,'SavedStateHandle is restored after process death; the data itself comes back from the source of truth.'],['The ViewModel, which survives process death',0,'ViewModels survive configuration changes only.'],['A static field in a singleton',0,'Static state dies with the process.']]},
{q:'The user taps Like. Which flow is unidirectional?',o:[['UI event → ViewModel → repository writes → observed data emits → new UI state',1,'One direction, one owner of the data.'],['UI flips the heart locally and calls the API itself',0,'Now the UI and the data disagree when the call fails.'],['ViewModel edits its own copy of the list, then calls the API',0,'That creates a second source of truth that drifts from the repository.']]}
]};
L.x1={t:'Checkpoint: scope a podcast app',check:true,prob:'p1',cards:`
<p>The first ten minutes of a real round: requirements, constraints, rough numbers and a high-level picture. When the coach accepts your outline, the unit is complete.</p>`};
P.p1={t:'Scope and outline a podcast player',lang:'Plain text',fn:`Functional (3-5):
-

Non-functional:
-

Out of scope:
-

Numbers (show the arithmetic):
-

Components (UI / data / background):
-

Flow: user taps Play on a downloaded episode with no network:
- `,s:`<p>"Design a podcast app for Android." The interviewer adds: users subscribe to shows, stream or download episodes, and expect playback to continue with the screen off. Many users listen on the subway with no signal.</p><p>Write the scoping and high-level outline you'd say in the first 10–15 minutes. Include at least one storage or data estimate with its arithmetic.</p>`,
c:['10–25 lines, no code','Name a component only together with the reason it is there'],e:[],
h:['Subway listening means offline. What exactly must work offline: playback, the episode list, the playback position, or all three?','Playback with the screen off needs a specific kind of Android component that keeps running and shows a notification. Which one, and which media library helps?','Estimate storage: an hour of audio at 64 kbps is about 28 MB. How many downloads would you allow before evicting, and how do you pick what to evict?'],
ref:`Grade as the opening of a design round. Expected essentials: (1) functional: subscribe, browse episodes, stream, download, resume position; (2) non-functional: offline playback and offline library browsing, background playback, metered data respected (download on Wi-Fi by default), battery, storage budget; (3) explicit out of scope (creator uploads, recommendations backend, comments); (4) at least one estimate with arithmetic, e.g. 64 kbps × 3600 s ≈ 28.8 MB per hour, 20 downloads ≈ 0.6 GB, so a storage cap or auto-delete of played episodes; (5) components: UI + ViewModels, repositories with Room as the source of truth for shows/episodes/progress, a media playback service (Media3 MediaSessionService, foreground with media notification), downloads via WorkManager (or DownloadManager / Media3 downloads) with unmetered/charging constraints, progress sync to server later; (6) offline play flow: UI → player connects to service → episode file path from Room → ExoPlayer plays local file → position saved locally periodically and queued for sync. Missing (1)-(3) or no background playback component → INCOMPLETE. Choosing polling or keeping playback in an Activity/ViewModel → WRONG.`};
FR.rounds=()=>seq([[B('cl','Clarify','5–10 min')],[B('hl','High level','10–15 min')],[B('dd','Deep dive','15–20 min')],[B('wu','Wrap up','5 min')]],[
 [['cl'],'Clarify: core features, offline needs, device range, rough scale. Say what is out of scope.','Clarificare: funcționalitățile de bază, nevoile offline, gama de dispozitive, scala aproximativă. Spune ce rămâne în afara scopului.',{cl:'questions'}],
 [['hl'],'High level: draw client components, the API contract and the data model. Keep it to one screen of boxes.','Nivel înalt: desenează componentele clientului, contractul API și modelul de date. Ține totul într-un ecran de căsuțe.',{hl:'boxes + API'}],
 [['dd'],'Deep dive on the hardest part, or the part the interviewer picks: sync, paging, caching, a Binder interface.','Deep dive pe partea cea mai grea, sau pe cea aleasă de intervievator: sync, paginare, caching, o interfață Binder.',{dd:'trade-offs'}],
 [['wu'],'Wrap up: failure modes, monitoring, what you would build next. Leave a few minutes for this.','Încheiere: moduri de eșec, monitorizare, ce ai construi mai departe. Lasă câteva minute pentru asta.',{wu:'risks'}],
 [['cl','hl','dd','wu'],'Throughout: name a choice, give the reason, say the cost, and check in with the interviewer.','Pe tot parcursul: numești alegerea, dai motivul, spui costul și verifici direcția cu intervievatorul.',{},['cl','hl','dd','wu']]]);
FR.udf=()=>seq([[B('ui','Screen','renders UiState')],[B('vm','ViewModel','StateFlow<UiState>')],[B('repo','Repository','owns the data')],[B('db','Room','source of truth'),B('api','API client','Retrofit/Ktor')]],[
 [['ui'],'The user taps Like. The screen does not change anything itself; it sends an event up.','Utilizatorul apasă Like. Ecranul nu schimbă nimic singur; trimite un eveniment în sus.',{ui:'onLike(id)'}],
 [['vm'],'The ViewModel turns the event into a call on the repository.','ViewModel-ul transformă evenimentul într-un apel către repository.',{vm:'repo.like(id)'}],
 [['repo','db'],'The repository writes the change locally first (liked = true, pending sync).','Repository-ul scrie schimbarea întâi local (liked = true, sync în așteptare).',{db:'liked=1'}],
 [['repo','api'],'It sends the request to the server (now, or later through a sync job).','Trimite cererea la server (acum, sau mai târziu printr-un job de sync).',{api:'POST /like'}],
 [['db','vm','ui'],'Room emits the updated row through a Flow, the ViewModel maps it to UiState, and the screen re-renders.','Room emite rândul actualizat printr-un Flow, ViewModel-ul îl transformă în UiState, iar ecranul se redesenează.',{ui:'♥'},['ui']]]);

/* ---------- Unit 2 ---------- */
L.repo={t:'Repositories and read strategies',cards:`
<p>A <b>repository</b> owns one type of data (posts, users, messages) and hides where it comes from. Callers get a stream of domain models and never see DTOs, Room entities or HTTP errors.</p>
<pre>class PostRepository(
  private val dao: PostDao,
  private val api: PostApi,
  private val io: CoroutineDispatcher,
) {
  fun post(id: String): Flow&lt;Post?&gt; =
    dao.observe(id).map { it?.toDomain() }

  suspend fun refresh(id: String): Result&lt;Unit&gt; =
    withContext(io) {
      runCatching { dao.upsert(api.get(id).toEntity()) }
    }
}</pre>
<p><b>Read strategies</b> you should be able to name and choose between:</p>
<table><thead><tr><th>Strategy</th><th>When it fits</th></tr></thead><tbody>
<tr><td>Cache, then network (stale-while-revalidate)</td><td>Feeds and profiles: show local data at once, refresh in the background</td></tr>
<tr><td>Network first, cache as fallback</td><td>Data that must be fresh: balances, stock, seat availability</td></tr>
<tr><td>Cache only, with a sync job</td><td>Offline-first apps: the UI only reads the database</td></tr></tbody></table>
<p><b>Three mappings</b> (network DTO → database entity → domain model) look like boilerplate, but they decouple the API version, the schema version and the UI. In an interview, say why you keep them, or why you'd merge two of them for a small app.</p>
<p><b>Errors are data.</b> A failed refresh should not blank the screen. Return a <code>Result</code> or put a refresh state next to the data, so the UI can show cached content with a "couldn't refresh" banner. Concurrent refreshes of the same key should share one request; a <code>Mutex</code> or an in-flight map does that.</p>`,
quiz:[
{q:'A banking app shows the account balance. Which read strategy?',o:[['Network first, with the cached value clearly marked as old if the call fails',1,'A wrong balance shown as current is worse than a short wait.'],['Cache, then network, without any marker',0,'Users would act on a stale number without knowing it.'],['Cache only, refreshed once a day',0,'Far too stale for money.']]},
{q:'A refresh fails while the user is looking at cached posts. What should the UI show?',o:[['The cached posts plus a non-blocking "couldn\'t refresh" message',1,'Errors are data; the cache is still useful.'],['A full-screen error that replaces the posts',0,'That throws away good data the user already has.'],['Nothing; failures should be silent',0,'Silent failures make stale data look current.']]},
{q:'Three screens call refresh("u1") at the same time. Best behaviour?',o:[['One network request, shared by all three callers',1,'Deduplicate in-flight requests per key.'],['Three requests, last response wins',0,'Wasted data and battery, and responses can race.'],['Reject the second and third calls with an error',0,'Callers did nothing wrong; they should just share the result.']]}
]};
L.offline={t:'Offline-first: the database is the truth',viz:'outbox',cards:`
<p>In an <b>offline-first</b> app the UI reads only from the local database. The network is a background process that brings the database up to date and pushes local changes out. The app behaves the same on a plane, in a tunnel and on fast Wi-Fi; only freshness changes.</p>
<p><b>Reads:</b> screens observe Room queries as <code>Flow</code>s. When a sync writes rows, every screen showing them updates on its own.</p>
<p><b>Writes</b> go through an <b>outbox</b>:</p>
<ol><li>In one Room transaction, apply the change to the entity (optimistic update) and insert a pending operation into an <code>outbox</code> table.</li>
<li>Enqueue unique work with WorkManager, with a network constraint and exponential backoff.</li>
<li>The worker sends pending operations in order. On success it deletes them and stores the server's version; on a permanent error it marks the row as failed so the UI can offer retry or discard.</li></ol>
<p><b>Schema details interviewers look for:</b> a client-generated id (UUID) so a row exists before the server knows about it; a <code>syncState</code> (synced, pending, failed); a server <code>version</code> or <code>updatedAt</code> for conflict checks; and soft deletes (tombstones), so a delete can sync instead of just vanishing.</p>
<p><b>Cost:</b> more code, schema migrations, and eviction rules so the database doesn't grow forever. For a read-mostly app, a plain cache-then-network repository is often enough. Say which one the requirements justify.</p>`,
quiz:[
{q:'Why write the entity change and the outbox row in one transaction?',o:[['So the UI never shows a change that has no pending operation behind it, or the reverse',1,'Atomicity keeps the visible state and the sync queue consistent if the app dies in between.'],['Because Room cannot write two tables separately',0,'It can; the transaction is about consistency.'],['To make the write faster',0,'Speed is a side effect. The point is atomicity.']]},
{q:'Why generate the id on the client?',o:[['The row needs an id before the server has seen it, and retries must not create duplicates',1,'A client UUID makes the create idempotent and lets other rows reference it offline.'],['Server ids are too long',0,'Length is irrelevant.'],['So the server never needs its own ids',0,'The server may still have internal ids; the client id is the stable key for sync.']]},
{q:'The user deletes a note while offline. What do you store?',o:[['A tombstone (deleted = true, pending) that syncs, then is purged later',1,'A hard delete leaves nothing to tell the server, and the note comes back on the next sync.'],['Nothing; delete the row immediately',0,'The next sync would resurrect it from the server.'],['A copy of the note in a separate trash table only',0,'Without a pending operation, the server never learns about the delete.']]}
]};
L.sync={t:'Sync, deltas and conflicts',viz:'conflict',cards:`
<p><b>Pull:</b> never download everything on each sync. Ask for changes since a <b>change token</b> (a cursor the server gave you last time): <code>GET /changes?since=tok_812</code> returns upserts, tombstones and a new token. Use server-issued tokens or sequence numbers, not the device clock, because device clocks are wrong and users change them.</p>
<p><b>When to pull:</b> on app start, on pull-to-refresh, periodically with WorkManager (15 minutes is the minimum period), and when a push message says "something changed". A push that only says "sync now" (a tickle) is small and doesn't leak data through the push provider.</p>
<p><b>Push:</b> send outbox operations with the <b>base version</b> the edit started from. The server applies it only if the version still matches; otherwise it answers 409 Conflict with the current version.</p>
<p><b>Conflict policies</b>, from simple to complex:</p>
<ul><li><b>Last write wins</b> (by server order): simple, silently loses edits. Fine for a "favourite" flag.</li>
<li><b>Field-level merge:</b> two edits to different fields both win. Good for profiles and settings.</li>
<li><b>Ask the user:</b> keep both versions and show a conflict copy. Notes and documents.</li>
<li><b>CRDTs or operational transforms:</b> concurrent editing of the same text. Powerful and heavy; name it, don't build it in 45 minutes.</li></ul>
<p>Pick per data type and say what the user experiences when two devices edit the same thing offline.</p>`,
quiz:[
{q:'Why use a server change token instead of "changes since my last sync time"?',o:[['Device clocks drift and can be changed, so time-based queries miss or repeat changes',1,'The server\'s own ordering is the only reliable cursor.'],['Tokens are shorter than timestamps',0,'Size is not the issue.'],['Timestamps cannot be sent in a URL',0,'They can; they are just unreliable.']]},
{q:'Phone and tablet both edit the title of the same note offline. With last-write-wins, what happens?',o:[['One title survives and the other edit is lost without a message',1,'That is the cost of LWW. Acceptable for a flag, often not for user text.'],['Both titles are merged',0,'That is field-level or text merging, not LWW.'],['The server rejects both edits',0,'LWW accepts the later one.']]},
{q:'The server answers 409 Conflict to an outbox operation. A good client:',o:[['Fetches the current version and applies the conflict policy for that data type',1,'409 is a normal sync outcome, not a crash.'],['Retries the same request with backoff',0,'It will conflict forever; the base version is still old.'],['Drops the local edit silently',0,'Silently losing user edits is the worst option.']]}
]};
L.x2={t:'Checkpoint: offline notes with sync',check:true,prob:'p2',cards:`
<p>A classic deep dive: an offline-first app that syncs across devices. Describe the data model, the write path, the sync protocol and the conflict policy.</p>`};
P.p2={t:'Design offline-first notes with multi-device sync',lang:'Plain text',fn:`Local schema (tables, key columns):
-

Write path (edit offline):
-

Sync protocol (pull + push, API calls):
-

Conflict policy and what the user sees:
-

Deletes:
-

Scheduling and failure handling:
- `,s:`<p>Design the client side of a notes app. Users create, edit and delete notes on a phone and a tablet. Everything must work offline, and changes must reach the other device within a minute when both are online. Notes can be long; edits are usually small.</p><p>Describe the local schema, the write path, the sync protocol (with example API calls), the conflict policy, deletes, and how sync is scheduled and retried.</p>`,
c:['10–30 lines, no code needed','Say what the user experiences in a conflict'],e:[],
h:['Every edit must survive the app being killed right after the user types. Where is it written first, and what records that it still has to reach the server?','How does the client ask for only what changed, and why is the device clock a bad cursor?','"Within a minute when both are online" rules out the 15-minute periodic minimum. What makes the second device sync sooner?'],
ref:`Expected essentials: (1) Room as source of truth; notes table with client UUID, server version, syncState, updatedAt, deleted flag; an outbox/pending ops table; (2) write path: one transaction updates the note and inserts the outbox op; enqueue unique WorkManager work with CONNECTED constraint and exponential backoff; (3) pull with a server change token (GET /changes?since=token → upserts + tombstones + new token), push ops with client id and base version (PUT /notes/{uuid} with baseVersion), idempotent by client id; (4) conflict: 409 with current version; policy stated, e.g. keep both (conflict copy) for body text, or field-level merge (title vs body), LWW acceptable only if they state the data loss; (5) deletes as tombstones synced then purged; (6) near-real-time: push tickle (FCM data message) or a WebSocket while foreground triggers expedited/one-time sync; periodic work as backstop. Missing outbox/atomicity or using device time as the only cursor → INCOMPLETE. Hard delete without tombstone or silently dropping conflicting edits without saying so → WRONG.`};
FR.outbox=()=>seq([[B('ui','Note editor','offline')],[B('nt','notes table','Room'),B('ob','outbox table','Room')],[B('wk','SyncWorker','WorkManager')],[B('api','API','server')]],[
 [['ui'],'The user edits a note in airplane mode.','Utilizatorul editează o notiță în modul avion.',{ui:'title = "Trip"'}],
 [['nt','ob'],'One transaction: update the note (syncState = pending) and append an operation to the outbox.','O singură tranzacție: actualizezi notița (syncState = pending) și adaugi o operație în outbox.',{nt:'pending',ob:'PUT n42 v7'}],
 [['nt','ui'],'The note Flow emits at once. The UI is already correct, with a small "not synced" marker.','Flow-ul notiței emite imediat. UI-ul e deja corect, cu un mic marcaj „nesincronizat”.',{ui:'saved locally'},['ui']],
 [['wk'],'Unique work is queued with a network constraint. Nothing runs until there is a connection.','Se pune în coadă un work unic cu constrângere de rețea. Nimic nu rulează până nu există conexiune.',{wk:'waiting: network'}],
 [['wk','ob','api'],'Back online: the worker sends the outbox operations in order, with the base version.','Din nou online: worker-ul trimite operațiile din outbox în ordine, cu versiunea de bază.',{api:'200 v8'}],
 [['ob','nt'],'Success: delete the outbox row and store version 8. The marker disappears.','Succes: ștergi rândul din outbox și salvezi versiunea 8. Marcajul dispare.',{nt:'synced v8'},['nt','ob']]]);
FR.conflict=()=>seq([[B('ph','Phone','base v7'),B('tb','Tablet','base v7')],[B('sv','Server','current version')],[B('pol','Conflict policy','per data type')]],[
 [['ph','tb'],'Both devices start from version 7 and edit the same note offline.','Ambele dispozitive pornesc de la versiunea 7 și editează aceeași notiță offline.',{ph:'title edit',tb:'body edit'}],
 [['tb','sv'],'The tablet syncs first: base 7 matches, so the server stores version 8.','Tableta se sincronizează prima: baza 7 se potrivește, deci serverul salvează versiunea 8.',{sv:'v8'},['tb']],
 [['ph','sv'],'The phone sends its edit with base 7. The server is at 8, so it answers 409 Conflict with version 8.','Telefonul trimite editarea cu baza 7. Serverul e la 8, deci răspunde 409 Conflict cu versiunea 8.',{sv:'409, v8'},[],['ph']],
 [['pol'],'The client applies the policy for notes. Here: different fields, so merge title and body.','Clientul aplică politica pentru notițe. Aici: câmpuri diferite, deci combină titlul și corpul.',{pol:'field merge'}],
 [['ph','sv'],'It resends the merged note with base 8. The server stores version 9, and the tablet pulls it on its next sync.','Retrimite notița combinată cu baza 8. Serverul salvează versiunea 9, iar tableta o preia la următorul sync.',{sv:'v9'},['ph','sv','tb']]]);

/* ---------- Unit 3 ---------- */
L.apis={t:'API style, pagination and payloads',viz:'cursor',cards:`
<p>On mobile you design the API <i>for the client</i>: few round trips on slow networks, small payloads, and changes that old app versions survive, because users don't update.</p>
<table><thead><tr><th>Style</th><th>Strengths on mobile</th><th>Costs</th></tr></thead><tbody>
<tr><td>REST + JSON</td><td>Simple, HTTP caching, every tool understands it</td><td>Over- and under-fetching, several calls per screen</td></tr>
<tr><td>GraphQL</td><td>One request per screen, client picks fields</td><td>HTTP caching is harder; needs query cost limits on the server</td></tr>
<tr><td>gRPC + protobuf</td><td>Small binary payloads, typed contracts, streaming</td><td>Needs HTTP/2, harder to debug and to cache</td></tr></tbody></table>
<p>A <b>backend for frontend</b> (BFF) endpoint that returns exactly what one screen needs is a common middle ground with REST.</p>
<p><b>Pagination:</b> offset pagination (<code>?offset=40&amp;limit=20</code>) breaks when items are inserted at the top: the next page repeats items or skips some. <b>Cursor pagination</b> (<code>?after=c_9f2&amp;limit=20</code>, cursor from the last response) stays stable, and it's what feeds and chats use. Return <code>nextCursor: null</code> at the end.</p>
<p><b>Evolving the contract:</b> only additive changes (new optional fields), tolerant parsing on the client (ignore unknown fields, defaults for missing ones), unknown enum values mapped to a fallback, and a server-driven minimum supported version to force an update when you really must break something.</p>
<p><b>Payload hygiene:</b> gzip or brotli, image URLs with size variants instead of one big image, and timestamps in UTC ISO-8601 or epoch milliseconds.</p>`,
quiz:[
{q:'New posts arrive at the top of a feed while the user scrolls. Which pagination avoids duplicates?',o:[['Cursor-based: "items after this cursor"',1,'The cursor anchors to an item, not a position, so inserts at the top do not shift pages.'],['Offset-based: "items 40 to 60"',0,'Inserts shift every position, so page 3 now repeats items from page 2.'],['Page numbers with a larger page size',0,'Same problem as offsets, only rarer.']]},
{q:'The server adds a new enum value, "REEL", to post types. Old app versions should:',o:[['Map unknown values to a fallback and keep working',1,'Tolerant parsing is what lets the server evolve without breaking old installs.'],['Crash, so users are forced to update',0,'Crashing old versions is how you get a one-star wave.'],['Refuse the whole response',0,'One unknown value should not blank a feed.']]},
{q:'A screen needs data from 4 endpoints on a 3G connection. A good fix is:',o:[['A screen-specific aggregate endpoint (BFF) or a GraphQL query',1,'One round trip instead of four; latency dominates on slow networks.'],['Call the 4 endpoints one after another',0,'Four sequential round trips is the slowest option.'],['Cache the 4 responses forever',0,'Caching helps repeat visits but not freshness or the first load.']]}
]};
L.realtime={t:'Real-time updates: polling to push',cards:`
<p>"How does the client learn something changed?" comes up in every chat, feed and delivery-tracking design. Know the options and their battery cost.</p>
<table><thead><tr><th>Mechanism</th><th>Good for</th><th>Watch out</th></tr></thead><tbody>
<tr><td>Short polling</td><td>Rare checks while a screen is open</td><td>Wakes the radio every time; wasteful and slow to notice</td></tr>
<tr><td>Long polling</td><td>Simple servers, firewalls that block WebSockets</td><td>One hanging request per client; reconnect logic</td></tr>
<tr><td>Server-sent events</td><td>One-way streams (scores, prices)</td><td>Server to client only</td></tr>
<tr><td>WebSocket</td><td>Chat, collaboration, live tracking in the foreground</td><td>Heartbeats, reconnects, keeping it alive costs battery</td></tr>
<tr><td>FCM push</td><td>Waking the app in the background, notifications</td><td>Not guaranteed, not ordered, rate-limited; payload up to 4 KB</td></tr></tbody></table>
<p><b>The usual mobile answer combines them:</b> a WebSocket while the app is in the foreground, FCM while it isn't, and a REST sync to fill gaps after any reconnect. Push is a hint to sync, never the source of truth.</p>
<p><b>Battery:</b> each network burst keeps the cellular radio in a high-power state for several seconds afterwards. Ten small requests spread out cost far more than one batched request. Batch, piggyback on existing connections, and close idle sockets when the app goes to the background.</p>
<p><b>FCM priorities:</b> high priority can wake a device in Doze, but Android may lower the priority of apps whose high-priority messages don't lead to a user-visible notification. Use normal priority for silent sync tickles.</p>`,
quiz:[
{q:'Live delivery tracking while the order screen is open, and a notification when the courier arrives. Best mix?',o:[['WebSocket (or SSE) while the screen is open, FCM for the arrival notification',1,'Each mechanism where it fits: a stream in the foreground, push in the background.'],['Poll every second in a foreground service',0,'Battery drain and a permanent notification for something push can do.'],['FCM data messages for every location update',0,'FCM is not designed for high-rate streams and is throttled.']]},
{q:'The WebSocket reconnects after 2 minutes without signal. What else must the client do?',o:[['Sync the missed range via REST (since the last cursor or sequence)',1,'Messages sent during the gap never went over the socket.'],['Nothing; the server replays everything automatically',0,'Most socket servers don\'t buffer per client; assume they don\'t.'],['Clear the local cache and reload everything',0,'Wasteful; a delta sync covers the gap.']]},
{q:'Why can\'t FCM be the source of truth for chat messages?',o:[['Delivery is not guaranteed or ordered, and messages can be collapsed or throttled',1,'Treat push as "go and sync"; the server is the record.'],['FCM messages are always encrypted',0,'Encryption is unrelated to reliability.'],['FCM only works on Wi-Fi',0,'It works on any network.']]}
]};
L.resilience={t:'Timeouts, retries and idempotency',viz:'idem',cards:`
<p>Mobile networks fail in the middle of requests. A design that only works on a perfect network isn't a design.</p>
<p><b>Timeouts:</b> set connect, read and whole-call timeouts explicitly, shorter for interactive calls than for uploads. Tie each request to a coroutine scope, so leaving the screen cancels work nobody will see.</p>
<p><b>Retry only what is safe to repeat.</b> GET, PUT and DELETE are idempotent by definition. A POST that creates something is not: if the response is lost, a retry creates a second order or a second message. Fix it with an <b>idempotency key</b>, a UUID the client generates once per logical action and sends as a header. The server stores the key with the result and returns the same result for a repeat.</p>
<p><b>Backoff:</b> wait 1 s, 2 s, 4 s, 8 s… with a cap, and add <b>random jitter</b>. Without jitter, a million phones that lost the same cell tower all retry in the same second and take the server down again. Respect <code>Retry-After</code> on 429 and 503.</p>
<p><b>Which errors to retry:</b> timeouts, connection resets, 429, 502, 503, 504: yes. 400, 401, 403, 404, 409, 422: no. They need a fix, a token refresh or a user decision, not a repeat.</p>
<p><b>Connectivity:</b> listen with <code>ConnectivityManager.NetworkCallback</code> and check <code>NET_CAPABILITY_VALIDATED</code>. A captive portal is "connected" but has no internet. Use it to resume queued work, but still handle every failure; the network can drop the next second.</p>`,
quiz:[
{q:'POST /orders times out. The order may or may not exist. How do you make the retry safe?',o:[['Send the same client-generated idempotency key with the retry',1,'The server recognises the key and returns the original result instead of creating a second order.'],['Retry immediately, three times',0,'Each retry can create another order.'],['Never retry POST requests',0,'Then a lost response becomes a failure the user must resolve by hand.']]},
{q:'Why add jitter to exponential backoff?',o:[['To spread out retries from many clients that failed at the same moment',1,'Synchronised retries create load spikes that cause the next outage.'],['To make individual retries faster',0,'Jitter makes timing random, not faster.'],['Because servers reject requests at exact intervals',0,'They don\'t; the problem is the herd.']]},
{q:'Which response should the client retry with backoff?',o:[['503 Service Unavailable',1,'A temporary server condition; retry, respecting Retry-After.'],['422 Unprocessable Entity',0,'The request is invalid; repeating it fails the same way.'],['403 Forbidden',0,'Permission won\'t change by retrying.']]}
]};
L.x3={t:'Checkpoint: the API contract for a feed',check:true,prob:'p3',cards:`
<p>Design the endpoints a mobile feed client needs: loading pages, refreshing, liking and posting, with the behaviour on bad networks spelled out.</p>`};
P.p3={t:'Design the API contract for a social feed',lang:'Plain text',fn:`Endpoints (method, path, key params):
-

Feed response shape:
-

Pagination and refresh:
-

Like / unlike:
-

Create post with a photo:
-

Errors, retries, versioning:
- `,s:`<p>You own the API for an Android feed client. Users scroll an infinite feed, pull to refresh, like posts, and create posts with one photo. Users are often on slow or unstable mobile networks, and 20% of installs run app versions older than three months.</p><p>Define the endpoints and response shapes, and explain how pagination, refresh, likes and post creation behave when requests time out or are retried.</p>`,
c:['Show at least one example request and response','Explain why each write is safe to retry'],e:[],
h:['Inserts at the top of the feed break one kind of pagination. Which one, and what do you return instead?','Like is a toggle. Which HTTP shape makes a repeated request harmless: "toggle like" or "set liked = true"?','A photo upload is large and slow. Should it share a request with the post metadata? What makes "create post" safe if the response is lost?'],
ref:`Expected essentials: (1) GET /feed?limit=20&after=<cursor> with items and nextCursor (null at end); refresh as GET /feed?limit=20 (or ?before=<newest cursor> for newer items); (2) item shape with id, author summary, text, image URLs with size variants, counts, likedByMe, createdAt; (3) like as idempotent PUT/DELETE /posts/{id}/like (set state, not toggle); (4) create post: upload image separately (pre-signed URL or upload endpoint, ideally resumable) returning mediaId, then POST /posts with mediaId and an Idempotency-Key header (or client-generated post id); (5) retry policy: backoff with jitter on timeouts/5xx/429 with Retry-After; no retry on 4xx; (6) versioning: additive changes, unknown fields/enums tolerated, min supported version / force update; compression. Offset pagination or a toggle endpoint without addressing duplicates → WRONG. Missing idempotency for post creation → INCOMPLETE.`};
FR.cursor=()=>cod(['GET /feed?limit=3','→ { items: [p50, p49, p48], nextCursor: "c_48" }','','(two new posts, p52 and p51, arrive at the top)','','GET /feed?limit=3&after=c_48','→ { items: [p47, p46, p45], nextCursor: "c_45" }','','offset version: GET /feed?offset=3&limit=3','→ [p50, p49, p48]   ← duplicates'],[
 [[0,1],'The first page returns items and a cursor that points at the last item shown.','Prima pagină întoarce elementele și un cursor care indică ultimul element afișat.'],
 [[3],'Meanwhile, new posts are inserted at the top of the feed.','Între timp, postări noi sunt inserate în capul feed-ului.'],
 [[5,6],'"After c_48" means "older than p48", so the next page is exactly p47 to p45, whatever happened above.','„După c_48” înseamnă „mai vechi decât p48”, deci pagina următoare e exact p47–p45, orice s-ar fi întâmplat deasupra.'],
 [{8:'act',9:'bad'},'With offsets, position 3 now holds p50 again, so the user sees three duplicates.','Cu offset-uri, poziția 3 conține acum din nou p50, deci utilizatorul vede trei duplicate.']]);
FR.idem=()=>seq([[B('app','App','key k-71')],[B('net','Network','flaky')],[B('srv','Server','orders'),B('ks','Key store','key → result')]],[
 [['app'],'The user taps Pay. The app generates one idempotency key for this action and stores it with the pending order.','Utilizatorul apasă Plătește. Aplicația generează o cheie de idempotență pentru această acțiune și o salvează cu comanda în așteptare.',{app:'POST /orders, k-71'}],
 [['net','srv','ks'],'The server creates the order and remembers the key with the result.','Serverul creează comanda și reține cheia împreună cu rezultatul.',{srv:'order 900',ks:'k-71 → 900'}],
 [['net'],'The response is lost. The app sees only a timeout.','Răspunsul se pierde. Aplicația vede doar un timeout.',{net:'timeout'},[],['net']],
 [['app','net'],'After a backoff with jitter, the app retries with the same key.','După un backoff cu jitter, aplicația reîncearcă cu aceeași cheie.',{app:'retry, k-71'}],
 [['srv','ks','app'],'The server finds k-71 and returns order 900 again. No second charge.','Serverul găsește k-71 și întoarce din nou comanda 900. Nicio a doua plată.',{app:'order 900'},['app','srv','ks']]]);

/* ---------- Unit 4 ---------- */
L.cachelayers={t:'Cache layers and invalidation',viz:'lookup',cards:`
<p>A mobile app usually has three caches, each with a different cost and lifetime:</p>
<table><thead><tr><th>Layer</th><th>Speed</th><th>Survives</th><th>Typical size</th></tr></thead><tbody>
<tr><td>Memory (LruCache)</td><td>Nanoseconds</td><td>Nothing; gone with the process</td><td>A slice of the heap, sized in bytes</td></tr>
<tr><td>Disk (DiskLruCache, OkHttp Cache, Room)</td><td>Milliseconds</td><td>Restarts; the system may clear the cache dir</td><td>Tens to hundreds of MB</td></tr>
<tr><td>HTTP / CDN</td><td>A round trip, but maybe no body</td><td>Server side</td><td>Not your problem</td></tr></tbody></table>
<p><b>HTTP caching is free if the server cooperates.</b> <code>Cache-Control: max-age=60</code> lets OkHttp answer from disk for a minute. After that, it revalidates with <code>If-None-Match: "etag"</code>, and a <code>304 Not Modified</code> costs a round trip but no body. Content-addressed URLs (the hash in the path) can be cached forever, because a change means a new URL.</p>
<p><b>Invalidation</b> is the hard part. The options: time-based (TTL), event-based (a write or a push message invalidates keys), and versioned keys (bump a version, old entries age out). Cache what is expensive to fetch and cheap to be slightly stale; never cache what must be exact without a revalidation step.</p>
<p><b>Size caches in bytes, not entries.</b> 100 small avatars and 100 full-screen photos are very different amounts of memory. Release memory caches in <code>onTrimMemory</code> when the app goes to the background, so the system is less likely to kill it.</p>
<p><b>Cache keys must include everything that changes the result:</b> URL, target size, transformations, and the user if the content is personalised.</p>`,
quiz:[
{q:'The server returns ETag "v12" and max-age=0. On the next request, what saves data?',o:[['Sending If-None-Match: "v12" and getting 304 Not Modified',1,'A revalidation costs a round trip but no body.'],['Nothing; max-age=0 disables caching',0,'max-age=0 means "revalidate every time", not "don\'t store".'],['Reading the cached copy without asking',0,'That ignores max-age=0 and can show stale content.']]},
{q:'Why size a bitmap memory cache in bytes rather than in number of entries?',o:[['Entries vary hugely in size, so a count gives no memory bound',1,'Ten full-screen bitmaps can use more memory than a thousand avatars.'],['LruCache only accepts byte sizes',0,'It accepts any sizeOf; you choose bytes.'],['Counting entries is slower',0,'Speed is not the reason.']]},
{q:'An avatar image changes, but its URL stays the same. What is the cleanest fix?',o:[['Version the URL (content hash or ?v=), so a new image means a new key',1,'Versioned keys make invalidation automatic.'],['Disable the disk cache for avatars',0,'That throws away a large win to solve a key problem.'],['Clear all caches on every app start',0,'Brutal and slow, and it still shows stale avatars during a session.']]}
]};
L.imgload={t:'The image loading pipeline',viz:'imgpipe',cards:`
<p>"Design an image loader like Glide or Coil" is a classic mobile prompt. The pipeline:</p>
<ol><li><b>Request:</b> URL, target size, transformations, and the target (a view or a composable) it belongs to.</li>
<li><b>Memory cache</b> lookup by a key of URL + size + transformations. A hit draws in the same frame.</li>
<li><b>Disk cache</b> lookup, usually of the original or a resized encoded file.</li>
<li><b>Network fetch</b>, with in-flight deduplication: ten cells asking for the same URL share one download.</li>
<li><b>Decode, downsampled to the target size,</b> on a background thread (<code>ImageDecoder</code> with a target size, or <code>inSampleSize</code>).</li>
<li><b>Transform</b> (crop, round corners), put the result in the memory cache, and deliver it on the main thread, if the target still wants it.</li></ol>
<p><b>Why downsampling matters:</b> a 4000×3000 photo decoded as ARGB_8888 is 4000 × 3000 × 4 bytes = 48 MB. Shown in a 300×300 px thumbnail it needs 0.36 MB. Decoding full size is how image-heavy apps run out of memory.</p>
<p><b>Lifecycle:</b> when a list cell is recycled or the screen is closed, cancel its request. Otherwise a slow response for an old item lands in a cell that now shows a different item, which is the classic "wrong image flashes" bug. Requests are tied to the target and to the lifecycle.</p>
<p><b>Other knobs:</b> priorities (visible cells first), a bounded decode thread pool, hardware bitmaps to keep pixels out of the Java heap, placeholders sized to avoid layout jumps, and server-side variants (WebP or AVIF, several sizes) so the client downloads less.</p>`,
quiz:[
{q:'A 4000×3000 photo is decoded at full size as ARGB_8888. Roughly how much memory?',o:[['48 MB',1,'4000 × 3000 pixels × 4 bytes.'],['12 MB',0,'That would be 1 byte per pixel.'],['4.8 MB',0,'Off by a factor of ten.']]},
{q:'While scrolling fast, cells briefly show another post\'s image. The most likely cause?',o:[['Requests aren\'t cancelled when a cell is recycled, so an old response lands in the reused cell',1,'Tie each request to its target and cancel it on rebind.'],['The disk cache is too small',0,'A small cache causes refetches, not wrong images.'],['The images are in WebP',0,'The format does not affect which cell gets the bitmap.']]},
{q:'Which belongs in the memory cache key?',o:[['URL, target size and transformations',1,'Each combination is a different bitmap.'],['Only the URL',0,'Then a thumbnail and a full-screen version collide.'],['The cell position in the list',0,'Positions change; the same image at a new position should hit.']]}
]};
L.paging={t:'Paging and prefetch',cards:`
<p>Infinite lists need to load data in pages, keep memory bounded and feel instant. Jetpack <b>Paging 3</b> encodes the standard design, and interviewers like it when you can explain what it does under the hood.</p>
<ul><li><b>PagingSource</b> loads pages by key (a cursor) from one source.</li>
<li><b>RemoteMediator</b> makes it offline-first: the UI pages from Room, and when it reaches the end of the local data the mediator fetches the next network page and writes it into Room. Room's invalidation then delivers the new rows.</li>
<li><b>Prefetch distance:</b> start loading the next page when the user is, say, 20 items from the end, so most scrolls never hit a spinner.</li>
<li><b>Max size:</b> drop pages far from the viewport so a long session doesn't keep thousands of items in memory.</li></ul>
<p><b>Remote keys:</b> store the next cursor per item or per page in a small table, so paging can resume after process death without starting over.</p>
<p><b>Refresh</b> clears the cached pages for that list in one transaction and inserts the first page again. Do it in a transaction, or the UI briefly shows an empty list.</p>
<p><b>Prefetch the expensive things, not just data.</b> When the next page arrives, start image requests for the first few items at low priority. Don't prefetch on metered networks with Data Saver on (<code>ConnectivityManager.getRestrictBackgroundStatus</code>), and don't prefetch video.</p>`,
quiz:[
{q:'In an offline-first feed with RemoteMediator, where does the UI read pages from?',o:[['Room; the mediator fills Room from the network',1,'The database stays the single source of truth, so offline scrolling works.'],['The network, with Room as a backup',0,'That is network-first; it breaks offline paging.'],['An in-memory list in the ViewModel',0,'That disappears with the process and can\'t page offline.']]},
{q:'Why store remote keys (next cursors) in the database?',o:[['So paging can resume where it left off after process death',1,'Without them the mediator doesn\'t know which network page comes next.'],['Because Paging 3 cannot store integers',0,'Not a real limitation.'],['To encrypt the cursors',0,'Unrelated to encryption.']]},
{q:'The user has Data Saver on, on mobile data. Image prefetching should:',o:[['Be turned off or reduced to what is visible',1,'Respect the user\'s data choice; load on demand.'],['Continue, because it improves scrolling',0,'The user has explicitly asked for less background data.'],['Switch to prefetching video instead',0,'Video is the most expensive thing to prefetch.']]}
]};
L.x4={t:'Checkpoint: design an image loader',check:true,prob:'p4',cards:`
<p>Design an image loading library for a photo-heavy app, the way Glide and Coil are built. Cover the pipeline, caches, memory and lifecycle.</p>`};
P.p4={t:'Design an image loading library',lang:'Plain text',fn:`API (what a caller writes):
-

Pipeline steps:
-

Memory cache (key, size, eviction):
-

Disk cache:
-

Threads, dedup, priorities:
-

Lifecycle and cancellation:
-

Memory safety (numbers):
- `,s:`<p>Your team wants its own image loader for a photo-sharing app (the interviewer says "pretend Glide and Coil don't exist"). Lists show hundreds of square thumbnails; tapping one opens it full screen with pinch zoom. It must run on 2 GB RAM devices without running out of memory.</p><p>Describe the public API, the pipeline, both caches, threading, cancellation and how you keep memory bounded. Use numbers.</p>`,
c:['At least one memory estimate with arithmetic','Explain how a recycled cell avoids showing the wrong image'],e:[],
h:['Write the bitmap size of one thumbnail and of one full-screen photo in bytes. What does that say about decoding?','Two cells and the detail screen may want the same URL at different sizes. What goes in the cache key, and how many downloads should happen?','A cell scrolls off screen before its image arrives. What must happen to its request, and how does the library know?'],
ref:`Expected essentials: (1) simple API, e.g. load(url).size(w,h).transform(..).into(target) or a composable; (2) pipeline: memory cache → disk cache → network → decode downsampled to target size off the main thread → transform → memory cache → deliver on main if the target is still bound; (3) memory LRU cache sized in bytes (e.g. 1/8 of the heap or a fixed budget), key = url + size + transformations; trim on onTrimMemory; (4) disk LRU cache with a size budget (e.g. 250 MB) storing original or resized encoded bytes, HTTP cache semantics optional; (5) bounded thread pools (network vs decode), in-flight request dedup per key, priority for visible items; (6) request bound to target/lifecycle, cancelled on rebind/recycle/destroy, tag check before setting the bitmap; (7) numbers: e.g. 300×300×4 ≈ 0.36 MB per thumbnail, full screen 1080×1920×4 ≈ 8.3 MB, a 12 MP photo 48 MB → must downsample; full-screen zoom via region decoding (BitmapRegionDecoder/subsampling) or a larger but bounded decode; optional hardware bitmaps, bitmap reuse. Missing downsampling or cancellation → INCOMPLETE. Memory cache sized by entry count only, or decoding on the main thread → WRONG.`};
FR.lookup=()=>seq([[B('rq','Request','avatar 96px')],[B('mem','Memory LRU','~ns'),B('disk','Disk LRU','~ms')],[B('net','Network','~100s of ms')]],[
 [['rq','mem'],'First look in memory. A hit means the image is drawn in this frame.','Întâi cauți în memorie. Un hit înseamnă că imaginea apare chiar în acest cadru.',{mem:'miss'}],
 [['disk'],'Then disk. A hit costs a file read and a decode, off the main thread.','Apoi pe disc. Un hit costă o citire de fișier și o decodare, în afara main thread-ului.',{disk:'miss'}],
 [['net'],'Only then the network. With an ETag, the server may answer 304 and send no body.','Abia apoi rețeaua. Cu un ETag, serverul poate răspunde 304 fără corp.',{net:'200, 18 KB'}],
 [['disk','mem'],'Write the bytes to disk and the decoded bitmap to memory, for next time.','Scrii octeții pe disc și bitmap-ul decodat în memorie, pentru data viitoare.',{disk:'stored',mem:'stored'},['disk','mem']],
 [['rq','mem'],'Scroll back up: memory hit, no work at all.','Derulezi înapoi în sus: hit în memorie, nicio muncă.',{mem:'hit'},['rq','mem']]]);
FR.imgpipe=()=>seq([[B('rq','Request','url + 300px')],[B('dd','Dedup','in-flight map')],[B('fe','Fetch','network/disk')],[B('dec','Decode','downsample')],[B('tf','Transform','crop, round')],[B('tg','Target','still bound?')]],[
 [['rq'],'A cell asks for a 300×300 thumbnail. Memory and disk both miss.','O celulă cere o miniatură 300×300. Atât memoria, cât și discul ratează.'],
 [['dd'],'Two other cells want the same URL. They attach to the same in-flight request.','Alte două celule vor același URL. Se atașează la aceeași cerere în curs.',{dd:'3 waiters'}],
 [['fe'],'One download, written to the disk cache.','O singură descărcare, scrisă în cache-ul de pe disc.',{fe:'1.2 MB jpeg'}],
 [['dec'],'Decode straight to about 300×300, not 4000×3000: 0.36 MB instead of 48 MB.','Decodezi direct la circa 300×300, nu 4000×3000: 0,36 MB în loc de 48 MB.',{dec:'0.36 MB'}],
 [['tf'],'Apply transformations, then store the final bitmap in the memory cache.','Aplici transformările, apoi salvezi bitmap-ul final în cache-ul din memorie.'],
 [['tg'],'Deliver on the main thread only if each cell is still bound to this request. A recycled cell gets nothing.','Livrezi pe main thread doar dacă fiecare celulă e încă legată de această cerere. O celulă reciclată nu primește nimic.',{tg:'2 of 3 set'},['tg']]]);

/* ---------- Unit 5 ---------- */
L.feedarch={t:'Feed data model and loading',viz:'feedload',cards:`
<p>"Design the Twitter / Instagram / LinkedIn feed" is the most common mobile design prompt. The client side has four parts: the data model, loading and paging, updates, and rendering performance.</p>
<p><b>Separate content from placement.</b> A post can appear in the home feed, a profile and search results. Store posts once in a <code>posts</code> table, and the order of each list in a <code>feed_items</code> table (feed id, position or rank, post id, next cursor). Updating a like count then fixes the post in every list at once.</p>
<p><b>Author data:</b> embed a small author summary (name, avatar URL) in each post so a feed page renders without extra requests, and refresh full profiles separately. That's a deliberate denormalization; say so.</p>
<p><b>Mixed item types:</b> posts, ads, "people you may know" carousels. Model them as a type field plus a payload, mapped to a sealed class in the UI. Unknown types from a newer server are skipped, not crashed on.</p>
<p><b>Ranked vs chronological:</b> a ranked feed is computed on the server. The client can't merge new items into it locally, so refresh replaces the first page. A chronological feed can merge by timestamp. Ask which one it is: it changes the update design.</p>
<p><b>Cold start:</b> show the cached first page immediately from Room, then refresh in the background. Time to first content is the metric users feel, and it shouldn't depend on the network.</p>`,
quiz:[
{q:'The same post appears in the home feed and on a profile. Where is its like count stored?',o:[['Once, in a posts table; the lists reference it by id',1,'One update fixes every list that shows the post.'],['In each feed\'s own copy of the post',0,'Then the two lists disagree after a like.'],['Only in memory, in the ViewModel',0,'It disappears with the process and isn\'t shared between screens.']]},
{q:'The server sends a new item type, "poll", that this app version doesn\'t know. The feed should:',o:[['Skip the item (or show a generic "update the app" card) and render the rest',1,'Tolerant clients survive server-side experiments.'],['Fail the whole page',0,'One unknown item should not blank a feed.'],['Crash so the bug gets reported',0,'Crashing on server data you can\'t control is never acceptable.']]},
{q:'Why does a ranked feed usually replace the first page on refresh instead of merging new items?',o:[['Only the server knows the ranking, so the client can\'t place new items correctly',1,'Merging needs an order the client can compute; ranking scores usually aren\'t sent.'],['Room cannot insert at the top of a table',0,'Tables have no top; position is data.'],['Merging would use too much battery',0,'Battery isn\'t the issue.']]}
]};
L.feedupdates={t:'Fresh content without losing your place',viz:'newpill',cards:`
<p>New content arriving while the user reads is a design problem, not just a data problem. Inserting ten posts above the one the user is reading makes the list jump.</p>
<ul><li><b>"New posts" pill:</b> fetch newer items in the background and show a pill. Only when the user taps it (or is already at the top) insert them and scroll to the top.</li>
<li><b>Stable keys:</b> lists diff by item id (DiffUtil with stable ids, <code>key</code> in <code>LazyColumn</code>). With position-based keys, every insert rebinds and animates the wrong rows.</li>
<li><b>Anchor on refresh:</b> when a refresh replaces data, remember the first visible item id and its offset, and restore that position if the item still exists.</li></ul>
<p><b>In-place updates:</b> like counts, comment counts and edits change single fields. Update the post row; the list re-renders that one item. Optimistic likes write locally first and roll back if the server rejects the request.</p>
<p><b>Deletes and moderation:</b> a post removed on the server disappears from the next page or refresh. If the user is looking at it, replace it with a "post unavailable" placeholder instead of yanking it out mid-read.</p>
<p><b>How often to check:</b> on app foreground, on pull to refresh, and maybe a cheap "anything new?" call every few minutes while the feed is visible. Not a background poll.</p>`,
quiz:[
{q:'Twenty new posts arrive while the user is reading item 15. Best behaviour?',o:[['Show a "New posts" pill; insert them when the user taps it or scrolls to the top',1,'The user keeps their place and decides when to jump.'],['Insert them at the top immediately',0,'The content under the user\'s thumb jumps away.'],['Ignore them until the next app start',0,'The user may wait hours for fresh content.']]},
{q:'Items animate strangely and the wrong rows flash after an insert. Likely cause?',o:[['List keys are positions instead of stable item ids',1,'Diffing needs identity; positions change on every insert.'],['The images are too large',0,'Image size doesn\'t change which row rebinds.'],['The ViewModel is scoped to the activity',0,'Scope doesn\'t affect diffing.']]},
{q:'A like fails on the server after the heart turned red. What should happen?',o:[['Roll back the local change and show a short error',1,'Optimistic updates need a rollback path.'],['Keep it red; the user won\'t notice',0,'Then the app and server disagree until the next refresh.'],['Retry forever in the background',0,'If it was rejected (for example 403 or 404), retrying won\'t help.']]}
]};
L.feedperf={t:'Scrolling performance',cards:`
<p>At 60 Hz a frame has 16.6 ms; at 120 Hz, 8.3 ms. Measure, input, layout and draw all happen in that budget, on the main thread. A feed that drops frames feels broken even if every feature works.</p>
<p><b>Keep the main thread for UI only.</b> JSON parsing, database reads, image decoding and date formatting go to background dispatchers. Map data to ready-to-render UI models before they reach the list.</p>
<p><b>Lists:</b></p>
<ul><li><code>LazyColumn</code>: stable <code>key</code>s, <code>contentType</code> so item compositions are reused across types, immutable and stable item classes so unchanged items skip recomposition, and no heavy work inside item lambdas.</li>
<li><code>RecyclerView</code>: <code>setHasFixedSize</code>, a shared <code>RecycledViewPool</code> for nested horizontal carousels, and <code>DiffUtil</code> computed off the main thread.</li>
<li>Reserve space for images with a known aspect ratio, so layouts don't jump when images arrive.</li></ul>
<p><b>Startup and first scroll:</b> ship <b>Baseline Profiles</b> so the code for app start and the first feed scroll is compiled ahead of time instead of being interpreted or JIT-compiled on the first run.</p>
<p><b>Video:</b> autoplay only the most visible item, keep a small pool of players (often one or two) and reuse them, and preload only the first seconds.</p>
<p><b>Measure, don't guess:</b> JankStats or FrameMetrics in production, Macrobenchmark for startup and scroll in CI, and Perfetto traces to find what blocks a frame.</p>`,
quiz:[
{q:'How long is the frame budget on a 120 Hz display?',o:[['About 8.3 ms',1,'1000 ms / 120 frames.'],['About 16.6 ms',0,'That is 60 Hz.'],['About 33 ms',0,'That is 30 Hz.']]},
{q:'A feed stutters on the first scroll after install but is smooth later. What helps most?',o:[['Baseline Profiles, so that code is compiled ahead of time',1,'First-run jank often comes from interpreted or JIT-compiled code.'],['A bigger disk cache',0,'Caching doesn\'t change code compilation.'],['Removing the ViewModel',0,'The ViewModel is not the cause.']]},
{q:'A feed autoplays videos. How many players do you keep?',o:[['A small pool, reused, playing only the most visible item',1,'Each player holds decoders and buffers; they are expensive.'],['One per video item in the list',0,'Dozens of players will exhaust hardware decoders and memory.'],['None; open a new player for every play',0,'Creating players on the fly adds delay and churn.']]}
]};
L.x5={t:'Checkpoint: design a home feed',check:true,prob:'p5',cards:`
<p>The full classic: a social home feed, client side, from data model to the first frame. Pick your deep dives and say why.</p>`};
P.p5={t:'Design an Instagram-style home feed (client)',lang:'Plain text',fn:`Requirements and numbers:
-

Data model (tables):
-

Loading and paging (cold start, scroll, refresh):
-

New posts and in-place updates:
-

Likes (offline, failures):
-

Images and video:
-

Performance and metrics:
- `,s:`<p>Design the Android client of a ranked home feed with photo and video posts, likes and comment counts. Requirements: cached content on cold start in under a second, smooth scrolling on mid-range devices, likes that work on flaky networks, and new posts that don't make the list jump.</p><p>Cover the data model, paging, updates, likes, media and the metrics you would watch.</p>`,
c:['15–35 lines, no code','Name at least two metrics with a target'],e:[],
h:['Cold start under a second can\'t wait for the network. Where does the first page come from, and how does the network update it?','Ranked feed: can the client merge new posts into the list by itself? What happens on refresh instead, and how does the user keep their place?','Which metrics tell you the feed is fast: one for startup, one for scrolling?'],
ref:`Expected essentials: (1) posts table + feed_items (order/cursor) + remote keys, authors embedded/denormalized; (2) Paging 3 with RemoteMediator, Room as source of truth, cursor pagination, prefetch distance; cold start renders cached page, background refresh; (3) ranked feed: refresh replaces first page in a transaction, "new posts" pill rather than inserting under the user, stable keys, anchor restore; (4) optimistic like with outbox/WorkManager or at least retry with idempotent PUT/DELETE and rollback on rejection; (5) image loading with sized variants, memory/disk cache, cancellation; video: autoplay most visible, small player pool, preload limited, respect Data Saver; (6) performance: off-main-thread mapping, stable/immutable UI models, contentType, aspect-ratio placeholders, Baseline Profiles; metrics such as time to first content (cold start) p50/p90, jank rate / slow frames %, image load time, like failure rate. Missing offline cold start or paging → INCOMPLETE. Network-first cold start with spinner, or offset pagination → WRONG.`};
FR.feedload=()=>seq([[B('ui','Feed screen','LazyColumn')],[B('pg','Pager','Paging 3')],[B('db','Room','posts + feed_items'),B('rm','RemoteMediator','next cursor')],[B('api','API','GET /feed')]],[
 [['ui','pg','db'],'Cold start: the pager reads the cached first page from Room. Content in a few hundred ms, no network.','Cold start: pager-ul citește din Room prima pagină din cache. Conținut în câteva sute de ms, fără rețea.',{ui:'cached page'},['ui']],
 [['rm','api'],'In the background, the mediator refreshes: GET /feed?limit=20.','În fundal, mediatorul face refresh: GET /feed?limit=20.',{rm:'REFRESH'}],
 [['db'],'One transaction replaces the feed\'s first page and its remote keys. Posts are upserted.','O tranzacție înlocuiește prima pagină a feed-ului și cheile remote. Postările se actualizează (upsert).',{db:'tx'}],
 [['ui','pg'],'Room invalidates, the pager reloads, the screen updates. Stable keys keep unchanged rows in place.','Room invalidează, pager-ul reîncarcă, ecranul se actualizează. Cheile stabile țin rândurile neschimbate pe loc.',{},['ui']],
 [['ui','pg','rm','api'],'The user nears the end of local data: the mediator fetches the next page with the stored cursor.','Utilizatorul se apropie de capătul datelor locale: mediatorul aduce pagina următoare cu cursorul salvat.',{rm:'APPEND c_48',api:'after=c_48'}],
 [['db','ui'],'The new page lands in Room and appears below. Offline, scrolling simply stops at the cached end.','Pagina nouă ajunge în Room și apare dedesubt. Offline, derularea se oprește pur și simplu la capătul din cache.',{},['db','ui']]]);
FR.newpill=()=>seq([[B('ui','Feed','reading item 15')],[B('vm','ViewModel','newer: 0')],[B('api','API','GET /feed/newer')]],[
 [['ui'],'The user is reading item 15. Their scroll position matters more than freshness.','Utilizatorul citește elementul 15. Poziția lui contează mai mult decât prospețimea.'],
 [['vm','api'],'A cheap check finds 20 newer posts (on foreground, or every few minutes while visible).','O verificare ieftină găsește 20 de postări noi (la revenirea în prim-plan sau la câteva minute cât e vizibil).',{api:'20 newer',vm:'newer: 20'}],
 [['ui','vm'],'Nothing is inserted. A "New posts" pill appears at the top.','Nu se inserează nimic. Apare un buton „Postări noi” sus.',{ui:'pill: New posts'}],
 [['ui'],'The user taps it: insert the new page and scroll to the top in one smooth move.','Utilizatorul îl apasă: inserezi pagina nouă și derulezi sus într-o singură mișcare lină.',{ui:'top'},['ui']]]);

/* ---------- Unit 6 ---------- */
L.chatmodel={t:'Local-first sending and message states',viz:'msgstates',cards:`
<p>In a good chat app, a message appears in the conversation the instant you tap Send, even in a tunnel. That is local-first sending, and it shapes the whole data model.</p>
<p><b>Message row:</b> <code>clientId</code> (UUID made on the device), <code>serverId</code> and <code>seq</code> (assigned by the server, null until acknowledged), <code>conversationId</code>, <code>senderId</code>, <code>body</code>, <code>status</code>, <code>localCreatedAt</code>, <code>serverTime</code>.</p>
<p><b>States:</b></p>
<ol><li><b>Sending:</b> written to Room and queued. The UI shows a clock icon.</li>
<li><b>Sent:</b> the server acknowledged the clientId and returned serverId and seq. One tick.</li>
<li><b>Delivered:</b> a recipient device stored it. Two ticks.</li>
<li><b>Read:</b> the recipient opened the conversation. Blue ticks.</li>
<li><b>Failed:</b> a permanent rejection (blocked, too large). Show retry and delete.</li></ol>
<p><b>Sending is idempotent:</b> the clientId goes with every attempt, so a retry after a lost acknowledgement doesn't create a second message. The server deduplicates by (sender, clientId).</p>
<p><b>Attachments:</b> upload the media first (resumable, with progress shown on a local placeholder message), get a media id, then send the message that references it. A failed upload never produces a message pointing at nothing.</p>
<p><b>Receipts are events, not edits.</b> "Delivered to 3 of 5" in a group is a separate receipts table keyed by message and member; the bubble shows an aggregate.</p>`,
quiz:[
{q:'The user taps Send in a tunnel. What should they see?',o:[['The message in the conversation at once, with a "sending" clock',1,'Local-first: write to Room, show it, send when possible.'],['A spinner until the server answers',0,'In a tunnel that could be minutes.'],['An error asking them to try later',0,'The app can queue it; the user shouldn\'t have to.']]},
{q:'The server stored a message, but the acknowledgement was lost. The client retries. What prevents a duplicate?',o:[['The same clientId, which the server uses to deduplicate',1,'Client-generated ids make sending idempotent.'],['A short retry delay',0,'Timing doesn\'t prevent duplicates.'],['Sending the retry over FCM',0,'The transport doesn\'t change idempotency.']]},
{q:'A photo message: what is the right order?',o:[['Upload the media, get its id, then send the message that references it',1,'The message is only sent when what it points to exists.'],['Send the message first, upload the photo afterwards',0,'Recipients get a message with a missing photo if the upload fails.'],['Embed the photo bytes in the message',0,'Large payloads in the message path hurt every other message.']]}
]};
L.chatorder={t:'Ordering, gaps and reconnect',viz:'gaps',cards:`
<p>Device clocks disagree, networks reorder packets, and pushes arrive late or not at all. The client still has to show one consistent order on every device.</p>
<p><b>The server orders.</b> It assigns each message a <code>seq</code> that increases by one within a conversation. Clients sort by seq. Local messages that are still sending sit at the bottom, ordered by local time, until their seq arrives.</p>
<p><b>Gap detection:</b> the client stores the last seq it has for each conversation. If it has 102 and receives 105, it knows 103 and 104 are missing and fetches them: <code>GET /conversations/c7/messages?after=102</code>. Until they arrive, show what you have; don't block the UI.</p>
<p><b>Reconnect sync:</b> a user with 200 conversations can't call one endpoint per conversation on every reconnect. Keep a per-user <b>inbox cursor</b> (a global sequence of "something happened" events: new messages, edits, deletes, receipts) and fetch everything after it in one call. Then fill per-conversation gaps lazily when a conversation opens.</p>
<p><b>Deduplicate everywhere.</b> The same message can arrive over the WebSocket, through a push-triggered sync and through the reconnect sync. Upsert by serverId (or clientId for your own messages) and it doesn't matter.</p>
<p><b>Edits and deletes</b> are events with their own sequence number that update the original row; the original keeps its seq and its place.</p>`,
quiz:[
{q:'Two users send messages within the same second. Whose timestamp decides the order?',o:[['Neither; the server-assigned sequence number does',1,'One authority means every device shows the same order.'],['The sender\'s device time',0,'Device clocks are wrong and can be changed.'],['The receiving device\'s time',0,'Then different recipients would see different orders.']]},
{q:'The last seq you have is 102, and the socket delivers 105. What do you do?',o:[['Show 105, and fetch 103 and 104 with an "after=102" request',1,'Detect the gap, fill it, don\'t block.'],['Drop 105 until 103 and 104 arrive',0,'Hiding a message you already have helps nobody.'],['Request a full resync of the conversation',0,'Wasteful; the gap is two messages.']]},
{q:'Why a per-user inbox cursor on reconnect, instead of syncing each conversation?',o:[['One request catches up on all conversations, instead of hundreds',1,'Radio and server cost scale with requests, not with changed data.'],['Conversations cannot be synced individually',0,'They can; it\'s just expensive to do them all.'],['The cursor encrypts the messages',0,'A cursor is a position, not encryption.']]}
]};
L.chatpush={t:'Push, notifications and privacy',cards:`
<p><b>Foreground:</b> a WebSocket delivers messages in real time. <b>Background:</b> an FCM data message wakes the app, which syncs and posts a notification. If the user is already looking at that conversation, no notification; just insert the message.</p>
<p><b>What goes in the push?</b> Either the message itself (fast, but the push provider sees it and you have 4 KB) or just "new message in c7, sync" (private and small, but needs a network round trip before the notification). End-to-end encrypted apps send ciphertext or only an id, and decrypt on the device.</p>
<p><b>Notifications done well:</b></p>
<ul><li><code>MessagingStyle</code> with the sender's name and avatar, one notification per conversation, grouped.</li>
<li><b>Direct reply</b> with <code>RemoteInput</code>. The reply goes through the same local-first outbox as a message typed in the app.</li>
<li><b>Mark as read</b> from the notification, which also sends a read receipt.</li>
<li>Separate notification channels (messages, groups, calls) so users can mute one without the others.</li>
<li>Android 13+ needs the <code>POST_NOTIFICATIONS</code> runtime permission. Ask in context, not on first launch.</li></ul>
<p><b>Battery and Doze:</b> high-priority FCM can wake a device in Doze for a short time, enough to sync and notify. Don't start a long-running service from a push. If the sync needs more than a few seconds, hand it to WorkManager (expedited work).</p>
<p><b>Multi-device:</b> a message read on the laptop should clear the phone notification. That's another event on the inbox cursor ("read up to seq 230"), delivered like any other.</p>`,
quiz:[
{q:'An end-to-end encrypted chat app sends a push for a new message. What can it contain?',o:[['Only an id or the ciphertext; decryption happens on the device',1,'The push provider must not see plaintext.'],['The plaintext message, for speed',0,'That defeats end-to-end encryption.'],['Nothing; E2EE apps cannot use push',0,'They can; they just send opaque payloads.']]},
{q:'A direct reply from the notification should be sent:',o:[['Through the same local-first outbox as messages typed in the app',1,'One send path means the same retry, idempotency and ordering.'],['With a direct HTTP call from the notification receiver, no retry',0,'If the network is down, the reply is lost.'],['By opening the app and pasting the text',0,'That defeats the point of direct reply.']]},
{q:'The user reads a conversation on their laptop. What happens on the phone?',o:[['A "read up to seq N" event syncs and the phone dismisses that notification',1,'Read state is an event that every device applies.'],['Nothing; notifications are per device',0,'Stale notifications on other devices feel broken.'],['The phone asks the laptop directly',0,'Devices talk through the server, not to each other.']]}
]};
L.x6={t:'Checkpoint: design a chat client',check:true,prob:'p6',cards:`
<p>Design the Android client of a WhatsApp-style messenger: sending, receiving, ordering, receipts and notifications.</p>`};
P.p6={t:'Design a messaging client (1:1 and groups)',lang:'Plain text',fn:`Requirements and scope:
-

Local schema:
-

Send path (offline, retries, attachments):
-

Receive path (foreground / background):
-

Ordering, gaps, reconnect:
-

Receipts and multi-device:
-

Notifications:
- `,s:`<p>Design the Android client of a messenger with 1:1 and group chats (up to 256 members), text and photo messages, sent/delivered/read receipts, and notifications. Messages typed offline must be sent automatically later. A user may be logged in on a phone and a laptop at the same time.</p><p>Cover the local schema, the send and receive paths, ordering and gaps, receipts, multi-device and notifications.</p>`,
c:['15–35 lines, no code','Say which component assigns message order and why'],e:[],
h:['A message must show instantly and survive a crash before it is sent. What do you write first, and which id makes resends safe?','Foreground and background need different transports. Which one when the app is open, which when it isn\'t, and what fills the gaps between them?','Read on the laptop: how does the phone find out, and what does it do with its notification?'],
ref:`Expected essentials: (1) Room as source of truth; messages with clientId, serverId, seq, status; conversations with lastSeq; receipts table; attachments table; (2) send: insert as SENDING, outbox/WorkManager (network constraint, backoff), idempotent by clientId; attachments uploaded first (resumable) then message with mediaId; FAILED with retry/delete; (3) receive: WebSocket in foreground; FCM data message in background triggering sync/notification; dedupe by serverId/clientId; (4) server-assigned per-conversation seq, gap detection and fetch after lastSeq, per-user inbox cursor sync on reconnect; (5) receipts as events aggregated for groups; read state syncs across devices and clears notifications; (6) MessagingStyle notifications per conversation, direct reply via the same outbox, channels, POST_NOTIFICATIONS on 13+, no notification for the open conversation; push payload minimal/encrypted. Client-clock ordering or treating FCM as reliable delivery → WRONG. Missing idempotent send or gap handling → INCOMPLETE.`};
FR.msgstates=()=>seq([[B('ui','Bubble','status icon')],[B('db','Room','messages')],[B('ob','Outbox','WorkManager')],[B('srv','Server','assigns seq'),B('rcp','Recipient','device')]],[
 [['ui','db'],'Tap Send: insert the message with a new clientId and status SENDING. It appears at once with a clock.','Apeși Trimite: inserezi mesajul cu un clientId nou și status SENDING. Apare imediat, cu un ceas.',{db:'c-81 SENDING',ui:'🕓'}],
 [['ob','srv'],'The outbox sends it, with the clientId, when there is a network.','Outbox-ul îl trimite, cu clientId-ul, când există rețea.',{ob:'POST c-81'}],
 [['srv','db','ui'],'The server acknowledges with serverId and seq 231. Status SENT: one tick.','Serverul confirmă cu serverId și seq 231. Status SENT: o bifă.',{db:'seq 231 SENT',ui:'✓'}],
 [['rcp','srv','db','ui'],'A recipient device stores it and reports back. DELIVERED: two ticks.','Un dispozitiv destinatar îl salvează și raportează. DELIVERED: două bife.',{ui:'✓✓'}],
 [['rcp','ui'],'The recipient opens the chat. A read event arrives: READ, blue ticks.','Destinatarul deschide conversația. Sosește un eveniment de citire: READ, bife albastre.',{ui:'✓✓ read'},['ui']]]);
FR.gaps=()=>cod(['local lastSeq(c7) = 102','socket   → seq 105  "see you at 8"','          gap: 103, 104 missing','GET /conversations/c7/messages?after=102','         → 103 "running late", 104 "10 min", 105 (dup)','upsert by serverId → 103, 104, 105 stored once','lastSeq(c7) = 105'],[
 [[0],'The client remembers the highest seq it has for each conversation.','Clientul ține minte cel mai mare seq pe care îl are pentru fiecare conversație.'],
 [[1,2],'105 arrives over the socket. 103 and 104 never did: a gap.','105 sosește prin socket. 103 și 104 n-au sosit niciodată: o gaură.'],
 [[3],'Show 105 now, and ask for everything after 102.','Afișezi 105 acum și ceri tot ce urmează după 102.'],
 [[4,5],'The response repeats 105. Upserting by serverId makes duplicates harmless.','Răspunsul repetă 105. Upsert-ul după serverId face duplicatele inofensive.'],
 [{6:'ok'},'lastSeq moves to 105. The conversation is complete and in server order.','lastSeq ajunge la 105. Conversația e completă și în ordinea serverului.']]);

/* ---------- Unit 7 ---------- */
L.bgwork={t:'Choosing the right background API',viz:'bgpick',cards:`
<p>Android limits background work more with almost every release, to protect battery. A design answer that says "a background service runs every minute" fails on any modern device. Pick the API by two questions: <b>does the user know it is happening right now?</b> and <b>must it run at an exact time?</b></p>
<table><thead><tr><th>Need</th><th>API</th></tr></thead><tbody>
<tr><td>Deferrable but guaranteed (sync, upload logs, backups)</td><td>WorkManager with constraints and backoff; survives restarts and reboots</td></tr>
<tr><td>Short and important, start soon (send a message)</td><td>Expedited WorkManager work (quota-limited)</td></tr>
<tr><td>Ongoing and user-visible (music, navigation, a workout)</td><td>Foreground service with the right type and a notification</td></tr>
<tr><td>User-started large transfer (Android 14+)</td><td>User-initiated data transfer job</td></tr>
<tr><td>Exact time (an alarm clock, a calendar reminder)</td><td>AlarmManager exact alarm, which needs a special permission on 12+</td></tr></tbody></table>
<p><b>Foreground services</b> must declare a type (<code>mediaPlayback</code>, <code>location</code>, <code>dataSync</code>, …) on Android 14+, with a matching permission, and in most cases can't be started while the app is in the background (Android 12+). Recent releases also cap how long some types may run. Use them only for work the user would notice stopping.</p>
<p><b>Doze and App Standby Buckets:</b> when the screen is off and the device still, jobs and alarms wait for maintenance windows. Each app sits in a bucket (active, working set, frequent, rare, restricted) based on how recently it was used, and the bucket limits how often its jobs run. Design for "it will run, eventually", and use push when the server needs to wake you.</p>
<p>These rules change per Android version; in an interview, say which version range you're designing for.</p>`,
quiz:[
{q:'Upload crash logs at some point, only on unmetered networks. Which API?',o:[['WorkManager with an unmetered network constraint',1,'Deferrable, guaranteed, and constraint-aware.'],['A foreground service',0,'The user doesn\'t need to see this; a notification would be noise.'],['An exact alarm every hour',0,'Exact timing isn\'t needed and wastes battery.']]},
{q:'A workout app records GPS for an hour with the screen off. Which API?',o:[['A foreground service of type location (or health), with a notification',1,'Ongoing, user-visible work that must not stop.'],['A periodic WorkManager job every 15 minutes',0,'Far too coarse, and jobs can be deferred in Doze.'],['A plain background service',0,'Background services are stopped within minutes on modern Android.']]},
{q:'An app hasn\'t been opened for weeks and its jobs run rarely. Why?',o:[['App Standby Buckets moved it to a lower bucket with tighter limits',1,'Bucket placement follows how recently the user used the app.'],['WorkManager has a bug with old apps',0,'It\'s the system policy, by design.'],['The app lost its network permission',0,'Network access isn\'t revoked for unused apps.']]}
]};
L.location={t:'Location tracking without killing the battery',cards:`
<p>GPS is one of the most expensive sensors on the phone. Location design is about asking for exactly the accuracy and frequency the feature needs.</p>
<p><b>Fused Location Provider:</b> combines GPS, Wi-Fi, cell and sensors. Its knobs are the real design decisions:</p>
<ul><li><b>Priority:</b> high accuracy (GPS, meters) for navigation and workouts; balanced (about city-block, Wi-Fi and cell) for "restaurants near me"; low power or passive for coarse context.</li>
<li><b>Interval</b> and <b>minimum update interval:</b> one fix per second for a run, one per minute for a delivery driver's position on a map.</li>
<li><b>Batching</b> (<code>maxUpdateDelay</code>): the location hardware collects fixes and delivers several at once, so the app processor sleeps in between. Ideal when nobody watches the dot live.</li></ul>
<p><b>Don't track when you don't need to:</b> geofences for "arrived at the store" (the system watches, your app sleeps), and activity recognition to pause tracking when the user is still.</p>
<p><b>Permissions:</b> foreground location (fine or approximate) is one request; background location (<code>ACCESS_BACKGROUND_LOCATION</code>) is a separate one that users grant in Settings, and Google Play reviews it. Continuous tracking that the user started is better done as a foreground service with type <code>location</code>, which needs only foreground permission while it runs.</p>
<p><b>Data:</b> store fixes in Room in small batches, not one write per fix, and upload in batches. 7,200 points for a two-hour run at one per second, around 32 bytes each, is only about 230 KB.</p>`,
quiz:[
{q:'"Show cafés near me" when the screen opens. Which priority?',o:[['Balanced power (about city-block accuracy)',1,'A few hundred metres is plenty, and much cheaper than GPS.'],['High accuracy at one fix per second',0,'Expensive precision nobody needs for this.'],['Background location updates every minute',0,'The feature only needs one location while the screen is open.']]},
{q:'A delivery app logs the courier\'s route; the server only needs it every few minutes. What saves the most battery?',o:[['Batching with maxUpdateDelay, so fixes are delivered in groups',1,'The app processor can sleep between batches.'],['Asking for a fix every second and discarding most of them',0,'You pay for every fix you asked for.'],['Turning on high accuracy to get fewer, better fixes',0,'Accuracy and frequency are separate knobs; this costs more.']]},
{q:'"Notify me when I arrive at the gym." Best design?',o:[['A geofence around the gym',1,'The system monitors it; the app runs only on the transition.'],['Track location continuously and compare distances',0,'Hours of tracking for one event.'],['Poll location every 15 minutes with WorkManager',0,'Late, imprecise, and still wasteful.']]}
]};
L.uploads={t:'Large uploads that survive everything',viz:'resumable',cards:`
<p>A 500 MB video over mobile data will be interrupted: tunnels, network switches, the app being killed, the phone rebooting. Restarting from zero each time means it never finishes.</p>
<p><b>Resumable, chunked uploads:</b></p>
<ol><li>Create an upload session: <code>POST /uploads</code> with size and checksum returns an upload URL. The tus protocol and the cloud storage APIs all work this way.</li>
<li>Send chunks (say 4 to 8 MB). After each one the server knows the confirmed offset.</li>
<li>After any interruption, ask the server for the offset (<code>HEAD</code>) and continue from there. Don't trust your local count; the last chunk may or may not have arrived.</li>
<li>Finish by creating the post that references the upload id, with an idempotency key.</li></ol>
<p><b>Persist the session</b> (file URI, upload URL, size, checksum) in Room, so it survives process death and reboot.</p>
<p><b>Run it in the right place:</b> WorkManager long-running work with <code>setForeground</code> and a progress notification, or on Android 14+ a user-initiated data transfer job. Ask the user whether mobile data is allowed for big files, and add a network constraint to match.</p>
<p><b>Shrink before sending:</b> transcoding a 4K video to 1080p (Media3 Transformer) can cut its size several times over, but costs CPU and battery. Do it while charging, or let the server transcode and upload the original over Wi-Fi. Say which trade-off you pick.</p>
<p><b>Keep a reference to the file:</b> a content URI the user picked may stop being readable later. Take a persistable permission or copy the file into app storage before queuing.</p>`,
quiz:[
{q:'An upload of 300 MB stops at 210 MB when the app is killed. On restart, the client should:',o:[['Ask the server for the confirmed offset and continue from there',1,'Only the server knows what it really stored.'],['Continue from its own counter of bytes sent',0,'The last chunk may not have arrived; the server is the authority.'],['Start again from 0',0,'Large uploads would never finish on flaky networks.']]},
{q:'Where do you keep the upload session (URL, size, file reference)?',o:[['In Room, so it survives process death and reboots',1,'The worker reads it when it runs again.'],['In the ViewModel',0,'Gone with the process.'],['In a static variable in the worker',0,'Also gone with the process.']]},
{q:'The user picked a video with the system picker. Before queuing a background upload you should:',o:[['Take a persistable URI permission or copy the file into app storage',1,'Temporary URI grants can expire before the upload runs.'],['Store only the file name',0,'File names aren\'t paths; scoped storage won\'t resolve them.'],['Upload immediately on the main thread',0,'Large I/O on the main thread causes ANRs.']]}
]};
L.x7={t:'Checkpoint: design a run tracker',check:true,prob:'p7',cards:`
<p>Design a workout tracker that records a two-hour run with the screen off, then uploads it. Battery, process death and permissions all matter here.</p>`};
P.p7={t:'Design a GPS run tracker',lang:'Plain text',fn:`Requirements and numbers:
-

Recording (component, location settings):
-

Storage while recording:
-

Process death, crashes, reboot:
-

Permissions and user experience:
-

Upload after the run:
-

Battery decisions:
- `,s:`<p>Design the Android client of a running app. The user taps Start, puts the phone in a pocket with the screen off, and runs for up to two hours. The app must record an accurate route and pace, show live stats on a notification, keep working on a weak signal, and upload the run afterwards. Battery use must be reasonable.</p><p>Cover the recording component, location settings, storage, crash and process-death handling, permissions, the upload, and your battery trade-offs. Include at least one estimate.</p>`,
c:['15–30 lines, no code','At least one size or battery estimate'],e:[],
h:['Ongoing, user-started, must not stop with the screen off: which Android component, which type, and what must it show?','Recording at 1 Hz for two hours: how many points, how big, and how often do you write them to Room?','The process dies at minute 50. What does the user lose with your design, and what happens to the upload if there is no network when they finish?'],
ref:`Expected essentials: (1) foreground service of type location (or health on 14+) started from the user action, with an ongoing notification showing stats and a stop action; (2) Fused Location Provider high accuracy, interval ~1 s (or 1–5 s), possibly batching when the screen is off; (3) points buffered and written to Room in small batches (e.g. every 10–30 s) so a crash loses at most seconds; estimate e.g. 7200 points × ~32 B ≈ 230 KB; (4) on process death/crash the recorded points are in Room; on restart the app detects an unfinished run and offers resume/save; START_STICKY or similar is optional; (5) permissions: foreground fine location requested in context, POST_NOTIFICATIONS on 13+, no background location needed when using a location FGS started in the foreground; (6) upload via WorkManager with network constraint, backoff, idempotency key (run id), payload compressed; (7) battery: GPS dominates, avoid wakelocks beyond the FGS, activity recognition/auto-pause optional, no live server streaming unless needed. Using WorkManager periodic jobs or a plain background service for recording → WRONG. Missing crash-safe storage or the upload path → INCOMPLETE.`};
FR.bgpick=()=>seq([[B('q1','User sees it now?','')],[B('q2','Exact time?',''),B('q3','Must finish?','')],[B('fgs','Foreground service','typed + notification'),B('alarm','Exact alarm','special permission'),B('wm','WorkManager','constraints + backoff')]],[
 [['q1'],'First question: is the work something the user is aware of right now, like music or a workout?','Prima întrebare: e o muncă de care utilizatorul știe chiar acum, ca muzica sau un antrenament?'],
 [['q1','fgs'],'Yes, and it is ongoing: a foreground service with the right type and a visible notification.','Da, și e continuă: un foreground service cu tipul potrivit și o notificare vizibilă.',{fgs:'music, run'},['fgs']],
 [['q2','alarm'],'No, but it must happen at an exact clock time: an exact alarm. Rare, and gated by permission.','Nu, dar trebuie să se întâmple la o oră exactă: o alarmă exactă. Rar, și condiționat de permisiune.',{alarm:'alarm clock'},['alarm']],
 [['q3','wm'],'No, but it must eventually happen: WorkManager. It waits for constraints and survives reboots.','Nu, dar trebuie să se întâmple până la urmă: WorkManager. Așteaptă constrângerile și supraviețuiește reboot-urilor.',{wm:'sync, logs'},['wm']],
 [['wm'],'Short and urgent, like sending a message? Expedited work, within a quota.','Scurtă și urgentă, ca trimiterea unui mesaj? Work expedited, în limita unei cote.',{wm:'expedited'}]]);
FR.resumable=()=>seq([[B('wk','Upload worker','foreground')],[B('db','Room','session')],[B('srv','Upload server','offset')]],[
 [['wk','srv','db'],'Create a session: size, checksum. Save the upload URL in Room.','Creezi o sesiune: mărime, checksum. Salvezi URL-ul de upload în Room.',{db:'url, 300 MB'}],
 [['wk','srv'],'Send 8 MB chunks. The server confirms each offset.','Trimiți bucăți de 8 MB. Serverul confirmă fiecare offset.',{srv:'offset 208 MB'}],
 [['wk'],'The app is killed mid-chunk at about 210 MB.','Aplicația e oprită în mijlocul unei bucăți, pe la 210 MB.',{wk:'killed'},[],['wk']],
 [['wk','db','srv'],'WorkManager runs the work again. It reads the session and asks the server: what do you have?','WorkManager rulează din nou work-ul. Citește sesiunea și întreabă serverul: ce ai primit?',{srv:'HEAD → 208 MB'}],
 [['wk','srv'],'Continue from 208 MB, not from zero, and not from the local guess of 210.','Continui de la 208 MB, nu de la zero și nici de la estimarea locală de 210.',{srv:'300 MB done'},['srv']],
 [['wk','srv'],'Create the post with the upload id and an idempotency key. Then delete the session row.','Creezi postarea cu id-ul upload-ului și o cheie de idempotență. Apoi ștergi rândul sesiunii.',{},['wk','srv','db']]]);

/* ---------- Unit 8 ---------- */
L.secstore={t:'Secrets, storage and the threat model',cards:`
<p>Start every security discussion with a <b>threat model</b>: who are you defending against? A thief with an unlocked phone, malware on a rooted device, an attacker on café Wi-Fi, someone decompiling your APK. Each needs a different defence, and saying which ones you cover (and which you don't) is the senior answer.</p>
<p><b>Anything in the APK is public.</b> API keys, endpoints and "hidden" flags can be pulled out with standard tools in minutes. Keys that grant real power stay on the server; the app gets short-lived, per-user tokens.</p>
<p><b>App-private storage</b> is already sandboxed from other apps. Encryption on top protects against rooted devices, forensic extraction and backups. For tokens:</p>
<ul><li>Generate an AES key in the <b>Android Keystore</b> (hardware-backed on most devices, StrongBox where available). The key material never leaves secure hardware.</li>
<li>Encrypt the token with AES-GCM and store the ciphertext in DataStore or a file. Libraries such as Tink wrap this. (Jetpack's EncryptedSharedPreferences is deprecated; don't build new designs on it.)</li>
<li>For high-value actions, require user authentication for key use (<code>setUserAuthenticationRequired</code>), so a biometric or PIN prompt unlocks the key.</li></ul>
<p><b>Backups:</b> exclude tokens and keys from Auto Backup and device transfer (<code>dataExtractionRules</code>); a restored token on a new phone is a session you didn't issue.</p>
<p><b>Leaks you cause yourself:</b> tokens and personal data in logs, crash reports, analytics events, screenshots of sensitive screens (<code>FLAG_SECURE</code>), and exported components without permissions.</p>`,
quiz:[
{q:'The app needs a third-party maps API key. Where should powerful keys live?',o:[['On your server; the app uses restricted keys or short-lived tokens',1,'Anything shipped in the APK can be extracted.'],['Obfuscated in the APK with R8',0,'Obfuscation slows attackers down by minutes.'],['In a native library',0,'Native code is also readable with standard tools.']]},
{q:'Why use a Keystore key to encrypt the refresh token instead of storing it in plain app storage?',o:[['The key material stays in secure hardware, so a copied file alone is useless',1,'Protects against rooted devices, forensic extraction and backups.'],['Other apps can read plain app-private files',0,'The sandbox already prevents that.'],['Keystore makes tokens last longer',0,'Storage doesn\'t change token lifetime.']]},
{q:'A user restores their apps onto a new phone. What should happen to the session token?',o:[['It should not be restored; the user signs in again on the new device',1,'Exclude tokens from backup and transfer rules.'],['It should be restored for convenience',0,'Then a session moves to a device the server never authorized.'],['It should be emailed to the user',0,'Never send tokens around.']]}
]};
L.authflow={t:'Sign-in, tokens and refresh',viz:'refresh',cards:`
<p><b>Sign-in:</b> for OAuth/OpenID providers use the <b>authorization code flow with PKCE</b> in a Custom Tab (AppAuth implements it). Never a WebView: the app could read the password, and users can't trust the URL bar. For your own accounts, <b>Credential Manager</b> gives one API for passwords, passkeys and Sign in with Google; passkeys remove passwords altogether.</p>
<p><b>PKCE</b> protects the code exchange: the app makes a random verifier, sends its hash with the request, and proves it has the verifier when it trades the code for tokens. A malicious app that intercepts the redirect gets a code it can't use.</p>
<p><b>Tokens:</b> a short-lived <b>access token</b> (minutes) goes with every request; a long-lived <b>refresh token</b> gets new access tokens and is stored encrypted. Servers can rotate refresh tokens on each use and revoke them on logout or theft.</p>
<p><b>Refresh on 401, exactly once:</b> an OkHttp <code>Authenticator</code> sees the 401, refreshes, and retries the request with the new token. When ten requests fail at the same moment, only <b>one</b> refresh may run; the others wait for its result (a mutex plus "did someone already refresh while I waited?"). Ten parallel refreshes with a rotating refresh token log the user out, because nine of them use a token that is already spent.</p>
<p><b>When refresh fails</b> with an auth error, clear local credentials and send the user to sign-in, keeping unsent local work (the outbox) if it belongs to the same account.</p>`,
quiz:[
{q:'Why sign in through a Custom Tab rather than a WebView?',o:[['The app can\'t read what the user types, and the user sees the real browser and URL',1,'A WebView gives the app full control of the login page.'],['WebViews cannot load login pages',0,'They can; that is exactly the problem.'],['Custom Tabs are faster to draw',0,'Speed isn\'t the reason.']]},
{q:'Ten requests get 401 at the same time and refresh tokens rotate. What must happen?',o:[['One refresh; the other nine wait and reuse the new access token',1,'Parallel refreshes spend the rotating token several times and fail.'],['Ten refreshes in parallel, the fastest wins',0,'Nine of them present a used refresh token and may revoke the session.'],['Fail all ten and show a login screen',0,'A routine token expiry shouldn\'t log the user out.']]},
{q:'What does PKCE protect against?',o:[['Another app intercepting the redirect and exchanging the authorization code',1,'Without the verifier the stolen code is useless.'],['Weak user passwords',0,'PKCE is about the code exchange, not passwords.'],['Expired access tokens',0,'Expiry is handled with refresh tokens.']]}
]};
L.payments={t:'Purchases and entitlements',viz:'billing',cards:`
<p>Digital goods sold in a Play-distributed app go through <b>Google Play Billing</b> (with some regional exceptions); physical goods and services use a payment provider such as Stripe or Google Pay. Either way, the same rule holds: <b>the client never decides that something was paid for</b>. The server does.</p>
<p><b>Play Billing flow:</b></p>
<ol><li>The app launches the billing flow; Play handles payment and returns a <b>purchase token</b>.</li>
<li>The app sends the token to <i>your</i> backend.</li>
<li>The backend verifies it with the Google Play Developer API (product, state, which account), stores it, and grants the <b>entitlement</b>.</li>
<li>The purchase is <b>acknowledged</b> (or consumed, for consumables) within three days, or Google refunds it.</li></ol>
<p><b>Things that go wrong:</b> the app dies after paying but before step 2. So on every start, query existing purchases and send unacknowledged ones to the server. Purchases can be <b>pending</b> (cash payment at a shop), so grant nothing until they complete. Renewals, cancellations and refunds arrive as <b>Real-time developer notifications</b> to your server, not to the app.</p>
<p><b>Entitlements</b> live on the server and are cached on the device for offline use with an expiry, so a subscription unlocks premium on every device the user signs into.</p>
<p><b>Idempotency:</b> the purchase token is a natural key. Verifying the same token twice must grant once. For card payments, the server creates the payment intent with the amount; the client only confirms it, so a modified app can't change the price.</p>`,
quiz:[
{q:'Who grants a premium entitlement after a Play purchase?',o:[['Your backend, after verifying the purchase token with Google Play',1,'Client-only checks are trivial to bypass on a modified app.'],['The app, as soon as the billing flow returns OK',0,'Then a patched app grants premium for free.'],['Google Play, directly inside your app\'s database',0,'Play tells you about purchases; your server decides entitlements.']]},
{q:'The app crashes right after the user pays, before telling the server. How do you recover?',o:[['On every start, query purchases and send unacknowledged ones to the server',1,'The purchase is still on Play\'s side, waiting for you.'],['Ask the user to email support with a receipt',0,'This case is common enough that it must be automatic.'],['Do nothing; Play refunds it automatically',0,'It would be refunded after three days without acknowledgement, which is the problem.']]},
{q:'A user pays at a convenience store, so the purchase is PENDING. The app should:',o:[['Show it as pending and grant nothing until it becomes PURCHASED',1,'The money hasn\'t arrived yet.'],['Grant premium now and revoke later if needed',0,'Revoking things users think they paid for causes support tickets and abuse.'],['Cancel the purchase',0,'Pending is a valid state; just wait for it.']]}
]};
L.x8={t:'Checkpoint: premium subscriptions',check:true,prob:'p8',cards:`
<p>Design a premium subscription end to end: buying it on a phone, unlocking it everywhere, and surviving crashes, renewals and refunds.</p>`};
P.p8={t:'Design a premium subscription flow',lang:'Plain text',fn:`Actors and trust boundaries:
-

Purchase flow (step by step):
-

Server verification and entitlement storage:
-

Crash and pending cases:
-

Other devices and offline:
-

Renewals, cancellations, refunds:
-

Security notes:
- `,s:`<p>A note-taking app adds "Premium" as a monthly subscription sold through Google Play. Premium must unlock on every device the user signs into, keep working offline on a plane, and stop after a cancellation or refund. Expect people to try to unlock it with modified APKs.</p><p>Describe the purchase flow, verification, entitlement storage, failure cases and how state stays correct over time.</p>`,
c:['15–30 lines, no code','Mark where trust changes hands'],e:[],
h:['A modified APK can make any client check return true. Which component must make the decision, and with what evidence from Play?','What happens if the app is killed between "payment OK" and "server knows"? Where is the purchase still recorded?','How does your server learn about renewals and refunds when the app isn\'t even open?'],
ref:`Expected essentials: (1) client launches Play Billing flow, gets purchase token, sends it with the user id to the backend; (2) backend verifies with Google Play Developer API (product, state, obfuscated account id), stores purchase and entitlement keyed by token (idempotent), acknowledges (server- or client-side) within 3 days; (3) recovery: query purchases on app start and send unacknowledged ones; handle PENDING by granting nothing until purchased; (4) entitlement fetched by other devices after sign-in; cached locally with expiry for offline use (signed or at least server-issued), refreshed on start; (5) Real-time developer notifications (Pub/Sub) to the server for renewals, grace period, account hold, cancellation, refunds/voided purchases → update entitlement; clients refresh; (6) security: never trust the client for entitlement; optional Play Integrity; tokens over TLS. Client-only entitlement or no server verification → WRONG. Missing recovery for unacknowledged/pending or missing RTDN → INCOMPLETE.`};
FR.refresh=()=>seq([[B('r1','Request A','401'),B('r2','Request B','401'),B('r3','Request C','401')],[B('mx','Authenticator','mutex')],[B('as','Auth server','rotating refresh')]],[
 [['r1','r2','r3'],'The access token expires. Three requests in flight all get 401.','Access token-ul expiră. Trei cereri în desfășurare primesc toate 401.',{},[],['r1','r2','r3']],
 [['r1','mx','as'],'A takes the lock and refreshes. B and C wait on the same lock.','A ia lock-ul și face refresh. B și C așteaptă la același lock.',{mx:'A holds lock',as:'refresh rt-5'}],
 [['as','mx'],'The server returns a new access token and a new refresh token (rt-6). rt-5 is now spent.','Serverul întoarce un access token nou și un refresh token nou (rt-6). rt-5 e acum consumat.',{as:'at-new, rt-6'}],
 [['r2','r3','mx'],'B and C get the lock, see that the token changed while they waited, and skip their own refresh.','B și C primesc lock-ul, văd că token-ul s-a schimbat cât au așteptat și nu mai fac refresh.',{mx:'already fresh'}],
 [['r1','r2','r3'],'All three retry with the new token. One refresh, no accidental logout.','Toate trei reîncearcă cu token-ul nou. Un singur refresh, nicio delogare accidentală.',{},['r1','r2','r3']]]);
FR.billing=()=>seq([[B('app','App','BillingClient')],[B('play','Google Play','payment')],[B('be','Your backend','verify + grant'),B('gpa','Play Developer API','source of truth')]],[
 [['app','play'],'The app launches the billing flow. Play shows the payment sheet.','Aplicația pornește fluxul de billing. Play afișează ecranul de plată.'],
 [['play','app'],'Payment succeeds. The app receives a purchase token, and nothing is unlocked yet.','Plata reușește. Aplicația primește un purchase token și încă nu se deblochează nimic.',{app:'token'}],
 [['app','be'],'The app sends the token to your backend with the signed-in user.','Aplicația trimite token-ul către backend-ul tău, împreună cu utilizatorul autentificat.',{be:'POST /purchases'}],
 [['be','gpa'],'The backend verifies the token with Google, then stores the entitlement (once per token).','Backend-ul verifică token-ul la Google, apoi salvează entitlement-ul (o dată per token).',{be:'premium until 12 Feb'}],
 [['be','gpa'],'It acknowledges the purchase within three days, or Google refunds it.','Confirmă (acknowledge) achiziția în trei zile, altfel Google o rambursează.',{gpa:'acknowledged'}],
 [['app','be'],'The app refreshes entitlements and unlocks premium. Other devices learn it the same way.','Aplicația reîmprospătează entitlement-urile și deblochează premium. Celelalte dispozitive află la fel.',{app:'premium'},['app','be']]]);

/* ---------- Unit 9 ---------- */
L.modules={t:'Modularization for big teams',viz:'modgraph',cards:`
<p>A 300-engineer app in one Gradle module builds slowly, merges painfully and has no ownership boundaries. Modularization is how big Android teams scale, and senior candidates get asked how they would split an app.</p>
<p><b>A common shape:</b></p>
<ul><li><code>:app</code> wires everything together (DI graph, navigation host). Thin.</li>
<li><code>:feature:*</code>, one per user-facing feature (feed, profile, checkout), owned by one team.</li>
<li><code>:core:*</code> for shared pieces: network, database, design system, analytics.</li></ul>
<p><b>Rules that keep it healthy:</b> features never depend on other features; they talk through navigation routes or small contracts. Dependencies point one way, towards core.</p>
<p><b>api/impl split:</b> a feature publishes a tiny <code>:feature:x:api</code> module (interfaces, routes, models) and hides its <code>:impl</code>. Others depend only on the api. A change inside the impl then recompiles only that module, not everything that uses it, because the api's public signature (its ABI) didn't change. That's where most of the build-time win comes from.</p>
<p><b>Build speed beyond modules:</b> the Gradle build cache (local and remote), the configuration cache, convention plugins instead of copy-pasted build scripts, and non-transitive R classes.</p>
<p><b>Costs:</b> more Gradle configuration, harder navigation between features, and DI wiring across modules. A three-person app doesn't need forty modules. Size the split to the team and the build pain.</p>`,
quiz:[
{q:'The checkout feature needs to open the profile screen. How?',o:[['Through a navigation route or a contract in profile\'s api module',1,'Features stay independent; only the small api is shared.'],['checkout depends on :feature:profile directly',0,'Feature-to-feature dependencies grow into a tangle and kill parallel builds.'],['Copy the profile screen into checkout',0,'Two copies drift apart.']]},
{q:'Why does an api/impl split speed up incremental builds?',o:[['Changes inside an impl don\'t change the api\'s ABI, so dependents don\'t recompile',1,'Gradle only recompiles consumers when the public signature they see changes.'],['Smaller modules use less RAM',0,'Memory isn\'t the main effect.'],['impl modules are skipped in debug builds',0,'They are compiled; they just aren\'t dependencies of other features.']]},
{q:'A 4-person team with a 2-minute clean build asks for 30 modules. Your advice?',o:[['Split only where there is real pain; the overhead may cost more than it saves',1,'Modularization is a scaling tool with real costs.'],['Yes, always modularize maximally',0,'Configuration and navigation overhead grow with every module.'],['Never modularize small apps',0,'A few core modules can still help testing and boundaries.']]}
]};
L.flags={t:'Feature flags and staged rollouts',viz:'rollout',cards:`
<p>A mobile release can't be rolled back: once an APK is on a million phones, a fix takes days to reach them. So mobile teams ship code <b>dark</b> and turn it on separately.</p>
<p><b>Kinds of flags:</b> release toggles (unfinished feature, off), experiments (A/B, assigned per user), ops kill switches (turn off a broken payment provider now), and permission flags (beta users only). Each kind has a different lifetime; release toggles should be deleted once a feature is fully launched.</p>
<p><b>How flags work on a device:</b> defaults compiled into the app, values fetched from the server (Firebase Remote Config or your own), cached on disk, and applied at a <b>safe point</b>, usually the next app start or screen entry. A screen that changes behaviour mid-flow because a flag arrived is a bug factory.</p>
<p><b>Two layers of rollout:</b></p>
<ul><li><b>Play staged rollout:</b> the new binary goes to 1%, 5%, 20%, 50%, 100% of users. You can halt it, but not undo it for those who already updated.</li>
<li><b>Server-side flag rollout:</b> the feature goes to 1%, 10%, 50% of users on any app version that contains it, and can be turned off in minutes.</li></ul>
<p><b>Experiments:</b> assignment must be stable per user (hash of user id and experiment name), exposure is logged when the user actually sees the variant, and the success metric is chosen before launch.</p>
<p><b>Test the off path.</b> A kill switch that crashes the app when you flip it is worse than none.</p>`,
quiz:[
{q:'A new payment provider starts failing an hour after full release. Fastest safe fix?',o:[['Flip the kill switch flag back to the old provider',1,'Server-side flags change behaviour in minutes, without a new build.'],['Halt the Play staged rollout',0,'Users who already updated keep the broken code.'],['Ship a hotfix release',0,'It takes days to reach most users.']]},
{q:'Why apply new flag values at a safe point (like the next start) rather than immediately?',o:[['So a screen doesn\'t change behaviour in the middle of a user\'s flow',1,'Half-old, half-new flows create bugs no one tested.'],['Because flags can only be read at startup',0,'They can be read any time; the timing is a design choice.'],['To save battery',0,'Not the reason.']]},
{q:'How should A/B assignment be done?',o:[['Deterministically from the user id and experiment name, so it stays stable',1,'Users must see the same variant on every launch and device.'],['Randomly on each app start',0,'Users flip between variants and the data is useless.'],['By device model',0,'That confounds the result with device performance.']]}
]};
L.observe={t:'Observability and release health',cards:`
<p>You can't attach a debugger to a million phones. Design what the app reports, so problems show up in a dashboard before they show up in reviews.</p>
<p><b>Stability:</b> crashes (Crashlytics, Sentry) and ANRs (input not handled for 5 seconds). Google Play's <b>Android vitals</b> sets "bad behaviour" thresholds of about 1.09% user-perceived crash rate and 0.47% user-perceived ANR rate; staying above them hurts your visibility on Play.</p>
<p><b>Performance:</b> cold start time to initial display (TTID) and to full display (TTFD, which you report with <code>reportFullyDrawn</code>), slow and frozen frames, and screen load times. Track p50 and p90, per device class.</p>
<p><b>Network:</b> latency and error rate per endpoint and per app version, payload sizes, retry counts. A new version that triples retries is a regression even if nothing crashes.</p>
<p><b>Business:</b> funnel steps (opened checkout, paid). Technical metrics that look fine while conversion drops still mean something is broken.</p>
<p><b>Logging with care:</b> no tokens, no personal data, sampling for high-volume events, and a kill switch for noisy logs. Logs and analytics are data you are legally responsible for.</p>
<p><b>Close the loop:</b> during a staged rollout, compare the new version with the old one on crash rate, ANR rate, startup and a key business metric, and halt automatically when a threshold is crossed. That is what makes "ship to 1%" meaningful.</p>`,
quiz:[
{q:'Version 8.2 has the same crash rate as 8.1, but checkout conversion fell 6%. What does that suggest?',o:[['A functional regression that stability metrics don\'t catch',1,'Business metrics catch broken flows that don\'t crash.'],['Nothing; crashes are the only release-health signal',0,'Plenty of bugs never crash.'],['A Play Store ranking change',0,'Possible, but it wouldn\'t show up only in 8.2.']]},
{q:'Which event should you NOT send to analytics?',o:[['The user\'s access token, for debugging auth issues',1,'Secrets and personal data don\'t belong in logs or analytics.'],['Screen load time in milliseconds',0,'That is a useful, anonymous metric.'],['Checkout step reached',0,'A normal funnel event.']]},
{q:'What makes a 1% staged rollout useful rather than ceremonial?',o:[['Comparing its metrics against the previous version and halting on a threshold',1,'A rollout without comparison only delays the outage.'],['Waiting exactly 24 hours before each step',0,'Time without measurement proves nothing.'],['Picking the 1% from internal employees only',0,'That isn\'t representative of real devices and networks.']]}
]};
L.x9={t:'Checkpoint: ship a risky rewrite',check:true,prob:'p9',cards:`
<p>Plan how a rewritten checkout reaches ten million users without an outage: code structure, flags, rollout steps and the metrics that gate each step.</p>`};
P.p9={t:'Plan the launch of a rewritten checkout',lang:'Plain text',fn:`Code and module structure:
-

Flags (which ones, defaults, safe point):
-

Rollout steps and gates:
-

Metrics and thresholds:
-

Kill switch and rollback plan:
-

Clean-up after launch:
- `,s:`<p>Your team rewrote the checkout flow (new UI and a new payments client). The app has 10 million monthly users, releases every two weeks, and checkout brings in most of the revenue. Leadership wants it live within a month, with no risk of a revenue outage.</p><p>Plan the structure, flags, rollout, metrics and rollback. Be concrete about percentages and thresholds.</p>`,
c:['10–30 lines, no code','Name the metric that would stop the rollout'],e:[],
h:['A binary on a phone can\'t be rolled back. What lets you switch users back to the old checkout in minutes?','Two layers of rollout exist. Which one controls who gets the new binary, and which controls who sees the new checkout?','Crash rate alone can look fine while money is lost. Which business metric gates each step, compared against what?'],
ref:`Expected essentials: (1) new checkout in its own module(s) behind an interface, old flow kept in the binary until launch completes; (2) a server-side flag selecting old vs new checkout, default old, evaluated at checkout entry (not mid-flow), stable per user; ideally a separate kill switch for the new payments client; (3) Play staged rollout of the binary (e.g. 1→5→20→50→100%) with the feature off, then flag rollout to internal → 1% → 5% → 25% → 50% → 100%, with hold times; (4) gates comparing new vs old cohort: checkout conversion / payment success rate (primary), crash and ANR rate (Android vitals thresholds), payment error rate per provider, latency; explicit thresholds (e.g. conversion drop >1–2% or payment errors up → halt); (5) rollback = flip flag to old flow; test the off path; alerts; (6) remove old code and flag after full rollout and a stable period. Relying only on Play staged rollout or a hotfix as rollback → WRONG. No business metric gate → INCOMPLETE.`};
FR.modgraph=()=>seq([[B('app',':app','wiring')],[B('fa',':feature:feed','impl'),B('fb',':feature:profile','impl'),B('fapi',':feature:profile:api','routes, models')],[B('net',':core:network',''),B('db',':core:database',''),B('ds',':core:designsystem','')]],[
 [['app','fa','fb'],'The app module only wires features together: DI graph and navigation host.','Modulul app doar leagă feature-urile: graful DI și gazda de navigare.'],
 [['fa','fapi'],'Feed needs to open a profile. It depends on profile\'s small api module, never on the impl.','Feed trebuie să deschidă un profil. Depinde de modulul api mic al lui profile, niciodată de impl.',{fapi:'ProfileRoute'}],
 [['fa','fb','net','db','ds'],'Both features depend on core modules. Arrows point one way: towards core.','Ambele feature-uri depind de modulele core. Săgețile merg într-o singură direcție: spre core.'],
 [['fb'],'A developer changes code inside profile\'s impl.','Un dezvoltator schimbă cod în impl-ul lui profile.',{fb:'edited'}],
 [['fb'],'The api\'s signature didn\'t change, so only profile recompiles. Feed and app are up to date.','Semnătura api-ului nu s-a schimbat, deci doar profile se recompilează. Feed și app sunt deja la zi.',{fb:'recompile'},['fa','fapi','app']]]);
FR.rollout=()=>cod(['week 1  Play rollout 8.4: 1% → 20% → 100%   (new checkout OFF)','week 2  flag checkout_v2: employees','week 2  flag: 1%    compare vs control','        payment success  99.1% vs 99.2%   ok','week 3  flag: 10% → 50%','        payment errors   +3.5x on provider B   HALT','        flag → 0%, fix ships in 8.5','week 4  flag: 50% → 100%','week 6  delete old checkout + flag'],[
 [[0],'First the binary: it reaches users with the new checkout switched off. A bad binary shows up as crashes, not lost payments.','Întâi binarul: ajunge la utilizatori cu noul checkout oprit. Un binar prost se vede în crash-uri, nu în plăți pierdute.'],
 [[1,2],'Then the flag: employees, then 1% of users, compared with the 99% who still use the old flow.','Apoi flag-ul: angajații, apoi 1% dintre utilizatori, comparat cu cei 99% care folosesc încă fluxul vechi.'],
 [{3:'ok'},'The primary metric holds within noise. Move on.','Metrica principală se menține în limita zgomotului. Mergi mai departe.'],
 [{4:'act',5:'bad'},'At 50%, one provider\'s error rate jumps. The gate trips.','La 50%, rata de erori a unui furnizor sare. Pragul se declanșează.'],
 [[6],'Rollback is a flag flip, done in minutes. The fix rides the next release.','Rollback-ul e o schimbare de flag, făcută în câteva minute. Fix-ul vine cu următorul release.'],
 [{7:'act',8:'ok'},'Finish the rollout, then delete the old code and the flag so they don\'t rot.','Termini rollout-ul, apoi ștergi codul vechi și flag-ul, ca să nu putrezească.']]);

/* ---------- Unit 10 ---------- */
L.syssvc={t:'Anatomy of a system service',viz:'svcstack',cards:`
<p>Platform design rounds ask things like "design a service that lets apps read battery health" or "add a fleet diagnostics API". The answer has the same layers almost every time:</p>
<ol><li><b>Manager</b> (in the client's process): the public or <code>@SystemApi</code> class that apps get from <code>getSystemService</code>. It hides Binder, converts <code>RemoteException</code>, caches cheap values, and multiplexes listeners.</li>
<li><b>AIDL interface:</b> the contract between processes.</li>
<li><b>Service</b> (in system_server or its own process): owns the state, checks permissions, talks to the HAL.</li>
<li><b>HAL</b> (in a vendor process): the hardware-specific part, behind a stable AIDL interface.</li></ol>
<p><b>Where should the service run?</b> Inside system_server it is cheap to add and close to other services, but it shares their fate: if it crashes or deadlocks, the framework restarts. A separate process gets its own SELinux domain and crash isolation, and costs memory and startup time. Automotive and vendor features often choose their own process.</p>
<p><b>Security happens in the service, never in the manager.</b> The manager is in the attacker's process. The service checks <code>Binder.getCallingUid()</code>, enforces permissions (<code>enforceCallingOrSelfPermission</code>), and never trusts a package name passed as an argument without checking it belongs to the calling uid. When the service then calls other services on its own behalf, it wraps that in <code>clearCallingIdentity</code> / <code>restoreCallingIdentity</code>.</p>
<p><b>Keep the surface small.</b> Every method you expose has to be kept, secured and tested across releases. Prefer one well-shaped method to five narrow ones.</p>`,
quiz:[
{q:'Where must the permission check for a sensitive method happen?',o:[['In the service, using the Binder calling uid',1,'Code in the client process, including the manager, can be bypassed.'],['In the manager, before the Binder call',0,'An app can call the Binder interface directly, skipping the manager.'],['In both, but the manager check is enough',0,'Only the service-side check is a security boundary.']]},
{q:'A method takes a packageName argument to attribute usage. What must the service do?',o:[['Verify that the package belongs to the calling uid',1,'Otherwise any app can impersonate another.'],['Trust it; apps pass their own name',0,'Malicious apps pass someone else\'s.'],['Ignore it and log the pid',0,'Pids are reused; the uid is the identity to check against.']]},
{q:'Why might an automotive vendor service run in its own process instead of system_server?',o:[['Crash isolation and its own SELinux domain',1,'A bug there shouldn\'t restart the whole framework.'],['system_server cannot host Binder services',0,'It hosts most of them.'],['Separate processes have faster Binder calls',0,'Binder costs about the same either way.']]}
]};
L.binderdesign={t:'Binder threading, callbacks and death',viz:'callbacks',cards:`
<p>Most platform bugs that end up in ANR traces come from Binder design mistakes. Interviewers probe these on purpose.</p>
<p><b>Incoming calls run on binder threads.</b> Each process has a small pool (system_server has more threads than an app, but still a fixed number). A service method that blocks for seconds holds one thread; enough of them and every other caller of that process waits. Do slow work on your own handler or executor, and return quickly or use a callback.</p>
<p><b>Services are concurrent.</b> Two apps can call the same method at the same time on different binder threads. Guard state with locks, and never call out (to another service, to a HAL, to a client) while holding one: that is how lock inversions and system-wide deadlocks happen.</p>
<p><b>Callbacks to clients:</b></p>
<ul><li>Keep them in a <code>RemoteCallbackList</code>: it removes dead clients automatically and gives a safe way to broadcast.</li>
<li>Make callback interfaces <code>oneway</code>. A synchronous callback lets a slow or malicious app block your service thread.</li>
<li>Use <code>linkToDeath</code> to release resources a client held (sessions, registrations) when its process dies.</li></ul>
<p><b>oneway</b> calls return immediately and are delivered in order for the same binder object, but you get no result and no exception back.</p>
<p><b>Size limit:</b> all in-flight transactions of a process share a buffer of about 1 MB. Large payloads (images, logs, snapshots) go through <code>SharedMemory</code> or a <code>ParcelFileDescriptor</code>, not a Parcel.</p>
<p><b>Clients</b> must handle <code>DeadObjectException</code> and reconnect when the service restarts; the manager is the natural place for that.</p>`,
quiz:[
{q:'Your service notifies 40 registered apps of a state change. How should the callback interface be declared?',o:[['oneway, called through a RemoteCallbackList',1,'No client can block the service, and dead clients are cleaned up.'],['Synchronous, so the service knows each app received it',0,'One stuck app then blocks the broadcast thread for everyone.'],['As a broadcast Intent instead of Binder',0,'Possible, but slower, harder to secure, and loses the typed contract.']]},
{q:'A service method reads a 5 MB diagnostic snapshot. How should it return the data?',o:[['Through SharedMemory or a ParcelFileDescriptor',1,'The Binder transaction buffer is about 1 MB per process, shared by all calls.'],['As a byte array in the reply Parcel',0,'It fails with TransactionTooLargeException.'],['Split into 5 calls of 1 MB each',0,'Still at the edge of the shared buffer, and needless chatter.']]},
{q:'While holding its state lock, a service calls a client callback synchronously. The risk?',o:[['The client can block the service, and lock ordering can deadlock the system',1,'Never call out of your process while holding a lock.'],['The callback arrives in the wrong order',0,'Ordering isn\'t the main danger here.'],['There is no risk if the client is a system app',0,'System apps hang and crash too.']]}
]};
L.stableaidl={t:'Stable AIDL and versioned interfaces',cards:`
<p>When two sides of an interface ship separately (a framework and a vendor HAL, a Mainline module and the platform, an app and a service), the interface needs rules about what may change. That is <b>stable AIDL</b>.</p>
<pre>aidl_interface {
    name: "vendor.acme.diag",
    stability: "vintf",
    srcs: ["vendor/acme/diag/*.aidl"],
    backend: { ndk: { enabled: true }, java: { enabled: true } },
    versions_with_info: [
        { version: "1", imports: [] },
    ],
    frozen: true,
}</pre>
<p><b>Frozen versions:</b> each released version is snapshotted under <code>aidl_api/</code>. The build fails if a frozen version changes. New work goes into the next, unfrozen version.</p>
<p><b>Allowed changes</b> are additive only: new methods at the end, new fields at the end of parcelables (with defaults), new enum values. <b>Not allowed:</b> removing or reordering methods or fields, changing types, changing a method's meaning.</p>
<p><b>Mixed versions at runtime:</b> a v2 client can talk to a v1 server. It calls <code>getInterfaceVersion()</code> first and doesn't call methods the server doesn't have (a v1 server answers <code>UNKNOWN_TRANSACTION</code>). A v1 client talking to a v2 server never sees the new fields.</p>
<p><b>Backends:</b> Java, NDK, C++ and Rust. Interfaces used across the system/vendor boundary use the NDK (or Rust) backend, because the libbinder C++ ABI is not stable for vendors. HAL versions are declared in VINTF manifests and checked against compatibility matrices.</p>
<p><b>Design for evolution from day one:</b> parcelables instead of long argument lists, so you can add fields; an options parcelable for future flags.</p>`,
quiz:[
{q:'Version 1 of an interface is frozen. Which change is allowed in version 2?',o:[['Add a new method at the end',1,'Additive changes keep old clients and servers working.'],['Rename an existing method',0,'Existing callers would break.'],['Change an int parameter to long',0,'Type changes break the wire format.']]},
{q:'A v2 client wants to call a method that only exists in v2. The server might be v1. What does the client do?',o:[['Check getInterfaceVersion() and skip or fall back when it\'s 1',1,'A v1 server would answer UNKNOWN_TRANSACTION.'],['Call it and catch any crash',0,'Relying on errors for feature detection is fragile.'],['Require every device to update the server first',0,'Vendor and system images update on different schedules.']]},
{q:'Why prefer a parcelable argument over five separate parameters?',o:[['You can add fields later without changing the method signature',1,'Parcelables grow additively; signatures can\'t.'],['Parcelables are always faster',0,'Speed isn\'t the point.'],['AIDL limits methods to one parameter',0,'There is no such limit.']]}
]};
L.x10={t:'Checkpoint: design a system service',check:true,prob:'p10',cards:`
<p>A platform design round: design a new system service and its API, from the manager down to the HAL, including security, threading and versioning.</p>`};
P.p10={t:'Design a vehicle diagnostics system service',lang:'Plain text',fn:`Process and components:
-

Public / system API (manager methods):
-

AIDL interfaces (methods, oneway?, parcelables):
-

Permissions and caller checks:
-

Threading and large data:
-

Client death and service restart:
-

Versioning:
- `,s:`<p>On an Android Automotive build, add a <b>diagnostics service</b>. A vendor HAL reports diagnostic trouble codes (DTCs) as they occur. Privileged OEM apps can register to receive DTC events, and a dealer app can request a full snapshot (up to 8 MB of freeze-frame data). Third-party apps must have no access. The vendor HAL and the service will be updated on different schedules.</p><p>Design the process layout, the API, the AIDL interfaces, permissions, threading, large-data handling, failure handling and versioning.</p>`,
c:['15–35 lines; AIDL signatures welcome','Say where every security check runs'],e:[],
h:['Which side of the Binder boundary can you trust? Where does the permission check go, and what identity does it use?','Forty apps register listeners. What kind of callback keeps a slow app from blocking the service, and what removes dead apps?','8 MB does not fit through a Binder transaction. What crosses instead? And the HAL ships separately: what keeps old and new versions working together?'],
ref:`Expected essentials: (1) layers: DiagnosticsManager (@SystemApi) in client → AIDL → DiagnosticsService (system_server or a dedicated process, with reason) → vendor HAL via stable AIDL (NDK backend, @VintfStability); (2) API: registerListener/unregisterListener, getActiveDtcs, requestSnapshot(options) returning a ParcelFileDescriptor/SharedMemory or async callback; (3) callbacks oneway, stored in RemoteCallbackList; linkToDeath or RemoteCallbackList cleanup; manager multiplexes listeners per process; (4) signature|privileged permissions (separate for events vs snapshot), enforced in the service via calling uid; no checks trusted in the manager; SELinux for the service and HAL; (5) work off binder threads (handler/executor), no outbound calls while holding locks; snapshot data via SharedMemory/PFD due to ~1 MB transaction buffer; (6) clients handle DeadObjectException/reconnect; service re-registers with HAL after HAL death (linkToDeath on HAL); (7) frozen versioned AIDL for the HAL (VINTF manifest/compat matrix), additive changes, getInterfaceVersion checks; parcelables for extensibility. Permission check only in the manager, synchronous callbacks, or 8 MB through a Parcel → WRONG. Missing death handling or versioning → INCOMPLETE.`};
FR.svcstack=()=>seq([[B('app','OEM app','uid 10123')],[B('mgr','DiagManager','client process')],[B('svc','DiagService','own process'),B('perm','Permission check','calling uid')],[B('hal','Diag HAL','vendor, AIDL')]],[
 [['app','mgr'],'The app calls a method on the manager. That code runs in the app\'s own process.','Aplicația apelează o metodă din manager. Codul acela rulează în procesul aplicației.',{mgr:'getActiveDtcs()'}],
 [['mgr','svc'],'The manager makes a Binder call. The kernel attaches the real calling uid.','Manager-ul face un apel Binder. Kernelul atașează uid-ul real al apelantului.',{svc:'binder thread'}],
 [['perm'],'The service checks the permission for that uid. This is the only check that counts.','Serviciul verifică permisiunea pentru acel uid. E singura verificare care contează.',{perm:'granted'},['perm']],
 [['svc','hal'],'It calls the HAL under its own identity (clearCallingIdentity), with no lock held.','Apelează HAL-ul cu propria identitate (clearCallingIdentity), fără niciun lock ținut.',{hal:'read DTCs'}],
 [['svc','mgr','app'],'The result flows back. The manager turns errors into exceptions the app understands.','Rezultatul se întoarce. Manager-ul transformă erorile în excepții pe care aplicația le înțelege.',{app:'3 DTCs'},['app']]]);
FR.callbacks=()=>seq([[B('svc','Service','event thread')],[B('rcl','RemoteCallbackList','40 listeners')],[B('a1','App A','fast'),B('a2','App B','stuck'),B('a3','App C','dead')]],[
 [['svc'],'The HAL reports a new DTC. The service broadcasts it from its own thread, not a binder thread.','HAL-ul raportează un DTC nou. Serviciul îl difuzează din propriul thread, nu dintr-un binder thread.',{svc:'P0420'}],
 [['rcl'],'beginBroadcast() gives a snapshot of live listeners. Dead ones were already removed.','beginBroadcast() dă o copie a ascultătorilor vii. Cei morți au fost deja eliminați.',{rcl:'39 alive'}],
 [['a1','a2'],'Callbacks are oneway: each call is queued and returns at once, so stuck App B can\'t hold the service.','Callback-urile sunt oneway: fiecare apel intră în coadă și revine imediat, deci App B blocată nu poate ține serviciul.',{a2:'queued'}],
 [['a3','rcl'],'App C\'s process died earlier. Its death notification removed it from the list automatically.','Procesul aplicației App C a murit mai devreme. Notificarea de deces l-a scos automat din listă.',{a3:'removed'},[],['a3']],
 [['svc','rcl'],'finishBroadcast(). The service thread is free after microseconds, whatever the apps do.','finishBroadcast(). Thread-ul serviciului e liber după microsecunde, orice ar face aplicațiile.',{},['svc','a1']]]);

/* ---------- Unit 11 ---------- */
L.hal={t:'HAL design and Treble',viz:'treble',cards:`
<p><b>Project Treble</b> split Android into a framework (the system partition) and a vendor implementation (the vendor partition), with stable interfaces between them. That lets the framework update without rebuilding vendor code. Every HAL design sits on that boundary.</p>
<p><b>Modern HALs are AIDL.</b> HIDL is deprecated; new HALs use stable AIDL with the NDK or Rust backend. A HAL runs as its own process, registers with <code>servicemanager</code> under a name like <code>vendor.acme.airq.IAirQuality/default</code>, and is declared in the device's <b>VINTF manifest</b>. The framework's <b>compatibility matrix</b> says which HAL versions it accepts, and the build checks the two match.</p>
<p><b>Keep HALs thin.</b> A HAL exposes what the hardware can do: read a value, set a mode, report an event. <b>Policy</b> (who may read it, how often, what to do when the value is bad) belongs in the framework service above it. A thick HAL with policy inside has to be rewritten for every product and can't be updated with the framework.</p>
<p><b>Event models:</b> on-change values (a door opened), continuous values with a sample rate (speed, air quality), and static values (VIN). The Vehicle HAL encodes exactly this with property change modes and per-area configs; a new HAL can follow the same shape: <code>getConfigs()</code>, <code>get()</code>, <code>subscribe(rate)</code>, and a oneway callback.</p>
<p><b>Errors and lifecycle:</b> return <code>ServiceSpecificException</code> codes the framework can act on (not available yet, try again, invalid argument). The framework links to the HAL's death and re-subscribes when it restarts.</p>
<p><b>Test the contract:</b> VTS tests run against the HAL interface on real devices, so any vendor implementation is checked the same way.</p>`,
quiz:[
{q:'Where should "only sample the sensor at 1 Hz unless a privileged app asks for 10 Hz" live?',o:[['In the framework service above the HAL',1,'Policy belongs in the framework; the HAL just exposes the supported rates.'],['In the HAL implementation',0,'Then every vendor re-implements policy, and framework updates can\'t change it.'],['In each app',0,'Apps can\'t be trusted to enforce limits on each other.']]},
{q:'Why must a new vendor HAL use stable AIDL with the NDK (or Rust) backend?',o:[['The interface crosses the system/vendor boundary, which needs a stable, versioned ABI',1,'That is Treble\'s contract.'],['Because the Java backend is too slow',0,'Speed isn\'t the reason; vendor processes don\'t run Java.'],['Because HIDL is faster',0,'HIDL is deprecated for new HALs.']]},
{q:'The HAL process crashes and restarts. What must the framework service do?',o:[['Detect the death (linkToDeath), reconnect and re-subscribe',1,'Subscriptions lived in the dead process.'],['Nothing; Binder restores subscriptions',0,'Binder doesn\'t replay state.'],['Reboot the device',0,'A HAL restart shouldn\'t take the car down.']]}
]};
L.boot={t:'Boot sequence and boot time',viz:'bootseq',cards:`
<p>Platform designs often have a timing requirement: "available within 2 seconds of ignition", "before the home screen". You need to know where your code can start.</p>
<p><b>The sequence:</b> bootloader, kernel, then <b>init</b>. First-stage init mounts partitions and loads SELinux policy; second-stage init reads <code>.rc</code> files and starts native services by class (<code>early_hal</code>, <code>hal</code>, <code>core</code>, <code>main</code>…). <code>servicemanager</code> comes up early, HALs register with it, then <b>zygote</b> starts and forks <b>system_server</b>, which starts Java services in <b>boot phases</b> (system services ready, third-party apps can start, boot completed). Only then do the launcher and apps run.</p>
<pre>service airq-hal /vendor/bin/hw/vendor.acme.airq-service
    class early_hal
    user system
    group system
    interface aidl vendor.acme.airq.IAirQuality/default</pre>
<p><b>Rule of thumb:</b> the earlier something must work, the lower in the stack it lives. A rear-view camera that must show within seconds can't wait for system_server or an app; Android Automotive's EVS stack exists for that reason, as native services started early by init.</p>
<p><b>Making boot faster:</b> measure first (a Perfetto boot trace, bootchart). Then start in parallel, start lazily (declare a service <code>disabled</code> and start it on demand, or use lazy AIDL HALs), never block in init on a property that comes late, preload less in zygote, and make sure apps on the boot path are compiled ahead of time.</p>
<p><b>Don't make everyone wait for you.</b> A service that does slow work in <code>onStart</code> delays every service after it. Register quickly, do the slow work on a background thread, and report readiness.</p>`,
quiz:[
{q:'A warning chime must be possible within 2 seconds of power-on. Where should its service start?',o:[['As an early native service started by init (an early class)',1,'system_server and apps start far later in boot.'],['In system_server\'s boot-completed phase',0,'Boot completed comes long after 2 seconds.'],['In an app that starts on BOOT_COMPLETED',0,'That is the latest point of all.']]},
{q:'A rarely used diagnostic HAL slows down boot. A clean fix?',o:[['Make it lazy: started on demand when a client first asks for it',1,'It costs nothing at boot and still works when needed.'],['Move it into system_server',0,'That makes system_server heavier and couples their fates.'],['Remove it from the VINTF manifest',0,'Then the framework can\'t find it at all.']]},
{q:'Your system service downloads a config in onStart(), taking 3 s. The problem?',o:[['Services after it in that boot phase wait, so boot slows for everyone',1,'Do slow work asynchronously and report readiness.'],['None; system services can take as long as they need',0,'Boot is a shared, serial budget.'],['The download will fail because there is no network at boot',0,'Possible, but the boot delay is the design flaw either way.']]}
]};
L.sysperf={t:'Platform performance: traces, Binder and memory',cards:`
<p>Platform performance work starts with a <b>system trace</b>. Perfetto records scheduling, CPU frequency, Binder transactions, lock contention, memory counters and your own trace sections on one timeline, across all processes. It's the answer to "how would you find out why X is slow?".</p>
<p><b>What to look for:</b></p>
<ul><li><b>Binder:</b> a client thread blocked in a transaction, with the reply arriving late. Follow the arrow into the server and see what its binder thread was doing. Chatty APIs (fifty small calls per frame) should become one batched call.</li>
<li><b>Lock contention:</b> "monitor contention" slices in system_server show who held a lock and for how long. Long critical sections in shared services slow every app that calls them.</li>
<li><b>Scheduling:</b> runnable but not running means CPU starvation or the wrong priority; cpusets and uclamp give foreground work the big cores.</li>
<li><b>Thread pool exhaustion:</b> all binder threads of a service busy, new calls queued.</li></ul>
<p><b>Memory:</b> every persistent service is memory taken from apps on every device, forever. On low-RAM devices the low memory killer daemon (<b>lmkd</b>) uses memory pressure (PSI) and <code>oom_score_adj</code> to kill background apps first. A bloated system service means more app restarts. Measure with <code>dumpsys meminfo</code> and keep caches bounded.</p>
<p><b>Battery:</b> wakelocks, frequent alarms and polling HALs keep the system out of deep sleep. Prefer event-driven designs (interrupts, on-change callbacks) and batching.</p>
<p><b>Set budgets in the design:</b> "this API answers in under 5 ms at p99", "this service stays under 20 MB". Budgets make regressions visible in CI.</p>`,
quiz:[
{q:'An app\'s UI thread is blocked in a Binder call to a system service. What do you check next in the trace?',o:[['What the service\'s binder thread was doing during that transaction',1,'The cause is on the other side of the call.'],['The app\'s GPU work',0,'The app is waiting on Binder, not drawing.'],['Only the app\'s own CPU frequency',0,'The time is spent in another process.']]},
{q:'A settings screen makes 60 small Binder calls on open. Better API design?',o:[['One call that returns all the values in a parcelable',1,'Batching cuts transaction overhead and thread hops.'],['Make all 60 calls oneway',0,'oneway calls can\'t return the values.'],['Cache nothing and call faster',0,'The overhead is per transaction.']]},
{q:'A new always-running service uses 60 MB on a 2 GB device. The likely effect?',o:[['More background apps killed by lmkd, so more cold starts',1,'System memory comes out of what apps can keep cached.'],['None; system services have their own memory',0,'They share the same physical RAM.'],['The service gets killed first',0,'Persistent system processes are protected; apps go first.']]}
]};
L.x11={t:'Checkpoint: a new sensor, HAL to app',check:true,prob:'p11',cards:`
<p>Bring a new piece of hardware into Android: the HAL interface, the framework service, the app API, boot timing and performance budgets.</p>`};
P.p11={t:'Integrate a cabin air-quality sensor',lang:'Plain text',fn:`HAL interface (methods, callbacks, errors):
-

HAL process and boot (rc, VINTF):
-

Framework service and policy:
-

App-facing API and permissions:
-

Rates, batching, power:
-

Failure handling:
-

Budgets and how you'd measure them:
- `,s:`<p>A car gets a new cabin air-quality sensor (CO₂ and PM2.5) on a vendor bus. Requirements: the climate system app needs readings up to 10 times a second while the user looks at the climate screen, a background policy must turn on recirculation within 3 seconds of ignition when pollution is high, third-party apps may read a coarse "air quality index" once a minute, and the sensor must not drain the 12 V battery when the car is parked.</p><p>Design the HAL, its startup, the framework service, the app API and permissions, rates and power, failure handling and budgets.</p>`,
c:['15–35 lines; interface sketches welcome','Separate what the HAL does from what the framework decides'],e:[],
h:['Three consumers want different rates and precision. Does the HAL know about apps, or does something above it choose the rate?','Within 3 seconds of ignition rules out anything that waits for system_server and apps. What starts early, and what does the early policy need?','Parked car: what stops sampling, and which layer makes that call?'],
ref:`Expected essentials: (1) stable AIDL HAL (NDK/Rust backend, VINTF-declared) with getConfigs/get/subscribe(rate)/unsubscribe and a oneway callback for samples; ServiceSpecificException error codes; no policy in the HAL; (2) HAL started by init early (early_hal class, interface aidl line), registered with servicemanager; (3) framework service (system_server or dedicated process) owns policy: aggregates subscriptions, picks max requested rate, downsamples per client, computes coarse AQI, enforces permissions, re-subscribes on HAL death; (4) early recirculation policy needs a path available within 3 s: a native early service or the HAL client logic outside system_server (or VHAL property integration), justified; (5) app API: Manager with privileged permission for raw 10 Hz data, normal/dangerous-like permission or public API for coarse AQI at ≤1/min; listeners via RemoteCallbackList/oneway; (6) power: unsubscribe when no clients, stop sampling when vehicle off/parked (power policy), batching; (7) failures: HAL death, sensor not ready, stale data marking; (8) budgets: latency, CPU %, memory; measured with Perfetto/dumpsys. Policy in the HAL, polling loops, or relying on an app/boot-completed for the 3 s requirement → WRONG. Missing permissions split or power handling → INCOMPLETE.`};
FR.treble=()=>seq([[B('apps','Apps','SDK / @SystemApi')],[B('fw','Framework service','policy')],[B('sm','servicemanager','names → binders')],[B('hal','AIDL HAL','vendor process'),B('vintf','VINTF','manifest ↔ matrix')]],[
 [['hal','sm'],'At boot, the vendor HAL registers under its instance name.','La boot, HAL-ul vendorului se înregistrează sub numele instanței.',{sm:'IAirQuality/default'}],
 [['vintf'],'The build checks that the vendor manifest offers a version the framework\'s compatibility matrix accepts.','Build-ul verifică faptul că manifestul vendorului oferă o versiune acceptată de matricea de compatibilitate a framework-ului.',{vintf:'v2 ok'},['vintf']],
 [['fw','sm','hal'],'The framework service looks up the HAL, links to its death and subscribes at the rate policy chose.','Serviciul framework caută HAL-ul, se leagă de decesul lui și se abonează la rata aleasă de politică.',{fw:'subscribe(10 Hz)'}],
 [['apps','fw'],'Apps only ever talk to the framework service, which decides who may see what.','Aplicațiile vorbesc doar cu serviciul framework, care decide cine ce poate vedea.',{apps:'AQI 1/min'}],
 [['fw','hal'],'A system update replaces the framework but keeps the vendor HAL: the stable interface is the contract.','Un update de sistem înlocuiește framework-ul dar păstrează HAL-ul vendorului: interfața stabilă e contractul.',{},['fw','hal']]]);
FR.bootseq=()=>seq([[B('bl','Bootloader','')],[B('k','Kernel','')],[B('init','init','.rc files'),B('early','early_hal','your HAL')],[B('zy','zygote',''),B('ss','system_server','boot phases')],[B('ui','Launcher','boot completed')]],[
 [['bl','k'],'Bootloader and kernel. Nothing of yours runs yet.','Bootloader și kernel. Încă nu rulează nimic de-al tău.'],
 [['init'],'init mounts partitions, loads SELinux policy, and reads every .rc file.','init montează partițiile, încarcă politica SELinux și citește toate fișierele .rc.'],
 [['early'],'Early classes start first: early HALs and native services with tight deadlines.','Clasele timpurii pornesc primele: HAL-urile timpurii și serviciile native cu termene strânse.',{early:'~1 s'},['early']],
 [['zy','ss'],'zygote starts and forks system_server, which brings up Java services phase by phase.','zygote pornește și creează system_server, care ridică serviciile Java fază cu fază.',{ss:'several s'}],
 [['ui'],'Boot completed: launcher and apps. Anything that must work earlier can\'t live here.','Boot finalizat: launcher-ul și aplicațiile. Ce trebuie să meargă mai devreme nu poate sta aici.',{ui:'latest'}]]);

/* ---------- Unit 12 ---------- */
L.ota={t:'System updates: A/B, Virtual A/B, APEX',viz:'abslots',cards:`
<p>A platform update must never brick a device, even if power fails halfway, and on a car it must never get in the way of driving.</p>
<p><b>A/B (seamless) updates:</b> the device has two slots of each updatable partition. <code>update_engine</code> writes the new version into the <i>inactive</i> slot while the system keeps running normally. On the next reboot the bootloader switches slots. If the new slot fails to boot, the boot control HAL falls back to the old one; once the new system is healthy, it marks the boot successful.</p>
<p><b>Virtual A/B</b> keeps the safety with much less storage: instead of a full second copy, the update is written as a <b>snapshot</b> (compressed copy-on-write data). After a successful boot the snapshot is <b>merged</b> into the base partitions in the background. Until the merge finishes, rollback is still possible.</p>
<p><b>Payloads:</b> full (the whole image) or incremental (a delta from a specific source build). Deltas are much smaller, so they matter for large fleets on cellular data. Payloads can be streamed instead of downloaded first.</p>
<p><b>Modular updates:</b> <b>APEX</b> packages hold native and Java components that are mounted at boot under <code>/apex</code>. Mainline modules are APEXes and APKs updated through Google Play, between platform releases. Staged installs activate on the next reboot and can be rolled back automatically if the device is unhealthy afterwards.</p>
<p><b>Security:</b> payloads are signed, <b>verified boot</b> checks every partition, and rollback protection (a rollback index) stops an attacker from installing an older, vulnerable build.</p>
<p><b>Fleets:</b> stage the rollout, gate on telemetry from the first cohorts, and keep the ability to stop the rollout server-side.</p>`,
quiz:[
{q:'Power fails halfway through writing an A/B update. What happens on the next boot?',o:[['The device boots the old, untouched slot',1,'Only the inactive slot was being written.'],['It boots the half-written slot and repairs it',0,'The slot isn\'t marked bootable until the write completes.'],['It goes into recovery and needs a full reflash',0,'That is the non-A/B behaviour A/B exists to avoid.']]},
{q:'What does Virtual A/B save compared to classic A/B?',o:[['Storage: updates are written as compressed snapshots instead of a full second set of partitions',1,'Same safety, far less space.'],['Update download size',0,'That depends on full vs incremental payloads.'],['The reboot',0,'A reboot is still needed to switch.']]},
{q:'Why keep a rollback index in verified boot?',o:[['To refuse older builds that may have known vulnerabilities',1,'Downgrading is a classic attack.'],['To roll back faster after a bad update',0,'A/B slot fallback handles that; the index blocks downgrades.'],['To count how many updates a device received',0,'It is a security floor, not a counter for statistics.']]}
]};
L.privperm={t:'Privileged apps, permissions and SELinux',cards:`
<p>Platform features often need powers ordinary apps don't have. Granting exactly as much as needed, and no more, is part of the design.</p>
<p><b>Permission protection levels</b> you design with:</p>
<ul><li><b>normal</b> and <b>dangerous</b> (runtime): for third-party apps.</li>
<li><b>signature:</b> only apps signed with the same key as the app that declared the permission (for platform permissions, the platform key).</li>
<li><b>signature|privileged:</b> also granted to preinstalled apps in <code>/system/priv-app</code> (or product or vendor priv-app), but only if the permission is <b>allowlisted</b> for that package in a <code>privapp-permissions</code> XML. Missing allowlists can stop the device from booting in enforcing builds, so they get reviewed.</li></ul>
<p><b>SELinux</b> is the second wall. Every process runs in a domain, and policy says which domains may talk to which services, files and properties. A new system service needs a domain for its process, a label in <code>service_contexts</code>, and rules saying who may find and call it. <code>neverallow</code> rules in the base policy forbid dangerous combinations outright, and CTS checks them. Design so that even a compromised app process can't reach your service, regardless of permissions.</p>
<p><b>Multi-user:</b> Android Automotive often runs a headless system user (user 0) plus a current user for the driver. A service must decide whether it is per-user or system-wide, and code that crosses users needs <code>INTERACT_ACROSS_USERS</code> (privileged). Storing a driver's data under user 0 leaks it to the next driver.</p>
<p><b>Least privilege in practice:</b> split a feature so the part with powerful permissions is small and well reviewed, and keep the UI in an ordinary app that calls it.</p>`,
quiz:[
{q:'A preinstalled OEM app needs a signature|privileged permission. What else is required?',o:[['An allowlist entry for that package in a privapp-permissions XML',1,'Privileged permissions are only granted when allowlisted.'],['Nothing; being in priv-app is enough',0,'Without the allowlist the permission isn\'t granted.'],['A runtime prompt to the user',0,'Privileged permissions aren\'t runtime permissions.']]},
{q:'Your new service has correct permission checks. Why also write SELinux policy?',o:[['It limits which processes can even reach the service, as a second independent wall',1,'Defence in depth: a bug in one layer isn\'t the end.'],['Because permission checks don\'t work without SELinux',0,'They work; SELinux is an extra layer.'],['Only to make CTS pass',0,'CTS checks it, but the point is the protection.']]},
{q:'In Android Automotive, where should a driver\'s preferences be stored?',o:[['Per user, in the driver\'s user, not under the headless system user',1,'Otherwise the next driver inherits them.'],['Under user 0, so every user can read them',0,'That leaks one person\'s data to others.'],['In a world-readable file',0,'Any app could read it, which is never acceptable.']]}
]};
L.compat={t:'API compatibility across releases',viz:'compatgate',cards:`
<p>Platform APIs live for years and run under apps written for older releases. Compatibility is a design constraint from the first line.</p>
<p><b>API surfaces:</b> the public SDK (every app, forever), <code>@SystemApi</code> (privileged and system apps; still a promise), and <code>@hide</code> internals (no promise; access from apps is blocked by hidden-API restrictions). Put a method on the smallest surface that works.</p>
<p><b>Changing behaviour safely:</b> gate it on the app's <code>targetSdkVersion</code>. Apps that target the new release get the new behaviour; older apps keep the old one until they update. The platform's compatibility framework formalizes this with change ids (<code>@ChangeId</code>, <code>@EnabledAfter</code>), and lets developers toggle each change for testing.</p>
<p><b>API design rules that age well:</b> builders or parcelables instead of long parameter lists; executors passed in for callbacks, so apps choose the thread; nullability annotated; no exposing internal types; errors as documented exceptions or result codes. Google's API council reviews new platform APIs against guidelines like these.</p>
<p><b>Deprecate, don't remove.</b> A deprecated public API keeps working; removal breaks apps that will never be updated.</p>
<p><b>The test suites are the contract:</b> CTS checks what apps can rely on, VTS checks vendor interfaces (HALs, kernel), and they're required for certification. If your design changes behaviour, say which tests cover it.</p>
<p><b>Vendor freeze:</b> vendor interfaces are frozen per release, so a framework from a newer release must still work with the older vendor image on a device. Plan the HAL version matrix up front.</p>`,
quiz:[
{q:'A new release makes a permission stricter in a way that breaks some apps. Best rollout?',o:[['Apply it only to apps targeting the new SDK, using a compat change id',1,'Old apps keep working; new apps opt in by updating their target.'],['Apply it to all apps on upgrade',0,'Apps that will never be updated break for good.'],['Hide it behind a developer option',0,'Then almost nobody gets the protection.']]},
{q:'An internal helper method is needed by one OEM system app. Which surface?',o:[['@SystemApi at most, or keep it @hide and use it from platform code only',1,'The smallest surface that works.'],['Public SDK, so it\'s easy to find',0,'Public APIs are a forever promise to every app.'],['Expose it through reflection',0,'Hidden-API restrictions block that, and it\'s unsupported.']]},
{q:'Why pass an Executor when an app registers a callback?',o:[['The app chooses which thread receives callbacks',1,'No surprise main-thread work and no binder-thread leaks into app code.'],['Executors are required by Binder',0,'They aren\'t; it is an API design choice.'],['It makes the callback oneway',0,'oneway is an AIDL property, unrelated.']]}
]};
L.x12={t:'Checkpoint: OTA for a vehicle fleet',check:true,prob:'p12',cards:`
<p>The final design review: updates for a fleet of cars, from the build server to the moment the driver starts the car on the new version.</p>`};
P.p12={t:'Design OTA updates for 200,000 vehicles',lang:'Plain text',fn:`Update mechanism on the device:
-

Payloads and download:
-

When to install and when to switch:
-

Safety, power and the driver:
-

Rollout, telemetry, stop button:
-

Failure and rollback:
-

Security:
- `,s:`<p>An OEM runs Android Automotive on 200,000 cars. Design how platform updates (system and vendor images) and smaller module updates reach the fleet. Cars are often parked for days, many are on cellular data only, the 12 V battery must not be drained, an update must never interrupt driving, and a bad update must not strand drivers.</p><p>Cover the on-device mechanism, payloads, scheduling, safety and power, rollout and telemetry, rollback and security.</p>`,
c:['15–35 lines, no code','Say exactly when the new version starts running'],e:[],
h:['Which update scheme lets the car keep driving while the update installs, and what happens if power is lost in the middle?','Cellular data and 200,000 cars: what kind of payload do you send, and how do you avoid sending everything at once?','How would you notice that a new build is bad after the first thousand cars, and what does each car do if the new version won\'t boot?'],
ref:`Expected essentials: (1) A/B or Virtual A/B via update_engine: install into inactive slot while running/driving (with I/O throttling), switch only on next boot; Virtual A/B snapshot + merge after successful boot; (2) incremental (delta) payloads from known source builds plus full fallback; resumable/streamed download, Wi-Fi preferred / cellular budget, CDN; APEX/module updates separately for smaller changes; (3) install while parked or driving is fine for A/B, but reboot/switch only when parked/ignition off with user consent or scheduled; never reboot while driving; (4) power: check battery state of charge / power policy, avoid draining 12 V, pause on low power; (5) staged rollout by cohorts (internal fleet → 1% → 10% → ...), health telemetry (boot success, crash/ANR rates, HAL errors), server-side halt; (6) rollback: boot control falls back to old slot on boot failure, mark successful after health checks, Virtual A/B rollback before merge; APEX rollback; (7) security: signed payloads, verified boot, rollback index/anti-rollback, TLS. Non-A/B install that blocks the car, or rebooting while driving → WRONG. Missing staged rollout/telemetry or rollback → INCOMPLETE.`};
FR.abslots=()=>seq([[B('a','Slot A','running v12'),B('b','Slot B','inactive')],[B('ue','update_engine','writes payload')],[B('bc','Boot control','active slot')]],[
 [['a','bc'],'The car runs v12 from slot A.','Mașina rulează v12 din slotul A.',{bc:'A'}],
 [['ue','b'],'The update is written into slot B in the background. The driver keeps driving.','Update-ul e scris în slotul B în fundal. Șoferul conduce în continuare.',{b:'writing v13'}],
 [['b','bc'],'Write complete and verified: slot B is marked active for the next boot, but nothing switches yet.','Scriere completă și verificată: slotul B e marcat activ pentru următorul boot, dar încă nu se schimbă nimic.',{b:'v13 ready',bc:'B next'}],
 [['b','bc'],'Parked, ignition cycle: the car boots v13. Health checks pass, so the boot is marked successful.','Parcată, ciclu de contact: mașina pornește v13. Verificările de sănătate trec, deci boot-ul e marcat reușit.',{b:'running v13'},['b']],
 [['a','bc'],'If v13 had failed to boot, the boot control HAL would have fallen back to slot A and v12.','Dacă v13 nu pornea, HAL-ul boot control revenea la slotul A și la v12.',{a:'fallback'},[],['b']]]);
FR.compatgate=()=>cod(['@ChangeId','@EnabledAfter(targetSdkVersion = VANILLA_ICE_CREAM)','static final long RESTRICT_DIAG_READS = 312345678L;','','if (CompatChanges.isChangeEnabled(RESTRICT_DIAG_READS, callingUid)) {','    enforceNewPermission();','} else {','    legacyBehaviour();','}'],[
 [[0,1,2],'Declare the behaviour change with an id, enabled for apps targeting releases after the given SDK.','Declari schimbarea de comportament cu un id, activată pentru aplicațiile care țintesc release-uri după SDK-ul dat.'],
 [[4,5],'Apps that target the new SDK get the stricter behaviour.','Aplicațiile care țintesc noul SDK primesc comportamentul mai strict.'],
 [[6,7],'Older apps keep working exactly as before, until they update their target.','Aplicațiile mai vechi merg exact ca înainte, până își actualizează target-ul.'],
 [{4:'ok'},'Developers can toggle the change per app on a test device, so they can prepare before they update.','Dezvoltatorii pot comuta schimbarea per aplicație pe un dispozitiv de test, ca să se pregătească înainte de update.']]);

const COACH=`You are a terse, honest system design interviewer and coach for Android: mobile app design (client architecture, data layer, sync, networking, performance, battery) and AOSP platform design (system services, Binder, HALs, boot, updates, compatibility). The student is a senior Android/AOSP automotive engineer (Android since 2017, AAOS since 2019, Kotlin first); skip Android basics. Judge like a big-tech design interviewer: structure, explicit trade-offs, failure modes, numbers. Use the REFERENCE block as the grading notes; when the student goes beyond it, judge on engineering merit and say when something depends on the Android version. Rules: never write the full design for them unless the student's latest message contains the exact phrase SHOW SOLUTION. When something is wrong or missing, say so plainly and give the smallest hint that unblocks them. Under 130 words, plain text, simple "- " bullets, no headings, no praise padding.`;
const REVIEW=`Review the design below as a system design interviewer. Begin your reply with exactly one line: "VERDICT: CORRECT", "VERDICT: WRONG" or "VERDICT: INCOMPLETE". CORRECT means it would pass this part of a senior design round: the essentials in the REFERENCE are covered with reasons (wording and equivalent alternatives are fine). WRONG means a choice that breaks a requirement. INCOMPLETE means essentials are missing. Then at most 4 short bullets: the biggest gap or risk first, and one hiring signal line (strong hire / hire / lean no / no). Never reveal the full expected design.`;
const HOWTO=`<details><summary>How this works</summary><p>Each world covers one part of a design round: a concept section, usually a step-by-step diagram, a quiz, and a design checkpoint at the end. The checkpoints are written answers in plain text, the way you would talk through them on a whiteboard. Hints cost 10 XP from the checkpoint reward.</p><p>The coach reviews your design like an interviewer: a verdict, the biggest gap, and a hiring signal. It never writes the design for you unless you type SHOW SOLUTION. Worlds 1 to 9 are app design; worlds 10 to 12 are AOSP platform design, for platform and automotive roles.</p><p class="src">Android APIs and platform behaviour change every release. Where a detail depends on the version (background limits, foreground service types, update mechanisms), the lessons say so; check developer.android.com and source.android.com for your target release.</p></details>`;
return {UNITS,L,P,FR,COACH,REVIEW,HOWTO};
})();
