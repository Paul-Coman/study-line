const SDV_C=(()=>{
const UNITS=[
{n:1,t:'SDV foundations',k:'Execution profiles, service bundles, packages, topics and channels',ls:['arch','bundles','comms','c1']},
{n:2,t:'VSIDL & catalogs',k:'Protobuf types, architecture.vsidl, vsidlc, generated code, deploy loop',ls:['catalog','vsidl','codegen','c2']},
{n:3,t:'Orchestration & lifecycle',k:'Modes and conditions, state precedence, groups, retries, Lifecycle Manager',ls:['modes','prec','recovery','c3']},
{n:4,t:'Rust for service developers',k:'Ownership and borrowing for Kotlin devs, Result, traits, async/await',ls:['own','result','traits','async','c4']},
{n:5,t:'Build, run & debug',k:'Lunch targets, Cuttlefish multi-VM, sdv_service_bundle, logcat, tracing',ls:['buildenv','cvd','runbundle','debugsdv','tracesdv','c5']},
{n:6,t:'Comms authorization & attestation',k:'Authz policy, unit type ACLs, VM identity, DICE, violations',ls:['authzbasics','authzpolicy','vmpolicy','violations','attest','c6']},
{n:7,t:'Power & suspend',k:'Vehicle Mode and Power Management, suspend/resume in bundles',ls:['vpm','powerstates','suspendbundle','c7']},
{n:8,t:'Health & QoS',k:'Health Monitor heartbeats, QoS thresholds, scheduling',ls:['hmbasics','heartbeats','qosmon','c8']},
{n:9,t:'SOME/IP & IVI bridging',k:'SOME/IP broker, ISomeIpStack, ISdvGateway, VHAL mapping',ls:['someipbasics','someipmap','gatewayl','c9']},
{n:10,t:'Updates',k:'Service bundle updates, Update Manager, A/B system updates',ls:['bundleupd','umflow','abupd','c10']},
{n:11,t:'Automotive services',k:'Configuration and calibration, diagnostics, user preferences',ls:['concall','diagmgr','userprefs','c11']},
{n:12,t:'Display Safety',k:'HAR, Safety Monitor, DriverUI, chimes, cluster boot',ls:['dsarch','dshb','chimesl','c12']},
{n:13,t:'Telemetry',k:'Telemetry SDK, Rust client, metrics configuration, signal catalogs',ls:['telarch','metricscfg','datasrc','c13']},
{n:14,t:'Platform refresher',k:'Soong and Android.bp, stable AIDL, AIDL VHAL, SELinux',ls:['soongbp','aidlstable','vhalsel','c14']}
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

L.hmbasics={t:'The Health Monitor',viz:'hmflow',cards:`
<p>Every SDV VM runs a <b>Health Monitor</b> (HM). It watches four things: <b>aliveness heartbeats</b> from bundle instances (and custom OEM agents), the <b>recovery state</b> of instances after crashes, <b>communication QoS</b>, and the aliveness of SDV and OEM <b>agents</b> through Binder <code>linkToDeath</code>.</p>
<p>From that it publishes a <b>VM health report</b>, <code>VmHealth</code>, with three booleans: <code>all_monitored_service_bundles_healthy</code>, <code>all_service_bundles_alive</code> and <code>qos_violations_detected</code>. The report period comes from the VM-wide <code>HealthMonitorConfiguration</code> (<code>period_ms</code>, 100 ms recommended).</p>
<p><b>HM observes, it doesn't act.</b> Recovery (restarts) is configured in the Orchestrator; HM just watches it and flags a failed recovery, or the first crash of a bundle with no recovery configured. What to do about an unhealthy VM (diagnostics, restart, a telemetry campaign, pausing an update) is the listener's decision: the docs define no automatic escalation.</p>
<p><b>Debug:</b> <code>adb shell dumpsys com.google.sdv.ISdvAgent/hm</code> shows the monitors and every bundle's recovery, lifecycle and health state. The <code>HealthMonitorService</code> RPCs (<code>ListUnhealthyMonitoredServiceBundles</code>, <code>ListQosViolations</code>, …) return snapshots: a violation in the report may already have cleared.</p>`,
quiz:[
{q:'A bundle keeps missing heartbeats. Who restarts it?',o:[['Nobody because of HM: restarts come from Orchestrator recovery config; HM only reports',1,'HM observes and publishes VmHealth.'],['The Health Monitor',0,'HM doesn\'t act on violations.'],['The VPM agent',0,'Power management is unrelated.']]},
{q:'all_service_bundles_alive becomes false when:',o:[['An agent crashes or a bundle fails recovery',1,'Liveness, not heartbeat health.'],['A heartbeat is late',0,'That affects all_monitored_service_bundles_healthy.'],['QoS latency is exceeded',0,'That sets qos_violations_detected.']]},
{q:'ListQosViolations returns nothing, but the last report flagged one. Likely reason:',o:[['RPCs return snapshots; the violation may have cleared',1,'The docs warn about exactly this.'],['The report was wrong',0,'Timing, not error.'],['QoS is disabled',0,'Then the report wouldn\'t flag it.']]}
]};

L.heartbeats={t:'Heartbeats and their timing',viz:'hbtimeline',cards:`
<p>A monitored instance publishes <code>ServiceHeartbeat</code> (one required <code>timestamp</code>, from <code>libhealth_api</code>). The topic name doesn't matter: HM finds publications by message type.</p>
<p>Its <code>HealthConfiguration</code> has four required fields, all in ms:<br>
• <code>initial_delay_ms</code>: max time from start to the first heartbeat.<br>
• <code>period_ms</code> (&gt; 0) and <code>num_periods</code> (&gt; 0; 1 or 2 recommended).<br>
• <code>task_duration_ms</code>: business-logic time before a heartbeat goes out.</p>
<p><b>Unhealthy when:</b> no first heartbeat within <code>initial_delay_ms</code>; or, later, nothing for <code>period_ms × num_periods + task_duration_ms</code> since the last one.</p>
<p><b>Where it comes from:</b> add <code>health</code> (and <code>qos</code>) blocks to the instance inside the <code>vm</code> block of your VSIDL; <code>vsidlc</code> generates <code>health.textproto</code> (<code>ServiceBundleHealthConfiguration</code>) and sets <code>health_config_path</code> in the manifest. Omit it to register at runtime through <code>HealthMonitorRegistrationService</code>.</p>
<p><b>In code:</b> spawn an async heartbeat task from <code>on_start</code>, keep <code>on_start</code> short, and keep beating until <code>on_stop</code> finishes. A heartbeat from a task that isn't tied to real work proves only that the process exists.</p>`,
quiz:[
{q:'period 200 ms, num_periods 2, task_duration 50 ms. Max gap before unhealthy:',o:[['450 ms',1,'200 × 2 + 50.'],['400 ms',0,'Add task_duration_ms.'],['250 ms',0,'Multiply the period by num_periods.']]},
{q:'Where should the heartbeat loop start?',o:[['An async task spawned from on_start',1,'And on_start itself stays short.'],['Inside on_start, blocking',0,'on_start must return quickly.'],['In main() before the runtime starts',0,'The middleware isn\'t up yet.']]},
{q:'Which topic name must the heartbeat use?',o:[['Any: HM discovers it by message type',1,'ServiceHeartbeat is what matters.'],['"health"',0,'No fixed name.'],['The instance name',0,'No fixed name.']]}
]};

L.qosmon={t:'QoS monitoring and scheduling',viz:'qospresets',cards:`
<p><b>QoS monitoring</b> watches a pub/sub stream from the listener's side. <code>QosMonitoringConfiguration</code> has two optional thresholds: <code>qos_period_threshold_ms</code> (max interval between messages) and <code>qos_latency_threshold_ms</code> (max gap between publication and processing). Omit one to disable that check; the docs suggest enforcing both, and ~30 ms is reasonable in-VM under normal load.</p>
<p>The <b>listener</b> publishes a <code>QosHeartbeat</code> (<code>timestamp</code>, <code>data_timestamp</code>) per received message, so the monitored message must carry its send time. Only the first publisher on a QoS topic counts.</p>
<p><b>QoS scheduling</b> is separate: CPU priority. The OEM defines presets in <code>/product/etc/lifecycle_config.textproto</code>; your APEX's <code>scheduling_config.textproto</code> (via <code>scheduling_config_path</code>) names one with <code>scheduling_preset_name</code>. Example presets: <code>NORMAL</code> (nice 0), <code>ELEVATED</code> (nice −10), <code>IDLE</code> (nice 19), <code>CUSTOM</code>.</p>
<p>The Lifecycle Manager applies <b>only the nice value</b>, to the main thread. Per-thread <code>policy</code>/<code>priority</code>/<code>cpu_affinity_ids</code> are metadata; only <b>privileged</b> bundles (<code>is_privileged: true</code>, domain <code>priority_service_bundle</code>, with <code>CAP_SYS_NICE</code>) can apply them themselves via <code>sched_setattr</code>. Note: synchronous Binder calls inherit the caller's priority; one-way calls don't.</p>`,
quiz:[
{q:'Your bundle\'s scheduling config sets SCHED_FIFO priority 50 for a worker thread. Unprivileged. What happens?',o:[['Nothing automatic: it\'s metadata; unprivileged bundles can\'t apply it',1,'LM only applies the preset nice value.'],['LM applies SCHED_FIFO',0,'LM applies only the nice value.'],['The bundle fails to start',0,'Not documented.']]},
{q:'To monitor latency, the monitored message needs:',o:[['A send timestamp, echoed as data_timestamp in QosHeartbeat',1,'Latency = processing time − send time.'],['A sequence number',0,'Not what the docs require.'],['Nothing extra',0,'Latency needs the send time.']]},
{q:'A one-way Binder call from a high-priority client runs at:',o:[['The service\'s default priority',1,'No priority inheritance for one-way calls.'],['The caller\'s priority',0,'That\'s synchronous calls.'],['Real-time priority',0,'Binder doesn\'t promote one-way calls.']]}
]};

L.c8={t:'Checkpoint: make a bundle observable',check:true,prob:'healthcfg',cards:`
<p>Configure health, QoS and scheduling for a real bundle and explain what HM reports in each failure case. When the coach confirms your answer, the unit is complete.</p>`};
L.someipbasics={t:'SOME/IP in SDV',viz:'someipflow',cards:`
<p>Most ECUs in a car speak <b>SOME/IP</b> (AUTOSAR Classic and Adaptive). SDV bridges to them so SDV services can call ECU methods and receive ECU events, and ECUs can consume SDV services, with service definitions mapped from <b>ARXML or Franca IDL</b> into VSIDL.</p>
<p><b>Three parts:</b><br>
• <b>SOME/IP broker agent:</b> proxies traffic between SDV comms and SOME/IP. It uses archetypes (RPC, data tunnel) and <b>runtime type information</b> (RTTI), because it must translate types it didn't know at compile time.<br>
• <b>SOME/IP stack:</b> wire protocol and networking behind the AIDL interface <code>ISomeIpStack</code>. It parses SOME/IP framing but forwards payloads as opaque blobs to the broker. Bring your own, or use the reference wrapper around COVESA <b>vsomeip</b> (non-production, <code>sdv_core_cf</code>/<code>sdv_core_arm64</code> only).<br>
• <b>VSIDL catalog provider:</b> supplies the RTTI and the mappings.</p>
<p><code>ISomeIpStack</code> covers availability (<code>monitor_service</code>, availability callbacks), RPC (<code>rpc_transact</code> waits, <code>rpc_oneway</code> doesn't) and events (<code>subscribe</code>, <code>publish</code>, notification callbacks). Service discovery parameters (multicast address, port) live in the stack's config, e.g. the vsomeip JSON, and need a network that allows UDP multicast.</p>`,
quiz:[
{q:'Why does the broker need RTTI?',o:[['It translates service data whose types aren\'t known at compile time',1,'Types come from the catalog at runtime.'],['For faster serialization',0,'It\'s about flexibility.'],['To authenticate ECUs',0,'Unrelated.']]},
{q:'Who parses SOME/IP payload contents?',o:[['Not the stack: it forwards payloads as opaque blobs to the broker',1,'The broker translates with RTTI.'],['The stack, fully',0,'It only handles the wire framing.'],['The ECU',0,'We\'re on the SDV side.']]},
{q:'The reference vsomeip stack is suitable for:',o:[['Development on sdv_core_cf / sdv_core_arm64; it\'s non-production',1,'Bring a production stack.'],['Production on any target',0,'The docs call it non-production.'],['IVI only',0,'It ships to Core targets.']]}
]};

L.someipmap={t:'Mapping SOME/IP to VSIDL',viz:'someipmapviz',cards:`
<p>Mappings live in the <code>some_ip_mapping</code> field of a <code>.vsidl</code> entry, next to <code>package</code>, <code>vhal_mapping</code> and <code>service_bundle</code>. Identifiers on each side:</p>
<p>• SOME/IP service: service ID (uint16), instance ID (uint16), major (uint8) and minor (uint32) version. Methods have a method ID; events have an event ID and an <b>event group</b>.<br>
• SDV: FQIN (VM, package, service, instance), proto <b>type</b>, <b>topic</b> for pub/sub, <b>channel</b> + method for RPC.</p>
<p><b>Option 1, <code>sdv_type_mapping</code>:</b> expose an existing SDV type over SOME/IP: give it a service ID and map publications (topic → event ID, group, instance) or RPC methods (procedure → method ID, channel → instance).<br>
<b>Option 2, <code>someip_service_mapping</code>:</b> bring a raw ECU service into SDV: map its events to SDV topics (with capacity) and its methods to RPC channels, optionally with <code>sd_behavior</code> for version matching.</p>
<p><b>Edge cases:</b> one SOME/IP event split into several SDV topics (<code>group_event</code> with <code>field_name_mapping</code>); <b>fire-and-forget</b> methods have no SDV RPC equivalent, so they're triggered by publishing to a topic (<code>someip_ff_methods: true</code>). Don't use <code>0</code> as an instance key, and avoid the deprecated <code>interface_type</code>/<code>service_unit_mapping</code> fields.</p>`,
quiz:[
{q:'An ECU offers a door-lock service you want to call from SDV. Which mapping?',o:[['someip_service_mapping: bring the raw SOME/IP service into SDV',1,'Option 2 maps ECU services to SDV units.'],['sdv_type_mapping',0,'That exposes an SDV type over SOME/IP.'],['vhal_mapping',0,'That\'s for VHAL.']]},
{q:'A fire-and-forget SOME/IP method is reached from SDV by:',o:[['Publishing to a mapped topic',1,'F&F has no SDV RPC equivalent.'],['An SDV RPC with no response',0,'Not supported for F&F.'],['A direct ISomeIpStack call from the bundle',0,'Bundles go through the broker.']]},
{q:'SOME/IP events are subscribed per:',o:[['Event group',1,'Events are grouped for subscription.'],['Method ID',0,'Methods are RPC.'],['Major version',0,'Versions identify the service.']]}
]};

L.gatewayl={t:'Reaching SDV from IVI',viz:'gatewayflow',cards:`
<p>Android apps and native services in the <b>IVI VM</b> reach SDV services through the <b>SDV Gateway</b>. Its interface is the AIDL API <code>ISdvGateway</code>; the SDK wraps it as a C API (<code>libsdvgatewayclient</code>) and a Java class, <code>SdvGatewayClient</code> (Java → JNI → C API).</p>
<p>It supports service discovery, RPC (find/register servers by name) and pub/sub (<code>createPublication</code>, <code>subscribeToPublicationByName</code>), and a data tunnel. A reference <b>VHAL proxy</b> uses the data tunnel to back vehicle properties with SDV data, using VSIDL's <code>vhal_mapping</code>.</p>
<p><b>Practical rules:</b><br>
• System and privileged apps only. A privileged app needs a <code>privapp-permissions</code> entry; SDV RPC needs <code>INTERNET</code> and <code>CONNECTIVITY_USE_RESTRICTED_NETWORKS</code> (data-tunnel pub/sub needs none).<br>
• Native clients: init service with <code>group inet</code>, started after <code>sdv_gateway</code>; SELinux via <code>sdv_gateway_client_domain(...)</code>.<br>
• RPC traffic uses a dedicated SDV-RPC VLAN; TLS when SDV Boot Mode is <code>LOCKED</code>, insecure when <code>UNLOCKED</code>: don't ship debug assumptions.</p>`,
quiz:[
{q:'A third-party Play Store app wants SDV data through the gateway. Allowed?',o:[['No: the gateway is for system and privileged apps',1,'Expose data via an Android API instead.'],['Yes, with INTERNET permission',0,'Not enough: privileged only.'],['Yes, through JNI',0,'Still not privileged.']]},
{q:'Your native gateway client can\'t reach other VMs. First thing to check:',o:[['Its init service has group inet and starts after sdv_gateway',1,'inet is required for cross-VM traffic.'],['The VHAL config',0,'Unrelated to a native client.'],['SOME/IP mapping',0,'Different subsystem.']]},
{q:'Gateway RPC is encrypted with TLS when:',o:[['SDV Boot Mode is LOCKED',1,'UNLOCKED uses insecure transport.'],['Always',0,'Not in UNLOCKED mode.'],['Never',0,'LOCKED uses TLS.']]}
]};

L.c9={t:'Checkpoint: bridge a door ECU',check:true,prob:'someipplan',cards:`
<p>Bring an ECU's SOME/IP service into SDV and expose it to an IVI app. When the coach confirms your plan, the unit is complete.</p>`};
L.bundleupd={t:'Updating a service bundle',viz:'apexrules',cards:`
<p>Bundles are APEX packages, so they can be updated <b>independently of a full system update</b>, through the SDV Update Manager. The update takes effect on <b>reboot</b>.</p>
<p><b>Pre-installed APEX</b> (recommended): an older version already sits on a read-only partition. The update must: use the same package name (<code>apex_manifest.json</code>), have a <b>higher version code</b> (and the pre-installed one must not be <code>0</code>), and be <b>signed with the same key</b>.</p>
<p><b>Brand-new APEX</b>: nothing with that name is pre-installed. Its public key must already be in <code>/&lt;partition&gt;/etc/brand_new_apex/</code>, or it's rejected. A bad package is blocked by adding its name to that partition's <code>blocklist.json</code> via a system update. Convert new APEXes to pre-installed ones in later system updates.</p>
<p><b>Bootstrap APEXes</b> can't be updated this way: only via system updates. And SDV has <b>no tooling to detect breaking interface changes</b>: either update all machines at once, or keep changes compatible (add fields, never repurpose them).</p>`,
quiz:[
{q:'Pre-installed v3, you ship v3 again with a fix. Result:',o:[['Rejected: the version code must be higher',1,'Bump to 4 (or higher).'],['Installed after reboot',0,'Same version isn\'t accepted.'],['Installed immediately',0,'Updates also need a reboot.']]},
{q:'A brand-new APEX installs only if:',o:[['Its public key is pre-installed under etc/brand_new_apex',1,'Otherwise it\'s rejected.'],['It has version code 1',0,'Version isn\'t the gate.'],['adb root is enabled',0,'Not a production path.']]},
{q:'You change a proto field\'s meaning in an update. SDV will:',o:[['Not detect it: there\'s no compatibility tooling',1,'Keep interfaces backward compatible.'],['Refuse the update',0,'No such check exists.'],['Migrate data',0,'There\'s no automatic migration either.']]}
]};

L.umflow={t:'The Update Manager flow',viz:'umstates',cards:`
<p>Each VM has an <b>Update Manager</b>; a system-integrator client supplies payloads and coordinates the whole vehicle. The API is VSIDL, restricted to the authorized client by authz policy.</p>
<p><b>Flow:</b> <code>Prepare</code> (stage the payload without activating) → <code>Activate</code> (arm it for the next reboot and create a <b>user data checkpoint</b>) → reboot → verification → client calls <code>Commit</code> or <code>Rollback</code>. Status comes via <code>GetStatus</code> or <code>SubscribeToStatusUpdates</code>; progress during <code>PREPARE</code> and <code>ACTIVATE_PRE_REBOOT</code>.</p>
<p><b>Payloads:</b> <code>SystemUpdatePayload</code> (OTA image path under <code>/data/ota_package</code>, optional offset/size/headers) or <code>ServiceBundleUpdatePayload</code> (repeated <code>apex_path</code>). <code>Suspend</code>/<code>Resume</code> apply to system updates only.</p>
<p><b>Safety net:</b> if the boot limit is reached with no Commit or Rollback, it <b>rolls back automatically</b>: <code>boot_attempts</code> for bundle updates, the BootControl implementation for system updates (7 on Cuttlefish). A post-reboot rollback needs one more reboot. It's designed to resume its state after crashes.</p>`,
quiz:[
{q:'When is the user data checkpoint created?',o:[['On Activate',1,'So a rollback can restore user data.'],['On Prepare',0,'Prepare only stages.'],['On Commit',0,'Too late to protect anything.']]},
{q:'After reboot, the client never calls Commit. Eventually:',o:[['Automatic rollback when the boot limit is hit',1,'boot_attempts / BootControl limit.'],['The update commits itself',0,'Commit is explicit.'],['Nothing: it stays pending forever',0,'The boot limit triggers rollback.']]},
{q:'Suspend and Resume work for:',o:[['System updates only',1,'Not for APEX bundle updates.'],['Bundle updates only',0,'The reverse.'],['Both',0,'System updates only.']]}
]};

L.abupd={t:'A/B system updates',viz:'abslots',cards:`
<p>SDV uses standard Android <b>A/B (seamless) updates</b>, configured as <b>non-virtual A/B</b>: two full partition sets, one active. An update writes the inactive slot; the next reboot switches.</p>
${K(`lunch sdv_core_cf-aosp_current-userdebug
m dist DIST_DIR=dist_output   # target files only
m ota_from_target_files
ota_from_target_files \
    dist_output/sdv_core_cf-target_files-$USER.zip ota.zip
# incremental:
ota_from_target_files -i OLD-target_files.zip \
    NEW-target_files.zip inc.zip`)}
<p>Install through <code>update_engine</code> (debug builds have <code>update_engine_client</code>; <code>system/update_engine/scripts/update_device.py ota.zip</code>). Success is <code>UPDATE_STATUS_UPDATED_NEED_REBOOT</code> with <code>kSuccess</code>. The bootloader needs a boot control HAL; <code>bootctl</code> tests it on eng/userdebug.</p>
<p><b>Gotcha:</b> don't run <code>m</code> on the same lunch target while a local Cuttlefish is running: the update can fail or the VM crash on reboot. OEM data partitions have their own A/B flow (<code>/oem_ab</code>).</p>`,
quiz:[
{q:'In SDV\'s A/B setup, the update is written to:',o:[['The inactive slot',1,'The running system is untouched.'],['The active slot',0,'That\'s why it\'s called seamless: no.'],['A snapshot (virtual A/B)',0,'SDV uses non-virtual A/B.']]},
{q:'m dist on SDV produces:',o:[['Target files, not the OTA package',1,'Run ota_from_target_files next.'],['The OTA package',0,'Unlike AOSP, it doesn\'t.'],['Only the system image',0,'It produces target files.']]},
{q:'update_engine reports UPDATE_STATUS_UPDATED_NEED_REBOOT. Meaning:',o:[['Success: it activates on the next reboot',1,'Then Commit or Rollback.'],['Failure',0,'That\'s the success state.'],['Already active',0,'Needs a reboot first.']]}
]};

L.c10={t:'Checkpoint: plan a fleet update',check:true,prob:'updateplan',cards:`
<p>Plan a combined system and bundle update with a safe rollback story. When the coach confirms your plan, the unit is complete.</p>`};
L.concall={t:'Configuration and calibration',viz:'concalflow',cards:`
<p><b>Configuration</b> defines what the vehicle is (variants, connections, initial parameters). <b>Calibration</b> fine-tunes parameters within preconfigured ranges (sensor and actuator accuracy). The <b>ConCal</b> service serves both.</p>
<p>A config is <b>your own protobuf message</b>, identified by a <code>ConfigId</code> = <code>service_fqin</code> + <code>config_name</code> (unique per bundle, ≤ 48 chars, e.g. <code>calibration</code>).</p>
<p><b>At boot</b> the owning bundle calls <code>RegisterConfigMetadata</code> with the descriptor set, the <b>default</b> config and a <code>config_version</code>. The first registration persists the default; later starts get the persisted value with overrides applied. Then it reads with <code>GetConfig</code> (raw bytes → parse into its proto). It finds the server via a VSIDL client for <code>com.android.sdv.concal.ConCalRegistrationService</code>.</p>
<p><b>Overrides</b> (<code>ConfigOverride</code>: key/value pairs as textproto or Any) apply <b>atomically</b>, only during the update process and only from services the OEM allows. You can assign, clear, add or rewrite map entries, but not remove individual map keys or list elements. Several ConCal instances can run (e.g. one per ECU); use the closest, and it fetches from the owner if needed.</p>`,
quiz:[
{q:'Configuration vs calibration:',o:[['What the vehicle is vs fine-tuning within ranges',1,'Variant vs sensor accuracy.'],['Two names for the same thing',0,'The docs distinguish them.'],['Build-time vs runtime only',0,'Both are served at runtime.']]},
{q:'Second boot: what does GetConfig return?',o:[['The persisted value with any overrides applied',1,'The default is only persisted on first registration.'],['Always the default',0,'Overrides would be lost.'],['Nothing until re-registered',0,'Registration happens each start, but the persisted value wins.']]},
{q:'Can a running bundle override another bundle\'s calibration at any time?',o:[['No: overrides come during the update process from OEM-allowed services',1,'Controlled, atomic changes.'],['Yes, with GetConfig',0,'GetConfig only reads.'],['Yes, any service can',0,'Only OEM-allowed services.']]}
]};

L.diagmgr={t:'Diagnostics',viz:'diagflow',cards:`
<p>A tester (workshop tool, remote diagnostics) speaks <b>UDS</b> (ISO 14229-1). The OEM's <b>Diagnostics Manager</b> (usually one per ECU or VM) receives requests and delegates them to bundles through vehicle-agnostic services:</p>
<p>• <code>DataItemService</code>: 0x22 ReadDataByIdentifier / 0x2E WriteDataByIdentifier<br>
• <code>RoutineControlService</code>: 0x31 · <code>IoControlService</code>: 0x2F · <code>EcuResetService</code>: 0x11<br>
• <code>SecurityAccessService</code>: 0x27 · <code>AuthenticationService</code>: 0x29 · <code>FileTransferService</code>: 0x34–0x38</p>
<p><b>Your bundle</b> declares a <code>diagnostics_declaration</code> in its <code>.vsidl</code> (data items with <code>id</code>, <code>message_name</code>, <code>is_writable</code>; routines with start/stop/result; IO controls; events) and serves the matching services. The build generates <code>&lt;BUNDLE&gt;-diag-config.binpb</code>, listed in the APEX prebuilts and referenced by <code>diagnostics_config_path</code> in the manifest; authorization goes in <code>permissions.textproto</code>.</p>
<p><b>Faults:</b> report diagnostic events via <code>FaultListenerService</code> (modelled on AUTOSAR's Diagnostic Event Manager). <code>DiagnosticsManagerService</code> tells bundles the current session and addresses. The OEM implements the agent itself (a <code>product_specific</code> <code>rust_binary</code>), with <code>libsdv_uds_serde_v1</code> to translate proto ↔ UDS.</p>`,
quiz:[
{q:'A tester sends 0x22 with your DID. Your bundle must serve:',o:[['DataItemService, with the DID declared in diagnostics_declaration',1,'0x22 is ReadDataByIdentifier.'],['RoutineControlService',0,'That\'s 0x31.'],['FaultListenerService',0,'That\'s for reporting events.']]},
{q:'Who implements the UDS-facing Diagnostics Manager agent?',o:[['The OEM, as a product-specific Rust binary',1,'Google provides interfaces and helpers.'],['Each bundle',0,'Bundles serve the mapped services.'],['The tester',0,'The tester is the client.']]},
{q:'Where is the generated diag config referenced?',o:[['diagnostics_config_path in sdv_service_bundles_manifest.textproto',1,'And the binpb goes in APEX prebuilts.'],['In Android.bp only',0,'The manifest references it.'],['In the VM authz policy',0,'Authz goes in permissions.textproto.']]}
]};

L.userprefs={t:'User preferences',viz:'prefsflow',cards:`
<p>User preferences split <b>storing</b> settings (the <b>agent</b>) from <b>enforcing</b> them (your bundle). Three roles:</p>
<p>• <b>User-controllable service</b> (your bundle, e.g. seat heater): registers its settings with <code>RegisterSettings</code> (group name, version, definitions with constraints) on <code>UserPreferencesRegistryService</code>, and implements <code>UserControllableService.RequestSettingsChange</code>: validate, apply, and return what was <b>actually applied</b> (clamped or rejected values included).<br>
• <b>Agent:</b> persists settings per user, routes changes, handles user switching (<code>SelectUser</code>) by re-applying each user's state to every registered service.<br>
• <b>Client/HMI:</b> <code>SubscribeToSettingsChangeAndGetSettings</code> for state, <code>RequestSettingsChange</code> to ask for changes, <code>OnSettingsChange</code> for updates.</p>
<p><b>Setting kinds:</b> <code>SHARED</code>, <code>PER_USER</code>, <code>PASSTHROUGH</code> (the service stores it; the agent only forwards explicit changes). Users have flags <code>DRIVER</code>/<code>EPHEMERAL</code>; guests get temporary accounts.</p>
<p><b>Schemas are public API:</b> you may add optional settings with defaults; never remove one or change its meaning, unit, type or default. For a breaking change, add a new setting and dual-write.</p>`,
quiz:[
{q:'A user requests 40 °C; your max is 32. RequestSettingsChange returns:',o:[['The applied value, 32 (clamped), or the current value if rejected',1,'Return what actually happened.'],['An error and nothing else',0,'It returns applied values.'],['40, to match the request',0,'That would lie to the HMI.']]},
{q:'You want to change a setting\'s unit from °C to °F. Correct approach:',o:[['Add a new setting and keep both in sync (dual-write)',1,'Changing units is a breaking change.'],['Change the unit and bump the version',0,'Prohibited by the compatibility rules.'],['Delete the old one',0,'Removing settings is prohibited.']]},
{q:'Who persists per-user values for PER_USER settings?',o:[['The agent',1,'Bundles enforce; the agent stores.'],['Each bundle',0,'That\'s PASSTHROUGH.'],['The HMI',0,'It only displays and requests.']]}
]};

L.c11={t:'Checkpoint: a personalized seat heater',check:true,prob:'seatprefs',cards:`
<p>Combine calibration, user preferences and diagnostics in one bundle design. When the coach confirms it, the unit is complete.</p>`};
L.dsarch={t:'Display Safety architecture',viz:'dsvms',cards:`
<p>A digital cluster must show safety and regulatory elements soon after power-on, even if Android isn't up. SDV's <b>Display Safety</b> splits the job across <b>two guest VMs</b>:</p>
<p>• <b>SDV Media</b> (the rapid boot VM) runs the <b>HAR</b>, the <b>High Availability Renderer</b>: Rust, a platform abstraction layer (graphics, camera, audio, input, vehicle signals, configuration, preferences), rendering with Impeller. It draws what must appear early and every safety/regulatory element, plus placeholders when Android is unavailable. The <b>Safety Monitor</b> also runs here: it watches vehicle state and validates that the right visual information is actually displayed.<br>
• <b>SDV IVI</b> runs <b>DriverUI</b>, a privileged Android system app (started via <code>ClusterHomeManager</code>/Cluster2) that renders the rest of the cluster: media, calls, maps.</p>
<p>The two outputs go to <b>separate displays</b> and are <b>composited</b> into one image; HAR controls the transparency of the Android areas. Both are checked against the same design via <b>Automotive Design for Compose</b>.</p>
<p><b>Honest scope:</b> the toolchain targets ASIL-B goals, but the <b>reference Safety Monitor isn't ASIL-certified</b>: OEMs must customize and certify their own.</p>`,
quiz:[
{q:'A seatbelt warning telltale is drawn by:',o:[['HAR in SDV Media',1,'Safety and regulatory elements are excluded from DriverUI.'],['DriverUI',0,'DriverUI excludes safety elements.'],['SurfaceFlinger on IVI',0,'It composes Android output only.']]},
{q:'Can you ship the reference Safety Monitor as-is for an ASIL-B claim?',o:[['No: it isn\'t ASIL-certified; OEMs must certify their own',1,'The docs are explicit.'],['Yes',0,'The docs say otherwise.'],['Only on QNX',0,'Platform doesn\'t change certification.']]},
{q:'Why does HAR run in a separate, rapid-boot VM?',o:[['So safety elements appear early and survive Android being unavailable',1,'Isolation and boot speed.'],['To save memory',0,'Not the motivation.'],['Because Rust can\'t run on IVI',0,'Unrelated.']]}
]};

L.dshb={t:'Heartbeats and fallback',viz:'dsfallback',cards:`
<p>DriverUI and HAR talk over <b>gRPC</b> (optionally TLS with client certificates); the SDV Gateway Client discovers the channel. RPCs include <code>Heartbeat</code>, <code>DocumentSwitched</code>, <code>DocumentUpdated</code>, <code>DesignTokenUpdate</code>, <code>LocaleUpdate</code>, <code>ChangeVariant</code> (proto: <code>packages/apps/Car/DriverUI/proto/driverui.proto</code>).</p>
<p><b>The safety mechanism:</b> DriverUI sends periodic heartbeats with a timestamp. While HAR gets valid <code>HeartbeatRequest</code>s, it clears the DriverUI viewport to <b>alpha 0.0</b> so Android shows through. If heartbeats <b>stop</b>, HAR makes those areas <b>opaque and shows placeholders</b>; when they resume, it removes them.</p>
<p><b>Integration bugs this explains:</b><br>
• An opaque custom HAR layer over the viewport blocks DriverUI completely.<br>
• External GL surfaces that leave alpha at <code>0x00</code> punch holes: set opaque pixels to <code>0xFF</code>.<br>
• <code>dumpsys SurfaceFlinger</code> on IVI won't show the HAR plane: it's another VM.</p>
<p>Design updates flow too: in dual-VM setups DriverUI fetches the latest Figma document and pushes it to HAR, keeping both in sync.</p>`,
quiz:[
{q:'DriverUI freezes and stops sending heartbeats. The driver sees:',o:[['Placeholders: HAR turns DriverUI areas opaque',1,'Safety elements keep rendering from HAR.'],['A frozen last frame forever',0,'HAR covers it.'],['A black cluster',0,'HAR still renders its elements.']]},
{q:'A map overlay shows holes on the cluster. Likely cause:',o:[['A GL surface leaving alpha at 0x00 where it should be 0xFF',1,'Transparent pixels show what\'s behind.'],['Missing heartbeats',0,'That gives opaque placeholders, not holes.'],['Wrong locale',0,'Unrelated.']]},
{q:'You look for the HAR layer with dumpsys SurfaceFlinger on IVI. Result:',o:[['Not listed: HAR renders in the SDV Media VM',1,'Different VM, different compositor.'],['Listed as the top layer',0,'Not on IVI.'],['Listed as hidden',0,'It isn\'t there at all.']]}
]};

L.chimesl={t:'Chimes',viz:'chimeq',cards:`
<p>Warnings also need sound. The HAR app plays <b>chimes</b> through the <code>Audio</code> crate's <code>AudioManager</code> (create one; it's thread-safe). Assets map to WAV files in a JSON config, or are synthesized by a function.</p>
<p><b>Which chime plays:</b> (1) a chime fading out keeps top priority until the fade completes; (2) then stream priority; (3) for equal priority, the most recent wins. Each queue has a cap; overflow discards the <b>lowest-priority</b> stream.</p>
<p><b>API shape:</b> <code>play(AudioDeviceID, AssetID, StreamBehaviors, Option&lt;EventTransmitter&gt;) → StreamController</code>, with <code>pause(timeout)</code> (auto-cancel when it expires, so nothing stays paused forever), <code>resume</code>, <code>stop</code>, volume in <b>millibels</b>, spatialization (Front, RearLeft, …). Every call returns <code>Result&lt;_, AudioError&gt;</code>; nothing is <code>unsafe</code>.</p>
<p><b>Latency and health:</b> buffers are small (the example's interruption delay is 64–128 ms and production should be lower). A device-blocked check runs when a chime is scheduled: error if a thread has queued streams and consumed no bytes for a second. <b>Safety monitoring of audio isn't part of this design</b>: you must add it.</p>`,
quiz:[
{q:'Two equal-priority chimes are requested, A then B. Which plays?',o:[['B, the more recent one',1,'Ties go to the latest request.'],['A, first come first served',0,'Recency wins ties.'],['Both mixed',0,'Priority picks one.']]},
{q:'Why does pause() take a timeout?',o:[['A paused stream is cancelled when it expires: nothing stays paused forever',1,'Avoids silently lost warnings.'],['To save battery',0,'It\'s about correctness.'],['For fade-in',0,'Unrelated.']]},
{q:'Is chime playback safety-monitored out of the box?',o:[['No: the design says safety monitoring must be implemented separately',1,'Plan it in your safety case.'],['Yes, by the Safety Monitor',0,'Not for audio per the docs.'],['Yes, by HM',0,'HM monitors bundles, not audio output.']]}
]};

L.c12={t:'Checkpoint: cluster failure analysis',check:true,prob:'dsfail',cards:`
<p>Reason through cluster failures across both VMs. When the coach confirms your analysis, the unit is complete.</p>`};
L.telarch={t:'Telemetry architecture',viz:'telflow',cards:`
<p>Fleet data is expensive to upload and sensitive, so SDV telemetry processes <b>at the edge</b> and sends only what matters.</p>
<p>• <b>Telemetry service:</b> an onboard SDV agent that collects from data sources, runs <b>metrics configurations</b>, and produces <b>metrics reports</b>. Several instances can run per vehicle (zones, ECUs), on SDV and IVI.<br>
• <b>Client</b> (OEM, Rust, <code>libsdv_telemetry_rust_wrapper</code>): adds/removes and activates/deactivates configurations, gets report notifications and fetches reports by UUID. <b>Only one client connection at a time.</b><br>
• <b>Metrics Configuration Generator (MCG):</b> a cloud service turning JSON into validated protobuf configs, able to infer message types from vehicle signals.<br>
• <b>Simulator</b> (CLI) and <b>cloud simulation</b>: run a configuration on recorded or synthetic data before it ever reaches a car.</p>
<p>A <b>campaign</b> is a set of metrics configurations created and updated from the cloud. The docs don't define the upload path: the client gets reports and the OEM ships them however it chooses.</p>`,
quiz:[
{q:'Two OEM apps both connect to the same Telemetry service. Problem?',o:[['Yes: only one client connection is supported at a time',1,'Funnel through one client.'],['No, it multiplexes',0,'The docs say one at a time.'],['Only on IVI',0,'It\'s a service-wide limit.']]},
{q:'Main benefit of edge processing:',o:[['Less data uploaded: only relevant results leave the car',1,'Aggregate on board.'],['Faster CPUs',0,'Unrelated.'],['No configuration needed',0,'Configs define the processing.']]},
{q:'Before deploying a new configuration to cars you should:',o:[['Run it in the simulator on recorded or synthetic data',1,'Catch mistakes cheaply.'],['Deploy to the whole fleet',0,'Untested configs can flood or miss data.'],['Hand-edit the protobuf',0,'Use MCG to generate and validate.']]}
]};

L.metricscfg={t:'Metrics configurations',viz:'mcfgviz',cards:`
<p>A metrics configuration (<code>MetricsConfig</code>) says <b>what to collect, how to process it, and when to report</b>. Its parts:</p>
<p>• <b>Data sources</b> (unique names): <b>Subscription</b> (default; optional subsampling and initial message) or <b>Getter</b> (on demand). Each source is fetched once per evaluation cycle and cached.<br>
• <b>Triggers:</b> data (new message), periodic, and <b>conditional</b> (evaluated when a parent fires): value, rising edge, falling edge, on change, with optional <b>glitch filtering</b> (must hold for a minimum time). <b>Lifecycle</b> triggers start, stop (pause) or deactivate collection.<br>
• <b>Aggregators:</b> mathematical (avg, min, max, sum, std-dev, delta), list (optionally a rolling window), count, passthrough; can reset after being read.<br>
• <b>Expressions</b> in dot notation: <code>(vehicle_speed.speed_value * 3.6) &gt; 100 &amp;&amp; tire_pressure.warning == false</code>.</p>
<p><b>Reports</b> are generated on a trigger, on activation, or as a final report when collection pauses or stops. Each carries a UUID, sequence number, timestamp, reason, and the config's UUID and version. They're held in memory until the client fetches them.</p>`,
quiz:[
{q:'You want an event when speed crosses 100 km/h upward, not every sample above it. Use:',o:[['A conditional trigger with rising edge',1,'Fires on the transition only.'],['A value condition',0,'Fires on every evaluation while true.'],['A periodic trigger',0,'Not tied to the crossing.']]},
{q:'Sensor noise makes a condition flicker. Fix:',o:[['Glitch filtering: require it to hold for a minimum duration',1,'Debounces the condition.'],['Increase subsampling to 0',0,'Doesn\'t debounce.'],['A count aggregator',0,'Counts, doesn\'t filter.']]},
{q:'Collect only while driving:',o:[['Lifecycle start/stop triggers on vehicle state DRIVING / PARKED',1,'The docs\' own example.'],['Deactivate the config manually each trip',0,'Lifecycle triggers do it.'],['A list aggregator',0,'Unrelated to when collection runs.']]}
]};

L.datasrc={t:'Feeding telemetry',viz:'srcid',cards:`
<p>Where does the data come from?</p>
<p>• <b>SDV pub/sub:</b> telemetry can monitor channels defined in VSIDL with <b>no extra work</b>, and fetch the latest message on demand.<br>
• <b>SDV RPC:</b> your service must expose <code>CreateSubscription</code> (a stream, for <code>SUBSCRIPTION</code>) and/or <code>GetLatestMessage</code> (for <code>ON_DEMAND</code>).<br>
• <b>Configurable Publisher Registry</b> publishers: apps register with the service: mainly for IVI, where SDV comms isn't available.<br>
• <b>Built-in memory source</b> (IVI only, <code>"MemoryDataSource"</code>, on demand): <code>/proc/meminfo</code> and per-app memory.</p>
<p><b>Identify a source</b> with <code>source_identifier</code>: the proto message name, or FQIN + <code>|</code> + unit, e.g. <code>"vm-cdc:com.google.android.sdv.pubsub.SomeService/instance1|tire-pressure"</code>. Options: <code>connection_type</code>, <code>sub_sampling_interval</code> (pub/sub subscription only), <code>fetch_last_message</code>.</p>
<p><b>Reflection:</b> telemetry needs type metadata. SDV services don't provide it by default: enable runtime config generation of the VSIDL catalog. <code>register_reflection_metadata: true</code> works for tests but is <b>discouraged in production</b> (memory overhead).</p>`,
quiz:[
{q:'Your bundle already publishes TirePressure via VSIDL pub/sub. To feed telemetry you must:',o:[['Nothing extra for the channel; make sure type metadata is available',1,'Pub/sub channels are monitored as-is.'],['Implement CreateSubscription',0,'Only needed for RPC sources.'],['Register with the Publisher Registry',0,'That\'s mainly for IVI apps.']]},
{q:'register_reflection_metadata: true in production is:',o:[['Discouraged: memory overhead; use runtime catalog config generation',1,'Test-only shortcut.'],['Required',0,'There\'s a production alternative.'],['Ignored',0,'It works, at a cost.']]},
{q:'sub_sampling_interval works for:',o:[['Pub/sub sources with SUBSCRIPTION',1,'Not RPC, not registry publishers.'],['All sources',0,'Only pub/sub subscriptions.'],['ON_DEMAND only',0,'It throttles subscriptions.']]}
]};

L.c13={t:'Checkpoint: a harsh-braking campaign',check:true,prob:'campaign',cards:`
<p>Design a metrics configuration end to end. When the coach confirms it, the unit is complete.</p>`};
L.soongbp={t:'Soong and Android.bp',viz:'bpviz',cards:`
<p>SDV bundles and agents are ordinary Soong modules. The ones you'll touch most:</p>
${K(`rust_binary {
    name: "com.acme.tires.Alerts",
    srcs: ["src/main.rs"],
    rustlibs: ["libtokio", "libprotobuf"],
    product_specific: true,          // installs to /product
}
apex { name: "com.acme.tires", binaries: ["com.acme.tires.Alerts"], prebuilts: [...] }`)}
<p><b>Partition flags:</b> <code>vendor: true</code>, <code>product_specific: true</code>, <code>system_ext_specific: true</code>; nothing means <code>/system</code>. Partition choice drives SELinux labels, which libraries you may link (VNDK/vendor rules) and update paths.</p>
<p><b>Workflow:</b> <code>m &lt;module&gt;</code> builds one module and its deps; <code>mm</code> builds the current directory; <code>atest</code> runs tests. A test that needs vendor libs or restricted Binder calls fails in the <code>shell</code> SELinux domain: add <code>require_root: true</code> (it then runs as <code>su</code>).</p>
<p><b>Rust proto libs</b> come from <code>rust_protobuf</code> modules (ConCal's examples use <code>min_sdk_version: "35"</code>). <code>vsidlc</code> generates the middleware glue; you write business logic.</p>`,
quiz:[
{q:'Your rust_binary should install to /product. Set:',o:[['product_specific: true',1,'Partition flags pick the install location.'],['vendor: true',0,'That\'s /vendor.'],['Nothing',0,'Default is /system.']]},
{q:'An atest test fails with an SELinux denial calling a restricted Binder interface. Quick fix for a device test:',o:[['require_root: true so it runs in the su domain',1,'The SDV docs\' own advice.'],['setenforce 0 in the test',0,'Not a build-level fix.'],['Move the test to /vendor',0,'Doesn\'t change the shell domain.']]},
{q:'m <module> builds:',o:[['That module and its dependencies',1,'Fastest targeted build.'],['The whole tree',0,'That\'s plain m.'],['Only the current directory',0,'That\'s mm.']]}
]};

L.aidlstable={t:'Stable AIDL',viz:'aidlver',cards:`
<p>Interfaces crossing partitions or processes that update separately (HALs, agents like <code>ISomeIpStack</code>, <code>ISdvGateway</code>) use <b>stable AIDL</b>: an <code>aidl_interface</code> module with frozen, numbered versions.</p>
${K(`aidl_interface {
    name: "vendor.acme.tires",
    stability: "vintf",              // usable across the system/vendor boundary
    srcs: ["vendor/acme/tires/*.aidl"],
    backend: { rust: { enabled: true }, ndk: { enabled: true } },
    versions_with_info: [ { version: "1", imports: [] } ],
}`)}
<p><b>Workflow:</b> edit the current (unfrozen) API → <code>m vendor.acme.tires-update-api</code> refreshes the API dump → <code>m vendor.acme.tires-freeze-api</code> creates the next version under <code>aidl_api/</code>. Frozen versions <b>never change</b>.</p>
<p><b>Compatible changes only:</b> add methods at the end, add parcelable fields (with defaults), add enum values. Never remove or reorder, never change types. Clients check the remote version (<code>getInterfaceVersion()</code>) before calling newer methods; calling one on an old server returns <code>UNKNOWN_TRANSACTION</code>.</p>`,
quiz:[
{q:'You need a new method in a frozen v2 interface. Do:',o:[['Add it to the current API and freeze v3',1,'Frozen versions are immutable.'],['Edit v2 in aidl_api/',0,'Frozen versions never change.'],['Replace an unused method',0,'Reordering/removing breaks compatibility.']]},
{q:'A new client calls a v3 method on a v2 server. Result:',o:[['UNKNOWN_TRANSACTION: check getInterfaceVersion first',1,'Version-gate new calls.'],['It works',0,'The server doesn\'t have the method.'],['The server crashes',0,'It returns an error.']]},
{q:'stability: "vintf" means:',o:[['The interface can be used across the system/vendor boundary',1,'Required for HALs.'],['It runs faster',0,'Stability is about compatibility.'],['Only Java backends',0,'Backends are separate.']]}
]};

L.vhalsel={t:'AIDL VHAL and SELinux',viz:'avcviz',cards:`
<p><b>AIDL VHAL</b> (<code>android.hardware.automotive.vehicle.IVehicle</code>) exposes vehicle properties: <code>getAllPropConfigs</code>, <code>getValues</code>/<code>setValues</code> (batched, async callbacks), <code>subscribe</code>/<code>unsubscribe</code>. Each property has an ID, <b>areas</b> (seats, doors, wheels), access (READ/WRITE/READ_WRITE) and a <b>change mode</b>: STATIC, ON_CHANGE, CONTINUOUS (with a sample rate). In SDV, a reference <b>VHAL proxy</b> backs properties with SDV data via the gateway's data tunnel and VSIDL <code>vhal_mapping</code>.</p>
<p><b>SELinux</b> denies by default. A denial looks like:</p>
${K(`avc: denied { call } for scontext=u:r:my_agent:s0
     tcontext=u:r:sdv_gateway:s0 tclass=binder permissive=0`)}
<p>Read it as: <i>who</i> (scontext) tried <i>what</i> (permission, class) on <i>whom</i> (tcontext). Find them with <code>adb logcat | grep avc</code> or <code>adb shell dmesg | grep avc</code>. Fix with the narrowest rule in your domain's <code>.te</code> (or the provided macros, like <code>sdv_gateway_client_domain(...)</code>), label files in <code>file_contexts</code>; <code>audit2allow</code> suggests rules but over-grants. <b>neverallow</b> rules are checked at build time and can't be bypassed. <code>setenforce 0</code> on userdebug only confirms a suspicion.</p>`,
quiz:[
{q:'A speed property that updates continuously uses change mode:',o:[['CONTINUOUS, with a sample rate on subscribe',1,'ON_CHANGE is for discrete changes.'],['STATIC',0,'Static values never change.'],['ON_CHANGE',0,'For values that change occasionally.']]},
{q:'In an avc denial, scontext is:',o:[['The domain that attempted the access',1,'tcontext is the target.'],['The target object',0,'That\'s tcontext.'],['The file path',0,'Paths appear elsewhere.']]},
{q:'audit2allow output should be:',o:[['A starting point, narrowed before committing',1,'It tends to over-grant.'],['Pasted as-is',0,'Often too broad and may hit neverallow.'],['Ignored',0,'It\'s useful as a hint.']]}
]};

L.c14={t:'Checkpoint: debug a new agent',check:true,prob:'agentfix',cards:`
<p>Bring the platform skills together on a broken integration. When the coach confirms your fix plan, the course is complete.</p>`};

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
ref:`Correct answer: t1 climate=started, telemetry=started, diag=destroyed (R3 Undefined -> false; no active state -> destroyed). t2 climate=destroyed (R1 start vs R2 destroy -> destroyed wins), telemetry=started, diag=destroyed. t3 climate=destroyed, telemetry=started, diag=started (custom modes are global across VMs). t4 climate=destroyed (no active rule), telemetry=created (R4), diag=started (R3 still true). Retry: PERMISSION_DENIED is permanent -> no retry regardless of retries:3; Health Monitor sees lifecycle (intended) state started and recovery state failed. Verdict CORRECT only if all 12 states and the retry answer are right. If wrong, say which time step(s) contain errors, without giving the right values.`},
healthcfg:{t:'Configure a brake-wear monitor',lang:'Plain text',fn:`1. HealthConfiguration values (and why):

2. QoS monitoring (which stream, thresholds, who publishes QosHeartbeat):

3. Scheduling preset:

4. What VmHealth shows in each scenario (a, b, c):
`,s:`<p><code>com.acme.brakes.WearMonitor</code> subscribes to <code>WheelSpeed</code> (published every 20 ms by another bundle), runs a ~30 ms estimation per batch, and publishes a wear estimate every second. Startup loads a model file and takes up to 800 ms.</p><p>Choose its <code>HealthConfiguration</code>, QoS monitoring and scheduling preset. Then say what <code>VmHealth</code> shows when: (a) the estimation loop deadlocks but the process stays up, (b) the bundle crashes and has no recovery configured, (c) <code>WheelSpeed</code> messages arrive 80 ms apart.</p>`,
c:['Concrete numbers with reasons','Say which VmHealth boolean flips in each scenario'],e:[],
h:['initial_delay_ms must cover the slow startup. What about task_duration_ms?','A heartbeat task that is independent of the estimation loop would keep beating during a deadlock. Where should the heartbeat come from?','Which side publishes QosHeartbeat: the publisher of WheelSpeed or the listener?'],
ref:`Good answer: HealthConfiguration e.g. initial_delay_ms ≥ 800 plus margin (~1000–1500), period_ms ~ 1000 (matches its work cycle) or smaller, num_periods 1–2, task_duration_ms ≥ ~30–50 (the estimation time). Key insight: the heartbeat must be tied to the work loop (published after a successful processing iteration), otherwise a deadlock in the loop wouldn't stop heartbeats. QoS: monitor WheelSpeed on the listener side: WearMonitor publishes QosHeartbeat {timestamp, data_timestamp} per received message; WheelSpeed must carry a send timestamp; qos_period_threshold_ms e.g. 30–50 (publish period 20 ms), qos_latency_threshold_ms ~30. Scheduling: NORMAL (non-safety estimation, 1 Hz output) — ELEVATED would need justification; IDLE risks starving 20 ms processing. Scenarios: (a) heartbeats stop → after period×num_periods+task_duration the instance is unhealthy → all_monitored_service_bundles_healthy = false (process alive, so all_service_bundles_alive stays true); if QoS heartbeats also stop, qos_violations_detected may be set. (b) crash without recovery config → violation on first crash → all_service_bundles_alive = false (and it's no longer healthy). (c) 80 ms > period threshold → qos_violations_detected = true. HM doesn't restart anything itself. Mark WRONG if HM is said to restart the bundle, or QoS heartbeats are published by the WheelSpeed publisher.`},
someipplan:{t:'Bridge the door ECU',lang:'Plain text',fn:`1. Which mapping type, and the key fields (IDs → SDV names):

2. Events and fire-and-forget:

3. Path from the IVI app to the ECU (each hop):

4. Permissions, SELinux, network and security points:
`,s:`<p>A body ECU offers SOME/IP service <code>0x2100</code> v1.0, instance <code>0x0001</code>: method <code>Lock</code> (ID <code>0x0001</code>, request/response), event <code>DoorState</code> (event <code>0x8001</code>, group 1), and fire-and-forget method <code>Chirp</code> (ID <code>0x0010</code>). A privileged IVI app must show door state and offer a lock button.</p><p>Plan the mapping and the whole path.</p>`,
c:['Name the mapping option and fields','Handle the fire-and-forget method correctly','Cover IVI permissions and transport security'],e:[],
h:['Raw ECU service into SDV, or SDV type out to SOME/IP?','Chirp has no response at all. How does SDV trigger a method with no RPC equivalent?','The app is on IVI: which client API, which Android permissions, and what about TLS?'],
ref:`Good plan: someip_service_mapping (ECU service into SDV) for service 0x2100, version_major 1, version_minor 0, instance 0x0001 (instance key ≠ 0) with sdv_service_unit_parameterization / sdv_topic_parameterization; offered_interface: sdv_unit_type for the RPC, service_unit (channel name) e.g. "door_control_unit", method procedure Lock → method_id 0x0001; offered_event: group_id 1, event_id 0x8001, simple_event with sdv_unit_type, topic e.g. "door-state" with capacity, message_translation_mode REFLECTION. Chirp is fire-and-forget: no SDV RPC equivalent → publication mapping with someip_ff_methods: true and fire_and_forget_method {service_id 0x2100, instance 0x0001, version, method_id 0x0010} under topic_mapping; publishing to that topic triggers it. Path: IVI app → SdvGatewayClient (Java→JNI→C API/ISdvGateway) → SDV comms (RPC over SDV-RPC VLAN / pub-sub) → SOME/IP broker agent (RTTI from VSIDL catalog provider) → ISomeIpStack implementation → network → ECU; events flow back the same way. Points: privileged app with privapp-permissions, INTERNET + CONNECTIVITY_USE_RESTRICTED_NETWORKS for RPC; authz policies for the client on the broker's units; TLS only when Boot Mode LOCKED; stack config SD multicast/UDP; production stack, not the vsomeip reference. Mark WRONG if Chirp is mapped as a normal RPC, or the app talks to ISomeIpStack directly.`},
updateplan:{t:'Ship a bundle fix safely',lang:'Plain text',fn:`1. Package checks before shipping:

2. Update Manager call sequence and what each does:

3. Verification and Commit/Rollback criteria:

4. Fleet and compatibility risks:
`,s:`<p><code>com.acme.tires.Alerts</code> is pre-installed at version code 12 on <code>/product</code>. You fixed a bug and also added a new field to its published <code>TireAlert</code> proto. A second bundle on another VM, <code>com.acme.cluster.Display</code>, subscribes to <code>TireAlert</code> and will be updated in the same campaign.</p><p>Plan the update end to end.</p>`,
c:['Version and signing rules','The full RPC sequence','When to commit vs roll back, and what happens if the client crashes'],e:[],
h:['What must the new version code and key be, relative to the pre-installed APEX?','Prepare, Activate, reboot, then what? What does Activate create?','Two VMs updated at different times: what if the subscriber sees the new message before (or after) it\'s updated?'],
ref:`Good plan: same package name in apex_manifest.json; version code > 12 (e.g. 13); signed with the same key pair as the pre-installed APEX; not a bootstrap APEX. Sequence (per VM Update Manager, by the integrator's client): Prepare(ServiceBundleUpdatePayload{apex_path}) → watch status/progress (SubscribeToStatusUpdates/GetStatus) → Activate (arms for next reboot, creates user data checkpoint) → reboot → verification → Commit if health is good (e.g. VmHealth healthy, bundle started, smoke checks), else Rollback (post-reboot rollback needs another reboot). Safety: boot_attempts limit → automatic rollback if neither Commit nor Rollback; Update Manager resumes after crashes. Compatibility: SDV has no tooling to detect breaking changes; adding a new optional proto field is backward compatible (old subscriber ignores unknown field; new subscriber must handle absence); never renumber/repurpose fields; either update all VMs together or ensure compatibility in both orders. Coordinate across VMs via the client (Update Manager is per VM). Mark WRONG if same version code is reused, a different signing key is used, no reboot is mentioned, or Commit is assumed automatic.`},
seatprefs:{t:'Design the seat heater bundle',lang:'Plain text',fn:`1. ConCal: config name(s), contents, registration and reading:

2. User preferences: settings, kind, constraints, RequestSettingsChange behaviour:

3. Diagnostics: what you expose and how:

4. Driver switch and schema evolution:
`,s:`<p><code>com.acme.seats.Heater</code> controls heater levels 0–3 for each front seat. The maximum allowed level depends on the vehicle variant (some markets cap it at 2) and the element's resistance varies per car and is measured at the factory. Each driver has their own preferred level per seat. Workshops must read the element temperature and run a self-test.</p><p>Design how the bundle uses ConCal, User Preferences and Diagnostics.</p>`,
c:['Separate configuration from calibration','Pick SettingKind and constraints','Name the UDS services you serve'],e:[],
h:['Which value is "what the car is", and which is "fine-tuning within a range"?','A driver chose 3 but this variant allows only 2. Where is that enforced, and what does RequestSettingsChange return?','Reading a temperature and running a self-test map to which UDS services?'],
ref:`Good design: ConCal: config e.g. "shared"/"variant" (configuration: max_level per market variant) and "calibration" (element resistance / heating curve per car), own proto; at boot RegisterConfigMetadata(config_id{service_fqin, config_name}, descriptor_set, default, config_version) then GetConfig and parse; values changed only via OEM-allowed overrides during update/production process. User preferences: RegisterSettings group e.g. "SEAT_HEATER" version "1.0" with PER_USER int32 settings driver_level and passenger_level (or per seat group), constraints min 0 max 3 step 1 (or the cap reflected; enforcement happens in the bundle anyway); implement UserControllableService.RequestSettingsChange: clamp to variant max from ConCal and return the applied value (e.g. 2 when 3 requested), FactoryReset → defaults then UpdateSettings. Driver switch: agent's SelectUser re-applies the new user's persistent state by calling the bundle. Schema evolution: only add optional settings with defaults; never change meaning/unit/type/default; dual-write for breaking changes. Diagnostics: diagnostics_declaration with DataItem (temperature, is_writable false) served by DataItemService (0x22), Routine self-test (start/stop/result) via RoutineControlService (0x31), optionally FaultListenerService events for heater faults; generated -diag-config.binpb in APEX prebuilts, diagnostics_config_path in manifest, permissions.textproto. Mark WRONG if the per-car resistance is a user preference, the agent is said to enforce limits, or diagnostics are exposed as ad-hoc RPCs without the declaration.`},
dsfail:{t:'What does the driver see?',lang:'Plain text',fn:`(a)

(b)

(c)

(d)
`,s:`<p>For each case, say what appears on the cluster, which component is responsible, and how you'd investigate:</p><p>(a) The IVI VM is still booting 2 s after ignition.<br>(b) DriverUI's main thread deadlocks; the process stays alive.<br>(c) After a vendor added a speed-limit overlay rendered by an external GL surface, black squares appear in the map area.<br>(d) A low-fuel chime and a seatbelt chime are requested at the same priority; the seatbelt one was requested later.</p>`,
c:['Name the VM and component in each case','Give one concrete investigation step each'],e:[],
h:['Which VM boots fast, and what does HAR show where Android isn\'t ready?','A deadlock stops which periodic message?','Black or see-through squares: what does alpha 0x00 mean in a composited layer? For (d), how are equal priorities resolved?'],
ref:`(a) HAR in SDV Media (rapid boot VM) renders early/safety/regulatory elements and placeholders in DriverUI areas because no heartbeats yet; DriverUI area becomes transparent once heartbeats start. Investigate: HAR logs/tracing on Media VM, IVI boot timing, whether DriverUI (privileged cluster app via ClusterHomeManager) started. (b) Heartbeats stop → HAR makes DriverUI areas opaque with placeholders; safety elements unaffected (HAR). Investigate: DriverUI ANR/traces on IVI, gRPC Heartbeat timestamps, HAR logs showing heartbeat loss. (c) External GL surface writes alpha 0x00 for opaque pixels → holes through which the layer behind shows (appears black/see-through); fix: set alpha 0xFF for opaque pixels; also check no opaque custom HAR layer over viewport (that would block everything instead). Note dumpsys SurfaceFlinger on IVI won't show the HAR plane. (d) Same priority → most recent wins: seatbelt plays (unless the other is in fade-out, which keeps priority until done); queue cap discards lowest priority on overflow; audio safety monitoring must be added separately. Mark WRONG if DriverUI is said to render safety telltales, or if (b) results in a frozen/black cluster with no placeholders.`},
campaign:{t:'Detect harsh braking',lang:'Plain text',fn:`1. Data sources (identifier, connection type, subsampling):

2. Triggers (lifecycle, conditional, glitch filter):

3. Aggregators and the report contents:

4. Validation and rollout:
`,s:`<p>Product wants to know how often drivers brake harshly: deceleration stronger than 6 m/s² for at least 200 ms, only while driving, with the speed before braking and the GPS area. A <code>com.acme.dyn.Motion</code> bundle publishes <code>Acceleration</code> at 100 Hz over SDV pub/sub; vehicle state is available as a topic. They want one report per trip, plus an immediate report for very hard braking (&gt; 9 m/s²).</p><p>Design the metrics configuration.</p>`,
c:['Name every trigger type you use','Say how noise and data volume are controlled','Explain how you\'d test it before deploying'],e:[],
h:['100 Hz is a lot. What limits the rate, and does it risk missing a 200 ms event?','"At least 200 ms" is a hold duration. Which feature is that? And "one report per trip"?','What must the Motion bundle provide so telemetry understands Acceleration?'],
ref:`Good design: sources: Acceleration via SDV pub/sub SUBSCRIPTION, source_identifier = proto message name or "vm:pkg.Service/instance|topic"; optional sub_sampling_interval e.g. 20–50 ms (keeps ≥4 samples per 200 ms window; don't subsample so much you miss events); vehicle state topic; speed source (SUBSCRIPTION or ON_DEMAND/fetch_last_message); GPS on demand. Ensure reflection/type metadata: runtime VSIDL catalog config generation (not register_reflection_metadata in production). Triggers: lifecycle start when vehicle_state → DRIVING, stop when → PARKED (final report generated on stop = one per trip); data trigger on Acceleration; conditional trigger with value/rising-edge on decel > 6 (e.g. acceleration.longitudinal < -6) with glitch filter 200 ms; second conditional (rising edge) for > 9 generating an immediate report. Aggregators: count of harsh events, max decel, list (bounded rolling window) of event snapshots with speed-before and coarse GPS (privacy: round/truncate location), passthrough as needed; reset after report. Reports include UUID, seq, reason, config UUID/version. Validation: author JSON in MCG (validates, infers types), run telemetry simulator/cloud simulation with recorded drives, then staged rollout; only one telemetry client connection, so integrate via the OEM client; activate via client API, deactivate_metrics_config to stop. Mark WRONG if there's no debounce/hold duration, if every sample is uploaded raw, or lifecycle per-trip reporting is missing.`},
agentfix:{t:'Why won\'t the tire agent work?',lang:'Plain text',fn:`1. Problem 1 (cause and fix):

2. Problem 2:

3. Problem 3:

4. Problem 4:
`,s:`<p>A colleague added a native IVI service that reads tire data from SDV through the gateway and serves it to apps via a new stable AIDL interface <code>vendor.acme.tires</code> (frozen at v1). They report:</p><p>1. The device test, run with <code>atest</code>, fails with an avc denial calling the gateway.<br>2. In the running build: <code>avc: denied { call } for scontext=u:r:acme_tires:s0 tcontext=u:r:sdv_gateway:s0 tclass=binder</code>.<br>3. Cross-VM calls time out even after fixing (2).<br>4. They added a method to <code>vendor.acme.tires</code> by editing <code>aidl_api/vendor.acme.tires/1/</code>, and old clients now crash.</p><p>Explain each cause and the fix.</p>`,
c:['One cause and one concrete fix per problem','No blanket permissive mode as a fix'],e:[],
h:['Which SELinux domain do atest device tests run in, and what does the SDV doc suggest?','The gateway docs give a macro for client domains. And for the init service?','Frozen versions are immutable. What\'s the right way to add a method, and how do clients avoid calling it on old servers?'],
ref:`(1) atest runs the test in the shell domain, which can't call arbitrary Binder interfaces or use vendor libs → add require_root: true to the test module (runs as su), or test differently; don't setenforce 0. (2) The service's domain acme_tires lacks gateway client permissions → in its .te use init_daemon_domain(acme_tires) and sdv_gateway_client_domain(acme_tires) (narrow, provided macros) rather than audit2allow blanket rules; label the binary in file_contexts. (3) Native gateway client init service must have group inet (required for communication between SDV VMs) and start after sdv_gateway (e.g. class core, user vendor_gateway_client, disabled/oneshot per docs pattern); also check authz policies on the SDV side and TLS/boot mode consistency. (4) Never edit frozen versions: revert v1, add the method to the current API, run m vendor.acme.tires-update-api then -freeze-api to create v2; add methods only at the end; clients check getInterfaceVersion() and avoid calling new methods on v1 servers (UNKNOWN_TRANSACTION). Mark WRONG if permissive mode is the fix for (1)/(2) or editing the frozen dump is accepted.`}
};


const FR={
hmflow(){const B=(id,b,s)=>({id,b,s});const cols=[[B('b1','Bundle A','heartbeats'),B('b2','Bundle B','QoS heartbeats'),B('ag','Agents','linkToDeath')],[B('or','Orchestrator','recovery state')],[B('hm','Health Monitor','per VM')],[B('vh','VmHealth','3 booleans'),B('ls','Listener','OEM decides')]];
 return [{cols,hi:{b1:'act',b2:'act',ag:'act'},note:_T('Inputs: aliveness heartbeats, QoS heartbeats, and agent deaths via Binder.','Intrări: heartbeat-uri de viață, heartbeat-uri QoS și decesele agenților prin Binder.'),stat:'inputs'},
 {cols,hi:{or:'act'},note:_T('Recovery state of crashed instances comes from the Orchestrator\'s recovery configuration. HM watches; it doesn\'t restart.','Starea de recuperare a instanțelor crăpate vine din configurația de recuperare a Orchestrator-ului. HM urmărește; nu repornește.'),stat:'recovery'},
 {cols,hi:{hm:'act'},note:_T('HM evaluates everything once per report period (100 ms recommended).','HM evaluează totul o dată pe perioada de raport (recomandat 100 ms).'),stat:'evaluate'},
 {cols,hi:{vh:'ok'},tags:{vh:'published'},note:_T('It publishes VmHealth: healthy? alive? QoS violations?','Publică VmHealth: sănătos? în viață? violări QoS?'),stat:'report'},
 {cols,hi:{ls:'ok'},note:_T('The listener chooses the action: diagnostics, VM restart, telemetry, pause an update. No automatic escalation is defined.','Ascultătorul alege acțiunea: diagnoză, repornirea VM-ului, telemetrie, pauză la un update. Nu e definită nicio escaladare automată.'),stat:'act'}]},
hbtimeline(){const init=300,per=100,np=2,td=50,F=[];const lim=per*np+td;
 const beats=[200,300,400,500,1100];const N=13;const cells=range(N,k=>k*100);
 const hi=(bad,upTo)=>{const h={};beats.filter(b=>b<=upTo).forEach(b=>h[b/100]='ok');if(bad!=null)h[bad]='bad';return h};
 F.push({rows:[{label:'ms',cells}],note:_T(`initial_delay ${init} ms; after that the limit is ${per} × ${np} + ${td} = ${lim} ms since the last heartbeat.`,`initial_delay ${init} ms; după aceea limita e ${per} × ${np} + ${td} = ${lim} ms de la ultimul heartbeat.`),stat:`limit ${lim}`});
 F.push({rows:[{label:'ms',cells,hi:Object.assign(hi(null,200),{3:'copy'})}],note:_T(`First heartbeat at 200 ms, within the ${init} ms initial delay.`,`Primul heartbeat la 200 ms, în cele ${init} ms de întârziere inițială.`),stat:'start'});
 F.push({rows:[{label:'ms',cells,hi:hi(null,500)}],note:_T('Regular heartbeats every 100 ms.','Heartbeat-uri regulate la fiecare 100 ms.'),stat:'healthy'});
 F.push({rows:[{label:'ms',cells,hi:hi(7,500)}],note:_T(`Then silence. At 500 + ${lim} = ${500+lim} ms the instance becomes unhealthy (marked in the 700 slot).`,`Apoi liniște. La 500 + ${lim} = ${500+lim} ms instanța devine nesănătoasă (marcat în slotul 700).`),stat:'unhealthy'});
 F.push({rows:[{label:'ms',cells,hi:hi(null,1100)}],note:_T('A heartbeat at 1100 ms: healthy again in the next report.','Un heartbeat la 1100 ms: din nou sănătoasă în următorul raport.'),stat:'recovered'});return F},
qospresets(){const code=['# /product/etc/lifecycle_config.textproto (OEM)','NORMAL    SCHED_OTHER  nice   0   most services','ELEVATED  SCHED_OTHER  nice -10   core infrastructure','IDLE      SCHED_OTHER  nice  19   background analytics','','# scheduling_config.textproto (your APEX)','scheduling_preset_name: "ELEVATED"'];
 return [{code,hi:{0:'act'},note:_T('The OEM defines presets in the product partition.','OEM-ul definește preseturile în partiția product.')},
 {code,hi:{1:'act',2:'act',3:'act'},note:_T('Each preset is a nice value for the main thread. Lower nice = more CPU share.','Fiecare preset e o valoare nice pentru thread-ul principal. Nice mai mic = mai mult CPU.')},
 {code,hi:{6:'act'},note:_T('Your bundle only names a preset. The OEM can downgrade it before signing the APEX.','Bundle-ul tău doar numește un preset. OEM-ul îl poate retrograda înainte să semneze APEX-ul.')},
 {code,hi:{6:'ok'},note:_T('The Lifecycle Manager applies the nice value with setpriority before the SELinux transition. Thread-level settings are metadata unless the bundle is privileged.','Lifecycle Manager-ul aplică valoarea nice cu setpriority înainte de tranziția SELinux. Setările la nivel de thread sunt metadate, cu excepția bundle-urilor privilegiate.')}]},
someipflow(){const B=(id,b,s)=>({id,b,s});const cols=[[B('sb','Service bundle','SDV comms')],[B('br','SOME/IP broker','RTTI')],[B('st','ISomeIpStack','wire protocol')],[B('ecu','ECU','AUTOSAR')]];
 return [{cols,hi:{sb:'act'},note:_T('A bundle calls an RPC or subscribes to a topic like any SDV service.','Un bundle apelează un RPC sau se abonează la un topic ca la orice serviciu SDV.'),stat:'SDV side'},
 {cols,hi:{br:'act'},tags:{br:'catalog'},note:_T('The broker looks up the mapping and types from the VSIDL catalog provider and translates proto ↔ SOME/IP.','Brokerul caută maparea și tipurile la furnizorul de catalog VSIDL și traduce proto ↔ SOME/IP.'),stat:'translate'},
 {cols,hi:{st:'act'},note:_T('The stack handles discovery and framing. Payloads stay opaque blobs here.','Stiva se ocupă de discovery și încadrare. Payload-urile rămân aici blob-uri opace.'),stat:'transport'},
 {cols,hi:{ecu:'ok'},note:_T('The ECU sees a normal SOME/IP client. Events flow back the same way.','ECU-ul vede un client SOME/IP obișnuit. Evenimentele se întorc pe același drum.'),stat:'ECU'}]},
someipmapviz(){const code=['someip_service_mapping {','  someip_service_id: 0x1001  version_major: 1','  instance { instance_id: 1','    sdv_service_unit_parameterization { key: "unit" value: "speed_sensor_unit" }','    sdv_topic_parameterization { key: "t" value { topic: "speed-topic" capacity: 10 } } }','  instance_impl { offered_event {','    group_id: 1  event_id: 0x8001','    simple_event { service_unit: "unit"  topic: "t" } } }','}'];
 return [{code,hi:{1:'act'},note:_T('The ECU\'s service ID and major version.','Service ID-ul și versiunea major a ECU-ului.')},
 {code,hi:{2:'act',3:'act',4:'act'},note:_T('Per instance ID, name the SDV service unit and topic (with queue capacity). Keys are referenced below.','Pentru fiecare instance ID, numești service unit-ul și topicul SDV (cu capacitatea cozii). Cheile sunt referite mai jos.')},
 {code,hi:{6:'act'},note:_T('The SOME/IP event and its event group.','Evenimentul SOME/IP și event group-ul lui.')},
 {code,hi:{7:'ok'},note:_T('…become an SDV publication on "speed-topic". Field and type details are simplified here; see the AOSP page for full syntax.','…devin o publicație SDV pe "speed-topic". Detaliile de câmpuri și tipuri sunt simplificate aici; vezi pagina AOSP pentru sintaxa completă.')}]},
gatewayflow(){const B=(id,b,s)=>({id,b,s});const cols=[[B('app','Privileged app','SdvGatewayClient')],[B('jni','JNI → C API','libsdvgatewayclient')],[B('gw','SDV Gateway','ISdvGateway')],[B('svc','SDV service','other VM')]];
 return [{cols,hi:{app:'act'},note:_T('A privileged IVI app uses the Java client.','O aplicație IVI privilegiată folosește clientul Java.'),stat:'app'},
 {cols,hi:{jni:'act'},note:_T('Calls go through JNI to the C API. Native services (like a VHAL) can use the C API or ISdvGateway directly.','Apelurile trec prin JNI către API-ul C. Serviciile native (ca un VHAL) pot folosi direct API-ul C sau ISdvGateway.'),stat:'native'},
 {cols,hi:{gw:'act'},tags:{gw:'TLS if LOCKED'},note:_T('The gateway does discovery, RPC and pub/sub. RPC uses the SDV-RPC VLAN.','Gateway-ul face discovery, RPC și pub/sub. RPC-ul folosește VLAN-ul SDV-RPC.'),stat:'gateway'},
 {cols,hi:{svc:'ok'},note:_T('The SDV service answers. Authorization policies still apply on the SDV side.','Serviciul SDV răspunde. Politicile de autorizare se aplică în continuare pe partea SDV.'),stat:'service'}]},
apexrules(){const code=['apex_manifest.json  name: "com.acme.tires.Alerts"   (same)','version: 13   > pre-installed 12   (pre-installed ≠ 0)','signing key: same pair as pre-installed','','brand-new APEX?  key in /<part>/etc/brand_new_apex/','blocked?        name in blocklist.json','','takes effect: after reboot'];
 return [{code,hi:{0:'act'},note:_T('The package name must match the pre-installed APEX.','Numele pachetului trebuie să corespundă APEX-ului preinstalat.')},{code,hi:{1:'act'},note:_T('Version code must go up.','Version code-ul trebuie să crească.')},{code,hi:{2:'act'},note:_T('Same key pair, or it\'s rejected.','Aceeași pereche de chei, altfel e respins.')},{code,hi:{4:'act',5:'act'},note:_T('Brand-new packages need a pre-installed public key, and can be blocklisted by a system update.','Pachetele complet noi au nevoie de o cheie publică preinstalată și pot fi blocate printr-o actualizare de sistem.')},{code,hi:{7:'ok'},note:_T('Nothing changes until reboot.','Nimic nu se schimbă până la reboot.')}]},
umstates(){const S=['READY','PREPARE','ACTIVATE','reboot','verify','COMMIT'];const row=hi=>({label:'state',cells:S,hi});
 return [{rows:[row({0:'act'})],note:_T('Idle. The integrator\'s client has a payload.','Inactiv. Clientul integratorului are un payload.'),stat:''},
 {rows:[row({1:'act'})],note:_T('Prepare: stage the payload. Nothing is active yet. Rollback here just cancels.','Prepare: pui payload-ul în staging. Încă nimic nu e activ. Un rollback aici doar anulează.'),stat:'Prepare'},
 {rows:[row({2:'act'})],note:_T('Activate: arm for the next boot and create a user data checkpoint.','Activate: armezi pentru următorul boot și creezi un checkpoint al datelor utilizatorului.'),stat:'Activate'},
 {rows:[row({3:'act'})],note:_T('Reboot into the new version. A boot counter starts.','Reboot în noua versiune. Pornește un contor de boot-uri.'),stat:'boot'},
 {rows:[row({4:'act'})],note:_T('Verify: health, smoke tests. The client decides.','Verificare: sănătate, smoke tests. Clientul decide.'),stat:'verify'},
 {rows:[row({5:'ok'})],note:_T('Commit makes it permanent. Rollback (or hitting the boot limit) restores the previous state; a post-reboot rollback needs one more reboot.','Commit o face permanentă. Rollback (sau atingerea limitei de boot-uri) restaurează starea anterioară; un rollback după reboot are nevoie de încă un reboot.'),stat:'Commit'}]},
abslots(){const row=(a,b)=>[{label:'slot A',cells:[a]},{label:'slot B',cells:[b]}];
 return [{rows:row('active v1','v1'),note:_T('Two full partition sets. A is running.','Două seturi complete de partiții. A rulează.'),stat:''},
 {rows:row('active v1','writing v2…').map((r,i)=>i?Object.assign(r,{hi:{0:'act'}}):r),note:_T('update_engine writes v2 into the inactive slot B while the car keeps running.','update_engine scrie v2 în slotul inactiv B, în timp ce mașina continuă să funcționeze.'),stat:'install'},
 {rows:row('v1','v2 (next boot)').map((r,i)=>i?Object.assign(r,{hi:{0:'copy'}}):r),note:_T('UPDATED_NEED_REBOOT: slot B is marked for the next boot.','UPDATED_NEED_REBOOT: slotul B e marcat pentru următorul boot.'),stat:'armed'},
 {rows:row('v1 (fallback)','active v2').map((r,i)=>i?Object.assign(r,{hi:{0:'ok'}}):r),note:_T('Reboot switches slots. If B fails to boot enough times, the bootloader falls back to A.','Reboot-ul comută sloturile. Dacă B eșuează la boot de destule ori, bootloader-ul revine la A.'),stat:'switched'}]},
concalflow(){const B=(id,b,s)=>({id,b,s});const cols=[[B('b','Your bundle','owns the config')],[B('c','ConCal server','closest instance')],[B('p','Persisted value','+ overrides')]];
 return [{cols,hi:{b:'act',c:'act'},tags:{c:'RegisterConfigMetadata'},note:_T('At boot: register the descriptor, default and version.','La boot: înregistrezi descriptorul, valoarea implicită și versiunea.'),stat:'register'},
 {cols,hi:{p:'act'},note:_T('First boot persists the default. Later boots keep the persisted value.','Primul boot persistă valoarea implicită. Boot-urile următoare păstrează valoarea persistată.'),stat:'persist'},
 {cols,hi:{b:'ok'},tags:{b:'GetConfig'},note:_T('Read raw bytes and parse into your proto.','Citești octeții bruți și îi parsezi în proto-ul tău.'),stat:'read'},
 {cols,hi:{p:'copy'},tags:{p:'ConfigOverride'},note:_T('During an update, OEM-allowed services apply overrides atomically. Next read sees them.','În timpul unei actualizări, serviciile permise de OEM aplică override-uri atomic. Următoarea citire le vede.'),stat:'override'}]},
diagflow(){const B=(id,b,s)=>({id,b,s});const cols=[[B('t','Tester','UDS')],[B('dm','Diagnostics Manager','OEM agent')],[B('svc','DataItemService','0x22 / 0x2E'),B('rc','RoutineControl','0x31')],[B('b','Your bundle','declared IDs')]];
 return [{cols,hi:{t:'act'},note:_T('The tester sends 0x22 ReadDataByIdentifier with a DID.','Tester-ul trimite 0x22 ReadDataByIdentifier cu un DID.'),stat:'request'},
 {cols,hi:{dm:'act'},note:_T('The OEM\'s Diagnostics Manager decodes UDS (helped by libsdv_uds_serde_v1) and finds the owner of that ID.','Diagnostics Manager-ul OEM-ului decodează UDS (ajutat de libsdv_uds_serde_v1) și găsește proprietarul acelui ID.'),stat:'route'},
 {cols,hi:{svc:'act'},note:_T('It calls DataItemService on the bundle that declared the data item.','Apelează DataItemService pe bundle-ul care a declarat acel data item.'),stat:'delegate'},
 {cols,hi:{b:'ok'},note:_T('The bundle answers in proto; the manager encodes the UDS response.','Bundle-ul răspunde în proto; manager-ul codifică răspunsul UDS.'),stat:'answer'}]},
prefsflow(){const B=(id,b,s)=>({id,b,s});const cols=[[B('h','HMI client')],[B('a','Prefs agent','stores per user')],[B('s','Seat bundle','enforces')]];
 return [{cols,hi:{h:'act'},tags:{h:'RequestSettingsChange'},note:_T('The driver asks for level 3.','Șoferul cere nivelul 3.'),stat:'request'},
 {cols,hi:{a:'act'},note:_T('The agent routes it to the service that registered that group.','Agentul rutează cererea către serviciul care a înregistrat acel grup.'),stat:'route'},
 {cols,hi:{s:'act'},tags:{s:'clamp to 2'},note:_T('The bundle validates against its limits and applies 2. It returns the applied value.','Bundle-ul validează față de limitele lui și aplică 2. Returnează valoarea aplicată.'),stat:'apply'},
 {cols,hi:{a:'ok',h:'ok'},tags:{h:'OnSettingsChange'},note:_T('The agent persists 2 for this user and notifies subscribers. The HMI shows what really happened.','Agentul persistă 2 pentru acest utilizator și notifică abonații. HMI-ul arată ce s-a întâmplat de fapt.'),stat:'notify'}]},
dsvms(){const B=(id,b,s)=>({id,b,s});const cols=[[B('har','HAR','SDV Media'),B('sm','Safety Monitor','SDV Media')],[B('comp','Composited','one image')],[B('dui','DriverUI','SDV IVI')]];
 return [{cols,hi:{har:'act'},note:_T('The rapid boot VM starts first: HAR draws safety and regulatory elements.','VM-ul cu boot rapid pornește primul: HAR desenează elementele de siguranță și de reglementare.'),stat:'boot'},
 {cols,hi:{sm:'act'},note:_T('The Safety Monitor checks that what\'s shown matches vehicle state. Reference version: not ASIL-certified.','Safety Monitor-ul verifică dacă ce se afișează corespunde stării vehiculului. Versiunea de referință: necertificată ASIL.'),stat:'monitor'},
 {cols,hi:{dui:'act'},note:_T('Later, Android in the IVI VM starts DriverUI for maps, media and calls.','Mai târziu, Android din VM-ul IVI pornește DriverUI pentru hărți, media și apeluri.'),stat:'IVI'},
 {cols,hi:{comp:'ok'},note:_T('Two displays, composited as one. HAR controls where Android is visible.','Două display-uri, compuse ca unul singur. HAR controlează unde e vizibil Android.'),stat:'compose'}]},
dsfallback(){const row=(hb,area)=>[{label:'heartbeat',cells:hb},{label:'DriverUI area',cells:[area]}];
 return [{rows:row(['✓','✓','✓']).map((r,i)=>i?Object.assign(r,{hi:{0:'ok'}}):Object.assign(r,{hi:{0:'ok',1:'ok',2:'ok'}})),note:_T('Valid heartbeats: HAR clears the viewport to alpha 0. Android shows through.','Heartbeat-uri valide: HAR golește viewport-ul la alpha 0. Android se vede prin el.'),stat:'transparent'},
 {rows:row(['✓','✓','✗']).map((r,i)=>i?r:Object.assign(r,{hi:{2:'bad'}})),note:_T('A heartbeat is missed.','Un heartbeat e ratat.'),stat:'missing'},
 {rows:row(['✓','✗','✗']).map((r,i)=>i?Object.assign(r,{cells:[_T('opaque + placeholder','opac + placeholder')],hi:{0:'bad'}}):Object.assign(r,{hi:{1:'bad',2:'bad'}})),note:_T('Heartbeats stopped: HAR makes DriverUI areas opaque and draws placeholders.','Heartbeat-urile s-au oprit: HAR face opace zonele DriverUI și desenează placeholder-e.'),stat:'fallback'},
 {rows:row(['✗','✓','✓']).map((r,i)=>i?Object.assign(r,{cells:['transparent'],hi:{0:'ok'}}):Object.assign(r,{hi:{1:'ok',2:'ok'}})),note:_T('Heartbeats resume: placeholders removed, Android visible again.','Heartbeat-urile revin: placeholder-ele sunt eliminate, Android e din nou vizibil.'),stat:'recovered'}]},
chimeq(){const row=(q,hi)=>[{label:'queue',cells:q,hi}];
 return [{rows:row(['fuel·P2']),note:_T('Low-fuel chime queued at priority 2.','Sunetul de combustibil scăzut e pus în coadă cu prioritatea 2.'),stat:''},
 {rows:row(['fuel·P2','belt·P2'],{1:'act'}),note:_T('Seatbelt chime, same priority, requested later: it wins the tie.','Sunetul de centură, aceeași prioritate, cerut mai târziu: câștigă egalitatea.'),stat:'recency'},
 {rows:row(['door·P3','fuel·P2','belt·P2'],{0:'act'}),note:_T('A higher-priority chime arrives and plays first.','Sosește un sunet cu prioritate mai mare și se redă primul.'),stat:'priority'},
 {rows:row(['door·P3','belt·P2','fuel·P2→dropped'],{2:'bad'}),note:_T('Queue cap reached: the lowest-priority stream is discarded.','Plafonul cozii e atins: stream-ul cu prioritatea cea mai mică e aruncat.'),stat:'cap'}]},
telflow(){const B=(id,b,s)=>({id,b,s});const cols=[[B('src','Data sources','pub/sub, RPC, registry')],[B('ts','Telemetry service','edge processing')],[B('cl','OEM client','one connection')],[B('cloud','Cloud','MCG, simulation')]];
 return [{cols,hi:{cloud:'act'},note:_T('Configs are authored in JSON, validated by MCG, and simulated.','Configurațiile sunt scrise în JSON, validate de MCG și simulate.'),stat:'author'},
 {cols,hi:{cl:'act',ts:'act'},note:_T('The OEM client adds and activates them on the vehicle.','Clientul OEM le adaugă și le activează pe vehicul.'),stat:'activate'},
 {cols,hi:{src:'act',ts:'act'},note:_T('The service collects from sources, evaluates triggers and aggregates on board.','Serviciul colectează din surse, evaluează trigger-ele și agregă la bord.'),stat:'process'},
 {cols,hi:{cl:'ok'},tags:{cl:'report ready'},note:_T('Reports wait in memory; the client is notified and fetches them by UUID.','Rapoartele așteaptă în memorie; clientul e notificat și le aduce după UUID.'),stat:'report'},
 {cols,hi:{cloud:'ok'},note:_T('The OEM ships reports upstream with its own mechanism: much less data than raw signals.','OEM-ul trimite rapoartele mai departe cu propriul mecanism: mult mai puține date decât semnalele brute.'),stat:'upload'}]},
mcfgviz(){const code=['source accel:  SUBSCRIPTION  sub_sampling 20 ms','source state:  SUBSCRIPTION','start trigger: state.value == DRIVING   (on change)','stop trigger:  state.value == PARKED    → final report','cond trigger:  accel.x < -6   glitch filter 200 ms','  aggregate:   count += 1, max(-accel.x)','cond trigger:  accel.x < -9   rising edge → report now'];
 return [{code,hi:{0:'act',1:'act'},note:_T('Sources: subscribe, with subsampling to bound the rate.','Surse: abonare, cu eșantionare redusă ca să limitezi rata.')},
 {code,hi:{2:'act',3:'act'},note:_T('Lifecycle triggers: collect only while driving. Stopping produces a final report: one per trip.','Trigger-e de ciclu de viață: colectezi doar în timpul mersului. Oprirea produce un raport final: unul per călătorie.')},
 {code,hi:{4:'act',5:'act'},note:_T('A conditional trigger with a glitch filter: deceleration must hold for 200 ms.','Un trigger condițional cu filtru de glitch-uri: decelerația trebuie să se mențină 200 ms.')},
 {code,hi:{6:'ok'},note:_T('A second condition reports immediately for very hard braking. (Simplified notation, not literal MCG JSON.)','O a doua condiție raportează imediat frânările foarte puternice. (Notație simplificată, nu JSON MCG literal.)')}]},
srcid(){const code=['"vm-cdc:com.google.android.sdv.pubsub.SomeService/instance1|tire-pressure"','  vm-cdc                                   VM name','  com.google.android.sdv.pubsub            package','  SomeService/instance1                    service / instance','  |tire-pressure                           service unit'];
 return code.slice(1).map((_,i)=>({code,hi:{0:'copy',[i+1]:'act'},note:[_T('The VM that hosts the service.','VM-ul care găzduiește serviciul.'),'The VSIDL package.',_T('Service and instance: together with VM and package, the FQIN.','Serviciul și instanța: împreună cu VM-ul și pachetul, formează FQIN-ul.'),_T('After the pipe: the unit (topic or channel) to read.','După bara verticală: unit-ul (topic sau channel) de citit.')][i]}))},
bpviz(){const code=['rust_binary {','  name: "com.acme.tires.Alerts",','  srcs: ["src/main.rs"],','  rustlibs: ["libtokio", "libprotobuf"],','  product_specific: true,','}'];
 return [{code,hi:{0:'act'},note:_T('A Rust executable module.','Un modul executabil Rust.')},{code,hi:{1:'act'},note:_T('The module name: what you pass to m.','Numele modulului: ce îi dai lui m.')},{code,hi:{3:'act'},note:_T('Rust library dependencies, also Soong modules.','Dependențe de biblioteci Rust, tot module Soong.')},{code,hi:{4:'ok'},note:_T('Install to /product. This also affects SELinux labels and update paths.','Instalare în /product. Asta afectează și etichetele SELinux și căile de actualizare.')}]},
aidlver(){const row=(c,hi)=>[{label:'versions',cells:c,hi}];
 return [{rows:row(['v1 frozen','current']),note:_T('v1 is frozen in aidl_api/. You edit the current API.','v1 e înghețat în aidl_api/. Tu editezi API-ul curent.'),stat:''},
 {rows:row(['v1 frozen','current + getPressureAll()'],{1:'act'}),note:_T('Add a method at the end. update-api refreshes the dump.','Adaugi o metodă la final. update-api reîmprospătează dump-ul.'),stat:'edit'},
 {rows:row(['v1 frozen','v2 frozen','current'],{1:'ok'}),note:_T('freeze-api creates v2. v1 stays exactly as it was.','freeze-api creează v2. v1 rămâne exact cum era.'),stat:'freeze'},
 {rows:row(['v1 server','v2 client'],{0:'bad'}),note:_T('A v2 client must check getInterfaceVersion(): on a v1 server, the new method returns UNKNOWN_TRANSACTION.','Un client v2 trebuie să verifice getInterfaceVersion(): pe un server v1, metoda nouă returnează UNKNOWN_TRANSACTION.'),stat:'compat'}]},
avcviz(){const code=['avc: denied { call }','  scontext=u:r:my_agent:s0','  tcontext=u:r:sdv_gateway:s0','  tclass=binder  permissive=0'];
 return [{code,hi:{0:'act'},note:_T('What was denied: the call permission.','Ce a fost refuzat: permisiunea call.')},{code,hi:{1:'act'},note:_T('Who tried: the my_agent domain.','Cine a încercat: domeniul my_agent.')},{code,hi:{2:'act'},note:_T('On whom: the sdv_gateway domain.','Asupra cui: domeniul sdv_gateway.')},{code,hi:{3:'act'},note:_T('Object class binder; enforcing mode. Fix with the narrowest rule or macro for my_agent.','Clasa de obiect binder; mod enforcing. Repari cu regula sau macro-ul cel mai îngust pentru my_agent.')}]},
vpmflow(){const F=[];const row=(hi)=>({label:'flow',cells:['OEM PM','VPM agent','SDV agents','bundles','VPM agent','OEM PM'],hi});
 F.push({rows:[row({0:'act'})],note:_T('The OEM\'s power management service decides: suspend.','Serviciul de power management al OEM-ului decide: suspend.'),stat:''});
 F.push({rows:[row({1:'act'})],note:_T('The VPM agent receives the command.','Agentul VPM primește comanda.'),stat:''});
 F.push({rows:[row({2:'act',3:'act'})],note:_T('It forwards the power state to SDV agents and service bundles, and waits for them to finish.','Transmite starea de alimentare agenților SDV și service bundle-urilor și așteaptă să termine.'),stat:'blocking'});
 F.push({rows:[row({2:'ok',3:'ok',4:'act'})],note:_T('Everyone finished within the OEM-defined timeout.','Toți au terminat în timeout-ul definit de OEM.'),stat:'blocking'});
 F.push({rows:[row({5:'ok'})],note:_T('The VPM agent tells the OEM it can proceed. Vehicle state changes, by contrast, are just broadcast: no waiting.','Agentul VPM îi spune OEM-ului că poate continua. Schimbările stării vehiculului, în schimb, sunt doar difuzate: fără așteptare.'),stat:'done'});return F},
powerseq(){const S=['ON','SUSPEND_TO_RAM_ENTER','WAIT_FOR_FINISH','SUSPEND_TO_RAM_POST_FINISH','(suspended)','SUSPEND_TO_RAM_EXIT','ON'];const F=[];
 const notes=['Normal operation.',_T('The suspend has started. Prepare, but SDV agents shouldn\'t suspend yet: it can still be cancelled.','Suspend-ul a început. Te pregătești, dar agenții SDV nu ar trebui încă să intre în suspend: mai poate fi anulat.'),_T('Waiting for the OEM to complete or cancel. Last state where other agents reliably respond: do your last RPCs and persistence here.','Se așteaptă ca OEM-ul să finalizeze sau să anuleze. Ultima stare în care ceilalți agenți răspund sigur: aici faci ultimele RPC-uri și persistarea.'),_T('Committed. Local cleanup only: connections may already be closing.','Definitiv. Doar curățenie locală: conexiunile se pot închide deja.'),_T('RAM stays powered; processes are frozen.','RAM-ul rămâne alimentat; procesele sunt înghețate.'),_T('Back. If you subscribed to power state updates, you\'re notified now. Recreate what on_stop stopped.','Înapoi. Dacă te-ai abonat la actualizările stării de alimentare, ești notificat acum. Recreezi ce a oprit on_stop.'),'Running again.'];
 S.forEach((s,i)=>F.push({rows:[{label:'state',cells:S.map((x,j)=>x.replace('SUSPEND_TO_RAM','STR')),hi:{[i]:i===3?'copy':i===2?'win':'act'}}],note:`${s}: ${notes[i]}`,stat:i>=1&&i<=2?_T('can still be cancelled (SHUTDOWN_CANCELLED)','mai poate fi anulat (SHUTDOWN_CANCELLED)'):''}));return F},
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
 return [fr({},_T('Illustrative shape only: the generated names depend on your catalog. The docs describe new, on_start and on_stop.','Doar o formă ilustrativă: numele generate depind de catalogul tău. Documentația descrie new, on_start și on_stop.')),fr({1:'act',2:'act'},_T('on_start: the lifecycle manager calls it after start, and again on resume if the orchestration config restarts the bundle.','on_start: Lifecycle Manager-ul îl apelează după pornire și din nou la resume, dacă configurația de orchestrare repornește bundle-ul.')),fr({4:'act',5:'act'},_T('on_stop: on suspend or stop. Stop every middleware thread so nothing runs against a suspending system.','on_stop: la suspend sau la oprire. Oprești fiecare thread de middleware, ca nimic să nu ruleze peste un sistem care intră în suspend.')),fr({9:'ok'},_T('On resume peers return at different times: create the client on Available, drop it on Unavailable.','La resume ceilalți revin la momente diferite: creezi clientul la Available, renunți la el la Unavailable.'))]},
authzflow(){const cols=[{t:'Bundle A (core VM)',items:['subscriber: TirePressure / front-left']},{t:'Service Manager',items:['checks A\'s policy',_T('checks VM policies (cross-VM)','verifică politicile de VM (între VM-uri)')]},{t:'Bundle B (IVI VM)',items:['publisher: TirePressure / front-left']}];
 const code=`subscriber { message: "com.sdv.TirePressure" topic: "front-left" }`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({},_T('A asks to subscribe to TirePressure on front-left. The middleware asks: does A\'s policy declare that?','A cere să se aboneze la TirePressure pe front-left. Middleware-ul întreabă: declară politica lui A asta?')),fr({0:'ok'},_T('A\'s generated policy has exactly this rule: least privilege, from its VSIDL.','Politica generată a lui A are exact regula asta: privilegii minime, din VSIDL-ul lui.')),fr({0:'act'},_T('B is in another VM, so the VM-level policies must allow it too. Default cross-VM: denied.','B e în altă VM, deci și politicile la nivel de VM trebuie să permită. Implicit între VM-uri: refuzat.')),fr({0:'ok'},_T('Both gates open: permitted. Remove the rule and it\'s explicitly denied; lose the file and it\'s implicitly denied.','Ambele bariere deschise: permis. Elimini regula și e refuzat explicit; pierzi fișierul și e refuzat implicit.'))]},
