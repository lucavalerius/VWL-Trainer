/* Statistik: Fehlerquoten, Gewichtung, Wiederholungsplan */
/* ---------- Statistik ---------- */
function topicStats(qs){
  const m={};
  qs.forEach(q=>{
    const k=tkey(q), x=S.st[q.id], t=m[k]||(m[k]={l:q.lektion,u:umfangVon(q),t:q.thema,n:0,seen:0,s:0,w:0,mastered:0});
    t.n++;
    if(x&&x.s>0){t.seen++;t.s+=x.s;t.w+=x.w;if(x.b>=4)t.mastered++}
  });
  return m;
}
function qWeight(q,ts,now){
  const t=ts[tkey(q)], err=(t.w+1)/(t.s+2), base=.35+1.65*err, x=S.st[q.id];
  let f;
  if(!x||!x.s)f=1.4;else if(!x.l)f=2.6;else f=(x.d<=now)?1:.18;
  const w=x?Math.min(x.w,4):0;
  let r=base*f*(1+.25*w);
  if(q.typ!=="mc")r*=.7;
  return r;
}
function record(q,ok){
  const x=S.st[q.id]||(S.st[q.id]={s:0,w:0,b:0,d:0,l:1});
  x.s++;S.answered++;
  if(ok){x.b=Math.min(x.b+1,5);x.d=Date.now()+IV[x.b]*DAY;x.l=1}
  else{x.w++;x.b=0;x.d=0;x.l=0}
  save();
}

/* ---------- Daten & Sicherung ---------- */

function cardStats(cs){
  const now=Date.now();let seen=0,due=0,sure=0;
  cs.forEach(c=>{const x=S.fc[c.id];if(x&&x.s){seen++;if(x.d<=now)due++;if(x.b>=3)sure++}});
  return {n:cs.length,seen,due,sure,neu:cs.length-seen};
}
function qStats(qs){
  let s=0,w=0,seen=0;qs.forEach(q=>{const x=S.st[q.id];if(x&&x.s){seen++;s+=x.s;w+=x.w}});
  return {n:qs.length,seen,s,w,rate:s?(s-w)/s:null};
}

const isStar=q=>!!(S.star[q.id]&&S.star[q.id].on);
function toggleStar(q){S.star[q.id]={on:isStar(q)?0:1,t:Date.now()};save();render()}
const starBtn=q=>`<button class="starb${isStar(q)?" on":""}" data-a="star" aria-pressed="${isStar(q)}" title="Als besonders wichtig markieren (Taste S)">${isStar(q)?"★ Markiert":"☆ Markieren"}</button>`;
function mastery(qs){
  const r={n:qs.length,neu:0,falsch:0,lern:0,sitzt:0};
  qs.forEach(q=>{const x=S.st[q.id];if(!x||!x.s)r.neu++;else if((x.b||0)>=3)r.sitzt++;else if(!x.b)r.falsch++;else r.lern++});
  return r;
}
