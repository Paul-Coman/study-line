const SDV_C=(()=>{
const UNITS=[
{n:1,t:'SDV foundations',k:'Execution profiles, service bundles, packages, topics and channels',ls:['arch','bundles','comms','c1']},
{n:2,t:'VSIDL & catalogs',k:'Protobuf types, architecture.vsidl, vsidlc, generated code, deploy loop',ls:['catalog','vsidl','codegen','c2']},
{n:3,t:'Orchestration & lifecycle',k:'Modes and conditions, state precedence, groups, retries, Lifecycle Manager',ls:['modes','prec','recovery','c3']},
{n:4,t:'Rust for service developers',k:'Ownership and borrowing for Kotlin devs, Result, traits, async/await',ls:['own','result','traits','async','c4']},
{n:5,t:'Build, run & debug',k:'Lunch targets, Cuttlefish multi-VM, sdv_service_bundle, logcat, tracing',ls:['buildenv','cvd','runbundle','debugsdv','tracesdv','c5']},
{n:6,t:'Comms authorization & attestation',k:'Authz policy, unit type ACLs, VM identity, DICE, violations',ls:['authzbasics','authzpolicy','vmpolicy','violations','attest','c6']},
{n:7,t:'Power & suspend',k:'Vehicle Mode and Power Management, suspend/resume in bundles',ls:['vpm','powerstates','suspendbundle','c7']},
{n:8,t:'Health & QoS',k:'Health Monitor heartbeats, QoS thresholds, scheduling',ls:[]},
{n:9,t:'SOME/IP & IVI bridging',k:'SOME/IP broker, ISomeIpStack, ISdvGateway, VHAL mapping',ls:[]},
{n:10,t:'Updates',k:'Service bundle updates, Update Manager, A/B system updates',ls:[]},
{n:11,t:'Automotive services',k:'Configuration and calibration, diagnostics, user preferences',ls:[]},
{n:12,t:'Display Safety',k:'HAR, Safety Monitor, DriverUI, chimes, cluster boot',ls:[]},
{n:13,t:'Telemetry',k:'Telemetry SDK, Rust client, metrics configuration, signal catalogs',ls:[]},
{n:14,t:'Platform refresher',k:'Soong and Android.bp, stable AIDL, AIDL VHAL, SELinux',ls:[]}
];

const L={};
L.arch={t:'What AAOS SDV is',viz:'profiles',cards:`
<p><b>AAOS SDV</b> takes Android Automotive beyond infotainment, to compute domains such as instrument clusters, body controls and driver assistance. Google targets the <i>non-safety</i> parts of the vehicle. It's open source in AOSP on an <b>Android 17 (26Q2)</b> baseline, with AOSP drops in Q2 and Q4.</p>
<p>The base is <b>SDV Core</b>: a lightweight, fast-booting, <b>headless Android with no JVM</b>. Google compares it to Microdroid. It runs as the OS inside a VM on a VirtIO-capable hypervisor, or on bare metal for lower latency. One running copy is an <i>SDV instance</i> (SDV VM), and a vehicle's deployment is usually several of them.</p>
<table><thead><tr><th>Profile</th><th>What runs there</th></tr></thead><tbody>
<tr><td>SDV Core</td><td>Headless, no JVM: core services, comms, orchestration</td></tr>
<tr><td>SDV Media</td><td>Cockpit graphics; Display Safety (HAR + Safety Monitor)</td></tr>
<tr><td>SDV IVI</td><td>Infotainment plus the DriverUI cluster VM</td></tr></tbody></table>
<p><b>What's different from the AAOS you know:</b> services are declared in <code>.vsidl</code> + <code>.proto</code> and compiled by <code>vsidlc</code>. Business logic is <b>Rust</b> (C++ works, but has no scaffolding). Services ship as independently updatable APEXes. The middleware hides the transport (vsock, Ethernet, Binder, gRPC, FMQ). External ECUs are reached over <b>SOME/IP</b> (<code>ISomeIpStack</code>), and the IVI VHAL is bridged through <code>ISdvGateway</code> (since 26Q4 there is no separate <code>sdv_gateway</code> daemon: the client library talks to the IVI communication agents directly).</p>`,
quiz:[
{q:'Which execution profile runs without a JVM?',o:[['SDV Core',1,'Core is headless Android with no JVM. That is why service logic is Rust or C++.'],['SDV IVI',0,'IVI hosts infotainment apps, which need the Android framework and ART.'],['All three',0,'IVI still runs regular Android apps.']]},
{q:'Where do HAR and the Safety Monitor (Display Safety) run?',o:[['SDV Media',1,'The Media profile carries cockpit graphics and Display Safety.'],['SDV Core',0,'Core is headless. It has no graphics stack for cluster rendering.'],['SDV IVI',0,'IVI hosts DriverUI and infotainment, but the safety-relevant rendering is in Media.']]},
{q:'Which language gets generated scaffolding for SDV service business logic?',o:[['Rust',1,'vsidlc --services generates Rust scaffolding (main.rs and so on).'],['Kotlin',0,'There is no JVM on the Core profile.'],['C++',0,'C++ is supported, but you write the header, source and Android.bp by hand. vsidlc generates no C++ scaffolding.']]},
{q:'An SDV service needs data from an external AUTOSAR ECU. Path?',o:[['The SOME/IP broker, exposed as ISomeIpStack',1,'SOME/IP links SDV services to external ECU services, and VSIDL can declare SOME/IP mappings.'],['ISdvGateway',0,'ISdvGateway bridges the IVI VHAL. It does not reach external ECUs.'],['gRPC over vsock',0,'That is how the older trout platform virtualized HALs between VMs on the same SoC. It does not cross ECUs.']]}
]};
L.bundles={t:'Bundles, instances, packages',viz:'nesting',cards:`
<p><b>Service bundle:</b> a group of related business logic for one domain. It's the unit of <b>deployment and authorization</b>: topic and channel permissions are granted to the whole bundle.</p>
<p><b>Service bundle instance:</b> a bundle loaded at runtime, and <b>one Linux process</b> on an SDV VM. The <b>Orchestrator</b> triggers its start and the <b>Lifecycle Manager</b> tracks it. Instances are named by FQIN: <code>vm.package.bundle.instance</code>.</p>
<p><b>SDV package:</b> an <b>APEX</b>, and the <b>smallest updatable unit</b>. It holds one or more bundles that always update together. All code in a package comes from one publisher, and different VMs can run different versions of the same package.</p>
<p><b>Service unit:</b> an endpoint inside a bundle, either an RPC server or a publisher, that <code>mw::clientlib</code> registers and discovers. Units in the same bundle share a process.</p>
<p><b>SDV agent:</b> a privileged, OS-lifetime daemon providing core functionality: Orchestrator, Service Discovery, Health Monitor, Update Manager, VPM.</p>`,
quiz:[
{q:'What is the smallest updatable unit?',o:[['The SDV package (APEX)',1,'Bundles inside one package always update together.'],['The service bundle',0,'A bundle is the unit of deployment and authorization, but it ships inside a package and updates with it.'],['The service unit',0,'A service unit is just an endpoint inside a bundle.']]},
{q:'Bundles A and B ship in the same package. Can you update A without touching B?',o:[['No: they update together',1,'To update them independently, split them into separate packages.'],['Yes, if only A\'s code changed',0,'The APEX is replaced as a whole.'],['Yes, through the Update Manager',0,'The Update Manager works on packages.']]},
{q:'Topic and channel permissions are granted to:',o:[['The service bundle',1,'The bundle is the authorization boundary.'],['Each instance separately',0,'Instances run the bundle; the grant belongs to the bundle.'],['The APEX',0,'One package can hold several bundles, each with its own permissions.']]},
{q:'What runs as its own Linux process?',o:[['A service bundle instance',1,'One process per instance, managed by the Lifecycle Manager.'],['A service unit',0,'Units live inside the instance\'s process; that is why units in a bundle can talk freely.'],['An SDV package',0,'A package is a deployable file, not a process.']]}
]};
L.comms={t:'Topics and channels',viz:'pubsub',cards:`
<p><b>Topic:</b> a named publish/subscribe path for one protobuf message type. It's many-to-many and decoupled: publishers don't know who subscribes. Names are lowercase dash-case and globally unique, for example <code>front-left</code>.</p>
<p><b>Channel:</b> a named rendezvous for an RPC service. The client names the <i>channel</i>, not the server, and the middleware finds the server. Channels let you run several instances of the same service type side by side, for example <code>driver-seat</code> and <code>passenger-seat</code>.</p>
<p><b>Interaction types:</b> unary RPC, client streaming, server streaming, a data tunnel, and SOME/IP service mappings.</p>
<p><b>Rule of thumb:</b> a state or signal that others observe is a <b>topic</b>. A command that needs an answer is an <b>RPC on a channel</b>. Faking request/response with two topics loses the pairing and the error path.</p>`,
quiz:[
{q:'"Set driver seat heating to HIGH, and tell me if it worked." Model it as:',o:[['An RPC on a channel',1,'It is a command with a response.'],['A topic the seat bundle subscribes to',0,'Pub/sub has no response path. You would end up inventing a reply topic and matching requests yourself.'],['A topic plus a reply topic',0,'That works, but it is reinventing RPC badly.']]},
{q:'Two instances of SeatHeatingService exist (driver and passenger). How does a client target one?',o:[['Each server uses a different channel',1,'The channel is the rendezvous; the client never needs to know the instance.'],['By FQIN of the server instance',0,'FQINs are for lifecycle management. Clients address channels.'],['By message type',0,'Both servers implement the same service type, so the type alone cannot tell them apart.']]},
{q:'A subscriber declares topic "front-left" with TirePressure, but no publisher declares that pair. Result?',o:[['vsidlc rejects the catalog',1,'Every subscriber needs a matching publisher for its message and topic (error E504).'],['It builds and simply receives nothing',0,'The check happens at compile time.'],['The middleware creates the topic on first publish',0,'Topics are declared up front in VSIDL.']]}
]};
L.c1={t:'Checkpoint: design a domain',check:true,prob:'design',cards:`
<p>A design review in miniature. Describe how you would split a domain into packages, bundles, topics and channels. When the coach confirms your design, the whole unit is marked complete.</p>`};

L.catalog={t:'Catalogs and protobuf types',viz:'pipeline',cards:`
<p>A <b>catalog</b> is a directory of <code>.proto</code> and <code>.vsidl</code> files defining a vehicle's service interfaces; <code>vsidlc</code> generates code from it. A <b>dependency catalog</b> points to external definitions. vsidlc reads it, but generates no code for it.</p>
${K(`my_catalog/
  Android.bp          # rust_protobuf module(s) + filegroup
  types.proto         # messages and RPC services
  architecture.vsidl  # service bundles`)}
<p><b>Android.bp rules that bite:</b> <code>rust_protobuf</code> <code>rustlibs</code> must include <code>libvsidl_v1_proto_rs</code>, and the samples use <code>min_sdk_version: "35"</code> plus <code>apex_available</code>. A <code>filegroup</code> must list <b>every</b> .vsidl, .proto and Android.bp file (error E10B). <code>vsidlc</code> parses Android.bp with <b>regexes</b>, so follow the template strictly and <b>don't use defaults</b>.</p>
<p>Prefer several small <code>rust_protobuf</code> libraries over one big one, with each .proto in exactly one library. Follow protobuf compatibility rules: never reuse or renumber fields, add new fields with new numbers, and reserve removed ones. Packages can run different versions on different VMs, so mixed versions really happen.</p>`,
quiz:[
{q:'You add architecture.vsidl but don\'t list it in the filegroup. What happens?',o:[['vsidlc fails (E10B)',1,'Every catalog file must be in the filegroup.'],['Soong builds fine; vsidlc ignores it',0,'vsidlc checks the filegroup.'],['It works if the file is in the same directory',0,'Being in the directory is not enough; it must be listed.']]},
{q:'You factor shared rust_protobuf properties into a defaults module. Fine?',o:[['No: vsidlc\'s regex parser doesn\'t support defaults',1,'Soong would accept it, but vsidlc would not.'],['Yes, it\'s standard Soong',0,'Standard Soong, yes, but vsidlc parses the file too.'],['Only inside the same Android.bp',0,'The docs say defaults are not supported at all.']]},
{q:'Package v2 renames a field but keeps its number. v1 and v2 run on different VMs. Binary compatibility?',o:[['Compatible: the wire format uses field numbers',1,'Renames are wire-safe. Changing numbers or types is what breaks peers.'],['Broken: names are on the wire',0,'Protobuf binary encoding carries numbers, not names.'],['Only if both VMs reboot',0,'Compatibility does not depend on reboots.']]}
]};
L.vsidl={t:'Writing architecture.vsidl',viz:'lint',cards:`
<p>VSIDL is <b>textproto</b>: <code>field: value</code> for scalars, <code>name { … }</code> for blocks, a repeated field by writing the key again, and <code>#</code> for comments.</p>
${K(`package: "com.example.tires"

service_bundle {
  name: "TireMonitor"
  publisher {
    message: "TirePressure"
    topic: "front-left"
    capacity: 10
  }
}

service_bundle {
  name: "TireAlerts"
  subscriber {
    message: "TirePressure"
    topic: "front-left"
  }
  server {
    service: "TireAlertService"
    channel: "tire-alerts"
  }
}`)}
<table><thead><tr><th>Field</th><th>Rule</th></tr></thead><tbody>
<tr><td>package</td><td>Required, ≤ 127 chars</td></tr>
<tr><td>service_bundle.name</td><td>PascalCase identifier, not a Rust/Java/C++ reserved word</td></tr>
<tr><td>publisher.topic</td><td>Repeatable; lowercase dash-case; globally unique; ≤ 127 chars</td></tr>
<tr><td>publisher.capacity</td><td>Required queue size: <b>even, ≥ 2</b></td></tr>
<tr><td>service_unit_name</td><td>Optional; only when the publisher has exactly one topic</td></tr>
<tr><td>subscriber</td><td>message + topic must match a publisher (E504)</td></tr>
<tr><td>server.channel</td><td>Required, dash-case, used by only one service</td></tr>
<tr><td>client.channel</td><td>Must match a server's channel</td></tr></tbody></table>
<p>Other top-level blocks: <code>apex</code>, <code>host</code> (VMs, instances, orchestration, health, QoS), <code>extension</code>, <code>some_ip_mapping</code>, <code>vhal_mapping</code>. <code>sdv_service_bundle</code> is deprecated. The docs' examples use both bare (<code>"TirePressure"</code>) and fully qualified message names.</p>`,
quiz:[
{q:'publisher { … capacity: 5 }',o:[['Invalid: capacity must be even and ≥ 2',1,'Use 4 or 6.'],['Valid',0,'Look at the capacity rule.'],['Valid, rounded up to 6',0,'There is no rounding; it is a validation error.']]},
{q:'A publisher declares topics "front-left" and "front-right" and a service_unit_name.',o:[['Invalid: service_unit_name needs exactly one topic',1,'Drop service_unit_name, or split the publisher.'],['Valid',0,'Check the service_unit_name rule.'],['Invalid: a publisher can\'t have two topics',0,'topic is repeatable. Only the service_unit_name combination is the problem.']]},
{q:'Which bundle name is rejected?',o:[['Self',1,'Self is a reserved word in Rust, and generated code must compile in Rust, Java and C++.'],['SeatHeater',0,'A normal PascalCase identifier.'],['Tpms2',0,'Digits after the first character are fine.']]},
{q:'Servers for ClimateService and SeatService both use channel "hvac-main".',o:[['Rejected: a channel is used by only one service',1,'Give each service its own channel.'],['Fine: different services',0,'The channel is the rendezvous point; it has to be unique per service.'],['Fine if both are in the same bundle',0,'Being in the same bundle does not change the rule.']]}
]};
L.codegen={t:'From catalog to a running bundle',viz:'pipeline',cards:`
<p><b>Android 17 QPR2+:</b> <code>lunch aosp_cf_x86_64_sdv_core-aosp_current-userdebug</code>. <b>Android 17:</b> <code>lunch sdv_core_cf-aosp_current-userdebug</code>. Then <code>m vsidlc</code>.</p>
${K(`vsidlc -c /path/to/catalog -o /path/to/out --services --apex`)}
<p><b>Output (17 QPR2+):</b> <code>out/generated/{rust,apex,vm,services}</code>, and your editable code under <code>out/hwc/services/…</code>. On Android 17 it's <code>generated_rs/</code>, <code>apex/</code>, <code>configs/</code>, and <code>services/&lt;Bundle&gt;/src/main.rs</code>.</p>
<p><b>Regenerating is safe:</b> if <code>main.rs</code> exists, vsidlc writes <code>main.rs.new</code> and you merge by hand. <code>--purge</code> overwrites. You can also move <code>services/</code> out of the output directory.</p>
<p><b>Ship it:</b> add the APEX, VSIDL config and orchestration modules to <code>PRODUCT_PACKAGES</code> (the module names differ between 17 and 17 QPR2), then run <code>m</code> and <code>sdv-cf create --instance_name=instance1</code>. Start bundles manually with <code>adb shell sdv_service_bundle start local-vm:&lt;package&gt;.&lt;Bundle&gt;/instance</code>, or let the Orchestrator do it. Logcat tags look like <code>com_android_sdv_sample_quickstart_Manager_instance</code>.</p>
<p><b>Fast loop</b> (userdebug only, bypasses the Update Manager):</p>${K(`adb root && adb remount -R
adb wait-for-device && adb root && adb remount
m <APEX_MODULE>
adb push $OUT/product/apex/<APEX_MODULE>.apex /product/apex/
adb reboot`)}<p>Check states with <code>adb shell dumpsys google.sdv.lifecycle.ILifecycleManager/default</code>. Changes in <code>/system/etc/orch/</code> need a system image rebuild or a remount.</p>
<div class="note"><b>What changed in 26Q4</b> (check which release your team is on):<br>• <code>apex { service_bundle_manifest { … } }</code> in VSIDL replaces hand-written <code>Android.bp</code>, <code>apex_manifest.json</code> and <code>sdv_service_bundles_manifest.textproto</code>.<br>• <code>host { vm { orchestration { … } instance { … } } }</code> replaces hand-written orchestrator textprotos.<br>• <code>instance { health { … } qos { … } }</code> replaces health textprotos; error <code>E41F</code> if there is no <code>com.android.sdv.health.ServiceHeartbeat</code> publisher.<br>• Comms authorization now defaults to <code>PermissionsOnly</code>: a bundle without a valid <code>permissions.textproto</code> is denied. That file is now generated from your <code>service_bundle</code> units (override with <code>authz { src: … }</code>).<br>• <code>vsidl_rc_generator</code> is folded into <code>vsidlc</code>; <code>vsidlc --explain &lt;CODE&gt;</code> explains errors.<br>• The <code>sdv_gateway</code> daemon is gone, and core agents moved from <code>/system_ext</code> to <code>/system</code>.</div>
<p><b>C++ path:</b> no codegen. Derive from <code>android::sdv::service_bundle::ServiceBundle</code>, override <code>onStart</code>/<code>onStop</code>, and call <code>REGISTER_SERVICE_BUNDLE</code>. Create sockets, publishers and subscribers in <code>onStart</code> and release them in <code>onStop</code>, because the system can suspend to RAM.</p>`,
quiz:[
{q:'You edited main.rs, then re-run vsidlc without --purge. What happens?',o:[['It writes main.rs.new next to your file',1,'Your edits are kept; you merge the changes by hand.'],['It overwrites main.rs',0,'Only --purge overwrites.'],['It fails because main.rs exists',0,'It does not fail; it writes a .new file.']]},
{q:'You changed only Rust logic inside a bundle. Fastest correct loop?',o:[['Rebuild the APEX module, push it, reboot',1,'The docs\' APEX-only path.'],['Full m and recreate the Cuttlefish instance',0,'That works, but it is the slow path.'],['Edit /system/etc/orch/ and restart the bundle',0,'Orchestration config is not where your code lives.']]},
{q:'A C++ bundle opens its sockets in the constructor. Problem?',o:[['Dynamic resources belong in onStart/onStop because of suspend-to-RAM',1,'The constructor is for static resources only.'],['None: the constructor runs once',0,'Resources must be released across suspend and recreated on resume.'],['The constructor never runs in SDV',0,'It does run; it is just the wrong place for dynamic resources.']]},
{q:'Lunch target on Android 17 QPR2?',o:[['aosp_cf_x86_64_sdv_core-aosp_current-userdebug',1,'The QPR2 naming.'],['sdv_core_cf-aosp_current-userdebug',0,'That is the Android 17 (26Q2) name. Check which branch you are on.'],['aosp_cf_x86_64_auto-userdebug',0,'That is a regular AAOS Cuttlefish target, not SDV Core.']]}
]};
L.c2={t:'Checkpoint: fix the catalog',check:true,prob:'fixcat',cards:`<p>A broken <code>architecture.vsidl</code> from a code review. Find every bug and fix it. When the coach confirms your fix, the unit is complete.</p>`};

L.modes={t:'Modes and conditions',viz:'modes',cards:`
<p>The <b>Orchestrator</b> is a local SDV agent on <b>each VM</b>. It decides when bundle instances are <b>created, started, stopped or destroyed</b>, based on <b>vehicle mode</b>, <b>power mode</b> (from VPM) and <b>custom modes</b>. It re-evaluates its rules on <i>every</i> mode update, gives each instance a target state, and asks the <b>Lifecycle Manager</b> to make the transitions. It caches each instance's last state and skips redundant transitions.</p>
<p><b>Config:</b> the VM-wide config path comes from <code>persist.sdv.orchestrator_config_path</code> (initialized from <code>ro.boot.sdv.orchestrator_config_path</code>). Per-bundle metadata comes from the Service Bundle Registry. You can write it as textproto or in VSIDL <code>host</code>/<code>vm</code>/<code>instance</code>/<code>orchestration</code> blocks; vsidlc compiles the VSIDL into <code>orchestrator.textproto</code> and <code>vm_&lt;name&gt;_orch_config.textproto</code>.</p>
<p><b>Conditions</b> combine <code>power_state</code>, <code>vehicle_state</code> and <code>custom_state</code> with not/and/or (in VSIDL: <code>! && || ( )</code>). <b>A condition on a mode that hasn't been reported is Undefined, and only True activates a state.</b> Careful: <code>not</code> of Undefined is still Undefined, so while a mode is unreported, a rule on <code>A</code> and a rule on <code>not(A)</code> are <i>both</i> inactive.</p>
<p><b>Custom modes</b> are global across VMs. A bundle sets one with <code>CustomStateService.SetCustomState</code>, and only modes listed in that bundle's <code>custom_mode</code> are accepted. Custom modes must be configured in <b>textproto</b>, not VSIDL; from VSIDL you point at that file with <code>orchestration { src: "..." }</code> (26Q4). Mode and value strings: at most 56 characters from <code>[a-zA-Z0-9_-.]</code>. The Orchestrator accepts any value, so valid transitions are the OEM's job. Publishing a mode the bundle didn't declare is discarded.</p>`,
quiz:[
{q:'Vehicle mode is not reported yet. Rule R1: "vehicle == PARKED → start X". Rule R2: "!(vehicle == PARKED) → start X". X is:',o:[['Destroyed: both rules are inactive',1,'not(Undefined) is still Undefined, and only True activates a state. With no active state, X is destroyed.'],['Started by R2, since PARKED is not true',0,'That treats Undefined as false and then negates it. Undefined stays Undefined under not.'],['Started: one of the two must be true',0,'That is classic boolean logic. The Orchestrator uses three values.']]},
{q:'Right after boot, a rule says "vehicle == PARKED → start X", but vehicle mode hasn\'t been reported yet. X is:',o:[['Not started: Undefined evaluates to false',1,'Do not assume that a missing mode means the default state.'],['Started: rules default to true',0,'The opposite: Undefined resolves to false.'],['Started once the rule loads',0,'The rule only fires when its condition is actually true.']]},
{q:'You need a custom mode "diag-session". Where do you configure it?',o:[['In textproto config',1,'Custom modes are textproto-only.'],['In architecture.vsidl',0,'The VSIDL orchestration blocks do not support custom modes.'],['As a system property',0,'Custom modes are set through CustomStateService.SetCustomState.']]},
{q:'A bundle on VM2 sets custom mode diag-session=ACTIVE. Rules on VM1 that reference it:',o:[['See it: custom modes are global across VMs',1,'Each Orchestrator manages only its own VM\'s instances, but custom modes are shared.'],['Never see it: Orchestrators are per-VM',0,'Orchestrators are per-VM, but custom modes are global.'],['See it only if VM1 also lists it in custom_mode',0,'custom_mode lists the modes a bundle may set, not the ones it may read.']]}
]};
L.prec={t:'States, precedence and groups',viz:'prec',cards:`
<p>Each <code>state</code> block pairs a <code>condition</code> with target states, either per instance (<code>instances_states</code>: created / started / destroyed) or per group (<code>groups_states</code>). In VSIDL the keywords are <code>create</code> / <code>start</code> / <code>destroy</code>, and bundles must be declared inside <code>host { vm { instance { … } } }</code>.</p>
<p><b>Precedence per instance:</b> <code>destroyed</code> beats <code>started</code>, which beats <code>created</code>. <b>If no active state applies, the instance is destroyed.</b> Nothing stays in its previous state by default.</p>
<p><b>Groups:</b> map instances to groups with <code>group_mapping</code>; groups nest through <code>subgroup</code> (VSIDL: <code>subgroup_of</code>). Use them to switch whole feature sets with one rule.</p>
<p><b>Ordering:</b> the Orchestrator applies modes in sequence. Within one transition, bundles are handled in parallel (up to <code>ro.boot.sdv.max_bundles_management_threads</code>, default 12), and <b>no order is guaranteed between them</b>. A bundle that needs another bundle's server must tolerate it being absent and retry. At boot, the registry starts first, then the Lifecycle Manager and the Orchestrator; other agents wait on <code>ro.sdv.orchestrator.state.ready</code>.</p>`,
quiz:[
{q:'Two active rules: one says start X, another says destroy X.',o:[['X is destroyed',1,'destroyed > started > created.'],['X is started: the most specific rule wins',0,'There is no specificity rule; the state ranking decides.'],['Undefined: config error',0,'Conflicts are allowed and resolved by precedence.']]},
{q:'Modes change and no rule matches X anymore. X:',o:[['Is destroyed',1,'No active state means destroyed.'],['Keeps its last state',0,'It is the opposite of "sticky".'],['Is stopped but kept created',0,'Created has to be asked for explicitly.']]},
{q:'Bundle B calls A\'s server at startup. Both start in the same mode transition. Guaranteed safe?',o:[['No: no order is guaranteed, so B must handle A being absent',1,'Design for discovery and retry.'],['Yes, if A is listed first',0,'The docs give no ordering guarantee within a transition.'],['Yes, groups start in order',0,'Groups organize rules; they do not order startup.']]}
]};
L.recovery={t:'Failures and retries',viz:'recovery',cards:`
<p><b>Retries:</b> <code>max_retries</code> per instance (<code>retries</code> in VSIDL). If unset, it uses <code>ro.boot.sdv.orchestrator.recovery.max_retries</code>, and falls back to 0 (that property is read once, at Orchestrator startup). When several mappings apply, the highest value wins. Gotcha: VSIDL reads <code>retries</code> only from the <b>first</b> <code>instance</code> block of a bundle.</p>
<table><thead><tr><th>LM error class</th><th>Errors</th><th>Orchestrator does</th></tr></thead><tbody>
<tr><td>Transient</td><td>SERVICE_NOT_FOUND, OPERATION_FAILED, INTERNAL_ERROR</td><td>Retry</td></tr>
<tr><td>Persistent</td><td>VALUE_CORRUPTED, INVALID_ARGUMENT</td><td>Kill the instance, then retry</td></tr>
<tr><td>Permanent</td><td>PERMISSION_DENIED</td><td>No retry</td></tr></tbody></table>
<p>The retry counter <b>resets after a successful operation or a new mode</b>, and a new mode request <b>cancels recovery in progress</b>.</p>
<p><b>Crashes:</b> the Lifecycle Manager reports bundle crashes through binder death notifications. If the <i>LM itself</i> crashes, every bundle process is lost, and the Orchestrator invalidates and restarts all instances.</p>
<p><b>Health Monitor</b> registers with an internal Orchestrator binder interface. It receives, for every instance, the lifecycle state (the intended state) and the recovery state: operational, retrying, or failed after retries.</p>`,
quiz:[
{q:'Start fails with PERMISSION_DENIED, and retries = 5.',o:[['No retry: permanent error',1,'Retrying cannot fix an authorization problem; fix the policy.'],['Retried 5 times',0,'Permanent errors skip retries.'],['Killed, then retried',0,'That is what happens for persistent errors.']]},
{q:'Start fails with VALUE_CORRUPTED.',o:[['Kill the instance, then retry',1,'A persistent error: the process state is not trusted.'],['Plain retry',0,'That is for transient errors.'],['No retry',0,'That is only for PERMISSION_DENIED.']]},
{q:'Two retries used, then the vehicle mode changes. The counter:',o:[['Resets, and recovery in progress is cancelled',1,'The new mode gets a fresh budget.'],['Keeps counting',0,'It resets on a new mode or a successful operation.'],['Resets only after success',0,'A new mode resets it too.']]}
]};
L.c3={t:'Checkpoint: predict the Orchestrator',check:true,prob:'predict'};
L.c3.cards=`<p>No code this time. Run the Orchestrator in your head through a mode timeline, the way you would when debugging a bundle that "randomly" stops. When the coach confirms every state, the unit is complete.</p>`;

/* ---------- exercises ---------- */
L.own={t:'Ownership and borrowing for Kotlin devs',viz:'own',cards:`
<p>In Kotlin every object is a shared reference and the GC frees it later. Rust has no GC. Instead, <b>every value has exactly one owner</b>, and the value is freed (<i>dropped</i>) when its owner goes out of scope. Think of it as <code>use { }</code> / <code>close()</code> applied to everything, automatically.</p>
<p><b>Move.</b> <code>let b = a;</code> moves a heap value (a <code>String</code>, a <code>Vec</code>, your message struct) into b. After that, <code>a</code> is unusable: the compiler stops you (error E0382). Small plain values (<code>i32</code>, <code>bool</code>, <code>char</code>, <code>f64</code>) are <code>Copy</code>, so they are copied instead.</p>
<p><b>Borrow.</b> Pass <code>&amp;x</code> to lend read access, <code>&amp;mut x</code> to lend write access. The rule: <b>many readers or one writer, never both at once</b>, and a borrow can't outlive the owner. That rule is checked at compile time and is why Rust has no data races.</p>
<p><b>Mapping from Kotlin:</b> <code>String</code> (owned) vs <code>&amp;str</code> (borrowed slice); <code>Vec&lt;T&gt;</code> ≈ <code>ArrayList</code>, <code>&amp;[T]</code> = a borrowed view of one; <code>.clone()</code> is an explicit, visible copy. Shared ownership like a Kotlin reference is <code>Rc&lt;T&gt;</code> (one thread) or <code>Arc&lt;T&gt;</code> (threads), plus <code>Mutex</code> if it must change.</p>`,
quiz:[
{q:'let v2 = v1; where v1 is a Vec<i32>. Then you use v1. Result?',o:[['Compile error: v1 was moved',1,'Ownership moved to v2. Clone if you really need two copies.'],['Both point to the same Vec, like Kotlin',0,'That is shared references. Rust moves the owner instead.'],['v1 is an empty Vec now',0,'It\'s not emptied; it\'s unusable.']]},
{q:'You hold let r = &x; and use r later. In between you call change(&mut x). Result?',o:[['Compile error: x is borrowed immutably while you borrow it mutably',1,'Many readers or one writer, never both while the reader is still used.'],['It works; r sees the new value',0,'That is the data race Rust rules out.'],['A runtime panic',0,'It never gets to run: the borrow checker rejects it.']]},
{q:'let y = x; where x: i32. Can you still use x?',o:[['Yes: i32 is Copy',1,'Plain numbers, bool and char are copied, not moved.'],['No: x was moved',0,'Only non-Copy types move.'],['Only if you write x.clone()',0,'Not needed for Copy types.']]},
{q:'Several async tasks need to read the same config. Idiomatic type?',o:[['Arc<Config>',1,'Shared, thread-safe ownership with a reference count. Add a Mutex or RwLock only if it changes.'],['&\'static mut Config',0,'A mutable static is unsafe to share.'],['Clone the whole config into every task',0,'Works, but wasteful; Arc shares one copy.']]}
]};

L.result={t:'Option, Result and the ? operator',viz:'result',cards:`
<p><b>No null.</b> A value that may be absent is <code>Option&lt;T&gt;</code>: <code>Some(x)</code> or <code>None</code>. Kotlin's <code>T?</code> maps over directly: <code>x?.let { }</code> ≈ <code>if let Some(v) = x { }</code>, <code>x ?: d</code> ≈ <code>x.unwrap_or(d)</code>, <code>x?.length</code> ≈ <code>x.map(|s| s.len())</code>.</p>
<p><b>No exceptions.</b> A call that can fail returns <code>Result&lt;T, E&gt;</code>: <code>Ok(v)</code> or <code>Err(e)</code>. <code>match</code> on it, or put <b><code>?</code></b> after the call: on <code>Err</code> it returns early from your function with that error (converted with <code>From</code>); on <code>Ok</code> it unwraps the value. It only works inside a function that itself returns a compatible <code>Result</code> or <code>Option</code>.</p>
<p><b><code>unwrap()</code> and <code>expect("…")</code> panic on failure.</b> The SDV docs' generated sample calls <code>publisher.publish(&amp;message).unwrap()</code>; that's fine for a sample. In a bundle that runs for hours, decide per call: log and continue, retry, or return the error. Depending on the build's panic strategy and where it happens, a panic either aborts the process (the Lifecycle Manager reports the crash) or, inside an async task, just ends that task, leaving a silently dead publisher. Neither is a plan.</p>
<p><code>match</code> must be exhaustive. <code>let Some(v) = opt else { return; };</code> is the early-return idiom.</p>`,
quiz:[
{q:'let n: u32 = raw.parse()?; and raw is "abc". What happens?',o:[['The function returns Err(the parse error) right there',1,'? propagates the error to the caller.'],['n becomes 0',0,'Rust has no silent defaults.'],['The program panics',0,'That would be unwrap(), not ?.']]},
{q:'Kotlin name?.length ?: 0 in Rust, with name: Option<String>:',o:[['name.as_ref().map(|s| s.len()).unwrap_or(0)',1,'map transforms Some, unwrap_or supplies the default. as_ref avoids moving the String.'],['name.len() ?: 0',0,'There is no Elvis operator, and Option has no len.'],['name.unwrap().len()',0,'That panics on None.']]},
{q:'Where can you use the ? operator?',o:[['In a function that returns a compatible Result or Option',1,'It needs somewhere to return the error to. main can return Result too.'],['Anywhere',0,'Not in a function returning (), for example.'],['Only inside async functions',0,'It works in any function with the right return type.']]}
]};

L.traits={t:'Traits, generics and derive',viz:'traits',cards:`
<p>A <b>trait</b> is Rust's interface: method signatures, optionally with default bodies. You write <code>impl SeatHeater for DriverSeat { … }</code>, separately from the struct.</p>
<p><b>Two ways to use one:</b> <code>fn warm(h: &amp;mut impl SeatHeater)</code> (or a generic <code>&lt;T: SeatHeater&gt;</code>) is compiled once per concrete type: static dispatch, inlined, zero cost. <code>&amp;mut dyn SeatHeater</code> or <code>Box&lt;dyn SeatHeater&gt;</code> goes through a vtable at runtime, like a Kotlin interface call; use it for heterogeneous collections.</p>
<p><b>derive</b> is the data-class shortcut: <code>#[derive(Debug, Clone, Default, PartialEq)]</code> gives you printing, explicit copies, a default value and <code>==</code>. Generated SDV message types come with <code>Default</code>, which is why the docs' sample builds messages with <code>TirePressureRange::default()</code>.</p>
<p><b>In SDV:</b> vsidlc generates traits for your RPC servers in <code>lib.rs</code>; you implement them in <code>main.rs</code>. Publishers, subscribers and clients are called through generated functions in <code>service_bundle.rs</code>. Look for the <code>TODO</code> comments.</p>`,
quiz:[
{q:'The Rust equivalent of a Kotlin data class\'s equals, toString and copy:',o:[['#[derive(PartialEq, Debug, Clone)]',1,'derive generates those impls for you.'],['impl Object for MyType',0,'There is no Object base class in Rust.'],['A trait called Data',0,'There is no such trait.']]},
{q:'fn f(x: &impl Display) vs fn g(x: &dyn Display):',o:[['f is monomorphized (static dispatch); g uses a vtable (dynamic dispatch)',1,'impl Trait in argument position is a generic; dyn is a trait object.'],['They compile to the same code',0,'dyn adds an indirect call through a vtable.'],['g is faster',0,'Static dispatch can inline; dynamic can\'t.']]},
{q:'How do you implement an SDV RPC server in Rust?',o:[['Implement the trait vsidlc generated in lib.rs, in main.rs',1,'That is the documented path; publishers and clients go through service_bundle.rs.'],['Subclass the C++ ServiceBundle base class',0,'That is the C++ path, without codegen.'],['Write an AIDL Stub class',0,'SDV services are declared in VSIDL, not AIDL.']]}
]};

L.async={t:'async/await in service bundles',viz:'asyncrt',cards:`
<p>An <code>async fn</code> returns a <b>Future</b>: a paused computation. <b>Nothing runs until it is awaited</b> (or spawned) and polled by an executor. That's stricter than Kotlin, where <code>launch { }</code> starts right away; in Rust, forgetting <code>.await</code> just builds a future and drops it (the compiler warns).</p>
<p><code>.await</code> suspends the task without blocking the thread, so one worker thread can juggle many tasks. That only works if nobody <b>blocks</b> the thread: <code>std::thread::sleep</code>, blocking file or socket IO, or 200 ms of number crunching in an async function stall every task scheduled on that worker.</p>
<p><b>What the SDV docs recommend:</b> Tokio for services with genuinely concurrent work, with worker threads matched to the CPU cores, and fewer of them when several services share a VM. For mostly sequential services, a lighter single-threaded executor. Never block worker threads with long or synchronous work; move it off with <code>spawn_blocking</code>.</p>
<p><b>Two Tokio rules that cause most compile errors:</b> <code>tokio::spawn</code> needs a future that is <code>Send + 'static</code> (it owns its data, like a Kotlin coroutine that captures values, not stack references). And don't hold a <code>std::sync::Mutex</code> guard across an <code>.await</code>: drop it first, or use <code>tokio::sync::Mutex</code>.</p>
<p>The generated publisher sample is the pattern to copy: <code>loop { sleep(Duration::from_secs(1)).await; … publisher.publish(&amp;message) }</code>, with Tokio's async <code>sleep</code>, never the thread one.</p>`,
quiz:[
{q:'You call let f = refresh(); (an async fn) and never .await or spawn it. What runs?',o:[['Nothing: Rust futures are lazy',1,'The future is built and dropped. The compiler warns about an unused future.'],['refresh runs in the background',0,'That is Kotlin launch semantics.'],['refresh runs synchronously',0,'It doesn\'t run at all.']]},
{q:'std::thread::sleep(Duration::from_secs(1)) inside an async fn on a Tokio worker:',o:[['Blocks that worker thread, stalling every task on it',1,'Use tokio::time::sleep(…).await.'],['Suspends only this task',0,'That is what the async sleep does.'],['Fails to compile',0,'It compiles; that\'s the trap.']]},
{q:'A handler must run 200 ms of CPU-heavy math. Per the SDV docs:',o:[['Move it to spawn_blocking so worker threads stay free',1,'Blocking or long synchronous work goes to the separate blocking pool.'],['Mark the function async',0,'async doesn\'t make CPU work non-blocking.'],['Add more Tokio worker threads',0,'That hides the problem and fights other services on the VM for CPU.']]},
{q:'A service mostly does one thing after another. Which executor do the SDV docs suggest?',o:[['A single-threaded executor',1,'Lighter than a multi-threaded runtime when there\'s little real concurrency.'],['Tokio with one worker per core',0,'That is for inherently concurrent services.'],['No executor: call the futures directly',0,'Futures need an executor to run.']]}
]};

L.c4={t:'Checkpoint: review a bundle\'s main.rs',check:true,prob:'rustreview',cards:`
<p>A code review, the way it happens on the job: a handler that compiles (or nearly), runs on a Tokio worker, and will hurt in production. Find the problems and say how you'd fix each one. When the coach confirms your review, the unit is complete.</p>`};

L.buildenv={t:'Sync, lunch and build',viz:'buildflow',cards:`
<p>Everything starts from a full AOSP tree with the SDV repos in it:</p>
${K(`repo init -u https://android.googlesource.com/platform/manifest -b android-latest-release
repo sync -c -j8
source build/envsetup.sh          # once per shell, before lunch
lunch aosp_cf_x86_64_sdv_core-aosp_current-userdebug
m                                 # first build: 30-60 minutes`)}
<p><b>Gotchas from the docs:</b> don't use <code>-b main</code> on public AOSP (it omits the SDV repos); if you filter groups with <code>-g</code>, include <code>default,swcar</code>.</p>
<p><b>Lunch target names changed between releases.</b> Android 17 QPR2+ core: <code>aosp_cf_x86_64_sdv_core-aosp_current-userdebug</code>; Android 17: <code>sdv_core_cf-aosp_current-userdebug</code>. The IVI VM has its own target (<code>aosp_cf_x86_64_auto_sdv-…</code> on QPR2+, <code>sdv_ivi_cf-…</code> on 17). There are also tiny, perf, media and arm64 variants. Ask which one your team uses.</p>
<p><b>Two VMs, two out directories.</b> Build core and IVI in separate terminals with <code>export OUT_DIR=out-sdv</code> / <code>out-ivi</code>. Switching lunch targets inside one shared <code>out/</code> regenerates the Soong graph every time: slow.</p>
<p><b>Fast rebuilds:</b> <code>m &lt;module_name&gt;</code> rebuilds just one module or bundle APEX, without repackaging the whole image.</p>`,
quiz:[
{q:'You sync public AOSP with -b main and can\'t find the SDV code. Why?',o:[['main on public AOSP omits the SDV repos; use android-latest-release',1,'The docs say so explicitly.'],['You forgot to run lunch',0,'lunch doesn\'t download code.'],['SDV code is only available to partners',0,'It\'s in public AOSP, on the release branch.']]},
{q:'You build the core VM and the IVI VM alternately in one out/ directory. What happens?',o:[['The Soong graph is regenerated on every switch: slow builds',1,'Use a separate OUT_DIR per target, in separate terminals.'],['The second build overwrites the first image silently but quickly',0,'The real cost is regenerating the build graph each switch.'],['It fails: one out/ per checkout',0,'It works, just slowly.']]},
{q:'You changed one bundle\'s Rust code. Fastest rebuild?',o:[['m <module_name> for that APEX',1,'Rebuilds the module without repackaging the full image.'],['m clean, then m',0,'That throws away hours of build output.'],['repo sync, then m',0,'Syncing doesn\'t build anything and may pull unrelated changes.']]}
]};

L.cvd={t:'Running Cuttlefish',viz:'cvdflow',cards:`
<p>Cuttlefish is the virtual device you run the SDV images on. The SDV docs use the <code>cvd</code> tooling:</p>
${K(`sdv-cf create --instance_name=instance1   # SDV boot parameters
# or: cvd create                          # not launch_cvd
adb devices                               # e.g. 0.0.0.0:6520  device`)}
<p>It booted when you see <code>VIRTUAL_DEVICE_BOOT_COMPLETED</code> ("Virtual device booted successfully").</p>
<p><b>Lifecycle of the device:</b> <code>cvd stop</code> stops it (<code>--clear_instance_dirs</code> also clears its directories); <code>cvd start</code> or <code>sdv-cf start --instance_name=instance1</code> starts it again; <code>adb reboot</code> restarts a running device in place. To throw all state away: <code>cvd remove</code> on a stopped instance, then create again. Run <code>adb reboot</code> before stopping if guest writes (like staged APEX checkpoints) must be flushed.</p>
<p><b>Logs without adb:</b> the host keeps them under <code>cuttlefish/instances/cvd-1/logs/</code>: <code>logcat</code>, <code>kernel.log</code> and <code>launcher.log</code>. That's where to look when the device doesn't boot far enough for adb. <code>cvd fleet</code> lists running instances.</p>`,
quiz:[
{q:'The SDV docs launch Cuttlefish with:',o:[['sdv-cf create (or cvd create)',1,'The docs say to use cvd create, not launch_cvd; sdv-cf adds the SDV boot parameters.'],['launch_cvd --daemon',0,'The SDV docs explicitly prefer cvd create.'],['emulator -avd sdv',0,'That\'s the Android Emulator, not Cuttlefish.']]},
{q:'The device never gets far enough for adb. Where do you look?',o:[['Host logs under cuttlefish/instances/cvd-1/logs/ (launcher.log, kernel.log, logcat)',1,'They exist on the host even when adb is unreachable.'],['adb logcat -d',0,'Needs adb, which isn\'t up.'],['/data/tombstones',0,'That\'s inside the guest, and only for crashes.']]},
{q:'You want a completely clean device, discarding all state:',o:[['cvd stop, cvd remove, then create again',1,'remove discards the stopped instance.'],['adb reboot',0,'Keeps all state.'],['cvd stop then cvd start',0,'Keeps the instance\'s state.']]}
]};

L.runbundle={t:'Starting bundles and reading their logs',viz:'runflow',cards:`
<p>Two ways to get a bundle running on the device:</p>
${K(`# 1. By hand (great while developing)
adb root
adb shell sdv_service_bundle start local-vm:com.android.sdv.sample.quickstart.Manager/instance

# 2. Through the Orchestrator, with a config you choose
adb shell setprop persist.sdv.orchestrator_config_path "etc/orch/vm_quickstart_orch_config.textproto"
adb reboot`)}
<p>The name format is <code>local-vm:&lt;apex name&gt;.&lt;BundleName&gt;/&lt;instance&gt;</code>. The persist property survives reboots and takes precedence over the boot default.</p>
<p><b>Logs:</b> each instance logs under a tag built from its name with underscores, e.g. <code>com_android_sdv_sample_quickstart_Manager_instance</code>. Filter fatal messages from everything plus your bundles:</p>
${K(`adb logcat *:F com_android_sdv_sample_quickstart_Manager_instance:* com_android_sdv_sample_quickstart_Monitor_instance:*`)}
<p><b>The #1 "it does nothing" cause on Android 17 QPR2+:</b> authorization defaults to <code>PermissionsOnly</code>, so a bundle without a valid <code>permissions.textproto</code> is denied at runtime. For local experiments the docs mention <code>sdv.authz.enable=acls_only</code>; the real fix is the generated permissions file.</p>
<p><b>Fast loop</b> (userdebug, QPR2+): <code>adb root &amp;&amp; adb remount -R</code>, <code>m &lt;apex&gt;</code>, push it to <code>/product/apex/</code>, <code>adb reboot</code>.</p>`,
quiz:[
{q:'Start the Monitor bundle\'s default instance by hand:',o:[['adb shell sdv_service_bundle start local-vm:com.android.sdv.sample.quickstart.Monitor/instance',1,'local-vm:<apex>.<Bundle>/<instance>.'],['adb shell start Monitor',0,'Bundles aren\'t init services you start by name.'],['adb shell am startservice Monitor',0,'That\'s for Android app services.']]},
{q:'Your bundle starts on QPR2+ but every middleware call is denied. Most likely:',o:[['No valid permissions.textproto: authz defaults to PermissionsOnly',1,'The docs call this out in the quick start notes.'],['SELinux is enforcing',0,'Possible, but you\'d see avc: denied in dmesg; this pattern points to authz.'],['The Orchestrator isn\'t running',0,'You started the bundle by hand, so it ran.']]},
{q:'You set persist.sdv.orchestrator_config_path. When does it take effect?',o:[['After a reboot',1,'The Orchestrator reads it at startup.'],['Immediately',0,'The config is loaded when the Orchestrator starts.'],['After m',0,'It\'s a runtime property, not a build input.']]}
]};

L.debugsdv={t:'Debugging toolbox',viz:'triage',cards:`
<p><b>Logs:</b> <code>adb logcat -s Tag</code>, <code>adb logcat Tag:E *:S</code> (only errors from one tag), <code>-c</code> to clear, <code>-d</code> to dump and exit, <code>-v monotonic</code> for timing across components.</p>
<p><b>Kernel and SELinux:</b> <code>adb shell dmesg -w</code> and search for <code>avc: denied</code>. To confirm a denial is the cause, temporarily <code>setenforce 0</code> or <code>cvd create --guest_enforce_security=false</code>; then write the policy (<code>audit2allow</code> helps). Never ship permissive.</p>
<p><b>Crashes:</b> tombstones land in <code>/data/tombstones/</code>; pull one and symbolize it with the unstripped binary from <code>out/…/symbols/</code>. <b>Live debugging:</b> push the symbols binary and use <code>lldbclient.py -p &lt;pid&gt;</code> (or <code>-r</code> to launch).</p>
<p><b>State and resources:</b> <code>dumpsys -l</code> lists services, <code>dumpsys &lt;name&gt;</code> dumps one; <code>ps -A</code>, <code>top -m 10</code>, <code>procrank</code>; <code>getprop init.svc.&lt;name&gt;</code> for init services.</p>
<p><b>Middleware failures that look like "nothing happens"</b> (from the VSIDL troubleshooting guide):<br>
• <code>take_publisher()</code> returns none: you called it twice for the same variant.<br>
• Creating a subscriber or client fails with <code>Unavailable</code>: the publisher or server isn't registered (yet).<br>
• First read returns <code>DataLoss</code>: the publisher is faster than the reader and the queue overflowed.<br>
• RPC call <code>Unavailable</code>: no bundle defines a server for that interface.</p>`,
quiz:[
{q:'Creating a subscriber returns Unavailable. Most likely cause:',o:[['The publisher isn\'t registered (not started yet, or deregistered)',1,'Verify the publisher is up first.'],['The message type is wrong',0,'That would fail at code generation, not here.'],['The queue overflowed',0,'Overflow shows up as DataLoss on read.']]},
{q:'take_publisher() returns none in your bundle. Why?',o:[['It was called a second time for the same variant in the same instance',1,'Call it once per variant and keep the handle.'],['No subscriber exists yet',0,'Publishers don\'t need subscribers.'],['Authorization denied it',0,'That surfaces as a denial at runtime, not none here.']]},
{q:'A reader\'s first read after a burst returns DataLoss. Reasonable fixes:',o:[['Slow the publisher, or use an InstantReader if only the latest value matters',1,'The troubleshooting guide lists both (plus sampling chains).'],['Retry the read until it succeeds',0,'The lost messages are gone.'],['Increase logcat buffer size',0,'Unrelated to middleware queues.']]},
{q:'You suspect SELinux. Quickest confirmation on a dev device?',o:[['Check dmesg for avc: denied, then retry with setenforce 0',1,'If it works permissive, write the policy and go back to enforcing.'],['Disable SELinux in the shipped build',0,'Never ship permissive.'],['Reflash the device',0,'Doesn\'t tell you anything.']]}
]};

L.tracesdv={t:'Tracing with Perfetto',viz:'traceflow',cards:`
<p>Perfetto is Android's standard tracer, and SDV's middleware, Lifecycle agent and SOME/IP broker already emit events. Tracing is on by default on <code>userdebug</code> and <code>eng</code> builds.</p>
<p><b>Instrument a Rust bundle:</b> add <code>"sdv_tracing@rust_defaults"</code> to the binary's <code>defaults</code> in Android.bp, call <code>sdv_tracing::init_tracing()</code> once at the start of <code>main()</code> (skip it and your events are never collected), then use the <code>tracing</code> crate:</p>
${K(`#[instrument(skip(publisher))]
async fn publish_pressure(publisher: &Publisher<TirePressure>) { /* … */ }

let _s = info_span!("recompute_alerts").entered();`)}
<p><b>Record and view:</b></p>
${K(`external/perfetto/tools/record_android_trace \\
  --config system/software_defined_vehicle/core_services/samples/tracing/config/trace_cfg.pbtx`)}
<p>Ctrl+C stops early; the script pulls the trace and opens <code>ui.perfetto.dev</code>. On a remote workstation, forward port 9001 and pass <code>--no-open-browser</code>. Rust events arrive through ATrace (<code>atrace_apps</code> in the config); C++ uses <code>TRACE_EVENT</code> and the <code>track_event</code> data source.</p>
<p><b>When to use what:</b> logs tell you <i>what</i> happened; a trace tells you <i>when</i> and <i>how long</i>, across processes. For CPU hot spots, Simpleperf's <code>app_profiler.py</code> gives call graphs.</p>`,
quiz:[
{q:'You added #[instrument] to functions but see nothing in Perfetto. Most likely:',o:[['sdv_tracing::init_tracing() was never called in main()',1,'Without initialization Perfetto doesn\'t collect the app\'s events.'],['Perfetto doesn\'t support Rust',0,'It does, via ATrace.'],['Tracing only works on user builds',0,'It\'s on by default on userdebug and eng.']]},
{q:'Why a trace instead of more log lines, for "the alert comes 300 ms late"?',o:[['A trace shows durations and ordering across processes on one timeline',1,'Exactly the question you\'re asking.'],['Logs can\'t include timestamps',0,'They can, but correlating spans across processes is what traces do well.'],['Traces are smaller',0,'Not the point.']]},
{q:'Recording from a remote cloud workstation, how do you view the trace?',o:[['Forward port 9001 and run with --no-open-browser',1,'Then open the served URL locally.'],['Copy the trace to your phone',0,'You need the Perfetto UI.'],['Use adb logcat',0,'That\'s logs, not the trace.']]}
]};

L.c5={t:'Checkpoint: triage a silent bundle',check:true,prob:'triage',cards:`
<p>A realistic first week on an SDV team: a bundle that "does nothing". Write how you'd find out why, in order. When the coach confirms your plan, the unit is complete.</p>`};

L.authzbasics={t:'Who may talk to whom',viz:'authzflow',cards:`
<p>Comms authorization gives OEMs control over which service bundle may do what on the middleware. It's modeled on Android's manifest permissions: each bundle declares the actions it performs. There are exactly four:</p>
<p>• <b>publisher</b>: publish a message type on a topic<br>• <b>subscriber</b>: discover and receive a message type on a topic<br>• <b>server</b>: implement and serve an RPC service on a channel<br>• <b>client</b>: discover and call an RPC service on a channel</p>
<p><b>The policy file is the single source of truth</b> for a bundle. When your VSIDL system graph has an <code>apex</code> block, <code>vsidlc</code> generates a least-privilege <code>permissions.textproto</code> from what your bundle declares: exactly what it uses, nothing more. For anything broader you write your own file and point to it with <code>authz { src: "…" }</code> inside <code>service_bundle_manifest</code>.</p>
<p><b>Three possible decisions:</b> permitted (the subject's policy contains the rule); <i>explicitly</i> denied (the rule is missing, and the error names the missing permission); <i>implicitly</i> denied (a system problem: missing policy file, a name that doesn't parse, a missing unit definition).</p>
<p>Since Android 17 QPR2+, the default mode is <code>PermissionsOnly</code>: no valid policy, no communication.</p>`,
quiz:[
{q:'A bundle only reads tire pressure and calls the alert service. It needs:',o:[['subscriber for the pressure topic and client for the alert service channel',1,'Receiving is subscriber; calling an RPC is client.'],['publisher and server',0,'Those are for producing data and serving RPCs.'],['allow_read_all',0,'That\'s a privileged grant for agents like Telemetry, not for normal bundles.']]},
{q:'Where does a normal bundle\'s permissions.textproto come from?',o:[['vsidlc generates it, least-privilege, from the bundle\'s VSIDL declarations',1,'When the system graph has an apex block.'],['You copy a template that allows everything',0,'That defeats least privilege, and wildcards aren\'t generated.'],['The Orchestrator creates it at boot',0,'It\'s a build artifact.']]},
{q:'The policy file is missing. The decision is:',o:[['Implicitly denied',1,'System errors and invalid data are implicit denials.'],['Explicitly denied',0,'Explicit is "rule missing from an existing policy".'],['Permitted, with a warning',0,'Only in Lenient migration mode, and only if ACLs allow it.']]}
]};

L.authzpolicy={t:'Writing a policy',viz:'policyfile',cards:`
<p>The policy is an <code>AuthzPolicy</code> message in textproto with repeated <code>publisher</code>, <code>subscriber</code>, <code>server</code> and <code>client</code> blocks:</p>
${K(`publisher  { message: "com.sdv.TireStatus"  topic: "left-tire" }
subscriber { message: "com.sdv.TireStatus"  topic: "left-tire" }
server     { service: "com.sdv.UserPreferencesManager"  channel: "default" }
client     { service: "com.sdv.UserPreferencesManager"  channel: "default" }`)}
<p>Publishers and subscribers name a <code>message</code> plus one or more <code>topic</code>s; servers and clients name a <code>service</code> plus one or more <code>channel</code>s.</p>
<p><b>Wildcards</b> are never generated by vsidlc: <code>allow_all_topics: true</code> / <code>allow_all_channels: true</code>, only when <code>topic</code>/<code>channel</code> is unset. <code>allow_read_all: true</code> grants discovery and calls on all servers and subscription to all publications: elevated, meant for privileged agents like Telemetry only.</p>
<p><b>Review habit:</b> every wildcard in a policy deserves a comment saying why. In a code review, "why does this bundle need all channels?" is a good question to ask.</p>`,
quiz:[
{q:'A diagnostics server must serve its service on every channel. How?',o:[['Custom policy via authz { src }: server { service: "…" allow_all_channels: true } with no channel field',1,'vsidlc never generates wildcards; you opt in explicitly.'],['channel: "*" in the generated file',0,'Bundle policies use allow_all_channels, not "*" (that syntax is the VM-level policy).'],['allow_read_all: true',0,'That\'s for reading, and only for privileged agents.']]},
{q:'Which bundle legitimately gets allow_read_all?',o:[['A privileged agent like Telemetry',1,'It needs to observe everything; the docs call the grant elevated.'],['Any bundle that subscribes to more than one topic',0,'List the topics instead.'],['Every client',0,'Clients get specific client grants.']]},
{q:'allow_all_topics: true together with topic: "left-tire" is:',o:[['Invalid: the wildcard is only allowed when topic is unset',1,'One or the other.'],['A wildcard plus a preferred topic',0,'There is no "preferred" topic.'],['Equivalent to topic: "left-tire"',0,'It\'s a schema violation.']]}
]};

L.vmpolicy={t:'VM-level policy and precedence',viz:'vmprec',cards:`
<p>Bundles live in VMs, and VMs form a mesh. For <b>cross-VM</b> traffic there's a second gate: a single <code>VmAuthzPolicy</code> per VM, with <code>allow_</code>/<code>deny_</code> rules for publisher, subscriber, server and client. It's defense in depth: a compromised VM can't reach what its VM policy doesn't allow.</p>
<p><b>Default: all cross-VM communication is denied.</b> Both the bundle's own policy <i>and</i> the VM policy must allow an interaction. The VM policy is checked during service discovery's mesh information exchange, not only at access time.</p>
<p>Wildcards here are <code>"*"</code>. When several rules match, the <b>most specific wins</b>, and at the same specificity <b>deny beats allow</b>:</p>
<p>granular deny → granular allow → type deny → type allow → blanket deny → blanket allow → implicit deny.</p>
${K(`deny_publisher  { message: "com.sdv.security.UnlockDoors" topic: "*" }
allow_publisher { message: "com.sdv.security.UnlockDoors" topic: "driver_door" }
# → only driver_door may be published across VMs`)}`,
quiz:[
{q:'Bundle policy allows a client call; the VM policy has no matching rule. Cross-VM call:',o:[['Denied: cross-VM is denied by default, and both policies must allow',1,'Implicit deny.'],['Allowed: the bundle policy is enough',0,'Only for traffic inside one VM.'],['Allowed with a warning',0,'Only Lenient ACL migration logs-and-allows.']]},
{q:'Rules: allow_client { service: "*" channel: "*" } and deny_client { service: "com.sdv.diagnostic.FirmwareUpdate" channel: "*" }. A FirmwareUpdate call:',o:[['Denied: a type deny beats a blanket allow',1,'More specific wins.'],['Allowed: allow was listed first',0,'Order in the file doesn\'t matter; specificity does.'],['Undefined',0,'Precedence is fully defined.']]},
{q:'deny_publisher UnlockDoors topic "*" plus allow_publisher UnlockDoors topic "driver_door". Publishing on "rear_door":',o:[['Denied',1,'Only driver_door gets the granular allow; the type deny covers the rest.'],['Allowed',0,'The allow is only for driver_door.'],['Allowed, since allow exists for the type',0,'The allow is granular, not type-level.']]}
]};

L.violations={t:'Debugging violations',viz:'auditlog',cards:`
<p>Every authorization decision is logged. Find them with:</p>
${K(`adb logcat | grep 'audit message'`)}
<p>Successful checks log at debug ("declares permission to access"). Missing permissions log at error: <code>Authz violation.</code> … "does not declare permission to access", then an audit message that usually names the fix:</p>
${K(`Subject 'vm:com.client.Bundle/default' lacks 'client' permission
  for service 'com.server.TargetType' with channel 'my-unit'`)}
<p><b>Fix where the message says:</b> missing in the bundle → add <code>client { service: … channel: … }</code> to its policy. Missing in the subject's VM → add <code>allow_client</code> (etc.) to the VM-level policy.</p>
<p><b>Not every violation is a bug.</b> A caller trying to discover units it isn't authorized for is expected to be denied. Evaluate each one in its security context before "fixing" it with a broader grant.</p>
<p><b>Migration modes</b> (moving from older ACLs): ACLs only (permissions ignored); Lenient (allowed if either ACLs or permissions allow; logs "access granted by ACLs" so you can see what's still missing); Strict (both must allow). The standard is <code>PermissionsOnly</code>.</p>
<p><b>Unit type ACLs</b> can live in any VM. Keep them identical on all VMs: conflicting ones give undefined results, and if the VM holding an ACL drops off the mesh (low power, say), units that depend on it can't register.</p>`,
quiz:[
{q:'The audit message says the subject\'s VM lacks a server permission. You fix:',o:[['The VM-level policy (allow_server …)',1,'The message tells you which policy is missing the rule.'],['The bundle\'s permissions.textproto',0,'That policy already allows it; the VM gate is what\'s closed.'],['SELinux policy',0,'Different system entirely.']]},
{q:'You\'re migrating from ACLs and want to see missing permissions without breaking anything. Mode:',o:[['Lenient',1,'Allowed if either allows, and it logs ACL-only grants as permission violations.'],['Strict',0,'Strict denies on any gap.'],['ACLs only',0,'Permissions are ignored entirely, so you learn nothing about them.']]},
{q:'Two VMs define different unit type ACLs for the same type. Result:',o:[['Undefined: keep unit type ACLs identical on all VMs',1,'The docs say exactly that.'],['The newest one wins',0,'There is no defined winner.'],['The stricter one wins',0,'Undefined, not stricter.']]},
{q:'A logged violation should always be fixed by adding the missing grant.',o:[['False: some denials are expected and correct',1,'Evaluate the security context first.'],['True: violations are bugs by definition',0,'Denying unauthorized discovery is the system working.'],['True, but only in production',0,'Grant scope is a design decision, not an environment toggle.']]}
]};

L.attest={t:'VM identity and attestation',viz:'dice',cards:`
<p>Before VMs form the SDV mesh, each one must verify the integrity and authenticity of its peers. Authorization decides <i>what</i> a VM may do; attestation answers <i>is this really the VM it claims to be, running the software it should</i>.</p>
<p><b>DICE</b> (Device Identifier Composition Engine) builds that identity at boot:</p>
<p>• Each ECU has a hardware Unique Device Secret (<b>UDS</b>).<br>• From the UDS and a measurement of the first mutable code (the first-stage bootloader), DICE derives a Compound Device Identifier (<b>CDI</b>) and a certificate.<br>• Each later boot stage gets its own CDI and certificate, issued by the stage before: a <b>DICE chain</b>. Change any stage's code and every CDI after it changes.<br>• Each SDV VM has two chains, a Secure World chain and an Android SDV chain, both rooted at the UDS public key, which identifies the ECU.</p>
<p><b>Mesh configuration</b> lives in <code>vvmconfig</code> (VM definitions: instance names, IP addresses) and <code>vvmtruststore</code> (what's needed to verify peers' chains).</p>
<p>As an app developer you rarely touch this, but you'll hear it in bring-up and security reviews: "the VM didn't join the mesh" can be an attestation problem, not a networking one.</p>`,
quiz:[
{q:'Why does modifying the bootloader change the VM\'s identity?',o:[['The CDI is derived from a measurement of that code, and every later stage builds on it',1,'That\'s what makes the chain tamper-evident.'],['The UDS is regenerated on every flash',0,'The UDS is a fixed hardware secret.'],['It doesn\'t',0,'It does: measurements feed the derivation.']]},
{q:'What roots both DICE chains of an SDV VM?',o:[['The UDS public key, identifying the ECU',1,'Both the Secure World and Android SDV chains.'],['The VM\'s IP address',0,'That lives in vvmconfig; it isn\'t an identity root.'],['The APEX signing key',0,'Different trust chain (package signing).']]},
{q:'Authorization vs attestation:',o:[['Attestation proves who a VM is; authorization decides what it may do',1,'Complementary layers.'],['They are two names for the same check',0,'Different questions.'],['Attestation replaces VM-level policies',0,'Both apply.']]}
]};

L.c6={t:'Checkpoint: fix the violations',check:true,prob:'authzfix',cards:`
<p>Real logs from a two-VM setup, three violations. Decide for each one whether it's a bug, and write the exact policy change. When the coach confirms your fixes, the unit is complete.</p>`};

L.vpm={t:'Vehicle mode and power',viz:'vpmflow',cards:`
<p>The <b>VPM agent</b> (Vehicle Mode and Power Management) controls the SDV power system and relays modes to SDV agents and service bundles. Two different things travel through it:</p>
<p>• <b>Vehicle state</b>: one value shared by all vehicle software: <code>LOW_POWER</code>, <code>SOFTWARE_UPDATE</code>, <code>PARK</code>, <code>LIFE_ON_BOARD</code>, <code>VEHICLE_ON</code>, <code>TRACTION_ON</code> (plus unspecified). Updates are asynchronous and non-blocking; no state machine is enforced.<br>
• <b>Power state</b>: unique to each SDV VM, and it moves through a defined sequence (next lesson).</p>
<p><b>Transitions are blocking.</b> The OEM's power management service sends commands (suspend, shutdown) to the VPM agent; it forwards them to SDV agents, waits for them to finish, then tells the OEM it can proceed. A transition only happens when all SDV agents complete within an OEM-defined timeout. The docs don't give a number: ask your team, and assume it is short.</p>
<p><b>What a bundle needs:</b> handle transitions without disrupting operation, subscribe to power state notifications, clean up before power-off or suspend, and get the right ACLs on the VPM agent so it can call it and receive notifications. Vehicle state comes from <code>com.android.sdv.vpm.vehicle.VehicleStateChange</code>; power control goes through <code>com.android.sdv.vpm.VpmSystemService</code>.</p>`,
quiz:[
{q:'Vehicle state vs power state:',o:[['Vehicle state is shared by all software; power state is per SDV VM',1,'One car, several VMs each powering on and off.'],['Both are per VM',0,'Vehicle state is global.'],['Both are global',0,'Each VM has its own power state.']]},
{q:'A suspend is requested and one SDV agent is slow to finish. What happens?',o:[['The transition waits, up to the OEM-defined timeout',1,'Transitions are blocking: all agents must complete in time.'],['The VM suspends immediately anyway',0,'The VPM agent waits for agents first.'],['The vehicle state changes to LOW_POWER',0,'Vehicle state and power transitions are separate.']]},
{q:'Your bundle wants power notifications from the VPM agent. Besides subscribing, it needs:',o:[['ACLs added to the VPM agent',1,'The docs list it as a requirement for RPCs and notifications.'],['Root',0,'Not about root.'],['A system property',0,'Access is via ACLs.']]}
]};

L.powerstates={t:'The power state sequence',viz:'powerseq',cards:`
<p>Each SDV VM moves through these power states. The <code>_ENTER</code> → <code>WAIT_FOR_FINISH</code> → <code>_POST_FINISH</code> → <code>_EXIT</code> shape is the same for suspend-to-RAM and power-off:</p>
<p>• <code>ON</code>: normal operation.<br>
• <code>SUSPEND_TO_RAM_ENTER</code> / <code>POWER_OFF_ENTER</code>: the change has started. OEM apps can clean up early, but <b>SDV agents shouldn't suspend or power off yet</b>.<br>
• <code>WAIT_FOR_FINISH</code>: waiting for the OEM to complete or cancel. <b>The last state where you can expect SDV agents to respond.</b><br>
• <code>SHUTDOWN_CANCELLED</code>: can happen no later than <code>WAIT_FOR_FINISH</code>. Be ready to go back to normal.<br>
• <code>SUSPEND_TO_RAM_POST_FINISH</code> / <code>POWER_OFF_POST_FINISH</code>: final cleanup, but agents may already be closing connections.<br>
• <code>SUSPEND_TO_RAM_EXIT</code> / <code>POWER_OFF_EXIT</code>: coming back. Subscribers to power state updates get notified on resume.</p>
<p><b>The practical rule:</b> do the work that needs other services (flushing data to another bundle, last RPCs) in <code>_ENTER</code> or <code>WAIT_FOR_FINISH</code>. Treat <code>POST_FINISH</code> as "local cleanup only, nobody may answer".</p>`,
quiz:[
{q:'Last power state where your bundle can count on other SDV agents responding:',o:[['WAIT_FOR_FINISH',1,'After it, agents may already be closing connections.'],['SUSPEND_TO_RAM_POST_FINISH',0,'Too late: connections may be closing.'],['SUSPEND_TO_RAM_EXIT',0,'That\'s on the way back up.']]},
{q:'In SUSPEND_TO_RAM_ENTER, an SDV agent should:',o:[['Not suspend yet: the change can still be cancelled',1,'The docs say SDV agents shouldn\'t suspend or power off at this stage.'],['Shut down immediately',0,'Too early.'],['Ignore it',0,'It\'s the time to prepare, just not to stop.']]},
{q:'SHUTDOWN_CANCELLED can arrive:',o:[['No later than WAIT_FOR_FINISH',1,'After that the change is committed.'],['At any time, even after POWER_OFF_POST_FINISH',0,'Not after WAIT_FOR_FINISH.'],['Never on a real vehicle',0,'It\'s part of the state set.']]}
]};

L.suspendbundle={t:'Suspend and resume in a bundle',viz:'onstop',cards:`
<p>The lifecycle manager creates your bundle with <code>new</code>, starts it, and (depending on the orchestration config) calls <code>on_start</code>. On VM stop or suspend it may call <code>on_stop</code>. <b>on_stop should stop the threads for your publishers, subscribers, RPC clients and servers</b>; on resume, <code>on_start</code> recreates them if the orchestration config restarts the bundle.</p>
<p><b>Auto-start groups</b> follow the power state: they start on <code>ON</code>, <code>POWER_OFF_EXIT</code> and <code>SUSPEND_TO_RAM_EXIT</code>, and move back to <i>created</i> on <code>SUSPEND_TO_RAM_ENTER</code>, <code>WAIT_FOR_FINISH</code> and <code>SUSPEND_TO_RAM_POST_FINISH</code>. Created, not destroyed: the process stays alive, so resume is fast.</p>
<p><b>Don't rely on the POST_FINISH states to call on_stop</b>; agents may already be closing connections. Configure the transition on the ENTER states or WAIT_FOR_FINISH.</p>
<p><b>After resume, peers come back at different times.</b> Don't assume a server or publisher is there. Watch it with <code>sdv::mw::clientlib::create_server_registration_event_stream(…)</code>: on <code>Available</code> create the client or subscriber, on <code>Unavailable</code> drop it, on <code>None</code> the stream has ended.</p>`,
quiz:[
{q:'What should on_stop do?',o:[['Stop the publisher, subscriber, client and server threads',1,'So nothing runs against a suspending system.'],['Destroy the process',0,'Keeping the process is what makes resume fast.'],['Persist the entire heap',0,'Not what the docs describe.']]},
{q:'Why do auto-start groups go back to created rather than destroyed on suspend?',o:[['The process stays alive, so it can resume quickly',1,'Not destroying processes lets them resume fast.'],['Destroyed isn\'t a valid state',0,'It is; created is chosen on purpose.'],['To save memory',0,'Created keeps memory; it\'s about speed.']]},
{q:'After resume, your client\'s server isn\'t back yet. Best approach:',o:[['Watch the server registration event stream and create the client on Available',1,'Peers return at different times.'],['Retry the call in a tight loop',0,'Burns CPU and may still race.'],['Assume it\'s there and unwrap the result',0,'Will panic or fail on Unavailable.']]}
]};

L.c7={t:'Checkpoint: design for suspend',check:true,prob:'suspendplan',cards:`
<p>Design how a real bundle behaves across a suspend-to-RAM and resume. When the coach confirms your design, the unit is complete.</p>`};

const P={
suspendplan:{t:'Suspend and resume a trip logger',lang:'Plain text',fn:`Your design, step by step (power state → what the bundle does):
`,s:`<p><code>com.acme.trip.Logger</code> subscribes to speed and GPS, keeps the current trip in memory, sends a trip summary to <code>com.acme.cloud.Uploader</code> (an RPC server in another bundle) when a trip ends, and publishes <code>TripStatus</code>. It's in an auto-start group.</p><p>Describe what it does on each relevant power state during a suspend-to-RAM and the following resume, including a cancelled suspend. Say where the in-memory trip goes, when the last RPC may happen, and how it reconnects after resume.</p>`,
c:['Cover the ENTER, WAIT_FOR_FINISH, POST_FINISH and EXIT states, plus SHUTDOWN_CANCELLED','Say what happens to subscribers, the publisher and the RPC client'],e:[],
h:['Which is the last state where Uploader can be expected to answer?','What does the lifecycle manager do to an auto-start group on SUSPEND_TO_RAM_ENTER, and what should on_stop stop?','After resume, Uploader may come back later than you. What lets you wait for it?'],
ref:`Good design: SUSPEND_TO_RAM_ENTER: prepare, don't stop yet (can be cancelled); optionally flush/send a partial trip summary to Uploader now (agents still respond). WAIT_FOR_FINISH: last point to RPC Uploader / persist trip state (local file is fine); auto-start group moves to created, so on_stop runs: stop subscriber/publisher/client/server threads. SHUTDOWN_CANCELLED (no later than WAIT_FOR_FINISH): resume normal operation, restart threads via on_start. POST_FINISH: local cleanup only, no RPCs, don't rely on it to call on_stop. SUSPEND_TO_RAM_EXIT: on_start recreates threads; reload persisted trip; use create_server_registration_event_stream to create the Uploader client on Available (drop on Unavailable); resubscribe; republish TripStatus. Also: process is kept (created, not destroyed) for fast resume; subscribe to power notifications / VPM ACLs. Mark WRONG if RPCs are planned in POST_FINISH or the design destroys the process every suspend without reason.`},
authzfix:{t:'Fix the authorization violations',lang:'Plain text',fn:`For each violation: bug or expected? Which policy (bundle or VM)? Exact rule:
1.
2.
3.
`,s:`<p>Core VM runs <code>com.acme.tires.Monitor</code> (subscribes to <code>com.acme.TirePressure</code> on topic <code>front-left</code>) and <code>com.acme.tires.AlertServer</code> (serves <code>com.acme.TireAlerts</code> on channel <code>default</code>). The IVI VM runs <code>com.acme.cluster.Display</code>, which should call TireAlerts. A debug tool <code>com.acme.tools.Explorer</code> on the IVI VM tries to discover every service. Logs:</p>${K(`E SdvServiceManagerServer: Authz violation. ... audit message: Subject 'core:com.acme.tires.Monitor/instance'
  lacks 'subscriber' permission for message 'com.acme.TirePressure' with topic 'front-left'
E SdvServiceManagerServer: Authz violation. ... audit message: Subject's VM 'core' lacks
  'server' permission for service 'com.acme.TireAlerts' with channel 'default'
E SdvServiceManagerServer: Authz violation. ... audit message: Subject 'ivi:com.acme.tools.Explorer/instance'
  lacks 'client' permission for service 'com.acme.TireAlerts' with channel 'default'`)}`,
c:['Address all three lines','Say which file changes, and write the rule'],e:[],
h:['Read each audit message: does it name the subject\'s own policy, or the subject\'s VM?','Cross-VM traffic needs both the bundle policy and the VM policy. Which VM serves, and which calls?','Is a debug explorer supposed to call production services? Not every violation should be "fixed".'],
ref:`(1) Bug: Monitor's bundle policy lacks the subscriber grant. Fix its permissions.textproto (normally regenerate with vsidlc from VSIDL that declares the subscriber; or custom authz src): subscriber { message: "com.acme.TirePressure" topic: "front-left" }. (2) Bug: the core VM's VmAuthzPolicy must allow serving TireAlerts cross-VM: allow_server { service: "com.acme.TireAlerts" channel: "default" } in core's VM policy; also IVI's VM policy needs allow_client for the same (cross-VM requires both service-level and VM-level permissions, default deny), and Display's bundle policy needs client { service: "com.acme.TireAlerts" channel: "default" }. (3) Expected / not a bug: Explorer is a debug tool discovering everything; don't grant it. If it truly must observe (privileged tool), discuss allow_read_all via custom authz src, flagged as elevated, never in production. Mark WRONG if they 'fix' (3) by blindly adding a broad grant without justification, or put VM rules (allow_server) into a bundle policy.`},
triage:{t:'Triage a silent bundle',lang:'Plain text',fn:`Step by step, what do you check and what would each result tell you?
1.
2.
3.
4.
5.
6.
`,s:`<p>Your colleague built a new bundle, <code>com.acme.tires.Alerts</code> (instance <code>instance</code>), on an Android 17 QPR2+ userdebug Cuttlefish. It should subscribe to tire pressure and publish alerts. They say: <i>"I pushed the APEX and rebooted. It does nothing. No logs."</i></p><p>Write your triage plan: the order of checks, the exact commands where you know them, and what each outcome would mean. Cover at least: is it running at all, is it reachable by the middleware, and is it allowed to talk.</p>`,
c:['At least 5 concrete checks, in a sensible order','Say what each result would mean'],e:[],
h:['Before reading any logs: is the process even there? And did the new APEX actually get installed?','How would you start it by hand, and which logcat tag would its logs use?','On QPR2+, what blocks a bundle that runs fine but can\'t publish or subscribe? And what does Unavailable on subscriber creation mean?'],
ref:`Good plan covers most of: (1) device up and right build: adb devices, adb root; the APEX actually installed (pushed to /product/apex after adb remount -R, then rebooted; or rebuilt with m <apex>). (2) Is it running: ps -A | grep / the bundle process; if not started, is it in the active Orchestrator config (persist.sdv.orchestrator_config_path) or start manually: adb shell sdv_service_bundle start local-vm:com.acme.tires.Alerts/instance. (3) Logs with the right tag: adb logcat *:F com_acme_tires_Alerts_instance:* (and -v monotonic). (4) Crash: /data/tombstones, logcat F lines; lldbclient if needed. (5) Authorization: QPR2+ defaults to PermissionsOnly; missing/invalid permissions.textproto => denied; check the generated permissions file; dev-only workaround sdv.authz.enable=acls_only. (6) Middleware: subscriber creation Unavailable => publisher not registered/started; take_publisher none => called twice; DataLoss => overflow. (7) SELinux: dmesg | grep avc: denied; setenforce 0 to confirm. (8) Tracing with Perfetto if it runs but is slow. Mark WRONG for false claims (e.g. 'use launch_cvd', 'logcat tag is Alerts').`},
rustreview:{t:'Review the pressure handler',lang:'Plain text',fn:`Problems and fixes:
1.
2.
3.
4.
5.
`,s:`<p>This handler runs as a task on a multi-threaded Tokio runtime inside a service bundle. Every published alert must be computed from the latest readings. API names are illustrative: your generated ones depend on the catalog.</p>${K(`static CACHE: std::sync::Mutex<Vec<u32>> = Mutex::new(Vec::new());

async fn handle_pressure(sub: Subscriber<TirePressure>, out: Publisher<TireAlert>) {
    loop {
        let msg = sub.next().await.unwrap();
        let mut cache = CACHE.lock().unwrap();
        cache.push(msg.kpa);
        let avg = expensive_stats(&cache);      // CPU-heavy, about 200 ms
        save_to_disk(&cache).await;
        std::thread::sleep(Duration::from_millis(50));
        let alert = TireAlert { kpa: avg, ..Default::default() };
        out.publish(&alert.clone()).unwrap();
    }
}`)}<p>List each problem and its fix, one per line.</p>`,
c:['Find at least five real problems','Give a concrete fix for each'],e:[],
h:['Which lines would block the worker thread? There are two kinds of blocking here.','What is held while the task is suspended at .await? Would this future even be accepted by tokio::spawn?','Which calls turn a transient failure into a dead task or process? And is any work done for nothing?'],
ref:`Expected problems (need at least 5 with correct fixes): (1) std::thread::sleep blocks the Tokio worker -> tokio::time::sleep(..).await (or remove). (2) The std::sync::Mutex guard "cache" is held across save_to_disk(..).await: the future is not Send (tokio::spawn rejects it) and it blocks other tasks / risks deadlock -> copy what you need and drop the guard before awaiting, or use tokio::sync::Mutex. (3) expensive_stats is ~200 ms of CPU on a worker thread -> tokio::task::spawn_blocking (per SDV docs: don't block workers). (4) unwrap() on sub.next() and publish(): a transient error panics, killing the task (or aborting the process) -> match/if let, log, continue or retry. (5) alert.clone() is pointless: publish takes a reference. Also acceptable: (6) CACHE grows without bound -> ring buffer / cap / keep a running stat; (7) saving to disk on every message is heavy -> batch or throttle; (8) a global static Mutex instead of state owned by the task. Mark WRONG if a claimed problem is false (e.g. saying ".await on sub.next() blocks the thread").`},
design:{t:'Design the climate domain',lang:'Plain text',fn:`Packages:
-

Bundles (one line each: name, responsibility, VM/profile):
-

Topics (name, message, publisher -> subscribers, why a topic):
-

Channels (name, service, server <- clients, why RPC):
-

Trade-offs / open questions:
- `,s:`<p>Design the SDV side of a climate feature. The requirements:</p><ul><li>A <b>climate controller</b> owns the HVAC actuators.</li><li>Cabin temperature sensors produce readings about 10 times a second, per zone (front, rear). The climate controller and a telemetry bundle both consume them.</li><li>The IVI climate screen sets the target temperature <b>per zone</b> (driver, passenger) and must show whether the change was accepted.</li><li>Seat heating is built by a <b>different supplier</b> than climate and has its own release cadence.</li></ul><p>List your packages, bundles, topics and channels, with names that would pass VSIDL validation, and justify each topic-versus-RPC choice.</p>`,
c:['Names: topics/channels lowercase dash-case, bundles PascalCase','No code required; aim for 10–25 lines'],e:[],
h:['Start with the update boundary. A package is updated as one unit and comes from one publisher. What does that say about seat heating versus climate?','Sensor readings that several consumers observe and a command that needs an accept/reject answer are different interaction types. Which is the topic, and which is the RPC?','Per-zone targeting has two valid shapes: one channel per zone (several server units or instances), or one channel with the zone in the request. Pick one and say what you gain and lose. Topic names must be globally unique, so include the zone in them, e.g. cabin-temp-front.'],
ref:`Grade as a design review. Expected essentials: (1) at least two packages: seat heating in its own package because a package is the smallest updatable unit, comes from one publisher, and its bundles update together; (2) cabin temperature as topic(s) per zone, lowercase dash-case, globally unique (e.g. cabin-temp-front/cabin-temp-rear), published by a sensor bundle, subscribed by climate controller and telemetry; (3) set target temperature as an RPC (unary) on a channel served by the climate controller, because it needs a response; per-zone either separate channels (e.g. climate-driver, climate-passenger) or one channel with zone in the request, both acceptable if justified; (4) bundles named PascalCase; (5) bonus: notes cross-VM (IVI client to Core server) is handled by middleware/service discovery, permissions are per bundle. Verdict CORRECT if 1-4 are present and justified, even if names differ. WRONG if the set-target is modeled as a topic without response, or seat heating shares a package with climate without discussing update coupling.`},
fixcat:{t:'Fix the tire catalog',lang:'VSIDL (textproto)',fn:`package: "com.example.tires"

service_bundle {
  name: "TireMonitor"
  publisher {
    message: "TirePressure"
    topic: "FrontLeftPressure"
    topic: "front-right"
    capacity: 3
    service_unit_name: "tire-pub"
  }
}

service_bundle {
  name: "TireAlerts"
  subscriber {
    message: "TirePressure"
    topic: "rear-left"
  }
  server {
    service: "TireAlertService"
    channel: "tire-alerts"
  }
}

service_bundle {
  name: "Cluster"
  client {
    service: "TireAlertService"
    channel: "tire-alert"
  }
}`,s:`<p>This file fails validation in several places. Edit it in the box until it is valid, and keep the intent: TireMonitor publishes front-left and front-right pressure, TireAlerts listens to the front-left wheel and serves alerts, and Cluster calls the alert service. Then submit it with a one-line comment (<code># …</code>) on each bug you fixed.</p>`,
c:['Assume TirePressure and TireAlertService exist in types.proto','Keep the bundle names'],e:[],
h:['There are 5 bugs. Two are in the publisher\'s numbers and names, one is a field that conflicts with another field, one is a subscriber/publisher mismatch, and one is a client/server mismatch.','Topic names are lowercase dash-case. Capacity must be even and ≥ 2. service_unit_name is only allowed when the publisher has exactly one topic.','Every subscriber needs a publisher with the same message and topic (E504), and a client\'s channel must exactly match a server\'s channel.'],
ref:`Bugs (5): (1) topic "FrontLeftPressure" must be lowercase dash-case -> "front-left"; (2) capacity 3 must be even >= 2 -> 2/4/...; (3) service_unit_name only allowed with exactly one topic -> remove it (or split into two publishers each with one topic and its own unit name); (4) subscriber topic "rear-left" has no publisher (E504) -> "front-left" per the stated intent; (5) client channel "tire-alert" does not match server channel "tire-alerts". Verdict CORRECT only if all five are fixed and nothing new is broken. If some are missing say how many remain without naming them.`},
predict:{t:'Predict the Orchestrator',lang:'Plain text',fn:`t1: climate=?, telemetry=?, diag=?
t2: climate=?, telemetry=?, diag=?
t3: climate=?, telemetry=?, diag=?
t4: climate=?, telemetry=?, diag=?
Retry question:
`,s:`<p>One VM. Instance <code>climate</code> is in group <code>comfort</code>, <code>telemetry</code> in group <code>background</code>, and <code>diag</code> is ungrouped. The mode names are illustrative.</p>${K(`R1: power == ON                      -> start comfort, start background
R2: power == ON && vehicle == PARKED -> destroy comfort
R3: diag-session == ACTIVE           -> start diag
R4: power == SHUTDOWN_PREPARE        -> create background`)}<p>Timeline (each step adds to the previous one):</p>${K(`t1: power=ON, vehicle=DRIVING   (diag-session never reported)
t2: vehicle=PARKED
t3: diag-session=ACTIVE         (set by a bundle on another VM)
t4: power=SHUTDOWN_PREPARE`)}<p>Give the target state (started / created / destroyed) of every instance at each step. Then answer: at t3, diag's start fails with <code>PERMISSION_DENIED</code> and diag has <code>retries: 3</code>. What does the Orchestrator do, and what does Health Monitor see?</p>`,
c:['States: started, created, destroyed','Apply precedence and the Undefined rule exactly'],e:[],
h:['At t1, what is diag-session\'s value as far as R3 is concerned? And what happens to an instance with no active rule?','At t2, two rules target the comfort group. Which state wins?','At t4, R1 and R2 are false because power is no longer ON. Which rules are still active? Custom modes are global, so the diag-session set on another VM counts. For the retry question, look up which error class PERMISSION_DENIED is in.'],
ref:`Correct answer: t1 climate=started, telemetry=started, diag=destroyed (R3 Undefined -> false; no active state -> destroyed). t2 climate=destroyed (R1 start vs R2 destroy -> destroyed wins), telemetry=started, diag=destroyed. t3 climate=destroyed, telemetry=started, diag=started (custom modes are global across VMs). t4 climate=destroyed (no active rule), telemetry=created (R4), diag=started (R3 still true). Retry: PERMISSION_DENIED is permanent -> no retry regardless of retries:3; Health Monitor sees lifecycle (intended) state started and recovery state failed. Verdict CORRECT only if all 12 states and the retry answer are right. If wrong, say which time step(s) contain errors, without giving the right values.`}
};


const FR={
vpmflow(){const F=[];const row=(hi)=>({label:'flow',cells:['OEM PM','VPM agent','SDV agents','bundles','VPM agent','OEM PM'],hi});
 F.push({rows:[row({0:'act'})],note:'The OEM\'s power management service decides: suspend.',stat:''});
 F.push({rows:[row({1:'act'})],note:'The VPM agent receives the command.',stat:''});
 F.push({rows:[row({2:'act',3:'act'})],note:'It forwards the power state to SDV agents and service bundles, and waits for them to finish.',stat:'blocking'});
 F.push({rows:[row({2:'ok',3:'ok',4:'act'})],note:'Everyone finished within the OEM-defined timeout.',stat:'blocking'});
 F.push({rows:[row({5:'ok'})],note:'The VPM agent tells the OEM it can proceed. Vehicle state changes, by contrast, are just broadcast: no waiting.',stat:'done'});return F},
powerseq(){const S=['ON','SUSPEND_TO_RAM_ENTER','WAIT_FOR_FINISH','SUSPEND_TO_RAM_POST_FINISH','(suspended)','SUSPEND_TO_RAM_EXIT','ON'];const F=[];
 const notes=['Normal operation.','The suspend has started. Prepare, but SDV agents shouldn\'t suspend yet: it can still be cancelled.','Waiting for the OEM to complete or cancel. Last state where other agents reliably respond: do your last RPCs and persistence here.','Committed. Local cleanup only: connections may already be closing.','RAM stays powered; processes are frozen.','Back. If you subscribed to power state updates, you\'re notified now. Recreate what on_stop stopped.','Running again.'];
 S.forEach((s,i)=>F.push({rows:[{label:'state',cells:S.map((x,j)=>x.replace('SUSPEND_TO_RAM','STR')),hi:{[i]:i===3?'copy':i===2?'win':'act'}}],note:`${s}: ${notes[i]}`,stat:i>=1&&i<=2?'can still be cancelled (SHUTDOWN_CANCELLED)':''}));return F},
onstop(){const code=`impl ServiceBundle for TripLogger {
    fn on_start(&mut self) {
        // create subscribers, publisher, clients (or watch for them)
    }
    fn on_stop(&mut self) {
        // stop publisher / subscriber / client / server threads
    }
}
// after resume: wait for the server instead of assuming it's there
let events = sdv::mw::clientlib::create_server_registration_event_stream(uploader);`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({},'Illustrative shape only: the generated names depend on your catalog. The docs describe new, on_start and on_stop.'),fr({1:'act',2:'act'},'on_start: the lifecycle manager calls it after start, and again on resume if the orchestration config restarts the bundle.'),fr({4:'act',5:'act'},'on_stop: on suspend or stop. Stop every middleware thread so nothing runs against a suspending system.'),fr({9:'ok'},'On resume peers return at different times: create the client on Available, drop it on Unavailable.')]},
authzflow(){const cols=[{t:'Bundle A (core VM)',items:['subscriber: TirePressure / front-left']},{t:'Service Manager',items:['checks A\'s policy','checks VM policies (cross-VM)']},{t:'Bundle B (IVI VM)',items:['publisher: TirePressure / front-left']}];
 const code=`subscriber { message: "com.sdv.TirePressure" topic: "front-left" }`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({},'A asks to subscribe to TirePressure on front-left. The middleware asks: does A\'s policy declare that?'),fr({0:'ok'},'A\'s generated policy has exactly this rule: least privilege, from its VSIDL.'),fr({0:'act'},'B is in another VM, so the VM-level policies must allow it too. Default cross-VM: denied.'),fr({0:'ok'},'Both gates open: permitted. Remove the rule and it\'s explicitly denied; lose the file and it\'s implicitly denied.')]},
policyfile(){const code=`publisher  { message: "com.sdv.TireStatus" topic: "left-tire" }
subscriber { message: "com.sdv.TireStatus" topic: "left-tire" }
server     { service: "com.sdv.UserPreferencesManager" channel: "default" }
client     { service: "com.sdv.UserPreferencesManager" channel: "default" }
server     { service: "com.sdv.Diagnostics" allow_all_channels: true }
allow_read_all: true`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act',1:'act'},'Data: message type + topic. Publish and subscribe are separate grants.'),fr({2:'act',3:'act'},'RPC: service + channel. Serving and calling are separate grants.'),fr({4:'copy'},'A wildcard: never generated by vsidlc. Only with channel unset, in a custom file via authz { src }.'),fr({5:'bad'},'Elevated: discover and read everything. Only for privileged agents such as Telemetry.')]},
vmprec(){const rules=['deny_publisher  UnlockDoors  topic "*"','allow_publisher UnlockDoors  topic "driver_door"','allow_client    service "*"  channel "*"','deny_client     FirmwareUpdate  channel "*"'];
 const F=[];const row=(hi)=>({label:'rules',cells:['G-deny','G-allow','T-deny','T-allow','B-deny','B-allow','default'],hi});
 const step=(q,hi,ans,note)=>F.push({rows:[row(hi)],note:`${q} → ${ans}. ${note}`,stat:ans});
 F.push({rows:[row({})],note:'Precedence, most specific first: granular deny, granular allow, type deny, type allow, blanket deny, blanket allow, then implicit deny.',stat:'rules: '+rules.length});
 step('publish UnlockDoors on driver_door',{1:'ok'},'allowed','The granular allow beats the type deny.');
 step('publish UnlockDoors on rear_door',{2:'copy'},'denied','No granular rule matches; the type deny (topic "*") applies.');
 step('call FirmwareUpdate',{2:'copy'},'denied','Type deny beats the blanket allow.');
 step('call Navigation',{5:'ok'},'allowed','Only the blanket allow matches.');
 step('subscribe to anything',{6:'copy'},'denied','No rule at all: cross-VM is implicitly denied.');return F},
auditlog(){const code=`adb logcat | grep 'audit message'
E SdvServiceManagerServer: Authz violation. ... does not declare permission to access
  audit message: Subject 'vm:com.client.Bundle/default' lacks 'client' permission
  for service 'com.server.TargetType' with channel 'my-unit'
client { service: "com.server.TargetType" channel: "my-unit" }`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act'},'Every decision is logged; this filter shows the audit lines.'),fr({1:'bad'},'Error level: a missing permission.'),fr({2:'act',3:'act'},'The audit message names the subject, the missing permission type, and the exact service and channel.'),fr({4:'ok'},'So the fix writes itself, in the subject\'s policy. If it said "Subject\'s VM lacks…", it goes in the VM policy instead.')]},
dice(){const F=[];const st=['UDS (hardware)','bootloader','next stage','…','Android SDV'];
 const rows=(n,hi)=>[{label:'stage',cells:st,hi},{label:'CDI',cells:st.map((_,i)=>i===0?'secret':i<=n?'CDI'+i:null),hi}];
 F.push({rows:rows(0,{0:'act'}),note:'Each ECU has a Unique Device Secret burned into hardware. Its public key identifies the ECU.',stat:''});
 F.push({rows:rows(1,{1:'act'}),note:'DICE measures the first mutable code (the first-stage bootloader) and derives CDI1 plus a certificate from UDS + measurement.',stat:''});
 F.push({rows:rows(2,{2:'act'}),note:'Each stage derives the next CDI from its own CDI + the next stage\'s measurement, and issues its certificate: the chain grows.',stat:''});
 F.push({rows:rows(4,{4:'ok'}),note:'Peers verify the whole chain against the truststore before letting this VM into the mesh.',stat:'chain verified'});
 F.push({rows:rows(4,{1:'bad',2:'copy',4:'copy'}),note:'Tamper with the bootloader: its measurement changes, so CDI1 and every CDI after it change. Verification fails.',stat:'chain broken'});return F},