policyfile(){const code=`publisher  { message: "com.sdv.TireStatus" topic: "left-tire" }
subscriber { message: "com.sdv.TireStatus" topic: "left-tire" }
server     { service: "com.sdv.UserPreferencesManager" channel: "default" }
client     { service: "com.sdv.UserPreferencesManager" channel: "default" }
server     { service: "com.sdv.Diagnostics" allow_all_channels: true }
allow_read_all: true`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act',1:'act'},_T('Data: message type + topic. Publish and subscribe are separate grants.','Date: tip de mesaj + topic. Publicarea și abonarea sunt acordări separate.')),fr({2:'act',3:'act'},_T('RPC: service + channel. Serving and calling are separate grants.','RPC: serviciu + channel. Servirea și apelarea sunt acordări separate.')),fr({4:'copy'},_T('A wildcard: never generated by vsidlc. Only with channel unset, in a custom file via authz { src }.','Un wildcard: nu e generat niciodată de vsidlc. Doar cu channel nesetat, într-un fișier custom prin authz { src }.')),fr({5:'bad'},_T('Elevated: discover and read everything. Only for privileged agents such as Telemetry.','Elevat: descoperă și citește totul. Doar pentru agenți privilegiați, ca Telemetry.'))]},
vmprec(){const rules=['deny_publisher  UnlockDoors  topic "*"','allow_publisher UnlockDoors  topic "driver_door"','allow_client    service "*"  channel "*"','deny_client     FirmwareUpdate  channel "*"'];
 const F=[];const row=(hi)=>({label:'rules',cells:['G-deny','G-allow','T-deny','T-allow','B-deny','B-allow','default'],hi});
 const step=(q,hi,ans,note)=>F.push({rows:[row(hi)],note:`${q} → ${ans}. ${note}`,stat:ans});
 F.push({rows:[row({})],note:_T('Precedence, most specific first: granular deny, granular allow, type deny, type allow, blanket deny, blanket allow, then implicit deny.','Precedența, de la cel mai specific: deny granular, allow granular, deny pe tip, allow pe tip, deny general, allow general, apoi refuz implicit.'),stat:'rules: '+rules.length});
 step(_T('publish UnlockDoors on driver_door','publici UnlockDoors pe driver_door'),{1:'ok'},'allowed',_T('The granular allow beats the type deny.','Allow-ul granular bate deny-ul pe tip.'));
 step(_T('publish UnlockDoors on rear_door','publici UnlockDoors pe rear_door'),{2:'copy'},'denied',_T('No granular rule matches; the type deny (topic "*") applies.','Nicio regulă granulară nu se potrivește; se aplică deny-ul pe tip (topic "*").'));
 step('call FirmwareUpdate',{2:'copy'},'denied',_T('Type deny beats the blanket allow.','Deny-ul pe tip bate allow-ul general.'));
 step('call Navigation',{5:'ok'},'allowed',_T('Only the blanket allow matches.','Se potrivește doar allow-ul general.'));
 step('subscribe to anything',{6:'copy'},'denied',_T('No rule at all: cross-VM is implicitly denied.','Nicio regulă: între VM-uri e refuzat implicit.'));return F},
auditlog(){const code=`adb logcat | grep 'audit message'
E SdvServiceManagerServer: Authz violation. ... does not declare permission to access
  audit message: Subject 'vm:com.client.Bundle/default' lacks 'client' permission
  for service 'com.server.TargetType' with channel 'my-unit'
client { service: "com.server.TargetType" channel: "my-unit" }`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act'},_T('Every decision is logged; this filter shows the audit lines.','Fiecare decizie e logată; filtrul ăsta arată liniile de audit.')),fr({1:'bad'},_T('Error level: a missing permission.','Nivel error: o permisiune lipsă.')),fr({2:'act',3:'act'},_T('The audit message names the subject, the missing permission type, and the exact service and channel.','Mesajul de audit numește subiectul, tipul permisiunii lipsă și serviciul și channel-ul exacte.')),fr({4:'ok'},_T('So the fix writes itself, in the subject\'s policy. If it said "Subject\'s VM lacks…", it goes in the VM policy instead.','Deci reparația se scrie singură, în politica subiectului. Dacă ar spune "Subject\'s VM lacks…", ar merge în politica VM-ului.'))]},
dice(){const F=[];const st=['UDS (hardware)','bootloader','next stage','…','Android SDV'];
 const rows=(n,hi)=>[{label:'stage',cells:st,hi},{label:'CDI',cells:st.map((_,i)=>i===0?'secret':i<=n?'CDI'+i:null),hi}];
 F.push({rows:rows(0,{0:'act'}),note:_T('Each ECU has a Unique Device Secret burned into hardware. Its public key identifies the ECU.','Fiecare ECU are un Unique Device Secret ars în hardware. Cheia lui publică identifică ECU-ul.'),stat:''});
 F.push({rows:rows(1,{1:'act'}),note:_T('DICE measures the first mutable code (the first-stage bootloader) and derives CDI1 plus a certificate from UDS + measurement.','DICE măsoară primul cod modificabil (bootloader-ul de prima etapă) și derivă CDI1 plus un certificat din UDS + măsurătoare.'),stat:''});
 F.push({rows:rows(2,{2:'act'}),note:_T('Each stage derives the next CDI from its own CDI + the next stage\'s measurement, and issues its certificate: the chain grows.','Fiecare etapă derivă următorul CDI din propriul CDI + măsurătoarea etapei următoare și îi emite certificatul: lanțul crește.'),stat:''});
 F.push({rows:rows(4,{4:'ok'}),note:_T('Peers verify the whole chain against the truststore before letting this VM into the mesh.','Celelalte VM-uri verifică tot lanțul față de truststore înainte să lase această VM în mesh.'),stat:'chain verified'});
 F.push({rows:rows(4,{1:'bad',2:'copy',4:'copy'}),note:_T('Tamper with the bootloader: its measurement changes, so CDI1 and every CDI after it change. Verification fails.','Modifici bootloader-ul: măsurătoarea lui se schimbă, deci CDI1 și fiecare CDI de după el se schimbă. Verificarea eșuează.'),stat:'chain broken'});return F},
