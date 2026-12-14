/* Gemeinsame Bausteine: Karten, Pakete, Formeln, Kontext zu Antworten */
/* ---------- Gemeinsame Bausteine ---------- */
const slug=s=>nrm(s).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const DEF=(l,t)=>{const c=CARDS.find(c=>c.l===l&&c.t===t);return c?c.d:""};
const LES=n=>LEKTIONEN.find(x=>x.l===n);
let C=null, curL=1;

/* ---------- Häppchen: Kartenpakete & drei Lernstufen ---------- */
const PAKETE=[];
Object.keys(PK_RAW).forEach(l=>{l=+l;
  PK_RAW[l].forEach(([name,ids],i)=>PAKETE.push({id:"P"+l+"-"+(i+1),l,n:i+1,name,cards:ids.split(" ").map(x=>"K"+l+"-"+x).filter(id=>CARDS.some(c=>c.id===id))}));
  const inPk=new Set(PAKETE.filter(p=>p.l===l).flatMap(p=>p.cards)), rest=CARDS.filter(c=>c.l===l&&!inPk.has(c.id)).map(c=>c.id);
  if(rest.length)PAKETE.push({id:"P"+l+"-x",l,n:PAKETE.filter(p=>p.l===l).length+1,name:"Weitere Begriffe",cards:rest});
});
const KFETT={};KERN.forEach(k=>{if(k.cid)KFETT[k.cid]={f:k.fett||[],eigen:k.eigen||"",bsp:k.bsp||""}});
const NEW_PER_DAY=10;
const today=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const fsOf=id=>S.fs[id]||{g:0,r:0};
const fsSet=(id,o)=>{const x=S.fs[id]||(S.fs[id]={g:0,r:0});if(o.g!=null)x.g=Math.max(x.g||0,o.g);if(o.r!=null)x.r=o.r;return x};
const cardDone=id=>{const x=S.fs[id],f=S.fc[id];return !!((x&&x.r>=2)||(f&&(f.b||0)>=2))};
const isNewCard=id=>!(S.fs[id]&&S.fs[id].g)&&!(S.fc[id]&&S.fc[id].s);
const pkStat=p=>{const done=p.cards.filter(cardDone).length;return {n:p.cards.length,done,full:!!S.pk[p.id]||done===p.cards.length}};
const pkOpen=p=>{if(p.n===1)return true;const prev=PAKETE.find(q=>q.l===p.l&&q.n===p.n-1);return !prev||pkStat(prev).full};
const nextPk=l=>PAKETE.find(p=>p.l===l&&pkOpen(p)&&!pkStat(p).full)||null;
const nextPkAny=()=>{for(const x of LEKTIONEN){const p=nextPk(x.l);if(p)return p}return null};
const newToday=()=>S.nd&&S.nd.day===today()?S.nd.n:0;
const cardFett=id=>(KFETT[id]&&KFETT[id].f.length?KFETT[id].f:FETT2[id])||[];
const defHtml=c=>boldMuster({musterantwort:c.d,fett:cardFett(c.id)});
// Merksatz: gekürzte Definition, **…** wird fett. Ohne Merksatz bleibt es beim Skript-Wortlaut.
const merkHtml=c=>c.m?esc(c.m).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"):defHtml(c);
const wortlaut=c=>c.m?`<details class="wortlaut"><summary>Skript-Wortlaut zeigen</summary><p>${defHtml(c)}</p></details>`:"";
function maskTerm(h,t){
  const vs=[t,t.replace(/\s*\(.*?\)/g,"")].concat(t.split("/")).map(v=>v.trim()).filter(v=>v.length>3).sort((a,b)=>b.length-a.length);
  vs.forEach(v=>{h=h.split(esc(v)).join("___")});return h;
}

