/* Bereich Karteikarten: Pakete in drei Stufen und Wiederholung */
const STEPN={view:"Stufe 1 von 3 · Ansehen",rec:"Stufe 2 von 3 · Erkennen",free:"Stufe 3 von 3 · Frei erinnern"};
function startPacket(pid){
  const p=PAKETE.find(x=>x.id===pid);if(!p)return;
  if(!pkOpen(p)){notice="Dieses Paket wird frei, sobald du das vorherige geschafft hast.";render();return}
  const neu=p.cards.filter(isNewCard).length;
  if(neu&&newToday()>=NEW_PER_DAY){
    notice=`Tageslimit erreicht: Heute hast du schon ${newToday()} neue Karten gelernt (höchstens ${NEW_PER_DAY} pro Tag, damit sie sich setzen). Wiederhole fällige Karten oder mach morgen mit „${p.name}“ weiter.`;
    const fr=C&&C.from;C=null;view=fr==="simple"||fr==="weg"?fr:"cardshome";render();window.scrollTo(0,0);return}
  if(neu)S.nd={day:today(),n:newToday()+neu};
  const todo=p.cards.filter(id=>!cardDone(id)), set=todo.length?todo:p.cards.slice(), steps=[];
  set.filter(id=>fsOf(id).g<1).forEach(id=>steps.push({id,k:"view"}));
  shuffle(set.filter(id=>fsOf(id).g<2)).forEach(id=>steps.push({id,k:"rec"}));
  shuffle(set).forEach(id=>steps.push({id,k:"free"}));
  if(!todo.length)set.forEach(id=>{const x=S.fs[id];if(x&&x.r>=2)x.r=1});
  const from=(C&&C.from)||(view==="simple"||view==="weg"?view:"cardshome");
  C={pk:p.id,steps,i:0,flip:false,pick:null,from,ok:0,done:0,miss:{},seen:{},review:!todo.length};
  notice="";view="cards";save();render();window.scrollTo(0,0);
}
function pkCheckDone(){const p=PAKETE.find(x=>x.id===C.pk);if(p&&p.cards.every(cardDone))S.pk[p.id]=1}
function pkNext(){
  const s=C.steps[C.i];if(!s)return;
  if(s.k==="view")fsSet(s.id,{g:1});else if(s.k==="rec"&&C.pick==null)return;
  C.i++;C.pick=null;C.flip=false;pkCheckDone();save();render();window.scrollTo(0,0);
}
function pkPick(j){
  const s=C.steps[C.i];if(!s||s.k!=="rec"||C.pick!=null)return;
  C.pick=j;
  if(s.opts[j]===s.id)fsSet(s.id,{g:2});else C.steps.splice(Math.min(C.i+3,C.steps.length),0,{id:s.id,k:"rec"});
  save();render();
}
function pkRate(k){
  if(!C.flip)return;
  const id=C.steps[C.i].id, f=S.fc[id]||(S.fc[id]={s:0,w:0,b:0,d:0}), x=fsSet(id,{});
  if(!C.seen[id]){C.seen[id]=1;f.s++;C.done++;if(k){C.ok++;f.b=Math.min(f.b+1,5);f.d=Date.now()+IV[f.b]*DAY}else{f.w++;f.b=0;f.d=0}}
  if(k){x.g=3;x.r=(x.r||0)+1;if(x.r<2)C.steps.splice(Math.min(C.i+4,C.steps.length),0,{id,k:"free"})}
  else{x.r=0;C.miss[id]=1;C.steps.splice(Math.min(C.i+3,C.steps.length),0,{id,k:"free"})}
  C.i++;C.flip=false;pkCheckDone();save();render();
}
function pkView(){
  const p=PAKETE.find(x=>x.id===C.pk);
  if(C.i>=C.steps.length)return pkEndView(p);
  const s=C.steps[C.i], c=CARDS.find(x=>x.id===s.id), tot=C.steps.length, stg={view:1,rec:2,free:3}[s.k];
  let h=`<div class="top"><button class="btn ghost sm" data-a="go" data-v="${C.from}">‹ Beenden</button><span class="ttl">Lektion ${p.l} · Paket ${p.n}: ${esc(p.name)}</span></div>
  <div class="prog"><i style="width:${C.i/tot*100}%"></i></div>
  <div class="stepw"><div class="stepb">${[1,2,3].map(n=>`<span class="${n<=stg?"on":""}"></span>`).join("")}</div><span class="eyebrow">${STEPN[s.k]}</span></div>`;
  if(s.k==="view"){
    const kx=KFETT[c.id];
    h+=`<div class="card pview"><span class="kterm">${esc(c.t)}</span>${c.f?fml(esc(c.t),[c.f]):""}<p class="dfb">${merkHtml(c)}</p>${wortlaut(c)}
    ${kx&&kx.eigen?`<div class="alltag"><span class="eyebrow">Alltagsbeispiel</span><p>${esc(kx.eigen)}</p></div>`:kx&&kx.bsp?`<div class="alltag"><span class="eyebrow">Beispiel aus dem Skript</span><p>${esc(kx.bsp)}</p></div>`:""}
    ${c.x?`<span class="small muted">Aus dem Fließtext des Skripts (nicht am Rand).</span>`:""}</div>
    <p class="small muted">Lies die Definition in Ruhe und präge dir vor allem die fett markierten Wörter ein.</p>
    <div class="row rate"><button class="btn primary" data-a="pnext">Weiter <span class="kbd">Enter</span></button></div>`;
  }else if(s.k==="rec"){
    if(!s.opts){
      const same=p.cards.filter(id=>id!==c.id), rest=CARDS.filter(x=>x.l===c.l&&x.id!==c.id&&!same.includes(x.id)).map(x=>x.id);
      s.opts=shuffle([c.id].concat(shuffle(same).concat(shuffle(rest)).slice(0,3)));
    }
    const pk=C.pick, ans=pk!=null, ok=ans&&s.opts[pk]===c.id;
    h+=`<div class="card"><span class="eyebrow">Welcher Begriff passt zu dieser Definition?</span>${c.f?fml("___",[c.f]):""}<p class="qtext dfb">${maskTerm(defHtml(c),c.t)}</p>
    <div class="opts">${s.opts.map((id,j)=>{const t=CARDS.find(x=>x.id===id).t;let cl="";if(ans){if(id===c.id)cl="right";else if(j===pk)cl="wrong"}
      return `<button class="opt ${cl}" data-a="ppick" data-i="${j}" ${ans?"disabled":""}><span class="k">${j+1}</span><span class="t">${esc(t)}</span></button>`}).join("")}</div>
    ${ans?`<div class="fb ${ok?"ok":"no"}"><b>${ok?"Richtig":"Nicht ganz"}</b>${ok?"":`Gesucht war „${esc(c.t)}“. Die Karte kommt gleich noch einmal.`}</div>
    <div class="row" style="margin-top:12px"><button class="btn primary" data-a="pnext">Weiter <span class="kbd">Enter</span></button></div>`:""}</div>`;
  }else{
    const r=fsOf(c.id).r||0;
    h+=`<button class="flash ${C.flip?"flipped":""}" data-a="flip" aria-label="Karte umdrehen">
    <span class="face front"><span class="eyebrow">Lektion ${c.l} · Definition</span><span class="ft">„${esc(c.t)}“</span><span class="small muted">Erst selbst aufsagen, dann tippen oder Leertaste</span></span>
    <span class="face back"><span class="eyebrow">${esc(c.t)}</span>${c.f?fml(esc(c.t),[c.f]):""}<span class="bt dfb">${merkHtml(c)}</span></span></button>${C.flip?wortlaut(c):""}
    <p class="small muted" style="text-align:center">${r>=1?"Einmal gewusst: noch 1-mal, dann sitzt die Karte für dieses Paket.":"Ziel: 2-mal hintereinander gewusst."}</p>
    ${C.flip?`<div class="row rate"><button class="btn no" data-a="pknow" data-k="0">Nicht gewusst <span class="kbd">1</span></button><button class="btn yes" data-a="pknow" data-k="1">Gewusst <span class="kbd">2</span></button></div>`:`<div class="row rate"><button class="btn primary" data-a="flip">Definition zeigen <span class="kbd">Leertaste</span></button></div>`}`;
  }
  return h;
}
function pkEndView(p){
  const st=pkStat(p), nx=nextPk(p.l), m=Object.keys(C.miss);
  return topbar("Paket beendet",C.from,C.from==="simple"?"Lektion":C.from==="weg"?"Lernweg":"Karteikarten")+`<div class="card"><span class="eyebrow">Lektion ${p.l} · Paket ${p.n}: ${esc(p.name)}</span>
  <div class="big" style="margin:8px 0">${st.full?"Geschafft ✓":st.done+" von "+st.n}</div>
  <p>${st.full?"Jede Karte in diesem Paket hast du 2-mal hintereinander frei gewusst.":"Noch nicht alle Karten sitzen. Mach die Runde gern noch einmal."}${C.done?` Beim ersten freien Abfragen wusstest du ${C.ok} von ${C.done}.`:""}</p>
  ${m.length?`<p class="small muted" style="margin-top:10px">Waren wackelig: ${m.map(id=>esc(CARDS.find(c=>c.id===id).t)).join(", ")}</p>`:""}
  <div class="row" style="margin-top:16px">${nx&&nx.id!==p.id?`<button class="btn primary" data-a="pk" data-p="${nx.id}">Nächstes Paket: ${esc(nx.name)}</button>`:""}${!nx?`<span class="readtag">Alle Pakete dieser Lektion geschafft</span>`:""}<button class="btn" data-a="go" data-v="${C.from}">Fertig</button></div>
  <p class="small muted" style="margin-top:12px">Heute neu gelernt: ${newToday()} von höchstens ${NEW_PER_DAY} Karten. Gelernte Karten kommen nach 1, 3, 7, 14 und 30 Tagen zur Wiederholung.</p></div>`;
}
function pkLessonBlock(x,open){
  const ps=PAKETE.filter(p=>p.l===x.l), pd=ps.filter(p=>pkStat(p).full).length, cs=cardStats(CARDS.filter(c=>c.l===x.l));
  return `<details class="pkl" ${open?"open":""}><summary><span class="ln">${x.l}</span><span class="grow"><span class="lt">${esc(x.titel)}</span><span class="meta">${pd} von ${ps.length} Paketen geschafft · ${cs.n} Karten</span><span class="bar"><i class="ok" style="width:${pd/ps.length*100}%"></i></span></span></summary>
  ${ps.map(p=>{const st=pkStat(p), op=pkOpen(p);
    return `<div class="pkr${op?"":" lock"}"><span class="grow"><b>${p.n}. ${esc(p.name)}</b><span class="meta">${st.full?"✓ geschafft":op?st.done+" von "+st.n+" Karten sitzen":"gesperrt, bis Paket "+(p.n-1)+" geschafft ist"} · ${st.n} Karten</span></span>
    <button class="btn sm ${op&&!st.full?"primary":""}" data-a="pk" data-p="${p.id}" ${op?"":"disabled"}>${st.full?"Wiederholen":op?(st.done?"Weiterlernen":"Lernen"):"Gesperrt"}</button></div>`}).join("")}
  <div class="pkr"><span class="grow small muted">Erst lesen, dann lernen?</span><button class="btn sm ghost" data-a="simple" data-l="${x.l}">Einfach erklärt</button></div></details>`;
}