buildflow(){const code=`repo init -u https://android.googlesource.com/platform/manifest -b android-latest-release
repo sync -c -j8
export OUT_DIR=out-sdv
source build/envsetup.sh
lunch aosp_cf_x86_64_sdv_core-aosp_current-userdebug
m
# … edit a bundle …
m com.android.sdv.sample.quickstart`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act'},_T('android-latest-release, not main: public main omits the SDV repos.','android-latest-release, nu main: main-ul public omite repo-urile SDV.')),fr({1:'act'},_T('-c syncs only the current branch: smaller and faster.','-c sincronizează doar branch-ul curent: mai mic și mai rapid.')),fr({2:'act'},_T('One OUT_DIR per VM target, so core and IVI builds don\'t keep regenerating each other\'s graph.','Un OUT_DIR per target de VM, ca build-urile core și IVI să nu-și regenereze mereu graful una alteia.')),fr({3:'act'},_T('envsetup.sh defines lunch, m and friends. Once per shell.','envsetup.sh definește lunch, m și restul. O dată per shell.')),fr({4:'act'},_T('Android 17 QPR2+ core target. On Android 17 it\'s sdv_core_cf-aosp_current-userdebug.','Target-ul core pentru Android 17 QPR2+. Pe Android 17 e sdv_core_cf-aosp_current-userdebug.')),fr({5:'ok'},_T('The first full build takes 30 to 60 minutes.','Primul build complet durează între 30 și 60 de minute.')),fr({7:'ok'},_T('Afterwards, rebuild just the APEX you changed.','După aceea, reconstruiești doar APEX-ul pe care l-ai schimbat.'))]},
cvdflow(){const code=`sdv-cf create --instance_name=instance1
adb devices
adb root
adb reboot
cvd stop
cvd remove
cuttlefish/instances/cvd-1/logs/launcher.log`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act'},_T('Creates and boots the device with SDV boot parameters. Wait for VIRTUAL_DEVICE_BOOT_COMPLETED.','Creează și pornește dispozitivul cu parametrii de boot SDV. Aștepți VIRTUAL_DEVICE_BOOT_COMPLETED.')),fr({1:'ok'},_T('You should see something like 0.0.0.0:6520 device.','Ar trebui să vezi ceva de genul 0.0.0.0:6520 device.')),fr({2:'act'},_T('Root is needed for most SDV debugging commands.','Root e necesar pentru majoritatea comenzilor de debugging SDV.')),fr({3:'act'},_T('Restarts in place, and flushes guest writes such as staged APEX checkpoints.','Repornește pe loc și salvează scrierile din oaspete, cum sunt checkpoint-urile de APEX în staging.')),fr({4:'act'},_T('Stops the device. cvd start (or sdv-cf start) brings it back with its state.','Oprește dispozitivul. cvd start (sau sdv-cf start) îl readuce cu starea lui.')),fr({5:'bad'},_T('Discards the stopped instance entirely: the clean-slate option.','Aruncă complet instanța oprită: opțiunea de pornire de la zero.')),fr({6:'ok'},_T('If it never boots far enough for adb, read the host-side logs here.','Dacă nu pornește niciodată destul de departe pentru adb, citește aici logurile de pe gazdă.'))]},
runflow(){const code=`adb root
adb shell sdv_service_bundle start local-vm:com.android.sdv.sample.quickstart.Manager/instance
adb logcat *:F com_android_sdv_sample_quickstart_Manager_instance:*
# … works by hand; now let the Orchestrator do it:
adb shell setprop persist.sdv.orchestrator_config_path "etc/orch/vm_quickstart_orch_config.textproto"
adb reboot`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act'},_T('Most bundle commands need root on the dev device.','Majoritatea comenzilor pentru bundle-uri au nevoie de root pe dispozitivul de dezvoltare.')),fr({1:'act'},_T('local-vm:<apex>.<Bundle>/<instance>. Starting by hand isolates your code from orchestration rules.','local-vm:<apex>.<Bundle>/<instance>. Pornirea manuală îți izolează codul de regulile de orchestrare.')),fr({2:'ok'},_T('The log tag is the full name with underscores. *:F also keeps every fatal line from anywhere.','Tag-ul de log e numele complet cu underscore. *:F păstrează și fiecare linie fatală de oriunde.')),fr({4:'act'},_T('Points the Orchestrator at your config. persist.* survives reboots and wins over the boot default.','Îndreaptă Orchestrator-ul spre configurația ta. persist.* supraviețuiește repornirilor și bate valoarea implicită de boot.')),fr({5:'ok'},_T('The Orchestrator reads its config at startup, so reboot.','Orchestrator-ul își citește configurația la pornire, deci reboot.'))]},
triage(){const code=`adb shell ps -A | grep tires
adb shell sdv_service_bundle start local-vm:com.acme.tires.Alerts/instance
adb logcat *:F com_acme_tires_Alerts_instance:*
adb shell ls /data/tombstones
adb shell dmesg | grep "avc: denied"`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act'},_T('Step 1: is it running at all? No process means it never started, or it crashed.','Pasul 1: rulează deloc? Niciun proces înseamnă că n-a pornit niciodată sau a crăpat.')),fr({1:'act'},_T('Start it by hand to take the Orchestrator out of the picture.','Îl pornești de mână ca să scoți Orchestrator-ul din ecuație.')),fr({2:'act'},_T('Watch its own tag. Denials, Unavailable or DataLoss errors show up here.','Urmărești tag-ul lui. Refuzurile și erorile Unavailable sau DataLoss apar aici.')),fr({3:'bad'},_T('If it died: the tombstone has the stack. Symbolize it with the unstripped binary.','Dacă a murit: tombstone-ul are stiva. O simbolizezi cu binarul nestripped.')),fr({4:'bad'},_T('SELinux denials live in the kernel log. Confirm with setenforce 0, then write policy.','Refuzurile SELinux stau în logul kernel-ului. Confirmi cu setenforce 0, apoi scrii politica.'))]},
traceflow(){const code=`// Android.bp: defaults: ["sdv_tracing@rust_defaults"]
fn main() {
    sdv_tracing::init_tracing();
    // …
}
#[instrument(skip(publisher))]
async fn publish_pressure(publisher: &Publisher<TirePressure>) { … }`.split('\n');const fr=(hi,note)=>({code,hi,note});
 return [fr({0:'act'},_T('Pull in the SDV tracing defaults for the binary.','Aduci defaults-urile de tracing SDV pentru binar.')),fr({2:'ok'},_T('Once per process, first thing in main. Without it Perfetto collects nothing from you.','O dată per proces, primul lucru în main. Fără asta Perfetto nu colectează nimic de la tine.')),fr({5:'act',6:'act'},_T('Every call becomes a span with its duration. skip() keeps big arguments out of the trace.','Fiecare apel devine un span cu durata lui. skip() ține argumentele mari în afara trace-ului.')),fr({},_T('Then record with the record_android_trace script and the sample config, and read the trace in ui.perfetto.dev.','Apoi înregistrezi cu scriptul record_android_trace și configurația de exemplu și citești trace-ul în ui.perfetto.dev.'))]},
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
 return [fr({1:'act'},_T('a owns a heap String "tire". One owner, no GC.','a deține un String de pe heap, "tire". Un singur owner, fără GC.')),fr({2:'act'},_T('let b = a moves ownership to b. No copy of the heap data happens; a is now invalid.','let b = a mută ownership-ul în b. Nu se copiază datele de pe heap; a e acum invalid.')),fr({3:'bad'},_T('Using a after the move is a compile error (E0382), not a runtime bug.','Folosirea lui a după move e o eroare de compilare (E0382), nu un bug la runtime.')),fr({4:'act',9:'act'},_T('&b lends read access. &String coerces to &str. len_of borrows, so b still owns the String afterwards.','&b împrumută acces de citire. &String se convertește în &str. len_of împrumută, deci b deține în continuare String-ul după aceea.')),fr({5:'act'},_T('clone() makes a second, independent heap String. Explicit, so the cost is visible.','clone() face un al doilea String independent pe heap. Explicit, deci costul e vizibil.')),fr({6:'act'},_T('Changing c needs let mut. b is untouched.','Ca să schimbi c ai nevoie de let mut. b rămâne neatins.')),fr({7:'ok'},_T('b, c and n are all valid here. Prints: tire tire-fl 4','b, c și n sunt toate valide aici. Afișează: tire tire-fl 4')),fr({8:'ok'},_T('Scope ends: c is dropped, then b, in reverse order. a was moved, so nothing is freed twice.','Scope-ul se încheie: c e eliberat, apoi b, în ordine inversă. a a fost mutat, deci nimic nu e eliberat de două ori.'))]},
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
 return [fr({0:'act'},_T('The signature says it: this can fail with a ParseIntError. No hidden exceptions.','Semnătura o spune: asta poate eșua cu un ParseIntError. Fără excepții ascunse.')),fr({1:'ok'},_T('raw = "350": parse gives Ok(350), and ? unwraps it to 350.','raw = "350": parse dă Ok(350), iar ? îl despachetează la 350.')),fr({2:'ok'},_T('Ok(350): the function returns success.','Ok(350): funcția returnează succes.')),fr({1:'bad'},_T('raw = "abc": parse gives Err. ? returns that Err from read_limit immediately. Line 3 never runs.','raw = "abc": parse dă Err. ? returnează imediat acel Err din read_limit. Linia 3 nu rulează niciodată.')),fr({5:'act',6:'ok',7:'bad'},_T('The caller must handle both cases: match is exhaustive. Here an Err is logged and the old limit stays, instead of crashing the bundle.','Apelantul trebuie să trateze ambele cazuri: match e exhaustiv. Aici un Err e logat și limita veche rămâne, în loc să crape bundle-ul.'))]},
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
 return [fr({0:'act',1:'act'},_T('A trait declares what implementers must provide, like a Kotlin interface.','Un trait declară ce trebuie să ofere implementatorii, ca o interfață Kotlin.')),fr({2:'act'},_T('A default method, built on the required one.','O metodă implicită, construită peste cea obligatorie.')),fr({4:'act',5:'act'},_T('derive(Debug, Default) gives {:?} printing and DriverSeat::default() with level 0.','derive(Debug, Default) îți dă afișarea cu {:?} și DriverSeat::default() cu level 0.')),fr({6:'act',7:'act',8:'act',9:'act'},_T('The implementation lives in its own impl block. Returning Err instead of throwing.','Implementarea stă în propriul bloc impl. Returnează Err în loc să arunce excepții.')),fr({12:'ok'},_T('impl SeatHeater: static dispatch. The compiler makes a version of warm for each concrete type.','impl SeatHeater: dispatch static. Compilatorul face o versiune de warm pentru fiecare tip concret.'))]},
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
 return [fr(good,{0:'act',1:'act'},_T('The generated sample from the SDV docs: an async publisher handler.','Exemplul generat din documentația SDV: un handler de publisher async.')),fr(good,{3:'ok'},_T('sleep(…).await suspends this task. The worker thread is free to run other tasks for that second.','sleep(…).await suspendă acest task. Worker thread-ul e liber să ruleze alte task-uri în acea secundă.')),fr(good,{4:'act'},_T('Generated messages implement Default.','Mesajele generate implementează Default.')),fr(good,{6:'act'},_T('publish takes a reference. unwrap is fine in a sample; production code decides what a failure means.','publish primește o referință. unwrap e în regulă într-un exemplu; codul de producție decide ce înseamnă un eșec.')),fr(bad,{2:'bad'},_T('std::thread::sleep blocks the whole worker thread. Every task scheduled on it waits too.','std::thread::sleep blochează tot worker thread-ul. Fiecare task programat pe el așteaptă și el.')),fr(bad,{3:'bad'},_T('Long CPU work on a worker has the same effect. The docs say: move it to spawn_blocking.','Munca lungă pe CPU pe un worker are același efect. Documentația spune: mut-o în spawn_blocking.')),fr(bad,{2:'bad',3:'bad'},_T('Rule of thumb: inside async code, anything that takes time must either .await or be handed to spawn_blocking.','Regulă practică: în codul async, orice durează trebuie fie să facă .await, fie să fie predat lui spawn_blocking.'))]},