/* ---------- Formeln als Bruch ---------- */
const nb=t=>String(t).replace(/\(in %\)/g,"(in&nbsp;%)");
const fr=a=>`<span class="frac"><span class="nu">${nb(a[0])}</span><span class="de">${nb(a[1])}</span></span>`;
function fml(name,parts){
  let h="",pre="";
  parts.forEach(x=>{
    if(x==="−"){pre=`<span class="eq">=</span><span class="mi">−</span>`;return}
    if(typeof x==="string"&&x[0]==="§"){h+=`<span class="fv note">${x.slice(1)}</span>`;return}
    h+=`<span class="fu">${pre||`<span class="eq">=</span>`}${Array.isArray(x)?fr(x):`<span class="fv">${x}</span>`}</span>`;pre="";
  });
  return `<div class="fml"><div class="fnm">${name}</div><div class="frow">${h}</div></div>`;
}
/* ---------- Mehr Kontext zu Antworten ---------- */
const mtxHtml=m=>`<div class="mtx"><table><thead><tr>${m.kopf.map(k=>`<th>${esc(k)}</th>`).join("")}</tr></thead><tbody>${m.zeilen.map(r=>`<tr>${r.map((c,j)=>j?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join("")}</tr>`).join("")}</tbody></table><p class="small muted" style="margin-top:4px">${esc(m.cap)}</p></div>`;
function graphFor(q){const g=GMAP[q.id];if(!g)return null;return g.startsWith("m:")?{m:g.slice(2)}:{s:g}}
const nz=x=>x.toLowerCase().replace(/\(.*?\)/g,"").replace(/[^a-zäöüß0-9]+/g," ").trim();
const GENERIC=new Set(["Boden","Arbeit","Kapital","Markt","Güter","Spiel","Nutzen","Auszahlung","Monopol","Patent","Modell","Allokation","Kartell"]);
function termsFor(q){
  const fr=" "+nz(q.frage)+" ", all=" "+nz(q.frage+" "+(q.optionen?q.optionen[q.richtig]:"")+" "+(q.erklaerung||"")+" "+(q.stichworte||[]).join(" "))+" ";
  const inTxt=(t,k)=>t.includes(" "+k+" ")||t.includes(" "+k);
  let hits=CARDS.filter(c=>{
    const k=nz(c.t.split("/")[0]);if(k.length<4)return false;
    const g=GENERIC.has(c.t);
    if(g)return c.l===q.lektion&&inTxt(fr,k);          // allgemeine Wörter nur, wenn die Frage selbst danach fragt
    if(c.l!==q.lektion)return inTxt(fr,k);               // Begriffe anderer Lektionen nur, wenn sie in der Frage stehen
    return inTxt(all,k);
  });
  hits.sort((a,b)=>(inTxt(fr,nz(b.t))?1:0)-(inTxt(fr,nz(a.t))?1:0)||nz(b.t).length-nz(a.t).length);
  const out=[];hits.forEach(c=>{if(!out.some(o=>nz(o.t).includes(nz(c.t))))out.push(c)});
  let res=out.slice(0,3);
  GROUPS.forEach(g=>{
    const m=res.filter(c=>g.includes(c.t));
    const trigger=m.some(c=>c.t===g[0])||m.length>=2||(g.length===2&&m.length===1&&inTxt(fr,nz(m[0].t)));
    if(trigger){const add=g.map(t=>CARDS.find(c=>c.t===t)).filter(Boolean);res=res.filter(c=>!g.includes(c.t)).concat(add)}
  });
  return res.slice(0,6);
}
function sectionFor(q,terms){
  const e=EINFACH.find(x=>x.l===q.lektion);if(!e)return null;
  const find=p=>e.teile.find(t=>t.t.startsWith(p));
  if(SECID[q.id])return find(SECID[q.id])||null;
  const key=nz(q.thema+" "+q.frage);
  const ord=terms.slice().sort((a,b)=>(key.includes(nz(b.t))?1:0)-(key.includes(nz(a.t))?1:0));
  const c=SECMAP[q.thema];
  if(c){const cs=c.map(find).filter(Boolean);
    for(const t of ord){const s=cs.find(s=>s.b.some(b=>b[0]==="d"&&b[1]===t.t));if(s)return s}
    return cs[0]||null}
  for(const t of ord){const sec=e.teile.find(s=>s.b.some(b=>b[0]==="d"&&b[1]===t.t));if(sec)return sec}
  return null;
}
function figHtml(k){const s=SVGS[k]||"";const m=s.match(/aria-label="([^"]*)"/);return `<figure class="fig">${s}${m?`<figcaption>${m[1]}</figcaption>`:""}</figure>`}
function kernFig(q){if(!q.g)return "";return q.g.startsWith("m:")?mtxHtml(MTX[q.g.slice(2)]):figHtml(q.g)}
function kernLearn(q,withDef){
  let h="";
  if(withDef)h+=`<div class="dbox"><span class="dk">Definition laut Skript · zum Einprägen</span><p class="dd">${boldMuster(q)}</p></div>`;
  h+=`<div class="kl"><span class="eyebrow">Einfach erklärt</span><p>${esc(q.erkl)}</p></div>`;
  if(q.bsp)h+=`<div class="kl"><span class="eyebrow">Beispiel aus dem Skript</span><p>${esc(q.bsp)}</p></div>`;
  if(q.eigen)h+=`<div class="alltag"><span class="eyebrow">Eigenes Beispiel (nicht aus dem Skript)</span><p>${esc(q.eigen)}</p></div>`;
  return h+kernFig(q);
}
function kernCtx(q){return `<details class="more" style="margin-top:14px"><summary>Erklärung, Beispiel${q.g?" und Grafik":""} nochmal ansehen</summary>${kernLearn(q,false)}</details>`}
function kernList(ls){
  return ls.map(l=>{const ks=KERN.filter(k=>k.lektion===l);
    return `<div class="kblk"><b>L${l} · ${esc(LES(l).titel)}</b><div class="kchips">${ks.map(k=>{const x=S.st[k.id];const c=!x||!x.s?"n":(x.b||0)>=3?"s":!x.b?"f":"l";return `<span class="kc ${c}">${esc(k.begriff.replace(/ \(.*\)$/,""))}</span>`}).join("")}</div></div>`}).join("");
}
function boldMuster(q){
  let t=esc(q.musterantwort);
  const ph=(q.fett||[]).map(esc).sort((a,b)=>b.length-a.length);
  const taken=[];
  for(const p of ph){let i=-1,from=0;
    while((i=t.indexOf(p,from))>=0){const j=i+p.length;if(!taken.some(([a,b])=>i<b&&j>a)){taken.push([i,j]);break}from=i+1}}
  taken.sort((a,b)=>b[0]-a[0]);
  for(const [i,j] of taken)t=t.slice(0,i)+"<b>"+t.slice(i,j)+"</b>"+t.slice(j);
  return t.replace(/\n/g,"<br><br>");
}
function ctxBlock(q){
  const g=graphFor(q), terms=termsFor(q), sec=sectionFor(q,terms);
  if(!g&&!terms.length&&!sec)return "";
  let h=`<div class="ctx"><span class="eyebrow">Mehr Kontext</span>`;
  if(g)h+=g.s?figHtml(g.s):mtxHtml(MTX[g.m]);
  if(terms.length)h+=terms.map(c=>`<div class="dbox"><span class="dk">Definition laut Skript${c.l!==q.lektion?" (Lektion "+c.l+")":""}</span>${c.f?fml(esc(c.t),[c.f]):""}<p class="dd">${c.f?"":`<b>${esc(c.t)}:</b> `}${esc(c.d)}</p></div>`).join("");
  if(sec){
    const body=sec.b.filter(b=>b[0]==="x").map(b=>`<p>${b[1]}</p>`).join("");
    h+=`<div class="kurz"><b>Kurz gesagt:</b> ${esc(sec.kurz)}</div>`;
    if(body)h+=`<details class="more"><summary>Ausführlich erklärt: „${esc(sec.t)}“ (Lektion ${q.lektion})</summary><div class="kb">${body}</div></details>`;
  }
  return h+`</div>`;
}
