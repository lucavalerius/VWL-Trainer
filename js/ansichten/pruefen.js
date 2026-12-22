/* Bereich Prüfungstraining: Modi, Training, Probeklausur */
function masteryBar(qs,title){
  const m=mastery(qs);if(!m.n)return "";
  const w=v=>(v/m.n*100).toFixed(2)+"%";
  return `<div class="mst"><div class="mst-h"><b>${title}</b><span>${m.sitzt} von ${m.n} sitzen</span></div>
  <div class="mst-b"><i class="s" style="width:${w(m.sitzt)}"></i><i class="l" style="width:${w(m.lern)}"></i><i class="f" style="width:${w(m.falsch)}"></i></div>
  <div class="mst-l"><span><i class="s"></i>Sitzt (3× oder öfter in Folge richtig): <b>${m.sitzt}</b></span><span><i class="l"></i>1–2× in Folge richtig: <b>${m.lern}</b></span><span><i class="f"></i>Zuletzt falsch: <b>${m.falsch}</b></span><span><i class="n"></i>Noch nicht beantwortet: <b>${m.neu}</b></span></div></div>`;
}
function examHomeView(){
  const pool=allQ().filter(q=>S.scope.includes(umfangVon(q))), mc=pool.filter(q=>q.typ==="mc").length, op=pool.filter(q=>q.typ==="offen").length, ee=pool.filter(q=>q.typ==="ee").length, kb=pool.filter(q=>q.typ==="kern").length, sm=pool.filter(q=>q.typ==="mc"&&isStar(q)).length;
  let h=kopf("Prüfungstraining","Aufgaben im Klausurstil. Wähle zuerst, aus welchen Lektionen sie kommen sollen.")+`<div class="card"><h2>Umfang</h2><p class="small muted" style="margin:4px 0 12px">Aus welchen Lektionen sollen die Aufgaben kommen?</p>${chipsFor("scope")}
  <p class="small muted" style="margin-top:10px">${mc} Multiple-Choice-Fragen · ${op} offene Fragen · ${ee} Folienfragen${notice?` · <span style="color:var(--bad)">${esc(notice)}</span>`:""}</p>
  ${masteryBar(pool.filter(q=>q.typ==="mc"),"Multiple Choice ("+umfangText(S.scope)+")")}
  ${sm?masteryBar(pool.filter(q=>q.typ==="mc"&&isStar(q)),"★ Markierte Fragen"):""}
  <details class="more" style="margin-top:10px"><summary>Auch für Kernbegriffe, offene Fragen und Folienfragen anzeigen</summary>${masteryBar(pool.filter(q=>q.typ==="kern"),"Kernbegriffe")}${masteryBar(pool.filter(q=>q.typ==="offen"),"Offene Fragen")}${masteryBar(pool.filter(q=>q.typ==="ee"),"Folienfragen")}</details></div>
  <div class="modes">
   <button class="mode" data-a="train" data-m="mc" ${mc?"":"disabled"}><h3>Multiple Choice</h3><span class="tp">Eine Frage nach der anderen, mit Erklärung direkt danach. Schwache Themen und falsch beantwortete Fragen kommen öfter.</span><span class="go">Starten</span></button>
   <button class="mode" data-a="train" data-m="star" ${sm?"":"disabled"}><h3>★ Markierte Multiple-Choice-Fragen</h3><span class="tp">${sm?`Nur die ${sm} Fragen, die du im gewählten Umfang mit einem Stern markiert hast.`:"Noch keine Frage markiert. Tippe im Multiple-Choice-Training auf „☆ Markieren“, um wichtige Fragen hier zu sammeln."}</span>${sm?`<span class="go">Starten</span>`:""}</button>
   <button class="mode" data-a="train" data-m="offen" ${op?"":"disabled"}><h3>Offene Fragen</h3><span class="tp">Frei formulieren wie in der Klausur. Die App prüft, welche Schlagwörter der Idealantwort du triffst, schätzt die Punkte und zeigt die Musterlösung.</span><span class="go">Starten</span></button>
   <button class="mode empfohlen" data-a="train" data-m="ee" ${ee?"":"disabled"}><span class="eyebrow">Laut Professor besonders klausurrelevant</span><h3>Folienfragen „Einfach erklären“</h3><span class="tp">Die ${ee} Fragen von den Folien „Einfach erklären“, mit Musterantworten im Skript-Wortlaut aus deinen Lernblättern. Bewertung wie bei den offenen Fragen, mit Blick darauf, ob die Kernbegriffe der Definition stimmen.</span><span class="go">Starten</span></button>
   <button class="mode" data-a="train" data-m="kern" ${kb?"":"disabled"}><span class="eyebrow">Grundlage für alles andere</span><h3>Kernbegriffe: verstehen, dann definieren</h3><span class="tp">Die 10 wichtigsten Begriffe je Lektion (${kb} im gewählten Umfang). Erst Erklärung, Skript-Beispiel und Grafik, dann schreibst du die Definition aus dem Kopf. Bewertung gegen den Skript-Wortlaut. Begriffe, die schon sitzen, fragt der Trainer direkt ab.</span><span class="go">Starten</span></button>
   <details class="card" style="margin:0"><summary><b>Welche Kernbegriffe?</b> <span class="small muted">grün = sitzt, orange = 1–2× richtig, rot = zuletzt falsch, grau = neu</span></summary>${kernList(S.scope.filter(l=>ALLE_LEKTIONEN.includes(l)).sort((a,b)=>a-b))}</details>
   <button class="mode" data-a="rechnen" data-v="examhome"><h3>Elastizitäten rechnen</h3><span class="tp">Rechenaufgaben mit immer neuen Zahlen: Elastizität ausrechnen, nötige Preisänderung, neuer Preis in Euro, Mengenänderung. Mit Rechenweg Schritt für Schritt.</span><span class="go">Starten</span></button>
   <button class="mode" data-a="exam" ${mc?"":"disabled"}><h3>Probeklausur</h3><span class="tp">${Math.min(20,mc)} Multiple-Choice-Fragen, ${Math.min(2,op)} offene Fragen und ${Math.min(2,ee)} Folienfragen am Stück, ohne Zwischenfeedback. Auswertung am Ende.</span><span class="go">Starten</span></button>
  </div>
  <details class="card"><summary><h2 style="display:inline">Fehlerquote je Thema</h2></summary>`;
  const ts=topicStats(allQ()), tl=Object.values(ts).filter(t=>S.scope.includes(t.u));
  tl.sort((a,b)=>{const ea=a.s?(a.w+1)/(a.s+2):.5, eb=b.s?(b.w+1)/(b.s+2):.5;return eb-ea});
  h+=`<p class="small muted" style="margin:6px 0">Schwächste Themen oben.</p><div class="lk">`+tl.map(t=>{
    const er=t.s?t.w/t.s:null, col=er===null?"var(--muted)":er>.4?"var(--bad)":er>.2?"var(--warn)":"var(--good)";
    return `<div class="topic"><span class="nm">L${t.l} · ${esc(t.t)}${t.u!==t.l?" (eigenes Kapitel)":""}</span><span class="pc" style="color:${col}">${er===null?"–":pct(er)}</span>
      <div class="bar">${t.s?`<i class="ok" style="width:${(t.s-t.w)/t.s*100}%"></i><i class="no" style="width:${t.w/t.s*100}%"></i>`:""}</div>
      <span class="meta">${t.seen}/${t.n} Fragen gesehen · ${t.s?(t.s-t.w)+" richtig, "+t.w+" falsch":"noch nicht geübt"}</span></div>`}).join("")+`</div></details>`;
  return h;
}
function startTraining(mode){
  const pool=allQ().filter(q=>S.scope.includes(umfangVon(q))&&(mode==="star"?q.typ==="mc"&&isStar(q):q.typ===mode));
  if(!pool.length){notice="Im gewählten Umfang gibt es keine passenden Fragen.";render();return}
  notice="";
  T={mode,pool,n:0,queue:[],recent:[],cur:null,ok:0,done:0,missed:{},phase:"ask",sel:null,opts:null};
  nextQ();view="train";render();
}
function nextQ(){
  const now=Date.now();let q=null;
  const qi=T.queue.findIndex(x=>x.at<=T.n);
  if(qi>=0){q=byId()[T.queue.splice(qi,1)[0].id]}
  if(!q&&T.mode==="kern"){q=T.pool.find(x=>!(S.st[x.id]&&S.st[x.id].s)&&!T.recent.includes(x.id))||null}
  if(!q){
    const ts=topicStats(allQ());
    let pool=T.pool.filter(x=>!T.recent.includes(x.id));if(!pool.length)pool=T.pool;
    const ws=pool.map(x=>qWeight(x,ts,now));
    let r=Math.random()*ws.reduce((a,b)=>a+b,0);q=pool[pool.length-1];
    for(let i=0;i<pool.length;i++){r-=ws[i];if(r<=0){q=pool[i];break}}
  }
  T.cur=q;T.n++;T.phase=(q.typ==="kern"&&!((S.st[q.id]||{}).b>=3))?"learn":"ask";T.sel=null;T.own="";T.grade=null;T.ov=null;
  T.opts=q.typ==="mc"?shuffle(q.optionen.map((t,i)=>({t,c:i===q.richtig}))):null;
  T.recent.push(q.id);if(T.recent.length>Math.min(6,T.pool.length-1))T.recent.shift();
}
function finishTrain(q,ok){
  record(q,ok);T.done++;
  if(ok)T.ok++;else{T.missed[q.thema]=(T.missed[q.thema]||0)+1;T.queue.push({id:q.id,at:T.n+4})}
}
function answerMC(i){
  if(T.phase!=="ask")return;
  T.sel=i;T.phase="fb";finishTrain(T.cur,T.opts[i].c);render();
}
async function checkOpen(skip){
  const ta=$("#own");T.own=skip?"":(ta?ta.value:"");
  if(!T.own.trim()){T.grade=null;T.phase="graded";render();return}
  T.phase="checking";render();
  const cur=T.cur,g=await grade(cur,T.own);
  if(!T||T.cur!==cur||T.phase!=="checking")return;
  T.grade=g;T.phase="graded";render();
}
function commitOpen(){
  if(T&&T.phase==="graded"){finishTrain(T.cur,openOk(T.grade,T.ov));T.phase="fb"}
}
function trainView(){
  if(T.end)return summaryView();
  const q=T.cur;
  let h=`<div class="top"><button class="btn ghost sm" data-a="end">‹ Beenden</button><span class="ttl">${T.spec&&T.spec.art==="sit"?"Situationen erkennen":T.mode==="mc"?"Multiple Choice":T.mode==="star"?"★ Markierte Fragen":T.mode==="ee"?"Folienfragen":T.mode==="kern"?"Kernbegriffe":"Offene Fragen"} · Frage ${T.n} · ${T.ok}/${T.done} richtig · ${mastery(T.pool).sitzt}/${T.pool.length} sitzen</span></div>
  <div class="card"><div class="row" style="justify-content:space-between"><span class="eyebrow">Lektion ${q.lektion} · ${esc(q.thema)}${q.kapitel?" (eigenes Kapitel)":""}</span><span class="row" style="gap:8px">${q.typ==="mc"?starBtn(q):""}<span class="pill ${q.typ!=="mc"?"warn":""}">${q.typ!=="mc"?maxPts(q)+" Punkte":AFB[q.afb]||""}</span></span></div>
  <div class="qtext">${q.typ==="kern"?`<span class="kterm">${esc(q.begriff)}</span>`:esc(q.frage)}</div>`+(q.matrix&&MTX[q.matrix]?mtxHtml(MTX[q.matrix]):"");
  if(q.typ==="mc"){
    h+=`<div class="opts">`+T.opts.map((o,i)=>{let c="opt";if(T.phase==="fb"){if(o.c)c+=" right";else if(i===T.sel)c+=" wrong"}
      return `<button class="${c}" data-a="opt" data-i="${i}" ${T.phase==="fb"?"disabled":""}><span class="k">${LETTERS[i]}</span><span class="t">${esc(o.t)}</span></button>`}).join("")+`</div>`;
    if(T.phase==="fb"){const ok=T.opts[T.sel].c;
      h+=`<div class="fb ${ok?"ok":"no"}"><b>${ok?"Richtig.":"Leider falsch."}</b>${esc(q.erklaerung)}</div>${ok?"":`<p class="small" style="margin-top:8px"><b>Richtig wäre:</b> ${esc(q.optionen[q.richtig])}</p>`}${ctxBlock(q)}
      <div class="row" style="margin-top:14px"><button class="btn primary" data-a="next">Weiter</button><span class="small muted">Enter</span></div>`}
  }else if(T.phase==="learn"){
    h+=`<p class="small muted" style="margin-bottom:8px">Schritt 1 von 2: verstehen. Lies dir Definition, Erklärung und Beispiel durch. Danach verschwindet alles, und du schreibst die Definition aus dem Kopf.</p>${kernLearn(q,true)}
    <div class="row" style="margin-top:14px"><button class="btn primary" data-a="kdef">Verstanden, jetzt definieren ›</button></div>`;
  }else if(T.phase==="ask"){
    h+=`<p class="small muted" style="margin-bottom:8px">${q.typ==="kern"?`${(S.st[q.id]||{}).b>=3?"Dieser Begriff sitzt schon, deshalb direkt die Abfrage. ":"Schritt 2 von 2: definieren. "}Schreib die Definition möglichst im Skript-Wortlaut. <button class="lnk" data-a="klearn">Erklärung nochmal ansehen</button>`:q.typ==="ee"?"Folienfrage „Einfach erklären“. Definiere möglichst im Skript-Wortlaut und ergänze die Erklärung.":(AFB[q.afb]||"")+". Schreib so, wie du es in der Klausur tun würdest; Stichpunkte sind okay."}</p>
    <textarea id="own" placeholder="Deine Antwort …">${esc(T.own||"")}</textarea>
    <div class="row" style="margin-top:12px"><button class="btn primary" data-a="check">Antwort bewerten</button><button class="btn ghost" data-a="skip">Weiß ich nicht, Idealantwort zeigen</button></div>`;
  }else if(T.phase==="checking"){
    h+=`<div class="yours"><span class="eyebrow">Deine Antwort</span><p>${esc(T.own)}</p></div><p class="small muted" style="margin-top:12px">Antwort wird mit der Idealantwort verglichen …</p>`;
  }else{
    h+=gradeBlock(q,T.own,T.grade,T.ov,'data-a="tov"')+`<div class="row" style="margin-top:16px"><button class="btn primary" data-a="next">Nächste Frage</button></div>`;
  }
  return h+`</div>`;
}
function summaryView(){
  const m=Object.entries(T.missed).sort((a,b)=>b[1]-a[1]).slice(0,4);
  const w=T.from==="weg";
  return topbar("Runde beendet",w?"weg":"examhome",w?"Lernweg":"Prüfungstraining")+`<div class="card"><span class="eyebrow">${T.spec&&T.spec.art==="sit"?"Situationen erkennen":T.mode==="mc"?"Multiple Choice":T.mode==="star"?"★ Markierte Fragen":T.mode==="ee"?"Folienfragen „Einfach erklären“":T.mode==="kern"?"Kernbegriffe":"Offene Fragen"}</span>
  <div class="big" style="margin:8px 0">${T.done?pct(T.ok/T.done):"–"}</div><p>${T.ok} von ${T.done} Fragen richtig.</p>
  ${m.length?`<p class="small muted" style="margin-top:10px">Meiste Fehler: ${m.map(([t,n])=>esc(t)+" ("+n+")").join(", ")}</p>`:""}
  <div class="row" style="margin-top:16px">${w?`${T.spec.art==="sit"&&stufeFertig(T.spec.l,"a")?weiterKnopf():""}<button class="btn${T.spec.art==="sit"&&stufeFertig(T.spec.l,"a")?"":" primary"}" data-a="wnochmal">Noch eine Runde</button><button class="btn" data-a="go" data-v="weg">Zurück zum Lernweg</button>`:`<button class="btn primary" data-a="train" data-m="${T.mode}">Noch eine Runde</button><button class="btn" data-a="go" data-v="examhome">Zum Prüfungstraining</button>`}</div></div>`;
}

