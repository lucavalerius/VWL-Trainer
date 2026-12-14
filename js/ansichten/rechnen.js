/* Rechenübung Elastizitäten: immer neue Zahlen, die Formel in alle Richtungen.
   Vier Aufgabenarten, gemischt:
   eps   = Elastizität aus Preis- und Mengenänderung ausrechnen
   dp    = nötige Preisänderung für eine gewünschte Mengenänderung
   preis = neuer Preis in Euro
   dq    = Mengenänderung aus Elastizität und Preisänderung, mit Vergleich zu einem Ziel */
let R=null;

// Eigene Beispiele (nicht aus Skript oder Klausur). art: n = Nachfrage, a = Angebot
const RK=[
  {art:"n",gut:"Zigaretten",stk:"Eine Schachtel Zigaretten",einh:"Schachtel",p:[7,8,9],wer:"Der Staat",ziel:"den Konsum"},
  {art:"n",gut:"Strom",stk:"Eine Kilowattstunde Strom",einh:"Kilowattstunde",p:[0.3,0.4,0.5],wer:"Die Regierung",ziel:"den Stromverbrauch"},
  {art:"n",gut:"Parken in der Innenstadt",stk:"Eine Stunde Parken",einh:"Stunde",p:[2,3,4],wer:"Die Stadt",ziel:"den Autoverkehr in der Innenstadt"},
  {art:"n",gut:"Softdrinks",stk:"Ein Liter Softdrink",einh:"Liter",p:[1.2,1.6,2],wer:"Das Gesundheitsministerium",ziel:"den Softdrink-Konsum"},
  {art:"n",gut:"Inlandsflüge",stk:"Ein Inlandsflug",einh:"Flug",p:[80,120,150],wer:"Die Regierung",ziel:"die Zahl der Inlandsflüge"},
  {art:"n",gut:"Diesel",stk:"Ein Liter Diesel",einh:"Liter",p:[1.5,1.7,1.8],wer:"Der Staat",ziel:"den Dieselverbrauch"},
  {art:"a",gut:"Mietwohnungen",einh:"Quadratmeter",p:[10,12,15],wer:"Die Stadt",ziel:"das Wohnungsangebot"},
  {art:"a",gut:"Weizen",einh:"Tonne",p:[200,250,300],wer:"Die Regierung",ziel:"die Weizenproduktion"},
  {art:"a",gut:"Pflegekräfte",einh:"Stunde",p:[20,25,30],wer:"Das Land",ziel:"das Angebot an Pflegestunden"},
  {art:"a",gut:"Bio-Äpfel",einh:"Kilogramm",p:[2,2.5,3],wer:"Der Handel",ziel:"das Angebot an Bio-Äpfeln"}
];
const R_EPS=[0.2,0.25,0.4,0.5,0.6,0.8,1.2,1.25,1.5,2,2.5];
const R_DP=[4,5,8,10,12,15,20,25,30,40,50];
const R_ARTEN={eps:"Elastizität ausrechnen",dp:"Nötige Preisänderung",preis:"Neuer Preis in Euro",dq:"Mengenänderung"};
const zahl=(x,d=2)=>(Math.round(x*10**d)/10**d).toLocaleString("de-DE",{maximumFractionDigits:d});
const euro=x=>x.toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2})+" €";
const pick=a=>a[Math.random()*a.length|0];
const glatt=x=>Math.abs(x*2-Math.round(x*2))<1e-9; // ganze Zahl oder ,5