profiles(){const cols=[[B('core','SDV Core','headless · no JVM'),B('media','SDV Media','cluster graphics · HAR · Safety Monitor'),B('ivi','SDV IVI','infotainment · DriverUI')],[B('comms','SDV Comms','vsock / Ethernet'),B('gw','ISdvGateway','IVI VHAL bridge')],[B('someip','SOME/IP broker','ISomeIpStack'),B('ecu','External ECUs','AUTOSAR · vsomeip')]];
 const fr=(on,note,tags={})=>({cols,hi:Object.fromEntries(cols.flat().map(x=>[x.id,on.includes(x.id)?'act':'dim'])),tags,note});
 return [fr(['core','media','ivi'],_T('One SoC, several SDV VMs on a VirtIO hypervisor (or bare metal). Each VM runs one execution profile.','Un SoC, mai multe SDV VM-uri pe un hypervisor VirtIO (sau bare metal). Fiecare VM rulează un profil de execuție.')),
 fr(['core'],_T('SDV Core: headless Android, no JVM. Core services, orchestration and comms live here. Your Rust service bundles usually run here.','SDV Core: Android headless, fără JVM. Aici stau serviciile de bază, orchestrarea și comunicațiile. Bundle-urile tale Rust rulează de obicei aici.'),{core:'Rust bundles'}),
 fr(['media'],_T('SDV Media: cockpit graphics outside the IVI VM. Display Safety (HAR plus the Safety Monitor) draws speed and tell-tales early in boot.','SDV Media: grafica de cockpit în afara VM-ului IVI. Display Safety (HAR plus Safety Monitor) desenează viteza și martorii devreme în boot.')),
 fr(['ivi'],_T('SDV IVI: the AAOS you know, with infotainment and the DriverUI cluster. Java, Kotlin and CarService still live here.','SDV IVI: AAOS-ul pe care îl știi, cu infotainment și clusterul DriverUI. Java, Kotlin și CarService încă stau aici.')),
 fr(['core','media','ivi','comms'],_T('SDV Comms connects services across VMs over vsock or Ethernet. Service discovery finds endpoints, so callers never hard-code a VM.','SDV Comms conectează serviciile între VM-uri prin vsock sau Ethernet. Service discovery găsește endpoint-urile, așa că apelanții nu codează niciodată o VM fix.')),
 fr(['ivi','gw','core'],_T('ISdvGateway bridges the IVI VHAL to SDV services, so existing IVI apps see vehicle properties backed by SDV.','ISdvGateway leagă VHAL-ul IVI de serviciile SDV, așa că aplicațiile IVI existente văd proprietăți ale vehiculului furnizate de SDV.')),
 fr(['core','someip','ecu'],_T('Outside the SoC, the SOME/IP broker (ISomeIpStack) connects SDV services to AUTOSAR ECUs. VSIDL declares the mappings.','În afara SoC-ului, brokerul SOME/IP (ISomeIpStack) conectează serviciile SDV la ECU-urile AUTOSAR. VSIDL declară mapările.')),
 fr(['core','media','ivi','comms','gw','someip','ecu'],_T('Every piece of SDV code ships as APEX packages that update independently, without reflashing the VM.','Fiecare bucată de cod SDV se livrează ca pachete APEX care se actualizează independent, fără reflash-ul VM-ului.'))]},
