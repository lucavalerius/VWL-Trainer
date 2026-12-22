/* Startseite und gemeinsame Kopfzeilen */

// Kopfzeile in Lern- und Unterseiten: Zurück-Knopf links, Stand rechts
function topbar(title,back,label){
  return `<div class="top"><button class="btn ghost sm" data-a="go" data-v="${back||"home"}">‹ ${label||"Start"}</button><span class="ttl">${title}</span></div>`;
}
// Überschrift der vier Hauptbereiche (erreichbar über die Leiste unten)
function kopf(titel,text){
  return `<header class="seitenkopf"><h1>${titel}</h1>${text?`<p>${text}</p>`:""}</header>`;
}
function chipsFor(key){
  return `<div class="chips" role="group" aria-label="Lektionen auswählen">${LEKTIONEN.map(x=>`<button class="chip" data-a="scope" data-k="${key}" data-l="${x.l}" aria-pressed="${S[key].includes(x.l)}" title="${esc(x.titel)}">L${x.l}</button>`).join("")}${key==="scope"?KAPITEL.map(k=>`<button class="chip" data-a="scope" data-k="${key}" data-l="${k.l}" aria-pressed="${S[key].includes(k.l)}" title="${esc(k.titel)}">${esc(k.kurz)}</button>`).join(""):""}<button class="chip" data-a="scopeall" data-k="${key}">Alle</button></div>`;
}
const ICON_EINSTELLUNGEN=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></svg>`;

function gruss(){
  const h=new Date().getHours();
  return h<5?"Gute Nacht":h<11?"Guten Morgen":h<18?"Hallo":"Guten Abend";
}

/* „Heute dran“: der nächste sinnvolle Schritt, mit einem Tipp erreichbar */
function heuteBlock(){
  const cs=cardStats(CARDS.filter(c=>S.kscope.includes(c.l))), nx=nextPkAny(), voll=newToday()>=NEW_PER_DAY;
  const nxBtn=nx?`<button class="btn${cs.due?"":" primary"}" data-a="pk" data-p="${nx.id}">${cs.due?"Neues lernen":"Paket lernen"}</button>`:"";
  const pruefBtn=`<button class="btn" data-a="go" data-v="examhome">Prüfungstraining</button>`;
  let satz, haupt, neben;
  const sx=naechsterSchritt();
  if(sx){
    const fertig=schritteFertig(), anteil=fertig/sx.gesamt*100;
    satz=`Als Nächstes: <b>Lektion ${sx.l}, ${esc(sx.name)}</b>`;
    haupt=`<button class="btn primary" data-a="weiter">${fertig?"Weiter":"Los geht’s"}</button>`;
    neben=(cs.due?`<button class="btn" data-a="cards" data-m="due">${cs.due} ${cs.due===1?"Karte":"Karten"} wiederholen</button>`:"")+`<button class="btn" data-a="weg" data-l="${sx.l}">Lernweg Lektion ${sx.l}</button>`;
    return `<section class="heute" aria-label="Heute dran"><p class="aufgabe">${satz}</p>
    <div class="fortschritt" role="img" aria-label="${fertig} von ${sx.gesamt} Schritten geschafft"><i style="width:${anteil}%"></i></div>
    <p class="small muted">${fertig} von ${sx.gesamt} Schritten geschafft · 7 Lektionen mit je 4 Schritten${cs.due?` · Wiederhole fällige Karten zwischendurch, das dauert nur ein paar Minuten`:""}</p>
    ${haupt}<div class="neben">${neben}</div>${notice?`<p class="hinweis">${esc(notice)}</p>`:""}</section>`;
  }
  if(cs.due){
    satz=`Heute ${cs.due===1?"ist":"sind"} <b>${cs.due} ${cs.due===1?"Karte":"Karten"}</b> zur Wiederholung fällig.`;
    haupt=`<button class="btn primary" data-a="cards" data-m="due">${cs.due} ${cs.due===1?"Karte":"Karten"} wiederholen</button>`;
    neben=(nx?nxBtn:"")+pruefBtn;
  }else if(nx&&!voll){
    satz=`Als Nächstes: <b>${esc(nx.name)}</b> aus Lektion ${nx.l}.`;
    haupt=nxBtn;neben=`<button class="btn" data-a="go" data-v="simplehome">Erst lesen</button>`+pruefBtn;
  }else if(nx){
    satz=`Für heute hast du genug Neues gelernt. Morgen geht es mit <b>${esc(nx.name)}</b> weiter.`;
    haupt=`<button class="btn primary" data-a="train" data-m="mc">Multiple Choice üben</button>`;neben=`<button class="btn" data-a="go" data-v="simplehome">Nachlesen</button>`+pruefBtn;
  }else{
    satz=`Alle Kartenpakete sind geschafft. Zeit für eine <b>Probeklausur</b>.`;
    haupt=`<button class="btn primary" data-a="exam">Probeklausur starten</button>`;neben=`<button class="btn" data-a="go" data-v="cardshome">Karten</button>`+pruefBtn;
  }
  return `<section class="heute" aria-label="Heute dran"><p class="aufgabe">${satz}</p>${haupt}<div class="neben">${neben}</div>${notice?`<p class="hinweis">${esc(notice)}</p>`:""}</section>`;
}

/* Lernstand als Diagramm im Stil eines Angebot-Nachfrage-Diagramms:
   x-Achse Lektionen, y-Achse Anteil; blau = Karteikarten sicher, orange = Prüfungsfragen richtig */
function standDiagramm(){
  const W=340,H=230,x0=44,y0=186,yTop=24,x=l=>x0+18+(l-1)*((W-x0-72)/6),y=v=>y0-v*(y0-yTop);
  const werte=LEKTIONEN.map(lx=>{
    const c=cardStats(CARDS.filter(k=>k.l===lx.l)), q=qStats(FRAGEN.filter(f=>f.lektion===lx.l&&!f.kapitel));
    return {l:lx.l,k:c.n?c.sure/c.n:0,p:q.rate==null?0:q.rate,pSeen:q.seen>0};
  });
  const leer=werte.every(w=>!w.k&&!w.pSeen);
  const pfad=key=>werte.map((w,i)=>(i?"L":"M")+x(w.l).toFixed(1)+" "+y(w[key]).toFixed(1)).join(" ");
  const last=werte[werte.length-1];
  let yk=y(last.k),yp=y(last.p);if(Math.abs(yk-yp)<14){const m=(yk+yp)/2;if(last.k>=last.p){yk=m-8;yp=m+8}else{yk=m+8;yp=m-8}}
  const svg=`<svg class="kurve" viewBox="0 0 ${W} ${H}" role="img" aria-label="Lernstand je Lektion: ${werte.map(w=>`Lektion ${w.l}: ${Math.round(w.k*100)} Prozent der Karten sicher, ${w.pSeen?Math.round(w.p*100)+" Prozent der Prüfungsfragen richtig":"Prüfungsfragen noch nicht geübt"}`).join("; ")}">
    <line x1="${x0}" y1="${y(.5)}" x2="${W-30}" y2="${y(.5)}" class="raster"/><line x1="${x0}" y1="${y(1)}" x2="${W-30}" y2="${y(1)}" class="raster"/>
    <text x="${x0-6}" y="${y(.5)+4}" text-anchor="end" class="tick">50</text><text x="${x0-6}" y="${y(1)+4}" text-anchor="end" class="tick">100</text>
    <path d="M${x0} ${y0} V${yTop-12} M${x0-4} ${yTop-5} L${x0} ${yTop-13} L${x0+4} ${yTop-5}" class="achse"/>
    <path d="M${x0} ${y0} H${W-14} M${W-21} ${y0-4} L${W-13} ${y0} L${W-21} ${y0+4}" class="achse"/>
    <text x="${x0+8}" y="${yTop-4}" class="beschr">% sicher</text>
    <text x="${W-14}" y="${y0+34}" text-anchor="end" class="beschr">Lektion</text>
    ${werte.map(w=>`<text x="${x(w.l)}" y="${y0+18}" text-anchor="middle" class="tick${S.rd[w.l]?" an":""}">${w.l}</text>`).join("")}
    ${leer?`<text x="${(x0+W)/2}" y="${y(.62)}" text-anchor="middle" class="leer">Noch leer. Nach den ersten Karten</text><text x="${(x0+W)/2}" y="${y(.62)+18}" text-anchor="middle" class="leer">wächst hier deine Kurve.</text>`:`
    <path d="${pfad("p")}" class="p" pathLength="1" style="--len:1"/>
    <path d="${pfad("k")}" class="k" pathLength="1" style="--len:1"/>
    ${werte.map(w=>`<circle cx="${x(w.l)}" cy="${y(w.p)}" r="4" class="pp"/>`).join("")}
    ${werte.map(w=>`<circle cx="${x(w.l)}" cy="${y(w.k)}" r="4" class="pk"/>`).join("")}
    <text x="${x(7)+9}" y="${yk+5}" class="ek">K</text><text x="${x(7)+9}" y="${yp+5}" class="ep">P</text>`}
  </svg>`;
  return `<section class="card stand"><h2>Dein Lernstand</h2><p class="small muted">Je höher die Kurve, desto sicherer sitzt die Lektion.</p>${svg}
  <div class="legende"><span><i class="k"></i>K: Karteikarten sicher gelernt</span><span><i class="p"></i>P: Prüfungsfragen richtig</span></div></section>`;
}

/* Hinweis: App auf den Home-Bildschirm holen */
let installEvent=null;
addEventListener("beforeinstallprompt",ev=>{ev.preventDefault();installEvent=ev;if(view==="home")render()});
const istInstalliert=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
function installHinweis(){
  if(istInstalliert())return "";
  try{if(localStorage.getItem("vwl-install-ausgeblendet"))return ""}catch(e){}
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  const text=installEvent?"Dann startet der Trainer wie eine App und funktioniert auch offline.":ios?"Tippe in Safari unten auf „Teilen“ und dann auf „Zum Home-Bildschirm“. Dann startet der Trainer wie eine App und funktioniert offline.":"Wähle im Browsermenü „App installieren“ oder „Zum Startbildschirm hinzufügen“. Dann funktioniert der Trainer auch offline.";
  return `<aside class="installieren"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3M10 18.5h4"/></svg>
  <div class="grow"><b>Auf den Home-Bildschirm holen</b><p>${text}</p><div class="row">${installEvent?`<button class="btn sm primary" data-a="install">App installieren</button>`:""}<button class="btn sm ghost" data-a="installweg">Ausblenden</button></div></div></aside>`;
}

function homeView(){
  let h=`<div class="gruss"><h1>${gruss()}</h1><button class="icon-btn" data-a="settings" aria-label="Daten und Sicherung">${ICON_EINSTELLUNGEN}</button></div>
  ${heuteBlock()}
  ${standDiagramm()}
  <section class="card"><h2>Lektionen</h2><div class="lektionen" style="margin-top:8px">`;
  LEKTIONEN.forEach(x=>{
    const c=cardStats(CARDS.filter(k=>k.l===x.l)), q=qStats(FRAGEN.filter(f=>f.lektion===x.l&&!f.kapitel));
    const kp=c.n?c.sure/c.n*100:0, qp=q.rate==null?0:q.rate*100;
    h+=`<button class="lekt" data-a="weg" data-l="${x.l}" aria-label="Lektion ${x.l}: ${esc(x.titel)}. ${c.sure} von ${c.n} Karten sicher, ${q.rate==null?"Prüfungsfragen noch nicht geübt":pct(q.rate)+" der Prüfungsfragen richtig"}.">
      <span class="nr">${x.l}</span><span class="lt">${esc(x.titel)}</span><span class="chev" aria-hidden="true">›</span>
      <span class="doppel" aria-hidden="true"><span class="k"><i style="width:${kp}%"></i></span><span class="p"><i style="width:${qp}%"></i></span></span></button>`;
  });
  return h+`</div></section>${installHinweis()}`;
}