/* ---------- Bereich 1: Karteikarten ---------- */
function cardsHomeView(){
  const st=cardStats(CARDS.filter(c=>S.kscope.includes(c.l))), nx=nextPkAny(), nt=newToday(), seen=st.seen;
  let h=kopf("Karteikarten","Definitionen aus dem Skript in kleinen Paketen lernen und regelmäßig wiederholen.")+`<div class="card"><h2>Karten lernen</h2>
  <p class="small muted" style="margin-top:6px">Jede Lektion ist in kleine Pakete mit 3 bis 6 Karten aufgeteilt. Jede Karte durchläuft drei Stufen:</p>
  <ol class="stg"><li><b>Ansehen:</b> Begriff und Definition, Schlüsselwörter fett</li><li><b>Erkennen:</b> Definition lesen und den passenden Begriff wählen</li><li><b>Frei erinnern:</b> Begriff sehen, Definition selbst aufsagen, umdrehen</li></ol>
  <p class="small muted">Ein Paket ist geschafft, wenn du jede Karte darin 2-mal hintereinander frei gewusst hast. Dann wird das nächste Paket frei. Ab ${NEW_PER_DAY} neuen Karten am Tag ist Schluss mit Neuem, damit sich das Gelernte setzt.</p>
  ${notice?`<p class="small" style="color:var(--bad);margin-top:10px">${esc(notice)}</p>`:""}
  <div class="row" style="margin-top:14px">${nx?`<button class="btn primary" data-a="pk" data-p="${nx.id}">Weiterlernen: L${nx.l} · ${esc(nx.name)}</button>`:`<span class="readtag">Alle Pakete geschafft</span>`}<span class="small muted">Heute neu: ${nt} von ${NEW_PER_DAY}</span></div></div>
  <div class="card"><h2>Wiederholen</h2><p class="small muted" style="margin:4px 0 12px">Schon gelernte Karten kommen nach 1, 3, 7, 14 und 30 Tagen wieder. Aus welchen Lektionen?</p>${chipsFor("kscope")}
  <div class="stats" style="margin-top:14px">
    <div class="stat"><b>${st.due}</b><span>Wiederholung fällig</span></div><div class="stat"><b>${st.seen}</b><span>Schon gelernt</span></div>
    <div class="stat"><b>${st.sure}</b><span>Sicher</span></div><div class="stat"><b>${st.neu}</b><span>Noch nicht gelernt</span></div></div>
  <div class="row" style="margin-top:14px"><button class="btn primary" data-a="cards" data-m="due" ${st.due?"":"disabled"}>Fällige Wiederholungen (${st.due})</button><button class="btn" data-a="cards" data-m="all" ${seen?"":"disabled"}>Alle gelernten mischen (${seen})</button></div></div>
  <div class="card"><h2>Pakete nach Lektion</h2><div class="lk" style="margin-top:6px">`;
  LEKTIONEN.forEach(x=>{h+=pkLessonBlock(x,nx?nx.l===x.l:false)});
  return h+`</div></div>`;
}
function lessonView(){
  const x=LES(curL), cs=CARDS.filter(c=>c.l===curL);
  let h=topbar("Lektion "+x.l,"cardshome","Karteikarten")+`<div><h1>${esc(x.titel)}</h1></div>
  <div class="card intro"><h3>Worum geht’s?</h3><p style="margin-top:6px">${x.worum}</p></div>`;
  x.kapitel.forEach((k,i)=>{h+=`<details class="card kap" ${i===0?"open":""}><summary><h2>${esc(k.t)}</h2></summary><div class="kb">${k.p.map(p=>`<p>${p}</p>`).join("")}</div></details>`});
  h+=`<div class="card merke"><h3>Merke</h3><ul>${x.merke.map(m=>`<li>${esc(m)}</li>`).join("")}</ul></div>
  <div class="card"><h2>Begriffe dieser Lektion</h2><p class="small muted" style="margin:4px 0 8px">Erst selbst überlegen, dann aufklappen.</p>
  ${cs.map(c=>`<details class="term"><summary>${esc(c.t)}</summary>${c.f?fml(esc(c.t),[c.f]):""}<p>${merkHtml(c)}</p>${c.m?`<p class="small muted">Skript: ${esc(c.d)}</p>`:""}</details>`).join("")}</div>
  <div class="row"><button class="btn primary" data-a="cards" data-m="lesson" data-l="${x.l}">Karten dieser Lektion lernen</button>
  <span class="small muted">${curL>1?`<button class="lnk" data-a="lesson" data-l="${curL-1}">‹ Lektion ${curL-1}</button>`:""}${curL<7?` <button class="lnk" data-a="lesson" data-l="${curL+1}">Lektion ${curL+1} ›</button>`:""}</span></div>`;
  return h;
}
function startCards(mode,l){
  const now=Date.now();
  if(mode==="lesson"){const p=nextPk(l);if(p){C=null;startPacket(p.id);return}}
  let pool=mode==="lesson"?CARDS.filter(c=>c.l===l):CARDS.filter(c=>S.kscope.includes(c.l));
  if(mode==="due")pool=shuffle(pool.filter(c=>{const x=S.fc[c.id];return x&&x.s&&x.d<=now}));
  else if(mode==="all")pool=shuffle(pool.filter(c=>S.fc[c.id]&&S.fc[c.id].s));
  else pool=shuffle(pool);
  if(!pool.length){notice="Gerade sind keine Karten fällig.";render();return}
  C={deck:pool.map(c=>c.id),i:0,flip:false,ok:0,done:0,from:view==="simple"||view==="weg"?view:"cardshome",miss:{},seen:{}};
  notice="";view="cards";render();
}
function cardsView(){
  if(C.pk)return pkView();
  if(C.i>=C.deck.length){
    const m=Object.keys(C.miss);
    return topbar("Karteikarten",C.from,C.from==="simple"?"Lektion":C.from==="weg"?"Lernweg":"Karteikarten")+`<div class="card"><span class="eyebrow">Runde beendet</span><div class="big" style="margin:8px 0">${C.done?pct(C.ok/C.done):"–"}</div><p>${C.ok} von ${C.done} Karten auf Anhieb gewusst.</p>
    ${m.length?`<p class="small muted" style="margin-top:10px">Noch unsicher: ${m.map(id=>esc(CARDS.find(c=>c.id===id).t)).join(", ")}</p>`:""}
    <div class="row" style="margin-top:16px">${C.gefuehrt?weiterKnopf():""}<button class="btn${C.gefuehrt?"":" primary"}" data-a="go" data-v="${C.from}">${C.gefuehrt?"Zum Lernweg":"Fertig"}</button></div></div>`;
  }
  const c=CARDS.find(x=>x.id===C.deck[C.i]), tot=C.deck.length;
  return `<div class="top"><button class="btn ghost sm" data-a="go" data-v="${C.from}">‹ Beenden</button><span class="ttl">Karte ${C.i+1} von ${tot} · ${C.ok} gewusst</span></div>
  <div class="prog"><i style="width:${C.i/tot*100}%"></i></div>
  <button class="flash ${C.flip?"flipped":""}" data-a="flip" aria-label="Karte umdrehen">
    <span class="face front"><span class="eyebrow">Lektion ${c.l} · Definition</span><span class="ft">„${esc(c.t)}“</span><span class="small muted">Tippen oder Leertaste zum Umdrehen</span></span>
    <span class="face back"><span class="eyebrow">${esc(c.t)}</span>${c.f?fml(esc(c.t),[c.f]):""}<span class="bt dfb">${merkHtml(c)}</span>${c.x?`<span class="small muted">Aus dem Fließtext des Skripts (nicht am Rand).</span>`:""}</span>
  </button>
  ${C.flip?wortlaut(c):""}
  ${C.flip?`<div class="row rate"><button class="btn no" data-a="know" data-k="0">Nicht gewusst <span class="kbd">1</span></button><button class="btn yes" data-a="know" data-k="1">Gewusst <span class="kbd">2</span></button></div>`:`<div class="row rate"><button class="btn primary" data-a="flip">Definition zeigen</button></div>`}`;
}
function rateCard(k){
  if(!C||!C.flip)return;
  const id=C.deck[C.i], x=S.fc[id]||(S.fc[id]={s:0,w:0,b:0,d:0});
  if(!C.seen[id]){C.seen[id]=1;x.s++;C.done++;if(k){C.ok++;x.b=Math.min(x.b+1,5);x.d=Date.now()+IV[x.b]*DAY}else{x.w++;x.b=0;x.d=0}}
  if(!k){C.miss[id]=1;C.deck.splice(Math.min(C.i+4,C.deck.length),0,id)}
  C.i++;C.flip=false;save();render();
}