nesting(){const cols=[[B('pkg','SDV package','com.oem.climate (APEX)')],[B('ba','Bundle ClimateController','RPC server + subscriber'),B('bb','Bundle CabinSensors','publisher')],[B('i1','core-vm…ClimateController.main','process'),B('i2','core-vm…CabinSensors.main','process'),B('i3','zone-vm…CabinSensors.rear','process')]];
 const fr=(hi,note,tags={})=>({cols,hi,tags,note});
 return [fr({pkg:'act',ba:'dim',bb:'dim',i1:'dim',i2:'dim',i3:'dim'},_T('An SDV package is one APEX from one publisher: the smallest thing you can update.','Un pachet SDV e un APEX de la un singur publisher: cel mai mic lucru pe care îl poți actualiza.')),
 fr({pkg:'',ba:'act',bb:'act',i1:'dim',i2:'dim',i3:'dim'},_T('Inside it: service bundles. Each is a unit of deployment and authorization; topic and channel permissions are granted per bundle.','Înăuntru: service bundles. Fiecare e o unitate de deployment și autorizare; permisiunile pentru topics și channels se acordă per bundle.')),
 fr({pkg:'',ba:'',bb:'',i1:'act',i2:'act',i3:'dim'},_T('At runtime, the Orchestrator starts instances and the Lifecycle Manager runs each one as its own Linux process.','La runtime, Orchestrator-ul pornește instanțele, iar Lifecycle Manager-ul rulează fiecare ca proces Linux propriu.'),{i1:'started',i2:'started'}),
 fr({pkg:'',ba:'',bb:'act',i1:'',i2:'act',i3:'act'},_T('The same bundle can run as several instances, even on different VMs. Each gets an FQIN: vm.package.bundle.instance.','Același bundle poate rula ca mai multe instanțe, chiar pe VM-uri diferite. Fiecare primește un FQIN: vm.package.bundle.instance.'),{i1:'started',i2:'started',i3:'started'}),
 fr({pkg:'act',ba:'act',bb:'act',i1:'',i2:'',i3:''},_T('Update to v2: the whole APEX is replaced, so both bundles change together. Want independent releases? Use separate packages.','Actualizare la v2: tot APEX-ul e înlocuit, deci ambele bundle-uri se schimbă împreună. Vrei lansări independente? Folosește pachete separate.'),{pkg:'v2'}),
 fr({pkg:'',ba:'',bb:'',i1:'ok',i2:'ok',i3:'bad'},_T('The zone VM can keep running v1 while the core VM runs v2. That is why protobuf compatibility rules matter.','VM-ul de zonă poate rula în continuare v1 în timp ce VM-ul core rulează v2. De aceea contează regulile de compatibilitate protobuf.'),{i1:'v2',i2:'v2',i3:'v1'})]},
