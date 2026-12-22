/* Lernweg einer Lektion: eine Seite mit vier Schritten
   Überblick → Verstehen → Einprägen → Anwenden */
const SIT="Situationen erkennen";

// Überblick aus LERNWEG oder, falls es keinen gibt, aus den vorhandenen Lektionsdaten
function wegDaten(l){
  const w=LERNWEG[l], x=LES(l);
  const top=w?w.top.map(id=>"K"+l+"-"+id):KERN.filter(k=>k.lektion===l&&k.cid).map(k=>k.cid);
  return {kurz:w?w.kurz:[x.worum], top:top.map(id=>CARDS.find(c=>c.id===id)).filter(Boolean), fallen:w?w.fallen:[], rechnen:!!(w&&w.rechnen), voll:!!w};
}
function wegFragen(l,art){
  const fs=FRAGEN.filter(q=>q.lektion===l&&!q.kapitel);  // Fragen eigener Kapitel nicht im Lernweg
  if(art==="sit")return fs.filter(q=>q.thema===SIT);
  if(art==="offen")return fs.filter(q=>q.typ==="offen"||q.typ==="ee");
  return fs.filter(q=>q.typ==="mc");
}
function startWegTraining(l,art){
  const pool=wegFragen(l,art);if(!pool.length)return;
  notice="";
  T={mode:art==="offen"?"offen":"mc",pool,n:0,queue:[],recent:[],cur:null,ok:0,done:0,missed:{},phase:"ask",sel:null,opts:null,from:"weg",spec:{l,art}};
  // offene Runde enthält auch Folienfragen: Modus je Frage
  nextQ();view="train";render();window.scrollTo(0,0);
}
function startTopKarten(l){
  const d=wegDaten(l);
  const o=topOffen(l);
  C={deck:shuffle((o.length?o:d.top).map(c=>c.id)),i:0,flip:false,ok:0,done:0,from:"weg",miss:{},seen:{},gefuehrt:true};
  notice="";view="cards";render();window.scrollTo(0,0);
}