function neueRechnung(){
  let typ=pick(Object.keys(R_ARTEN));
  if(R&&R.a&&typ===R.a.typ)typ=pick(Object.keys(R_ARTEN)); // nicht zu oft dieselbe Art
  const k=pick(RK.filter(x=>typ==="dq"?true:x.art==="n"||typ!=="preis"));
  let e,dp,dq;
  for(let i=0;i<200;i++){e=pick(R_EPS);dp=pick(R_DP);dq=e*dp;if(glatt(dq)&&dq>=1&&dq<=60)break}
  const nf=k.art==="n", name=nf?"Preiselastizität der Nachfrage":"Preiselastizität des Angebots";
  const eTxt=(nf?"−":"")+zahl(e); // Nachfrage: negatives Vorzeichen wie im Skript üblich
  const a={typ,k,e,dp,dq,nf,name,eTxt};
  const mehrWeniger=nf?"senken":"erhöhen", preisRicht="steigen";
  if(typ==="eps"){
    a.text=`Der Preis für ${k.gut} steigt um ${zahl(dp)} %. Daraufhin ${nf?"sinkt die nachgefragte":"steigt die angebotene"} Menge um ${zahl(dq)} %.`;
    a.frage=`Wie hoch ist die ${name} (Betrag)?`;a.soll=e;a.einh="";
  }else if(typ==="dp"){
    a.text=`Die ${name} für ${k.gut} beträgt ${eTxt}. ${k.wer} will ${k.ziel} um ${zahl(dq)} % ${mehrWeniger}.`;
    a.frage=`Um wie viel Prozent muss der Preis ${preisRicht}?`;a.soll=dp;a.einh="%";
  }else if(typ==="preis"){
    a.p0=pick(k.p);a.p1=Math.round(a.p0*(1+dp/100)*100)/100;
    a.text=`${k.stk} kostet ${euro(a.p0)}. Die ${name} beträgt ${eTxt}. ${k.wer} will ${k.ziel} um ${zahl(dq)} % ${mehrWeniger}.`;
    a.frage=`Auf welchen Preis muss er steigen (in Euro)?`;a.soll=a.p1;a.einh="€";
  }else{
    a.zielQ=pick([dq/2,dq*1.5,dq*2].filter(glatt).concat([dq]).filter(x=>x>=1));
    a.text=`Die ${name} für ${k.gut} beträgt ${eTxt}. Der Preis steigt um ${zahl(dp)} %. ${k.wer} möchte ${k.ziel} um ${zahl(a.zielQ)} % ${mehrWeniger}.`;
    a.frage=`Um wie viel Prozent ändert sich die ${nf?"nachgefragte":"angebotene"} Menge (Betrag)? Reicht das?`;a.soll=dq;a.einh="%";
  }
  return a;
}
function startRechnen(from){
  R={a:neueRechnung(),ein:"",fertig:false,ok:null,n:0,richtig:0,from:from||R&&R.from||"examhome"};
  view="rechnen";render();
}
function leseZahl(t){
  const s=String(t).replace(/\s|€|%/g,"").replace(/[−–]/g,"-").replace(/\.(?=\d{3}\b)/g,"").replace(",",".");
  const x=parseFloat(s);return Number.isFinite(x)?Math.abs(x):null;
}
function pruefeRechnung(){
  const f=$("#rein");R.ein=f?f.value:"";
  const x=leseZahl(R.ein);
  if(x==null){R.hinweis="Gib eine Zahl ein, zum Beispiel 12,5.";render();const g=$("#rein");if(g)g.focus();return}
  const tol=R.a.typ==="preis"?0.011:R.a.typ==="eps"?0.006:0.06;
  R.ok=Math.abs(x-R.a.soll)<=tol;R.fertig=true;R.hinweis="";R.n++;if(R.ok)R.richtig++;
  const re=S.re||(S.re={}), z=re[R.a.typ]||(re[R.a.typ]={n:0,ok:0});z.n++;if(R.ok)z.ok++;save();
  render();
}
// Rechenweg so, wie er in der Klausur Punkte bringt: Formel, Einsetzen, Ergebnis, Antwortsatz
function rechenweg(a){
  const formel=`${a.name} = %-Änderung der Menge ÷ %-Änderung des Preises`;
  const s=[];
  if(a.typ==="eps"){
    s.push(["Formel",formel]);
    s.push(["Einsetzen",`${zahl(a.dq)} % ÷ ${zahl(a.dp)} % = <b>${zahl(a.e)}</b>${a.nf?` (mit Vorzeichen −${zahl(a.e)}, weil Menge und Preis sich gegenläufig ändern)`:""}`]);
    s.push(["Einordnen",a.e>1?`Betrag größer als 1: ${a.nf?"Die Nachfrage":"Das Angebot"} ist <b>elastisch</b>.`:a.e<1?`Betrag kleiner als 1: ${a.nf?"Die Nachfrage":"Das Angebot"} ist <b>unelastisch</b>.`:"Betrag genau 1."]);
  }else if(a.typ==="dq"){
    s.push(["Formel",formel]);
    s.push(["Umstellen","%-Änderung der Menge = Elastizität × %-Änderung des Preises"]);
    s.push(["Einsetzen",`${zahl(a.e)} × ${zahl(a.dp)} % = <b>${zahl(a.dq)} %</b>`]);
    const reicht=a.dq>=a.zielQ-1e-9, noetig=a.zielQ/a.e;
    s.push(["Antwortsatz",reicht?`Die Menge ${a.nf?"sinkt":"steigt"} um ${zahl(a.dq)} %. Das ${a.dq>a.zielQ+1e-9?"reicht und übertrifft":"reicht für"} das Ziel von ${zahl(a.zielQ)} %.`:`Die Menge ${a.nf?"sinkt":"steigt"} nur um ${zahl(a.dq)} %. Das reicht nicht für ${zahl(a.zielQ)} %. Nötig wäre ein Preisanstieg um ${zahl(a.zielQ)} % ÷ ${zahl(a.e)} = ${zahl(noetig)} %.`]);
  }else{
    s.push(["Formel",formel]);
    s.push(["Umstellen","%-Änderung des Preises = %-Änderung der Menge ÷ Elastizität"]);
    s.push(["Einsetzen",`${zahl(a.dq)} % ÷ ${zahl(a.e)} = <b>${zahl(a.dp)} %</b>`]);
    if(a.typ==="preis")s.push(["Neuer Preis",`${euro(a.p0)} × ${zahl(1+a.dp/100,4)} = <b>${euro(a.p1)}</b>`]);
    s.push(["Antwortsatz",`Der Preis muss um ${zahl(a.dp)} % steigen${a.typ==="preis"?`, also auf ${euro(a.p1)}`:""}.`]);
  }
  return s;
}
function rechnenView(){
  const a=R.a;
  const zur=R.from==="weg"?"Lernweg":R.from==="examhome"?"Prüfungstraining":"Start";
  let h=`<div class="top"><button class="btn ghost sm" data-a="go" data-v="${R.from}">‹ ${zur}</button><span class="ttl">Elastizitäten rechnen · ${R.richtig} von ${R.n} richtig</span></div>
  <section class="card rechnung"><span class="eyebrow">${R_ARTEN[a.typ]}</span><p class="aufg">${a.text}</p><p><b>${a.frage}</b></p>`;
  if(!R.fertig){
    h+=`<form class="rform" data-f="rechnen"><label for="rein" class="small muted">Deine Lösung${a.einh?` in ${a.einh==="€"?"Euro":"Prozent"}`:""}</label>
    <div class="rzeile"><input id="rein" inputmode="decimal" autocomplete="off" value="${esc(R.ein)}" placeholder="z. B. ${a.einh==="€"?"2,50":"12,5"}">${a.einh?`<span>${a.einh}</span>`:""}</div>
    ${R.hinweis?`<p class="small" style="color:var(--bad)">${esc(R.hinweis)}</p>`:""}
    <div class="row"><button class="btn primary" type="submit">Prüfen</button><button class="btn ghost" type="button" data-a="rzeigen">Lösung zeigen</button></div></form>
    <p class="small muted" style="margin-top:10px">Rechne auf einem Zettel mit. Rechne mit Beträgen, die Richtung steht im Text.</p>`;
  }else{
    h+=`<div class="rerg ${R.ok?"ok":"no"}">${R.ein.trim()?`<b>${R.ok?"Richtig.":"Nicht ganz."}</b> Deine Lösung: ${esc(R.ein)}${a.einh&&!/[%€]/.test(R.ein)?" "+a.einh:""}. `:""}Lösung: <b>${a.typ==="preis"?euro(a.soll):zahl(a.soll)+(a.einh?" "+a.einh:"")}</b></div>
    <h3 style="margin-top:14px">Rechenweg</h3><ol class="rweg">${rechenweg(a).map(([k,t])=>`<li><span>${k}</span><p>${t.replace(/%-Änderung/g,'<span class="nw">%-Änderung</span>')}</p></li>`).join("")}</ol>
    <p class="small muted">In der Klausur gibt es Punkte für jeden dieser Schritte. Schreib also immer Formel, eingesetzte Zahlen, Ergebnis und einen Antwortsatz hin.</p>
    <div class="row" style="margin-top:12px"><button class="btn primary" data-a="rnext">Nächste Aufgabe</button></div>`;
  }
  return h+`</section>`;
}