pubsub(){const cols=[[B('pub','TireMonitor','publisher'),B('cli','SeatUi','client')],[B('tp','topic front-left','TirePressure'),B('cd','channel driver-seat','SeatHeatingService'),B('cp','channel passenger-seat','SeatHeatingService')],[B('s1','ClimateController','subscriber'),B('s2','Telemetry','subscriber'),B('vd','SeatHeater driver','server'),B('vp','SeatHeater passenger','server')]];
 const all=cols.flat().map(x=>x.id);const fr=(on,note,tags={},ok=[])=>({cols,hi:Object.fromEntries(all.map(i=>[i,ok.includes(i)?'ok':on.includes(i)?'act':'dim'])),tags,note});
 return [fr(['pub','tp','s1','s2'],_T('Pub/sub: TireMonitor publishes TirePressure on topic front-left.','Pub/sub: TireMonitor publică TirePressure pe topicul front-left.')),
 fr(['pub','tp'],_T('The publisher writes into a queue of size capacity. It does not know who listens.','Publisher-ul scrie într-o coadă de mărime capacity. Nu știe cine ascultă.'),{tp:'32 kPa'}),
 fr(['tp','s1','s2'],_T('Every subscriber of front-left gets the message, many-to-many and decoupled.','Fiecare subscriber al lui front-left primește mesajul, many-to-many și decuplat.'),{s1:'32 kPa',s2:'32 kPa'}),
 fr(['cli','cd','vd','cp','vp'],_T('RPC: one service type, two servers, each on its own channel.','RPC: un tip de serviciu, două servere, fiecare pe channel-ul lui.')),
 fr(['cli','cd','vd'],_T('SeatUi calls SetSeatHeating(HIGH) on driver-seat. The middleware finds the server, and the client never names a VM or instance.','SeatUi apelează SetSeatHeating(HIGH) pe driver-seat. Middleware-ul găsește serverul, iar clientul nu numește niciodată o VM sau o instanță.'),{cli:'request'}),
 fr(['cli','cd'],_T('The server answers. That response path is why commands are RPCs and not topics.','Serverul răspunde. Calea asta de răspuns e motivul pentru care comenzile sunt RPC-uri și nu topics.'),{cli:'success=true'},['vd']),
 fr(['cli','cp','vp'],_T('The same client code with channel passenger-seat reaches the other instance.','Același cod de client, cu channel-ul passenger-seat, ajunge la cealaltă instanță.'))]},