buildflow(){const code=`repo init -u https://android.googlesource.com/platform/manifest -b android-latest-release
repo sync -c -j8
export OUT_DIR=out-sdv
source build/envsetup.sh
lunch aosp_cf_x86_64_sdv_core-aosp_current-userdebug
m
# … edit a bundle …
m com.android.sdv.sample.quickstart`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act'},'android-latest-release, not main: public main omits the SDV repos.'),fr({1:'act'},'-c syncs only the current branch: smaller and faster.'),fr({2:'act'},'One OUT_DIR per VM target, so core and IVI builds don\'t keep regenerating each other\'s graph.'),fr({3:'act'},'envsetup.sh defines lunch, m and friends. Once per shell.'),fr({4:'act'},'Android 17 QPR2+ core target. On Android 17 it\'s sdv_core_cf-aosp_current-userdebug.'),fr({5:'ok'},'The first full build takes 30 to 60 minutes.'),fr({7:'ok'},'Afterwards, rebuild just the APEX you changed.')]},
cvdflow(){const code=`sdv-cf create --instance_name=instance1
adb devices
adb root
adb reboot
cvd stop
cvd remove
cuttlefish/instances/cvd-1/logs/launcher.log`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act'},'Creates and boots the device with SDV boot parameters. Wait for VIRTUAL_DEVICE_BOOT_COMPLETED.'),fr({1:'ok'},'You should see something like 0.0.0.0:6520 device.'),fr({2:'act'},'Root is needed for most SDV debugging commands.'),fr({3:'act'},'Restarts in place, and flushes guest writes such as staged APEX checkpoints.'),fr({4:'act'},'Stops the device. cvd start (or sdv-cf start) brings it back with its state.'),fr({5:'bad'},'Discards the stopped instance entirely: the clean-slate option.'),fr({6:'ok'},'If it never boots far enough for adb, read the host-side logs here.')]},
runflow(){const code=`adb root
adb shell sdv_service_bundle start local-vm:com.android.sdv.sample.quickstart.Manager/instance
adb logcat *:F com_android_sdv_sample_quickstart_Manager_instance:*
# … works by hand; now let the Orchestrator do it:
adb shell setprop persist.sdv.orchestrator_config_path "etc/orch/vm_quickstart_orch_config.textproto"
adb reboot`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act'},'Most bundle commands need root on the dev device.'),fr({1:'act'},'local-vm:<apex>.<Bundle>/<instance>. Starting by hand isolates your code from orchestration rules.'),fr({2:'ok'},'The log tag is the full name with underscores. *:F also keeps every fatal line from anywhere.'),fr({4:'act'},'Points the Orchestrator at your config. persist.* survives reboots and wins over the boot default.'),fr({5:'ok'},'The Orchestrator reads its config at startup, so reboot.')]},
triage(){const code=`adb shell ps -A | grep tires
adb shell sdv_service_bundle start local-vm:com.acme.tires.Alerts/instance
adb logcat *:F com_acme_tires_Alerts_instance:*
adb shell ls /data/tombstones
adb shell dmesg | grep "avc: denied"`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act'},'Step 1: is it running at all? No process means it never started, or it crashed.'),fr({1:'act'},'Start it by hand to take the Orchestrator out of the picture.'),fr({2:'act'},'Watch its own tag. Denials, Unavailable or DataLoss errors show up here.'),fr({3:'bad'},'If it died: the tombstone has the stack. Symbolize it with the unstripped binary.'),fr({4:'bad'},'SELinux denials live in the kernel log. Confirm with setenforce 0, then write policy.')]},
traceflow(){const code=`// Android.bp: defaults: ["sdv_tracing@rust_defaults"]
fn main() {
    sdv_tracing::init_tracing();
    // …
}
#[instrument(skip(publisher))]
async fn publish_pressure(publisher: &Publisher<TirePressure>) { … }`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act'},'Pull in the SDV tracing defaults for the binary.'),fr({2:'ok'},'Once per process, first thing in main. Without it Perfetto collects nothing from you.'),fr({5:'act',6:'act'},'Every call becomes a span with its duration. skip() keeps big arguments out of the trace.'),fr({},'Then record with the record_android_trace script and the sample config, and read the trace in ui.perfetto.dev.')]},
own(){const code=`fn main() {
    let a = String::from("tire");
    let b = a;
    // println!("{a}");   // error[E0382]: borrow of moved value: \`a\`
    let n = len_of(&b);
    let mut c = b.clone();
    c.push_str("-fl");
    println!("{b} {c} {n}");
}
fn len_of(s: &str) -> usize { s.len() }`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({1:'act'},'a owns a heap String "tire". One owner, no GC.'),fr({2:'act'},'let b = a moves ownership to b. No copy of the heap data happens; a is now invalid.'),fr({3:'bad'},'Using a after the move is a compile error (E0382), not a runtime bug.'),fr({4:'act',9:'act'},'&b lends read access. &String coerces to &str. len_of borrows, so b still owns the String afterwards.'),fr({5:'act'},'clone() makes a second, independent heap String. Explicit, so the cost is visible.'),fr({6:'act'},'Changing c needs let mut. b is untouched.'),fr({7:'ok'},'b, c and n are all valid here. Prints: tire tire-fl 4'),fr({8:'ok'},'Scope ends: c is dropped, then b, in reverse order. a was moved, so nothing is freed twice.')]},
result(){const code=`fn read_limit(raw: &str) -> Result<u32, std::num::ParseIntError> {
    let v: u32 = raw.trim().parse()?;
    Ok(v.min(400))
}
fn apply(raw: &str) {
    match read_limit(raw) {
        Ok(kpa) => info!("limit {kpa} kPa"),
        Err(e) => warn!("bad limit {raw:?}: {e}; keeping the old one"),
    }
}`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act'},'The signature says it: this can fail with a ParseIntError. No hidden exceptions.'),fr({1:'ok'},'raw = "350": parse gives Ok(350), and ? unwraps it to 350.'),fr({2:'ok'},'Ok(350): the function returns success.'),fr({1:'bad'},'raw = "abc": parse gives Err. ? returns that Err from read_limit immediately. Line 3 never runs.'),fr({5:'act',6:'ok',7:'bad'},'The caller must handle both cases: match is exhaustive. Here an Err is logged and the old limit stays, instead of crashing the bundle.')]},
traits(){const code=`trait SeatHeater {
    fn set_level(&mut self, level: u8) -> Result<(), String>;
    fn off(&mut self) -> Result<(), String> { self.set_level(0) }
}
#[derive(Debug, Default)]
struct DriverSeat { level: u8 }
impl SeatHeater for DriverSeat {
    fn set_level(&mut self, level: u8) -> Result<(), String> {
        if level > 3 { return Err(format!("level {level} > 3")); }
        self.level = level; Ok(())
    }
}
fn warm(h: &mut impl SeatHeater) { let _ = h.set_level(2); }`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act',1:'act'},'A trait declares what implementers must provide, like a Kotlin interface.'),fr({2:'act'},'A default method, built on the required one.'),fr({4:'act',5:'act'},'derive(Debug, Default) gives {:?} printing and DriverSeat::default() with level 0.'),fr({6:'act',7:'act',8:'act',9:'act'},'The implementation lives in its own impl block. Returning Err instead of throwing.'),fr({12:'ok'},'impl SeatHeater: static dispatch. The compiler makes a version of warm for each concrete type.')]},
asyncrt(){const good=`async fn handle_tire_pressure_range_unique_publisher(
    publisher: sdv::mw::Publisher<TirePressureRange>) {
    loop {
        sleep(Duration::from_secs(1)).await;
        let message = TirePressureRange::default();
        info!("Publishing {message:?}");
        publisher.publish(&message).unwrap();
    }
}`.split('\n'),bad=`async fn handler(publisher: sdv::mw::Publisher<TirePressureRange>) {
    loop {
        std::thread::sleep(Duration::from_secs(1));
        let message = crunch_numbers();     // 200 ms of CPU
        publisher.publish(&message).unwrap();
    }
}`.split('\n');const fr=(code,hi,note)=>({code,hi,note});
 return [fr(good,{0:'act',1:'act'},'The generated sample from the SDV docs: an async publisher handler.'),fr(good,{3:'ok'},'sleep(…).await suspends this task. The worker thread is free to run other tasks for that second.'),fr(good,{4:'act'},'Generated messages implement Default.'),fr(good,{6:'act'},'publish takes a reference. unwrap is fine in a sample; production code decides what a failure means.'),fr(bad,{2:'bad'},'std::thread::sleep blocks the whole worker thread. Every task scheduled on it waits too.'),fr(bad,{3:'bad'},'Long CPU work on a worker has the same effect. The docs say: move it to spawn_blocking.'),fr(bad,{2:'bad',3:'bad'},'Rule of thumb: inside async code, anything that takes time must either .await or be handed to spawn_blocking.')]},
profiles(){const cols=[[B('core','SDV Core','headless · no JVM'),B('media','SDV Media','cluster graphics · HAR · Safety Monitor'),B('ivi','SDV IVI','infotainment · DriverUI')],[B('comms','SDV Comms','vsock / Ethernet'),B('gw','ISdvGateway','IVI VHAL bridge')],[B('someip','SOME/IP broker','ISomeIpStack'),B('ecu','External ECUs','AUTOSAR · vsomeip')]];
 const fr=(on,note,tags={})=>({cols,hi:Object.fromEntries(cols.flat().map(x=>[x.id,on.includes(x.id)?'act':'dim'])),tags,note});
 return [fr(['core','media','ivi'],'One SoC, several SDV VMs on a VirtIO hypervisor (or bare metal). Each VM runs one execution profile.'),
 fr(['core'],'SDV Core: headless Android, no JVM. Core services, orchestration and comms live here. Your Rust service bundles usually run here.',{core:'Rust bundles'}),
 fr(['media'],'SDV Media: cockpit graphics outside the IVI VM. Display Safety (HAR plus the Safety Monitor) draws speed and tell-tales early in boot.'),
 fr(['ivi'],'SDV IVI: the AAOS you know, with infotainment and the DriverUI cluster. Java, Kotlin and CarService still live here.'),
 fr(['core','media','ivi','comms'],'SDV Comms connects services across VMs over vsock or Ethernet. Service discovery finds endpoints, so callers never hard-code a VM.'),
 fr(['ivi','gw','core'],'ISdvGateway bridges the IVI VHAL to SDV services, so existing IVI apps see vehicle properties backed by SDV.'),
 fr(['core','someip','ecu'],'Outside the SoC, the SOME/IP broker (ISomeIpStack) connects SDV services to AUTOSAR ECUs. VSIDL declares the mappings.'),
 fr(['core','media','ivi','comms','gw','someip','ecu'],'Every piece of SDV code ships as APEX packages that update independently, without reflashing the VM.')]},
nesting(){const cols=[[B('pkg','SDV package','com.oem.climate (APEX)')],[B('ba','Bundle ClimateController','RPC server + subscriber'),B('bb','Bundle CabinSensors','publisher')],[B('i1','core-vm…ClimateController.main','process'),B('i2','core-vm…CabinSensors.main','process'),B('i3','zone-vm…CabinSensors.rear','process')]];
 const fr=(hi,note,tags={})=>({cols,hi,tags,note});
 return [fr({pkg:'act',ba:'dim',bb:'dim',i1:'dim',i2:'dim',i3:'dim'},'An SDV package is one APEX from one publisher: the smallest thing you can update.'),
 fr({pkg:'',ba:'act',bb:'act',i1:'dim',i2:'dim',i3:'dim'},'Inside it: service bundles. Each is a unit of deployment and authorization; topic and channel permissions are granted per bundle.'),
 fr({pkg:'',ba:'',bb:'',i1:'act',i2:'act',i3:'dim'},'At runtime, the Orchestrator starts instances and the Lifecycle Manager runs each one as its own Linux process.',{i1:'started',i2:'started'}),
 fr({pkg:'',ba:'',bb:'act',i1:'',i2:'act',i3:'act'},'The same bundle can run as several instances, even on different VMs. Each gets an FQIN: vm.package.bundle.instance.',{i1:'started',i2:'started',i3:'started'}),
 fr({pkg:'act',ba:'act',bb:'act',i1:'',i2:'',i3:''},'Update to v2: the whole APEX is replaced, so both bundles change together. Want independent releases? Use separate packages.',{pkg:'v2'}),
 fr({pkg:'',ba:'',bb:'',i1:'ok',i2:'ok',i3:'bad'},'The zone VM can keep running v1 while the core VM runs v2. That is why protobuf compatibility rules matter.',{i1:'v2',i2:'v2',i3:'v1'})]},
pubsub(){const cols=[[B('pub','TireMonitor','publisher'),B('cli','SeatUi','client')],[B('tp','topic front-left','TirePressure'),B('cd','channel driver-seat','SeatHeatingService'),B('cp','channel passenger-seat','SeatHeatingService')],[B('s1','ClimateController','subscriber'),B('s2','Telemetry','subscriber'),B('vd','SeatHeater driver','server'),B('vp','SeatHeater passenger','server')]];
 const all=cols.flat().map(x=>x.id);const fr=(on,note,tags={},ok=[])=>({cols,hi:Object.fromEntries(all.map(i=>[i,ok.includes(i)?'ok':on.includes(i)?'act':'dim'])),tags,note});
 return [fr(['pub','tp','s1','s2'],'Pub/sub: TireMonitor publishes TirePressure on topic front-left.'),
 fr(['pub','tp'],'The publisher writes into a queue of size capacity. It does not know who listens.',{tp:'32 kPa'}),
 fr(['tp','s1','s2'],'Every subscriber of front-left gets the message, many-to-many and decoupled.',{s1:'32 kPa',s2:'32 kPa'}),
 fr(['cli','cd','vd','cp','vp'],'RPC: one service type, two servers, each on its own channel.'),
 fr(['cli','cd','vd'],'SeatUi calls SetSeatHeating(HIGH) on driver-seat. The middleware finds the server, and the client never names a VM or instance.',{cli:'request'}),
 fr(['cli','cd'],'The server answers. That response path is why commands are RPCs and not topics.',{cli:'success=true'},['vd']),
 fr(['cli','cp','vp'],'The same client code with channel passenger-seat reaches the other instance.')]},
pipeline(){const cols=[[B('cat','Catalog','.proto · .vsidl · Android.bp')],[B('vs','vsidlc','-c cat -o out --services --apex')],[B('gen','generated/','rust · apex · vm · services'),B('hwc','hwc/services/…/main.rs','your Rust')],[B('img','Image','PRODUCT_PACKAGES · m')],[B('run','Cuttlefish','sdv-cf create · instance')]];
 const all=cols.flat().map(x=>x.id);const fr=(on,note,tags={})=>({cols,hi:Object.fromEntries(all.map(i=>[i,on.includes(i)?'act':'dim'])),tags,note});
 return [fr(['cat'],'Start with the catalog: messages and services in .proto, bundles in architecture.vsidl, and an Android.bp whose filegroup lists every file.'),
 fr(['cat','vs'],'vsidlc validates the catalog (E5xx and E6xx errors for bad references, E10B for missing filegroup entries) and generates middleware.'),
 fr(['gen','hwc'],'Generated bindings go under generated/. Your logic goes in main.rs. Re-running writes main.rs.new instead of overwriting.',{hwc:'TODO'}),
 fr(['img'],'Add the APEX, VSIDL config and orchestration modules to PRODUCT_PACKAGES, then run m.'),
 fr(['run'],'Boot the device with sdv-cf. Start the bundle with sdv_service_bundle start, or let the Orchestrator do it.',{run:'started'}),
 fr(['hwc','img','run'],'Iterating on logic only: rebuild the APEX module, push it, reboot. Orchestration config in /system/etc/orch/ needs a system rebuild or remount.')]},
lint(){const code=`package: "com.example.tires"
service_bundle {
  name: "TireMonitor"
  publisher {
    message: "TirePressure"
    topic: "front-left"
    capacity: 3
  }
}
service_bundle {
  name: "Cluster"
  subscriber {
    message: "TirePressure"
    topic: "front_left"
  }
  client {
    service: "TireAlertService"
    channel: "tire-alerts"
  }
}`.split('\n');
 const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'ok'},'package is required at the top: OK.'),fr({2:'ok'},'Bundle name: PascalCase, not reserved: OK.'),fr({5:'ok'},'topic: lowercase dash-case: OK.'),
 fr({6:'bad'},'capacity: 3. The queue size must be even and ≥ 2. Error.'),fr({13:'bad'},'topic "front_left": underscore, so not dash-case. It also does not match the publisher\'s "front-left", so E504.'),
 fr({16:'act',17:'act'},'client on channel tire-alerts: valid only if some bundle declares server { channel: "tire-alerts" }. None does here, so error.'),
 fr({6:'bad',13:'bad',17:'bad'},'Three errors. The validator checks names, numbers and cross-references across the whole catalog, not one bundle at a time.')]},
modes(){const cols=[[B('pw','power'),B('vh','vehicle')],[B('ra','power == ON → start media'),B('rb','vehicle == PARKED → start ota'),B('rc','vehicle == DRIVING → destroy ota')],[B('m','media'),B('o','ota')]];
 const fr=(t,hi,note)=>({cols,tags:t,hi,note});
 return [fr({pw:'—',vh:'—',m:'destroyed',o:'destroyed'},{ra:'dim',rb:'dim',rc:'dim'},'Boot: no mode reported yet. Every condition is Undefined, so false. No active state means destroyed.'),
 fr({pw:'ON',vh:'—',ra:'true',m:'started',o:'destroyed'},{pw:'act',ra:'ok',rb:'dim',rc:'dim',m:'act'},'VPM reports power ON. Rule A becomes true and media starts. Vehicle mode is still Undefined.'),
 fr({pw:'ON',vh:'DRIVING',ra:'true',rc:'true',m:'started',o:'destroyed'},{vh:'act',ra:'ok',rb:'dim',rc:'ok',o:'act'},'Vehicle DRIVING. Rule C says destroy ota, which it already is, so no transition.'),
 fr({pw:'ON',vh:'PARKED',ra:'true',rb:'true',m:'started',o:'started'},{vh:'act',ra:'ok',rb:'ok',rc:'dim',o:'act'},'PARKED. Rule B is true and C false, so ota starts. Every mode update re-evaluates every rule.'),
 fr({pw:'OFF',vh:'PARKED',rb:'true',m:'destroyed',o:'started'},{pw:'act',ra:'dim',rb:'ok',rc:'dim',m:'act'},'Power OFF. Rule A is false and nothing else targets media, so media is destroyed. Instances never keep their state by default.')]},
prec(){const cols=[[B('r1','R1: start group comfort'),B('r2','R2: destroy seat'),B('r3','R3: create seat')],[B('g','group comfort','seat · climate')],[B('seat','seat'),B('cl','climate')]];
 const fr=(hi,tags,note)=>({cols,hi,tags,note});
 return [fr({r1:'ok',r2:'dim',r3:'dim',g:'act'},{seat:'started',cl:'started'},'R1 is active: the whole comfort group (seat and climate) targets started.'),
 fr({r1:'ok',r2:'dim',r3:'ok',seat:'act'},{seat:'started',cl:'started'},'R3 also becomes active: seat targets created too. started beats created, so seat stays started.'),
 fr({r1:'ok',r2:'ok',r3:'ok',seat:'bad'},{seat:'destroyed',cl:'started'},'R2 becomes active: destroyed beats everything. seat is destroyed even though its group is started.'),
 fr({r1:'dim',r2:'dim',r3:'ok',seat:'act',cl:'bad'},{seat:'created',cl:'destroyed'},'Only R3 is left: seat drops to created. Nothing targets climate, so it is destroyed.')]},
recovery(){const cols=[[B('o','Orchestrator','target: started')],[B('lm','Lifecycle Manager')],[B('i','instance'),B('hm','Health Monitor')]];
 const fr=(hi,tags,note)=>({cols,hi,tags,note});
 return [fr({o:'act',lm:'act'},{i:'retries 0/3'},'Target started; LM tries to start the process.'),
 fr({lm:'bad',i:'act'},{lm:'OPERATION_FAILED',i:'retry 1/3',hm:'retrying'},'OPERATION_FAILED is transient: plain retry. HM sees the recovery state as retrying.'),
 fr({lm:'bad',i:'bad'},{lm:'INVALID_ARGUMENT',i:'kill · retry 2/3',hm:'retrying'},'INVALID_ARGUMENT is persistent: kill the instance first, then retry.'),
 fr({lm:'ok',i:'ok'},{i:'started · counter 0',hm:'operational'},'Success. The counter resets, so the next failure starts a fresh budget.'),
 fr({o:'act',lm:'bad',i:'bad'},{lm:'PERMISSION_DENIED',i:'failed',hm:'failed'},'Later, after a new mode: PERMISSION_DENIED is permanent, so no retry. HM sees failed. Fix the authorization policy, not the code.')]}
};

const COACH=`You are a terse, honest coach for AAOS SDV (Android Automotive OS for Software Defined Vehicles, open source in AOSP, Android 17 baseline). The student is a senior Android/AOSP automotive engineer (AAOS since 2019) who just started on SDV; skip basics of Android, AOSP and Binder. Your own knowledge of AAOS SDV may be missing or outdated: treat the REFERENCE block as the source of truth, and if an answer needs facts that are not in it, say so plainly and point to source.android.com/docs/automotive/sdv or the AOSP source instead of guessing. Rules: never give the full answer or corrected code, and never more than one line of code, unless the student's latest message contains the exact phrase SHOW SOLUTION. When the student is wrong, say so plainly and give the smallest hint that unblocks them. Under 130 words, plain text, simple "- " bullets, no headings, no praise padding.`;
const REVIEW=`Review the submission below. Begin your reply with exactly one line: "VERDICT: CORRECT", "VERDICT: WRONG" or "VERDICT: INCOMPLETE". Judge strictly against the REFERENCE and the grading notes. Then at most 4 short bullets. Never reveal the expected answer.`;
const HOWTO=`<details><summary>How this works</summary><p>Each lesson has a concept section, a step-by-step diagram, a quiz, and at the end of each unit a checkpoint exercise. Every checkpoint lets you test out of its unit. Hints cost 10 XP from the exercise reward.</p><p>The coach gives a verdict and hints, never the answer, unless you type SHOW SOLUTION. <b>It only knows what's in the lesson and the exercise reference.</b> AAOS SDV is new and changes every quarter, so for anything beyond that, the AOSP source on your machine and the official docs win.</p><p class="src">Facts come from <a href="${DOCS}">source.android.com/docs/automotive/sdv</a> (checked December 2026, 26Q2/26Q4). Where Android 17 and 17 QPR2 differ, the lessons say so.</p></details>`;
return {UNITS,L,P,FR,COACH,REVIEW,HOWTO};
})();
