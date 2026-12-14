/* Bereich Einfach erklärt */
function simpleHomeView(){
  let h=kopf("Einfach erklärt","Jede Lektion Schritt für Schritt in einfachen Worten.")+`<div class="card intro"><h2 hidden>Die Lektionen in ganz einfachen Worten</h2>
  <p style="margin-top:6px">Hier wird jede Lektion Schritt für Schritt erklärt: kurze Sätze, keine Fachsprache ohne Erklärung, mit Bildern und Alltagsbeispielen. Am Ende jedes Abschnitts steht „Kurz gesagt“, am Ende jeder Lektion ein kleiner Check.</p>
  <p class="small muted" style="margin-top:8px">Alltagsbeispiele sind eigene Vergleiche zum Verstehen und stehen so nicht im Skript. Sie sind orange markiert. Jeder Fachbegriff steht im Kasten „Definition laut Skript“, im selben Wortlaut wie auf deinen Karteikarten und Lernblättern. Darunter erklärt „Einfach gesagt“, was gemeint ist. Für die Klausur lernst du den Wortlaut im Kasten.</p></div><div class="card"><div class="lk">`;
  EINFACH.forEach(e=>{const x=LES(e.l), r=S.rd[e.l];
    h+=`<button class="lrow" data-a="simple" data-l="${e.l}"><span class="ln">${e.l}</span><span class="grow"><span class="lt">${esc(x.titel)}</span><span class="meta">${esc(e.satz)}</span>${r?`<span class="readtag">✓ gelesen</span>`:""}</span><span class="chev">›</span></button>`});
  return h+`</div></div>`;
}
function simpleView(){
  const e=EINFACH.find(x=>x.l===curL), x=LES(curL), cs=CARDS.filter(c=>c.l===curL);
  let h=topbar("Lektion "+curL+" einfach erklärt","simplehome","Alle Lektionen")+`<div><span class="eyebrow">Lektion ${curL}</span><h1 style="margin-top:4px">${esc(x.titel)}</h1></div>
  <div class="card intro"><span class="eyebrow">In einem Satz</span><p class="onesent">${esc(e.satz)}</p>
  <ol class="toc">${e.teile.map((t,i)=>`<li><a href="#s${i}" data-a="jump" data-i="${i}">${esc(t.t)}</a></li>`).join("")}</ol></div>`;
  e.teile.forEach((t,i)=>{
    h+=`<section class="card simp" id="s${i}"><span class="eyebrow">Schritt ${i+1} von ${e.teile.length}</span><h2>${esc(t.t)}</h2>`+t.b.map(b=>{
      if(b[0]==="x")return `<p>${b[1]}</p>`;
      if(b[0]==="d"){const cf=CARDS.find(c=>c.l===curL&&c.t===b[1]);return `<div class="dbox"><span class="dk">Definition laut Skript</span>${cf&&cf.f?fml(esc(b[1]),[cf.f]):""}<p class="dd">${cf&&cf.f?"":`<b>${esc(b[1])}:</b> `}${esc(DEF(curL,b[1]))}</p>${cf&&cf.m?`<p class="eg"><span>Merksatz:</span> ${merkHtml(cf)}</p>`:""}${b[2]?`<p class="eg"><span>Einfach gesagt:</span> ${b[2]}</p>`:""}</div>`}
      if(b[0]==="svg")return figHtml(b[1]);
      if(b[0]==="f")return fml(b[1],b[2]);
      if(b[0]==="tab"){const tb=b[1];return `<div class="mtx"><table><thead><tr>${tb.kopf.map(k=>`<th>${esc(k)}</th>`).join("")}</tr></thead><tbody>${tb.zeilen.map(r=>`<tr>${r.map((c,j)=>j?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join("")}</tr>`).join("")}</tbody></table>${tb.cap?`<p class="small muted" style="margin-top:4px">${esc(tb.cap)}</p>`:""}</div>`}
      if(b[0]==="alltag")return `<div class="alltag"><span class="eyebrow">Alltagsbeispiel (nicht aus dem Skript)</span><p>${b[1]}</p></div>`;
      return "";
    }).join("")+`<div class="kurz"><b>Kurz gesagt:</b> ${esc(t.kurz)}</div></section>`;
  });
  h+=`<div class="card"><h2>Kleiner Check</h2><p class="small muted" style="margin:4px 0 8px">Erst selbst antworten, dann aufklappen.</p>
  ${e.check.map(c=>`<details class="term"><summary>${esc(c.f)}</summary><p>${esc(c.a)}</p></details>`).join("")}</div>
  <div class="card merke"><h3>Die wichtigsten Merksätze</h3><ul>${x.merke.map(m=>`<li>${esc(m)}</li>`).join("")}</ul></div>
  <div class="card"><h2>Die Begriffe dieser Lektion</h2><p class="small muted" style="margin:4px 0 8px">Gleicher Wortlaut wie auf den Karteikarten.</p>
  ${cs.map(c=>`<details class="term"><summary>${esc(c.t)}</summary>${c.f?fml(esc(c.t),[c.f]):""}<p>${merkHtml(c)}</p>${c.m?`<p class="small muted">Skript: ${esc(c.d)}</p>`:""}</details>`).join("")}</div>
  ${!stufeFertig(curL,"v")&&stufeFertig(curL,"u")?`<div class="card geschafft"><p><b>Fertig gelesen?</b> Dann geht es mit den 10 wichtigsten Definitionen weiter.</p><div class="row"><button class="btn primary" data-a="vgelesen" data-l="${curL}">Gelesen, weiter</button></div></div>`:""}<div class="card"><div class="row"><button class="btn ${S.rd[curL]?"":"primary"}" data-a="read">${S.rd[curL]?"✓ Als gelesen markiert":"Als gelesen markieren"}</button>
  <button class="btn" data-a="cards" data-m="lesson" data-l="${curL}">Karteikarten dazu</button><button class="btn" data-a="weg" data-l="${curL}">Zum Lernweg</button></div>
  <div class="row" style="margin-top:12px;justify-content:space-between">${curL>1?`<button class="lnk" data-a="simple" data-l="${curL-1}">‹ Lektion ${curL-1}</button>`:"<span></span>"}${curL<7?`<button class="lnk" data-a="simple" data-l="${curL+1}">Lektion ${curL+1} ›</button>`:""}</div></div>`;
  return h;
}