/* Probeklausur */
function startExam(){
  const pool=allQ().filter(q=>S.scope.includes(umfangVon(q)));
  const mcs=shuffle(pool.filter(q=>q.typ==="mc")), ops0=shuffle(pool.filter(q=>q.typ==="offen")), ees=shuffle(pool.filter(q=>q.typ==="ee"));
  if(!mcs.length){notice="Für die Probeklausur braucht es Multiple-Choice-Fragen im gewählten Umfang.";render();return}
  const pick=(arr,n)=>{const by={};arr.forEach(q=>(by[umfangVon(q)]=by[umfangVon(q)]||[]).push(q));const ks=Object.keys(by),out=[];
    while(out.length<n&&ks.some(k=>by[k].length)){ks.forEach(k=>{if(out.length<n&&by[k].length)out.push(by[k].pop())})}return out};
  const opsel=pick(ops0,2), eesel=pick(ees,2), fill=pick(ops0.filter(q=>!opsel.includes(q)),4-opsel.length-eesel.length);
  const qs=shuffle(pick(mcs,20)).concat(opsel,eesel,fill).map(q=>q.typ==="mc"?{q,opts:shuffle(q.optionen.map((t,i)=>({t,c:i===q.richtig}))),a:null}:{q,a:"",g:null,ov:null});
  E={qs,idx:0,confirm:false,done:false,savedOpen:false};notice="";view="exam";render();
}
function examView(){
  if(E.done)return examResult();
  const it=E.qs[E.idx], q=it.q, n=E.qs.length, done=E.qs.filter(x=>x.q.typ==="mc"?x.a!==null:!!(x.a&&x.a.trim())).length;
  let h=`<div class="top"><button class="btn ghost sm" data-a="go" data-v="examhome">‹ Abbrechen</button><span class="ttl">Probeklausur · ${done} von ${n} bearbeitet</span></div>
  <div class="prog"><i style="width:${(E.idx+1)/n*100}%"></i></div>
  <div class="nav">${E.qs.map((x,i)=>`<button class="dot ${(x.q.typ==="mc"?x.a!==null:!!(x.a&&x.a.trim()))?"done":""} ${i===E.idx?"cur":""} ${x.q.typ!=="mc"?"op":""}" data-a="goto" data-i="${i}" aria-label="Aufgabe ${i+1}">${i+1}</button>`).join("")}</div>
  <div class="card"><div class="row" style="justify-content:space-between"><span class="eyebrow">Aufgabe ${E.idx+1} von ${n}</span>${q.typ==="mc"?starBtn(q):""}<span class="pill ${q.typ!=="mc"?"warn":""}">${q.typ==="ee"?"Folienfrage · "+maxPts(q)+" Punkte":q.typ!=="mc"?"Offene Frage · "+maxPts(q)+" Punkte":"Multiple Choice"}</span></div>
  <div class="qtext">${esc(q.frage)}</div>`+(q.matrix&&MTX[q.matrix]?mtxHtml(MTX[q.matrix]):"");
  if(q.typ==="mc")h+=`<div class="opts">`+it.opts.map((o,i)=>`<button class="opt ${it.a===i?"sel":""}" data-a="eopt" data-i="${i}"><span class="k">${LETTERS[i]}</span><span class="t">${esc(o.t)}</span></button>`).join("")+`</div>`;
  else h+=`<textarea data-a="etext" placeholder="Deine Antwort …">${esc(it.a||"")}</textarea>`;
  h+=`<div class="row" style="margin-top:14px;justify-content:space-between"><button class="btn" data-a="eprev" ${E.idx===0?"disabled":""}>Zurück</button>
    ${E.idx<n-1?`<button class="btn primary" data-a="enext">Weiter</button>`:`<button class="btn primary" data-a="esubmit">Abgeben</button>`}</div></div>`;
  if(E.confirm){const open=n-done;
    h+=`<div class="card"><p>${open?`Noch ${open} Aufgabe${open>1?"n":""} ohne Antwort; sie zählen als falsch.`:"Alle Aufgaben sind bearbeitet."} Jetzt abgeben?</p>
    <div class="row" style="margin-top:12px"><button class="btn primary" data-a="efinish">Ja, abgeben</button><button class="btn" data-a="ecancel">Weiter bearbeiten</button></div></div>`}
  return h;
}
function finishExam(){
  E.done=true;E.confirm=false;
  E.qs.forEach(x=>{if(x.q.typ==="mc")record(x.q,x.a!==null&&x.opts[x.a].c)});
  view="exam";render();window.scrollTo(0,0);
  E.qs.filter(x=>x.q.typ!=="mc"&&x.a&&x.a.trim()).forEach(async x=>{
    x.grading=true;render();
    const g=await grade(x.q,x.a);x.grading=false;if(!E.savedOpen)x.g=g;
    if(view==="exam"&&E&&E.done)render();
  });
}
function saveExamOpen(){
  if(!E||!E.done||E.savedOpen)return;
  const ops=E.qs.filter(x=>x.q.typ!=="mc");if(ops.some(x=>x.grading))return;
  ops.forEach(x=>record(x.q,openOk(x.g,x.ov)));E.savedOpen=true;
}
function examResult(){
  const mc=E.qs.filter(x=>x.q.typ==="mc"), ops=E.qs.filter(x=>x.q.typ!=="mc");
  const ok=mc.filter(x=>x.a!==null&&x.opts[x.a].c).length, busy=ops.some(x=>x.grading);
  const opMax=ops.reduce((a,x)=>a+maxPts(x.q),0), opPts=ops.reduce((a,x)=>a+(x.ov===true?maxPts(x.q):x.ov===false?0:ptsOf(x.q,x.g)),0);
  let h=topbar("Auswertung Probeklausur","examhome","Prüfungstraining")+`<div class="card"><div class="res">
   <div><span class="eyebrow">Multiple Choice</span><div class="big">${pct(ok/mc.length)}</div><p class="small">${ok} von ${mc.length} richtig</p></div>
   ${ops.length?`<div><span class="eyebrow">Offene Fragen</span><div class="big">${busy?"…":String(opPts).replace(".",",")}</div><p class="small">${busy?"wird bewertet":"von "+opMax+" Punkten"}</p></div>`:""}</div></div>`;
  const wrong=mc.filter(x=>!(x.a!==null&&x.opts[x.a].c));
  if(wrong.length)h+=`<details class="card" open><summary><h3 style="display:inline">Falsche Multiple-Choice-Antworten (${wrong.length})</h3></summary>`+wrong.map(x=>{
    const r=x.opts.find(o=>o.c).t, mine=x.a===null?"keine Antwort":x.opts[x.a].t;
    return `<div class="rev"><p><b>${esc(x.q.frage)}</b></p><p class="small" style="color:var(--bad)">Deine Antwort: ${esc(mine)}</p><p class="small" style="color:var(--good)">Richtig: ${esc(r)}</p><p class="small muted" style="margin-top:4px">${esc(x.q.erklaerung)}</p>${ctxBlock(x.q)}</div>`}).join("")+`</details>`;
  ops.forEach((x,qi)=>{
    h+=`<div class="card"><span class="eyebrow">${x.q.typ==="ee"?"Folienfrage":"Offene Frage"} ${qi+1} · ${maxPts(x.q)} Punkte</span><p class="qtext" style="font-size:1.1rem">${esc(x.q.frage)}</p>
    ${x.grading?`<p class="small muted">Antwort wird bewertet …</p>`:gradeBlock(x.q,x.a,x.g,x.ov,E.savedOpen?"":`data-a="eov" data-q="${qi}"`)}</div>`;
  });
  return h+`<p class="small muted">${E.savedOpen?"Ergebnis gespeichert.":"Das Ergebnis wird gespeichert, sobald du die Auswertung verlässt."}</p>
  <div class="row"><button class="btn primary" data-a="exam" ${busy?"disabled":""}>Neue Probeklausur</button><button class="btn" data-a="go" data-v="examhome" ${busy?"disabled":""}>Zum Prüfungstraining</button></div>`;
}
