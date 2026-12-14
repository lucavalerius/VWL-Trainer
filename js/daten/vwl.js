/* Sammelstelle für die Lektionsdateien.
   Jede Datei lektion-N.js ruft VWL.lektion({...}) auf. Eine neue Lektion braucht also nur
   eine neue Datei lektion-8.js und einen <script>-Eintrag in index.html (und in sw.js). */
const VWL = {
  lektionen: [],
  lektion(daten) { this.lektionen.push(daten); }
};