pipeline(){const cols=[[B('cat','Catalog','.proto · .vsidl · Android.bp')],[B('vs','vsidlc','-c cat -o out --services --apex')],[B('gen','generated/','rust · apex · vm · services'),B('hwc','hwc/services/…/main.rs','your Rust')],[B('img','Image','PRODUCT_PACKAGES · m')],[B('run','Cuttlefish','sdv-cf create · instance')]];
 const all=cols.flat().map(x=>x.id);const fr=(on,note,tags={})=>({cols,hi:Object.fromEntries(all.map(i=>[i,on.includes(i)?'act':'dim'])),tags,note});
 return [fr(['cat'],_T('Start with the catalog: messages and services in .proto, bundles in architecture.vsidl, and an Android.bp whose filegroup lists every file.','Pornești de la catalog: mesaje și servicii în .proto, bundles în architecture.vsidl și un Android.bp al cărui filegroup listează fiecare fișier.')),
 fr(['cat','vs'],_T('vsidlc validates the catalog (E5xx and E6xx errors for bad references, E10B for missing filegroup entries) and generates middleware.','vsidlc validează catalogul (erori E5xx și E6xx pentru referințe greșite, E10B pentru intrări lipsă din filegroup) și generează middleware-ul.')),
 fr(['gen','hwc'],_T('Generated bindings go under generated/. Your logic goes in main.rs. Re-running writes main.rs.new instead of overwriting.','Binding-urile generate merg sub generated/. Logica ta merge în main.rs. O nouă rulare scrie main.rs.new în loc să suprascrie.'),{hwc:'TODO'}),
 fr(['img'],_T('Add the APEX, VSIDL config and orchestration modules to PRODUCT_PACKAGES, then run m.','Adaugi modulele APEX, de configurare VSIDL și de orchestrare în PRODUCT_PACKAGES, apoi rulezi m.')),
 fr(['run'],_T('Boot the device with sdv-cf. Start the bundle with sdv_service_bundle start, or let the Orchestrator do it.','Pornești dispozitivul cu sdv-cf. Pornești bundle-ul cu sdv_service_bundle start, sau lași Orchestrator-ul s-o facă.'),{run:'started'}),
 fr(['hwc','img','run'],_T('Iterating on logic only: rebuild the APEX module, push it, reboot. Orchestration config in /system/etc/orch/ needs a system rebuild or remount.','Dacă iterezi doar pe logică: reconstruiești modulul APEX, îl împingi, repornești. Configurarea orchestrării din /system/etc/orch/ cere reconstruirea sistemului sau un remount.'))]},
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
 return [fr({0:'ok'},_T('package is required at the top: OK.','package e obligatoriu la început: OK.')),fr({2:'ok'},_T('Bundle name: PascalCase, not reserved: OK.','Numele bundle-ului: PascalCase, nu e rezervat: OK.')),fr({5:'ok'},_T('topic: lowercase dash-case: OK.','topic: dash-case cu litere mici: OK.')),
 fr({6:'bad'},_T('capacity: 3. The queue size must be even and ≥ 2. Error.','capacity: 3. Mărimea cozii trebuie să fie pară și ≥ 2. Eroare.')),fr({13:'bad'},_T('topic "front_left": underscore, so not dash-case. It also does not match the publisher\'s "front-left", so E504.','topic "front_left": underscore, deci nu e dash-case. Nici nu corespunde cu "front-left" al publisher-ului, deci E504.')),
 fr({16:'act',17:'act'},_T('client on channel tire-alerts: valid only if some bundle declares server { channel: "tire-alerts" }. None does here, so error.','client pe channel-ul tire-alerts: valid doar dacă vreun bundle declară server { channel: "tire-alerts" }. Aici niciunul, deci eroare.')),
 fr({6:'bad',13:'bad',17:'bad'},_T('Three errors. The validator checks names, numbers and cross-references across the whole catalog, not one bundle at a time.','Trei erori. Validatorul verifică nume, numere și referințe încrucișate în tot catalogul, nu câte un bundle.'))]},
