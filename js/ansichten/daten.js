/* Daten & Sicherung */
function settingsView(){
  return `${topbar("","home","Start")}${kopf("Daten &amp; Sicherung","Dein Lernstand liegt auf diesem Gerät. Sichere ihn ab und zu als Text, zum Beispiel vor einem Handywechsel.")}
  <div class="card"><h2>Lernstand sichern</h2>
   <p class="small muted" style="margin:6px 0 10px">Kopiere diesen Text und bewahre ihn auf, zum Beispiel in einer Notiz. Damit kannst du deinen Stand auf einem anderen Gerät wiederherstellen. ${saveBadge()}</p>
   <textarea class="code" id="exp" readonly>${esc(JSON.stringify(S))}</textarea>
   <div class="row" style="margin-top:10px"><button class="btn sm" data-a="copy">Kopieren</button><span class="msg" id="m1"></span></div>
   <h3 style="margin-top:20px">Stand wiederherstellen</h3>
   <textarea class="code" id="imp" placeholder="Gesicherten Text hier einfügen"></textarea>
   <div class="row" style="margin-top:10px"><button class="btn sm" data-a="import">Laden</button><span class="msg" id="m2"></span></div></div>
  <div class="card"><h2>Eigene Fragen ergänzen</h2>
   <p class="small muted" style="margin:6px 0 10px">JSON-Liste im gleichen Format wie die mitgelieferten Fragen. Multiple Choice: <code>{"id":"x1","lektion":0,"thema":"…","typ":"mc","frage":"…","optionen":["A","B","C","D"],"richtig":0,"erklaerung":"…","afb":1}</code>. Offen: <code>typ:"offen"</code> mit <code>stichworte</code> und <code>musterantwort</code>. Aktuell ${S.custom.length} eigene Fragen.</p>
   <textarea class="code" id="cq" placeholder='[ { … }, { … } ]'></textarea>
   <div class="row" style="margin-top:10px"><button class="btn sm" data-a="addq">Hinzufügen</button><button class="btn sm ghost" data-a="rmq" ${S.custom.length?"":"disabled"}>Eigene Fragen löschen</button><span class="msg" id="m3"></span></div></div>
  <div class="card"><h2>Zurücksetzen</h2>
   <p class="small muted" style="margin:6px 0 10px">Löscht den gesamten Lernstand (Fehlerquoten, Wiederholungsplan).</p>
   <div class="row" id="rs"><button class="btn sm" data-a="reset1">Lernstand zurücksetzen</button></div></div>`;
}
function say(id,t,err){const e=document.getElementById(id);if(e){e.textContent=t;e.className="msg"+(err?" err":"")}}

