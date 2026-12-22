/* Darstellung, Klicks und Tastatur */
/* ---------- Rendering & Events ---------- */
function render(){
  let h;
  if(view==="train")h=trainView();
  else if(view==="exam")h=examView();
  else if(view==="settings")h=settingsView();
  else if(view==="cards")h=cardsView();
  else if(view==="lesson")h=lessonView();
  else if(view==="cardshome")h=cardsHomeView();
  else if(view==="examhome")h=examHomeView();
  else if(view==="simplehome")h=simpleHomeView();
  else if(view==="simple")h=simpleView();
  else if(view==="weg")h=wegView();
  else if(view==="rechnen")h=rechnenView();
  else h=homeView();
  if(view==="train"&&T&&!T.end)h=h.replace('<div class="card',zielBanner()+'<div class="card');
  $("#app").innerHTML=h;
  // Leiste unten: aktiven Bereich markieren; beim Lernen selbst ausblenden (Fokus)
  const tab={home:"home",settings:"home",cardshome:"cards",lesson:"cards",cards:"cards",examhome:"exam",train:"exam",exam:"exam",simplehome:"simple",simple:"simple",weg:"home",rechnen:"exam"}[view]||"home";
  document.querySelectorAll(".tab").forEach(t=>{if(t.dataset.tab===tab)t.setAttribute("aria-current","page");else t.removeAttribute("aria-current")});
  document.body.classList.toggle("fokus",view==="cards"||view==="train"||view==="exam"||view==="rechnen");
}
function leave(v){
  if(view==="train"&&T){commitOpen()}
  saveExamOpen();
  view=v;T=null;E=null;C=null;if(v!=="rechnen")R=null;notice="";render();window.scrollTo(0,0);
}
document.addEventListener("click",ev=>{
  const b=ev.target.closest("[data-a]");if(!b||b.tagName==="TEXTAREA"||b.disabled)return;
  const a=b.dataset.a, i=+b.dataset.i;
  switch(a){
    case"go":case"home":leave(a==="home"?"home":b.dataset.v);break;
    case"settings":leave("settings");break;
    case"install":if(installEvent){installEvent.prompt();installEvent.userChoice.finally(()=>{installEvent=null;render()})}break;
    case"installweg":try{localStorage.setItem("vwl-install-ausgeblendet","1")}catch(e){}render();break;
    case"scope":{const key=b.dataset.k,l=+b.dataset.l,arr=S[key],k=arr.indexOf(l);if(k>=0){if(arr.length>1)arr.splice(k,1)}else arr.push(l);notice="";save();render();break}
    case"scopeall":S[b.dataset.k]=(b.dataset.k==="scope"?ALLER_UMFANG:ALLE_LEKTIONEN).slice();notice="";save();render();break;
    case"lesson":case"simple":curL=+b.dataset.l;view="simple";render();window.scrollTo(0,0);break;
    case"weg":curL=+b.dataset.l;leave("weg");break;
    case"wtop":startTopKarten(+b.dataset.l);break;
    case"wtrain":startWegTraining(+b.dataset.l,b.dataset.w);break;
    case"rechnen":startRechnen(b.dataset.v||(view==="weg"?"weg":"examhome"));window.scrollTo(0,0);break;
    case"rnext":R.a=neueRechnung();R.ein="";R.fertig=false;R.ok=null;render();{const f=$("#rein");if(f)f.focus()}break;
    case"rzeigen":R.ein="";R.fertig=true;R.ok=false;R.n++;{const re=S.re||(S.re={}),z=re[R.a.typ]||(re[R.a.typ]={n:0,ok:0});z.n++;save()}render();break;
    case"weiter":weiter();break;
    case"ugelesen":wgOf(+b.dataset.l).u=true;save();weiter();break;
    case"vskip":wgOf(+b.dataset.l).v=true;save();weiter();break;
    case"vgelesen":S.rd[+b.dataset.l]=true;save();weiter();break;
    case"read":S.rd[curL]=!S.rd[curL];save();render();break;
    case"jump":ev.preventDefault();{const el=document.getElementById("s"+b.dataset.i);if(el)el.scrollIntoView({behavior:"smooth",block:"start"})}break;
    case"cards":startCards(b.dataset.m,+b.dataset.l);window.scrollTo(0,0);break;
    case"flip":if(C&&C.pk){const s=C.steps[C.i];if(s&&s.k==="free"){C.flip=!C.flip;render()}}else if(C&&C.i<C.deck.length){C.flip=!C.flip;render()}break;
    case"pk":startPacket(b.dataset.p);break;
    case"pnext":pkNext();break;
    case"ppick":pkPick(i);break;
    case"pknow":pkRate(+b.dataset.k);break;
    case"know":rateCard(+b.dataset.k);break;
    case"train":startTraining(b.dataset.m);window.scrollTo(0,0);break;
    case"opt":answerMC(i);break;
    case"star":if(view==="train"&&T)toggleStar(T.cur);else if(view==="exam"&&E)toggleStar(E.qs[E.idx].q);break;
    case"check":checkOpen(false);break;
    case"kdef":T.phase="ask";render();window.scrollTo(0,0);{const t=$("#own");if(t)t.focus()}break;
    case"klearn":{const t=$("#own");T.own=t?t.value:"";T.phase="learn";render();break}
    case"skip":checkOpen(true);break;
    case"tov":T.ov=b.dataset.ov==="1";render();break;
    case"next":commitOpen();nextQ();render();window.scrollTo(0,0);break;
    case"end":commitOpen();if(T.done>0){T.end=true;render();window.scrollTo(0,0)}else leave(T.from||"examhome");break;
    case"wnochmal":startWegTraining(T.spec.l,T.spec.art);break;
    case"exam":saveExamOpen();startExam();window.scrollTo(0,0);break;
    case"eopt":E.qs[E.idx].a=i;render();break;
    case"goto":E.idx=i;E.confirm=false;render();break;
    case"eprev":E.idx=Math.max(0,E.idx-1);E.confirm=false;render();break;
    case"enext":E.idx=Math.min(E.qs.length-1,E.idx+1);render();window.scrollTo(0,0);break;
    case"esubmit":E.confirm=true;render();break;
    case"ecancel":E.confirm=false;render();break;
    case"efinish":finishExam();break;
    case"eov":{const x=E.qs.filter(y=>y.q.typ!=="mc")[+b.dataset.q];x.ov=b.dataset.ov==="1";render();break}
    case"copy":{const t=$("#exp");t.select();
      (navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).then(()=>say("m1","Kopiert.")).catch(()=>{try{document.execCommand("copy");say("m1","Kopiert.")}catch(e){say("m1","Bitte Text markieren und manuell kopieren.",1)}});break}
    case"import":{try{S=normalize(JSON.parse($("#imp").value));S.t=Date.now();flush();render();say("m2","Lernstand geladen.")}catch(e){say("m2","Das ist kein gültiger Sicherungstext.",1)}break}
    case"addq":{
      try{const arr=JSON.parse($("#cq").value);if(!Array.isArray(arr))throw 0;
        const ids=new Set(allQ().map(q=>q.id));let n=0;
        arr.forEach(q=>{if(!q.typ)q.typ="mc";if(q.lektion==null)q.lektion=0;if(q.afb==null)q.afb=1;if(validQ(q)&&!ids.has(q.id)){S.custom.push(q);ids.add(q.id);n++}});
        save();render();say("m3",n+" von "+arr.length+" Fragen hinzugefügt."+(n<arr.length?" Die übrigen sind ungültig oder haben eine doppelte id.":""),n<arr.length&&!n);
      }catch(e){say("m3","Das ist keine gültige JSON-Liste.",1)}break}
    case"rmq":S.custom=[];S.scope=S.scope.filter(l=>l>0);if(!S.scope.length)S.scope=ALLER_UMFANG.slice();save();render();break;
    case"reset1":$("#rs").innerHTML=`<span class="small">Wirklich alles löschen?</span><button class="btn sm primary" data-a="reset2">Ja, zurücksetzen</button><button class="btn sm" data-a="settings">Nein</button>`;break;
    case"reset2":S.st={};S.fc={};S.fs={};S.pk={};S.nd=null;S.answered=0;S.t=Date.now();flush();leave("home");break;
  }
});
document.addEventListener("submit",ev=>{if(ev.target.dataset.f==="rechnen"){ev.preventDefault();pruefeRechnung()}});
document.addEventListener("input",ev=>{if(ev.target.dataset&&ev.target.dataset.a==="etext")E.qs[E.idx].a=ev.target.value});
addEventListener("keydown",ev=>{
  if(/TEXTAREA|INPUT/.test((ev.target||{}).tagName))return;
  if(view==="cards"&&C&&C.pk){
    const s=C.steps[C.i];if(!s)return;
    if(ev.target&&ev.target.tagName==="BUTTON"&&(ev.key==="Enter"||ev.key===" "))return;
    if(s.k==="view"&&(ev.key==="Enter"||ev.key===" ")){ev.preventDefault();pkNext()}
    else if(s.k==="rec"){if(C.pick==null&&"1234".includes(ev.key)&&+ev.key<=s.opts.length)pkPick(+ev.key-1);else if(C.pick!=null&&(ev.key==="Enter"||ev.key===" ")){ev.preventDefault();pkNext()}}
    else if(s.k==="free"){if(ev.key===" "||(ev.key==="Enter"&&!C.flip)){ev.preventDefault();C.flip=!C.flip;render()}else if(C.flip&&(ev.key==="1"||ev.key==="2"))pkRate(ev.key==="2"?1:0)}
    return;
  }
  if(view==="cards"&&C&&C.i<C.deck.length){
    if(ev.key===" "||(ev.key==="Enter"&&!C.flip)){ev.preventDefault();C.flip=!C.flip;render();return}
    if(C.flip&&(ev.key==="1"||ev.key==="2")){rateCard(ev.key==="2"?1:0);return}
  }
  if(view==="train"&&T&&!T.end){
    if(T.cur.typ==="mc"&&(ev.key==="s"||ev.key==="S")){toggleStar(T.cur);return}
    if(T.cur.typ==="mc"&&T.phase==="ask"&&"1234".includes(ev.key)&&+ev.key<=T.opts.length)answerMC(+ev.key-1);
    else if(ev.key==="Enter"&&(T.phase==="fb"||T.phase==="graded")&&ev.target.tagName!=="BUTTON"){commitOpen();nextQ();render();window.scrollTo(0,0)}
  }
});
initStore();
render();

/* Offline-Fähigkeit: der Service Worker speichert alle Dateien auf dem Gerät */
if("serviceWorker" in navigator&&location.protocol!=="file:"){
  addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})});
}