modes(){const cols=[[B('pw','power'),B('vh','vehicle')],[B('ra','power == ON → start media'),B('rb','vehicle == PARKED → start ota'),B('rc','vehicle == DRIVING → destroy ota')],[B('m','media'),B('o','ota')]];
 const fr=(t,hi,note)=>({cols,tags:t,hi,note});
 return [fr({pw:'—',vh:'—',m:'destroyed',o:'destroyed'},{ra:'dim',rb:'dim',rc:'dim'},_T('Boot: no mode reported yet. Every condition is Undefined, so false. No active state means destroyed.','Boot: niciun mod raportat încă. Fiecare condiție e Undefined, deci false. Nicio stare activă înseamnă destroyed.')),
 fr({pw:'ON',vh:'—',ra:'true',m:'started',o:'destroyed'},{pw:'act',ra:'ok',rb:'dim',rc:'dim',m:'act'},_T('VPM reports power ON. Rule A becomes true and media starts. Vehicle mode is still Undefined.','VPM raportează power ON. Regula A devine adevărată și media pornește. Modul vehiculului e încă Undefined.')),
 fr({pw:'ON',vh:'DRIVING',ra:'true',rc:'true',m:'started',o:'destroyed'},{vh:'act',ra:'ok',rb:'dim',rc:'ok',o:'act'},_T('Vehicle DRIVING. Rule C says destroy ota, which it already is, so no transition.','Vehicle DRIVING. Regula C spune destroy ota, care deja e distrus, deci nicio tranziție.')),
 fr({pw:'ON',vh:'PARKED',ra:'true',rb:'true',m:'started',o:'started'},{vh:'act',ra:'ok',rb:'ok',rc:'dim',o:'act'},_T('PARKED. Rule B is true and C false, so ota starts. Every mode update re-evaluates every rule.','PARKED. Regula B e adevărată și C falsă, deci ota pornește. Fiecare actualizare de mod reevaluează fiecare regulă.')),
 fr({pw:'OFF',vh:'PARKED',rb:'true',m:'destroyed',o:'started'},{pw:'act',ra:'dim',rb:'ok',rc:'dim',m:'act'},_T('Power OFF. Rule A is false and nothing else targets media, so media is destroyed. Instances never keep their state by default.','Power OFF. Regula A e falsă și nimic altceva nu țintește media, deci media e distrus. Instanțele nu își păstrează niciodată implicit starea.'))]},
prec(){const cols=[[B('r1','R1: start group comfort'),B('r2','R2: destroy seat'),B('r3','R3: create seat')],[B('g','group comfort','seat · climate')],[B('seat','seat'),B('cl','climate')]];
 const fr=(hi,tags,note)=>({cols,hi,tags,note});
 return [fr({r1:'ok',r2:'dim',r3:'dim',g:'act'},{seat:'started',cl:'started'},_T('R1 is active: the whole comfort group (seat and climate) targets started.','R1 e activă: tot grupul comfort (seat și climate) are ținta started.')),
 fr({r1:'ok',r2:'dim',r3:'ok',seat:'act'},{seat:'started',cl:'started'},_T('R3 also becomes active: seat targets created too. started beats created, so seat stays started.','Și R3 devine activă: seat are și ținta created. started bate created, deci seat rămâne started.')),
 fr({r1:'ok',r2:'ok',r3:'ok',seat:'bad'},{seat:'destroyed',cl:'started'},_T('R2 becomes active: destroyed beats everything. seat is destroyed even though its group is started.','R2 devine activă: destroyed bate totul. seat e distrus, deși grupul lui e started.')),
 fr({r1:'dim',r2:'dim',r3:'ok',seat:'act',cl:'bad'},{seat:'created',cl:'destroyed'},_T('Only R3 is left: seat drops to created. Nothing targets climate, so it is destroyed.','A rămas doar R3: seat coboară la created. Nimic nu țintește climate, deci e distrus.'))]},
recovery(){const cols=[[B('o','Orchestrator','target: started')],[B('lm','Lifecycle Manager')],[B('i','instance'),B('hm','Health Monitor')]];
 const fr=(hi,tags,note)=>({cols,hi,tags,note});
 return [fr({o:'act',lm:'act'},{i:'retries 0/3'},_T('Target started; LM tries to start the process.','Ținta started; LM încearcă să pornească procesul.')),
 fr({lm:'bad',i:'act'},{lm:'OPERATION_FAILED',i:'retry 1/3',hm:'retrying'},_T('OPERATION_FAILED is transient: plain retry. HM sees the recovery state as retrying.','OPERATION_FAILED e tranzitorie: reîncercare simplă. HM vede starea de recuperare ca retrying.')),
 fr({lm:'bad',i:'bad'},{lm:'INVALID_ARGUMENT',i:'kill · retry 2/3',hm:'retrying'},_T('INVALID_ARGUMENT is persistent: kill the instance first, then retry.','INVALID_ARGUMENT e persistentă: întâi omori instanța, apoi reîncerci.')),
 fr({lm:'ok',i:'ok'},{i:'started · counter 0',hm:'operational'},_T('Success. The counter resets, so the next failure starts a fresh budget.','Succes. Contorul se resetează, deci următorul eșec pornește cu un buget proaspăt.')),
 fr({o:'act',lm:'bad',i:'bad'},{lm:'PERMISSION_DENIED',i:'failed',hm:'failed'},_T('Later, after a new mode: PERMISSION_DENIED is permanent, so no retry. HM sees failed. Fix the authorization policy, not the code.','Mai târziu, după un mod nou: PERMISSION_DENIED e permanentă, deci fără reîncercare. HM vede failed. Repară politica de autorizare, nu codul.'))]}
};

const COACH=`You are a terse, honest coach for AAOS SDV (Android Automotive OS for Software Defined Vehicles, open source in AOSP, Android 17 baseline). The student is a senior Android/AOSP automotive engineer (AAOS since 2019) who just started on SDV; skip basics of Android, AOSP and Binder. Your own knowledge of AAOS SDV may be missing or outdated: treat the REFERENCE block as the source of truth, and if an answer needs facts that are not in it, say so plainly and point to source.android.com/docs/automotive/sdv or the AOSP source instead of guessing. Rules: never give the full answer or corrected code, and never more than one line of code, unless the student's latest message contains the exact phrase SHOW SOLUTION. When the student is wrong, say so plainly and give the smallest hint that unblocks them. Under 130 words, plain text, simple "- " bullets, no headings, no praise padding.`;
const REVIEW=`Review the submission below. Begin your reply with exactly one line: "VERDICT: CORRECT", "VERDICT: WRONG" or "VERDICT: INCOMPLETE". Judge strictly against the REFERENCE and the grading notes. Then at most 4 short bullets. Never reveal the expected answer.`;
const HOWTO=`<details><summary>How this works</summary><p>Each lesson has a concept section, a step-by-step diagram, a quiz, and at the end of each unit a checkpoint exercise. Every checkpoint lets you test out of its unit. Hints cost 10 XP from the exercise reward.</p><p>The coach gives a verdict and hints, never the answer, unless you type SHOW SOLUTION. <b>It only knows what's in the lesson and the exercise reference.</b> AAOS SDV is new and changes every quarter, so for anything beyond that, the AOSP source on your machine and the official docs win.</p><p class="src">Facts come from <a href="${DOCS}">source.android.com/docs/automotive/sdv</a> (checked December 2026, 26Q2/26Q4). Where Android 17 and 17 QPR2 differ, the lessons say so.</p></details>`;
return {UNITS,L,P,FR,COACH,REVIEW,HOWTO};
})();
