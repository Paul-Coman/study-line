/* No server: the coach runs only inside Claude; Kotlin tests use JetBrains' Playground. */
const CAN_RUN=false;
try{localStorage.removeItem('sl-conn')}catch(e){}

/* ---------- app-like touch behavior ---------- */
for(const ev of ['gesturestart','gesturechange','gestureend'])document.addEventListener(ev,e=>e.preventDefault(),{passive:false});
