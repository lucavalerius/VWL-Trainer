/* Bewertung offener Antworten per Schlagwort-Abgleich */
/* ---------- Bewertung offener Antworten ---------- */
const STOP=new Set("der die das und oder ein eine einer eines einem einen ist sind wird werden mit von zu zur zum den dem des im in auf aus bei fuer nur nicht auch als wie was sich man bzw etc sein sollte kann beispiel".split(" "));
const nrm=s=>String(s).toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/₂/g,"2");
const toks=s=>nrm(s).split(/[^a-z0-9]+/).filter(w=>w.length>=3&&!STOP.has(w));
const stem=w=>w.length>6?w.slice(0,6):w;
const maxPts=q=>q.punkte||({1:2,2:4,3:6})[q.afb]||4;
const AFB={1:"AFB I · Wiedergeben",2:"AFB II · Anwenden",3:"AFB III · Beurteilen"};
function localGrade(q,text){
  const ans=toks(text), aset=new Set(ans.map(stem)), joined=" "+ans.join(" ")+" ";
  const hit=w=>aset.has(stem(w))||(w.length>=6&&joined.includes(w.slice(0,5)));
  let sum=0;
  const items=q.stichworte.map(k=>{
    const main=k.replace(/\(.*?\)/g," "), ex=(k.match(/\((.*?)\)/)||[0,""])[1];
    const alts=[main].concat(main.split("/")).concat(ex?[ex]:[]).map(toks).filter(a=>a.length);
    let best=0;alts.forEach(a=>{const r=a.filter(hit).length/a.length;if(r>best)best=r});
    const status=best>=.75?"genau":best>=.34?"sinngemaess":"fehlt";
    sum+=status==="genau"?1:status==="sinngemaess"?.7:0;
    return {status,hinweis:status==="sinngemaess"?"Fachbegriff: „"+k+"“":""};
  });
  return {items,naehe:Math.round(sum/q.stichworte.length*100),fazit:"",besser:"",auto:"lokal"};
}
/* Vergleicht die Antwort mit den erwarteten Schlagwörtern (inkl. Wortstämmen und Alternativen).
   Gibt null zurück, wenn nichts geschrieben wurde. */
function grade(q,text){
  if(!text||!text.trim())return null;
  return localGrade(q,text);
}
const openOk=(g,ov)=>ov!=null?ov:!!(g&&g.naehe>=60);
const ptsOf=(q,g)=>g?Math.round(g.naehe/100*maxPts(q)*2)/2:0;
function gradeBlock(q,own,g,ov,attr){
  const ok=openOk(g,ov), mx=maxPts(q);
  let h="";
  h+=own&&own.trim()?`<div class="yours"><span class="eyebrow">Deine Antwort</span><p>${esc(own)}</p></div>`:`<p class="small muted">Keine Antwort geschrieben.</p>`;
  if(g){
    const col=g.naehe>=80?"var(--good)":g.naehe>=60?"var(--accent)":g.naehe>=35?"var(--warn)":"var(--bad)";
    h+=`<div class="score ${ok?"ok":"no"}"><div class="sc-top"><div><span class="eyebrow">Nähe zur Idealantwort</span><div class="sc-n" style="color:${col}">${g.naehe} %</div></div>
      <div class="sc-pts"><b>≈ ${String(ptsOf(q,g)).replace(".",",")}</b> von ${mx} Punkten</div></div>
      <div class="meter"><i style="width:${g.naehe}%;background:${col}"></i><span class="mark" style="left:60%"></span></div>
      <p class="sc-v"><b>${ok?"Zählt als gelöst.":"Zählt noch nicht als gelöst."}</b> ${ov!=null?"(von dir angepasst)":"Ab 60&nbsp;% gilt die Frage als gelöst."}</p>
      ${g.fazit?`<p>${esc(g.fazit)}</p>`:""}</div>`;
  }
  h+=`<h3 style="margin-top:16px">Schlagwörter</h3><div class="kws">`+q.stichworte.map((s,i)=>{
    const x=g?g.items[i]:null, st=x?x.status:"";
    const tag=x?`<span class="tag ${st==="genau"?"g":st==="sinngemaess"?"s":"f"}">${st==="genau"?"genannt":st==="sinngemaess"?"umschrieben":"fehlt"}</span>`:"";
    return `<div class="kw ${st}">${tag}<span class="grow"><span class="kwt">${esc(s)}</span>${x&&x.hinweis?`<span class="hint">${esc(x.hinweis)}</span>`:""}</span></div>`;
  }).join("")+`</div>`;
  if(g&&g.besser)h+=`<span class="eyebrow" style="display:block;margin-top:16px">So wäre deine Antwort klausurreif</span><div class="muster better">${esc(g.besser)}</div>`;
  h+=`<span class="eyebrow" style="display:block;margin-top:16px">${q.typ==="kern"?"Definition laut Skript (gleicher Wortlaut wie auf der Karteikarte)":q.typ==="ee"?"Musterantwort (Skript-Wortlaut, aus deinem Lernblatt)":"Idealantwort aus dem Skript"}</span><div class="muster">${boldMuster(q)}</div>`+(q.typ==="kern"?kernCtx(q):ctxBlock(q));
  if(g&&attr)h+=`<p class="small muted" style="margin-top:12px">Automatisch per Schlagwort-Abgleich bewertet. Siehst du es anders? <button class="lnk" ${attr} data-ov="${ok?0:1}">${ok?"Doch nicht als gelöst werten":"Doch als gelöst werten"}</button></p>`;
  return h;
}