function fadenHtml(l){
  return `<ol class="faden">${FADEN.map(f=>`<li class="${f.l===l?"hier":""}">${f.l===l?`<span class="fn">${f.l}</span>`:`<button class="fn" data-a="weg" data-l="${f.l}" aria-label="Zu Lektion ${f.l}">${f.l}</button>`}<p>${esc(f.k)}</p></li>`).join("")}</ol>`;
}
function stufe(n,titel,status,inhalt,offen){
  const k=STUFEN[n-1].k, fertig=stufeFertig(curL,k), nx=naechsterSchritt(), jetzt=nx&&nx.l===curL&&nx.k===k;
  return `<section class="stufe${offen?" offen":""}${fertig?" fertig":""}${jetzt?" jetzt":""}"${jetzt?' id="jetzt"':""}><div class="sk"><span class="sn" aria-hidden="true">${fertig?"✓":n}</span><div class="grow"><h2>${titel}${jetzt?` <span class="jetzttag">Jetzt dran</span>`:""}</h2>${status?`<p class="sst">${status}</p>`:""}</div></div><div class="si">${inhalt}</div></section>`;
}
function wegView(){
  const l=curL, x=LES(l), d=wegDaten(l);
  const cs=cardStats(d.top), alle=cardStats(CARDS.filter(c=>c.l===l));
  const mc=wegFragen(l,"mc"), sit=wegFragen(l,"sit"), op=wegFragen(l,"offen"), m=mastery(mc);
  let h=topbar("Lektion "+l,"home","Start")+`<header class="wegkopf"><span class="eyebrow">Lektion ${l} von 7</span><h1>${esc(x.titel)}</h1></header>`;

  // 1 Überblick
  let ue=`<h3>Worum es geht</h3>${d.kurz.length>1?`<ul class="kurzliste">${d.kurz.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>`:`<p>${esc(d.kurz[0])}</p>`}
  <h3>Wo die Lektion im Skript steht</h3>${fadenHtml(l)}
  <h3>Die 10 Definitionen, die sitzen müssen</h3><p class="small muted">Kurzfassung zum Merken. Antippen zeigt den Skript-Wortlaut.</p>
  <div class="top10">${d.top.map(c=>{const f=S.fc[c.id],st=f&&f.s?(f.b>=3?"s":"l"):"n";return `<details class="def ${st}"><summary><b>${esc(c.t)}</b><span>${c.f?"Formel, siehe Skript-Wortlaut":merkHtml(c)}</span></summary>${c.f?fml(esc(c.t),[c.f]):""}<p class="small">Skript: ${esc(c.d)}</p></details>`}).join("")}</div>`;
  if(d.fallen.length)ue+=`<h3>Typische Klausurfallen</h3><ul class="fallen">${d.fallen.map(f=>`<li><p class="ff">${esc(f.f)}</p><p class="fa">${esc(f.a)}</p></li>`).join("")}</ul>`;
  ue+=`<details class="more"><summary>Die Kapitel kurz zusammengefasst</summary>${x.kapitel.map(k=>`<h4>${esc(k.t)}</h4>${k.p.map(p=>`<p>${p}</p>`).join("")}`).join("")}</details>`;
  ue+=wgOf(l).u?"":`<div class="row" style="margin-top:6px"><button class="btn primary" data-a="ugelesen" data-l="${l}">Überblick gelesen, weiter</button></div>`;
  h+=stufe(1,"Überblick",wgOf(l).u?"✓ Gelesen":"Lies das einmal ganz. Das ist das Gerüst, an das alles andere andockt.",ue,true);

  // 2 Verstehen
  h+=stufe(2,"Verstehen",S.rd[l]?"✓ Gelesen":"Die Lektion Schritt für Schritt in einfachen Worten, mit Grafiken und Alltagsbeispielen.",
    `<div class="row"><button class="btn${stufeFertig(l,"v")?"":" primary"}" data-a="simple" data-l="${l}">${S.rd[l]?"Nochmal lesen":"Einfach erklärt lesen"}</button>${stufeFertig(l,"v")?"":`<button class="btn ghost" data-a="vskip" data-l="${l}">Überspringen, ich habe es verstanden</button>`}</div>`);

  // 3 Einprägen
  const offen=topOffen(l).length;
  h+=stufe(3,"Einprägen",offen?`${d.top.length-offen} von ${d.top.length} wichtigen Definitionen gewusst · ${alle.seen} von ${alle.n} Karten der Lektion gelernt`:`✓ Alle ${d.top.length} gewusst · ${cs.sure} davon schon sicher (3× in Folge)`,
    `<p class="small muted">Erst die 10 wichtigsten, frei aus dem Kopf aufsagen. Danach die übrigen Karten in Paketen.</p>
    <div class="row"><button class="btn${offen?" primary":""}" data-a="wtop" data-l="${l}">${offen&&offen<d.top.length?`Die ${offen} offenen abfragen`:"Die 10 wichtigsten abfragen"}</button><button class="btn" data-a="cards" data-m="lesson" data-l="${l}">Alle Karten in Paketen</button></div>`);

  // 4 Anwenden: Situationen erkennen ist der Hauptweg, der Rest zum Vertiefen
  const ms=mastery(sit.filter(q=>q.typ==="mc"));
  const zeile=(a,titel,text,n,haupt)=>`<button class="mode${haupt?" empfohlen":""}" data-a="wtrain" data-l="${l}" data-w="${a}" ${n?"":"disabled"}><h3>${titel}</h3><span class="tp">${text}</span>${haupt?`<span class="go">Starten</span>`:""}</button>`;
  const ss=sitStand(l);h+=stufe(4,"Anwenden",sit.length?(ss.ok>=ss.ziel?`✓ Ziel erreicht: ${ss.ok} von ${ss.n} Situationen zuletzt richtig`:`Ziel: ${ss.ziel} von ${ss.n} Situationen richtig · jetzt ${ss.ok}`):`${m.sitzt} von ${m.n} Multiple-Choice-Fragen sitzen`,
    `<p class="small muted">So fragt die Klausur meistens: Du bekommst ein neues Beispiel und erkennst, welcher Begriff dahintersteckt.</p><div class="modes">
    ${sit.length?zeile("sit","Situationen erkennen",`${sit.length} Aufgaben zu den wichtigsten Begriffen. Das reicht für den ersten Durchgang.`,sit.length,true):""}
    </div><details class="more vertiefen"><summary>Zum Vertiefen, wenn Zeit ist</summary><div class="modes">
    ${zeile("mc","Multiple Choice zur Lektion",`${mc.length} Fragen, schwache kommen öfter.`,mc.length)}
    ${zeile("offen","Offene Fragen zur Lektion",`${op.length} Fragen frei beantworten, mit Musterlösung.`,op.length)}
    ${d.rechnen?`<button class="mode" data-a="rechnen" data-v="weg"><h3>Elastizitäten rechnen</h3><span class="tp">Immer neue Zahlen. Die Formel in alle Richtungen: Elastizität, Preisänderung, neuer Preis, Mengenänderung.</span></button>`:""}</div></details>`);

  h+=`<div class="row" style="justify-content:space-between;margin-top:4px">${l>1?`<button class="lnk" data-a="weg" data-l="${l-1}">‹ Lektion ${l-1}</button>`:"<span></span>"}${l<7?`<button class="lnk" data-a="weg" data-l="${l+1}">Lektion ${l+1} ›</button>`:""}</div>`;
  return h;
}

/* ---------- Geführtes Lernen: immer genau ein nächster Schritt ----------
   Reihenfolge: Lektion 1 bis 7, je Lektion die vier Schritte.
   Fortschritt in S.wg[l] = {u: Überblick gelesen, v: Verstehen erledigt}. Einprägen und
   Anwenden gelten als geschafft, wenn die Karten bzw. Aufgaben es zeigen. */
const STUFEN=[
  {k:"u",name:"Überblick lesen"},
  {k:"v",name:"Einfach erklärt lesen"},
  {k:"e",name:"Die 10 wichtigsten Definitionen"},
  {k:"a",name:"Situationen erkennen"}
];
const ZIEL_SIT=.8; // Anteil der Situationsaufgaben, die zuletzt richtig sein müssen
const wgOf=l=>(S.wg||(S.wg={}))[l]||(S.wg[l]={});
const topOffen=l=>wegDaten(l).top.filter(c=>!((S.fc[c.id]||{}).b>=1));
function sitStand(l){
  const qs=wegFragen(l,"sit").filter(q=>q.typ==="mc"), ok=qs.filter(q=>(S.st[q.id]||{}).b>=1).length;
  return {n:qs.length, ok, ziel:Math.ceil(qs.length*ZIEL_SIT)};
}
function stufeFertig(l,k){
  const w=wgOf(l);
  if(k==="u")return !!w.u;
  if(k==="v")return !!(w.v||S.rd[l]);
  if(k==="e")return topOffen(l).length===0;
  const s=sitStand(l);return s.n===0||s.ok>=s.ziel;
}
function naechsterSchritt(){
  let nr=0;
  for(const x of LEKTIONEN)for(const s of STUFEN){nr++;if(!stufeFertig(x.l,s.k))return {l:x.l,k:s.k,name:s.name,nr,gesamt:LEKTIONEN.length*STUFEN.length}}
  return null;
}
function schritteFertig(){let n=0;LEKTIONEN.forEach(x=>STUFEN.forEach(s=>{if(stufeFertig(x.l,s.k))n++}));return n}
// Führt den nächsten Schritt aus
function weiter(){
  const s=naechsterSchritt();
  T=null;E=null;C=null;R=null;notice="";
  if(!s){view="home";render();window.scrollTo(0,0);return}
  curL=s.l;
  if(s.k==="u"){view="weg";render();window.scrollTo(0,0);return}
  if(s.k==="v"){view="simple";render();window.scrollTo(0,0);return}
  if(s.k==="e"){view="weg";C={deck:shuffle(topOffen(s.l).map(c=>c.id)),i:0,flip:false,ok:0,done:0,from:"weg",miss:{},seen:{},gefuehrt:true};view="cards";render();window.scrollTo(0,0);return}
  view="weg";startWegTraining(s.l,"sit");
}
// Knopf „Weiter“ mit Beschriftung des nächsten Schritts
function weiterKnopf(text){
  const s=naechsterSchritt();
  if(!s)return `<button class="btn primary" data-a="go" data-v="home">Alle Lektionen geschafft</button>`;
  return `<button class="btn primary" data-a="weiter">${text||"Weiter"}: L${s.l} · ${esc(s.name)}</button>`;
}
// Hinweis im Training, sobald das Ziel einer Lektion erreicht ist
function zielBanner(){
  if(!(T&&T.spec&&T.spec.art==="sit"))return "";
  const s=sitStand(T.spec.l);
  if(s.ok>=s.ziel)return `<div class="geschafft"><p><b>Ziel erreicht:</b> ${s.ok} von ${s.n} Situationen sitzen. Du kannst weitermachen oder zum nächsten Schritt.</p>${weiterKnopf()}</div>`;
  return `<p class="zielinfo">Ziel: ${s.ziel} von ${s.n} Situationen zuletzt richtig · jetzt ${s.ok}</p>`;
}
