/* Grundbausteine, Lernstand (S) und Speicherung im Browser */
const DAY=864e5, IV=[0,1,3,7,14,30], LS_KEY="mikro-trainer-v1";
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pct=x=>Math.round(x*100)+" %";
const LETTERS="ABCD";

/* ---------- Zustand ---------- */
let S={v:1,st:{},custom:[],answered:0,scope:ALLER_UMFANG.slice(),sort:"lektion",fc:{},kscope:[1,2,3,4,5,6,7],area:"lernen",rd:{},star:{},fs:{},pk:{},nd:null,wg:{}};
let view="home", T=null, E=null, notice="";
const allQ=()=>FRAGEN.concat(S.custom);
const byId=()=>{const m={};allQ().forEach(q=>m[q.id]=q);return m};
const tkey=q=>umfangVon(q)+"|"+q.thema;

function normalize(o){
  const r={v:1,st:{},custom:[],answered:0,scope:ALLER_UMFANG.slice(),sort:"lektion",fc:{},kscope:[1,2,3,4,5,6,7],area:"lernen",rd:{},star:{},fs:{},pk:{},nd:null,wg:{}};
  if(!o||typeof o!=="object")return r;
  try{o=JSON.parse(JSON.stringify(o))}catch(e){return r}
  if(Number.isFinite(o.t))r.t=o.t;
  if(o.st&&typeof o.st==="object")r.st=o.st;
  if(Array.isArray(o.custom))r.custom=o.custom.filter(validQ);
  if(Number.isFinite(o.answered))r.answered=o.answered;
  if(Array.isArray(o.scope)&&o.scope.length)r.scope=o.scope.filter(Number.isFinite);
  if(o.sort==="schwaeche")r.sort="schwaeche";
  if(o.fc&&typeof o.fc==="object")r.fc=o.fc;
  if(Array.isArray(o.kscope)&&o.kscope.length)r.kscope=o.kscope.filter(Number.isFinite);
  if(o.area==="pruefen")r.area="pruefen";
  if(o.rd&&typeof o.rd==="object")r.rd=o.rd;
  if(o.star&&typeof o.star==="object")r.star=o.star;
  if(o.fs&&typeof o.fs==="object")r.fs=o.fs;
  if(o.pk&&typeof o.pk==="object")r.pk=o.pk;
  if(o.re&&typeof o.re==="object")r.re=o.re;
  if(o.wg&&typeof o.wg==="object")r.wg=o.wg;
  if(o.nd&&typeof o.nd==="object"&&typeof o.nd.day==="string")r.nd={day:o.nd.day,n:+o.nd.n||0};
  return r;
}
function validQ(q){
  if(!q||typeof q.frage!=="string"||typeof q.thema!=="string"||!q.id)return false;
  if(q.typ!=="mc")return Array.isArray(q.stichworte)&&q.stichworte.length>0&&typeof q.musterantwort==="string";
  return Array.isArray(q.optionen)&&q.optionen.length>=2&&Number.isInteger(q.richtig)&&q.richtig>=0&&q.richtig<q.optionen.length;
}

/* ---------- Speicher: localStorage auf diesem Gerät ---------- */
function lsGet(){try{const t=localStorage.getItem(LS_KEY);return t?JSON.parse(t):null}catch(e){return null}}
function lsSet(t){try{localStorage.setItem(LS_KEY,t);return true}catch(e){return false}}
/* Zwei Stände zusammenführen: pro Frage/Karte gewinnt der Eintrag mit mehr Versuchen,
   bei Gleichstand der jüngere Termin. So geht nichts verloren, auch wenn mehrere Fenster
   oder Geräte gleichzeitig offen sind. */
function mergeEntries(a,b){
  const out=Object.assign({},a);
  Object.keys(b||{}).forEach(k=>{const x=out[k],y=b[k];if(!y||typeof y!=="object")return;
    if(!x||(y.s||0)>(x.s||0)||((y.s||0)===(x.s||0)&&(y.d||0)>(x.d||0)))out[k]=Object.assign({},y)});
  return out;
}
function mergeStates(a,b){
  a=normalize(a);b=normalize(b);
  const newer=(b.t||0)>(a.t||0)?b:a, r=normalize(newer);
  r.st=mergeEntries(a.st,b.st);r.rd=Object.assign({},a.rd,b.rd);r.wg={};[a.wg,b.wg].forEach(w=>Object.keys(w||{}).forEach(l=>{r.wg[l]=Object.assign({},r.wg[l],w[l])}));r.fc=mergeEntries(a.fc,b.fc);
  r.star=Object.assign({},a.star);Object.keys(b.star||{}).forEach(k=>{const x=r.star[k],y=b.star[k];if(y&&(!x||(y.t||0)>(x.t||0)))r.star[k]=y});
  r.answered=Math.max(a.answered,b.answered);
  r.fs=Object.assign({},a.fs);Object.keys(b.fs||{}).forEach(k=>{const x=r.fs[k],y=b.fs[k];if(!y||typeof y!=="object")return;if(!x)r.fs[k]=Object.assign({},y);else r.fs[k]={g:Math.max(x.g||0,y.g||0),r:newer===b?(y.r||0):(x.r||0)}});
  r.pk=Object.assign({},a.pk,b.pk);
  r.nd=a.nd&&b.nd&&a.nd.day===b.nd.day?{day:a.nd.day,n:Math.max(a.nd.n,b.nd.n)}:newer.nd;
  const ids=new Set(r.custom.map(q=>q.id));(newer===a?b:a).custom.forEach(q=>{if(!ids.has(q.id)){r.custom.push(q);ids.add(q.id)}});
  r.t=Math.max(a.t||0,b.t||0);
  return r;
}
let saveState="";
function saveBadge(){
  const m={ok:["Auf diesem Gerät gespeichert","ok"],err:["Speichern fehlgeschlagen: Ist der Speicher voll oder der private Modus an?","err"]}[saveState];
  return `<span id="savestate" class="savest ${m?m[1]:""}">${m?m[0]:""}</span>`;
}
function initStore(){
  S=mergeStates(S,lsGet()||{});
  // Browser bitten, die Daten nicht automatisch zu löschen (wichtig auf dem Handy)
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
  // Änderungen aus einem anderen Tab übernehmen
  addEventListener("storage",ev=>{if(ev.key!==LS_KEY||!ev.newValue)return;try{S=mergeStates(S,JSON.parse(ev.newValue));if(view==="home"||view==="cardshome"||view==="examhome")render()}catch(e){}});
}
// Sofort speichern: Auf dem Handy kann die App jederzeit ohne Vorwarnung beendet werden
function save(){
  S.t=Date.now();
  flush();
}
function flush(){
  const ok=lsSet(JSON.stringify(S));
  saveState=ok?"ok":"err";
  const e=document.getElementById("savestate");if(e)e.outerHTML=saveBadge();
}
addEventListener("pagehide",flush);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")flush()});
