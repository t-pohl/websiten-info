/* Python-Folie (art "python"): die Code-Spalte einer ProgVenture-Aufgabe (codeventure/aufgabe.html) als Tafelbild-Folie –
 * Datei-Reiter main.py, "Text | Blöcke", Editor, Ausführen, Ausgabe | Variablen. Ohne Aufgabe, Palette und "Code laden".
 * Mit welt: "turtle" links die Bühne des Buchs (Turtle, Gitter, Spur), sonst nur die Code-Spalte. Unter der Bühne die
 * Abspiel-Knöpfe des Buchs (Anfang, Schritt zurück, Abspielen/Anhalten, Schritt weiter, Ende, Tempo 🐢–🐇), gesteuert vom
 * Abspieler aus oop-game-core.js wie in cv-aufgabe.js (ladeTest, zeichne, schleife), Symbole aus abspiel-symbole.js.
 * Markup, Texte und Ablauf wie im Buch (cv-aufgabe.js: ausfuehren, zeichne, zeichneTurtle, zeigeEditorWahl).
 * Liegt in der Bibliothek "python" (tafelbild baut sie aus dem Buch, siehe SKILL.md "Python-Folien"), laeuft ueber
 * TafelEigen wie eine eigene Folie namens "python". Bis 16.12.2026 war das die eigene Folie "pyeditor" im Stundenordner
 * 10hf/Physical_Computing/2026-12-15/Tafelbild (Python_Editor/folie.js).
 *
 * konfig.daten (von tafelbild aus der .tafel.json, Standardwerte schon eingesetzt):
 *   {code, welt: "turtle" | fehlt (Konsole), palette: {funktionen, bausteine}, modul, bloecke, modus: "text"|"block",
 *    stil: "natuerlich"|"python", hoehe, start: [x, y, winkel], eingaben, lauf, loesung}
 *   hoehe = Hoehe des Editors in Buch-Pixeln, die die Folie fuellt (kleiner = alles groesser).
 *   eingaben, lauf (von der Engine in CPython gerechnet) und loesung braucht nur der Test (python.test.js).
 * input() wie im Buch (cv-aufgabe.js: starte, zeigeEingabe, eingabeAbschicken, zeigeInteraktiv): Das Programm laeuft bis
 * zur Frage, die Eingabezeile unter der Ausgabe wartet auf die Antwort, dann laeuft es mit allen Antworten neu (die Engine
 * wiederholt, abgespielt wird nur, was neu ist). Eingetippte Werte sind in der Ausgabe gelb markiert. */
(function () {
  'use strict';
  const MEDIA_DATEN = window.TAFEL_PYTHON_MEDIA;   // aus python_lib.js (Bibliothek)
  const Kern = window.PythonEditorCore;
  const T = window.CvTurtleCore;          // Buch: cv-turtle-core.js (SVG der Zeichnung, Ansicht)
  const G = window.CvGrafik;              // Buch: cv-mock-grafik.js (Turtle-Figur, Spurfarbe)
  const { Abspieler } = window.OopGameCore; // Buch: oop-game-core.js (Abspielzustand mit Schritten und Tempo)
  const TEMPI = [0.25, 0.5, 1, 2, 4, 8];   // cv-aufgabe.js
  const MAC = /Mac|iPhone|iPad/.test(navigator.platform || '');
  const BASIS_MS = 500;              // oop-game-core.js: ein Frame mit dauer 1 dauert 500 ms bei Tempo 1
  const MAX_ABSPIELEN_MS = 8000;     // lange Ausgaben (Endlosschleife) laufen schneller durch
  const MAX_EINGABEN = 50;           // cv-aufgabe.js: mehr Antworten -> Schleife laeuft vermutlich endlos
  const BIB = 'python';              // Name der Bibliothek (tafelbild.py, python_bibliothek)

  // ---------------------------------------------------------------- Python: ein Worker fuer alle Folien
  // Dateien kommen aus der Bibliothek "python": eingebettet (lokale Datei) oder aus bibliothek/ der Site.
  let lauf = null;
  let status = ['laedt', ''];
  const hoerer = new Set();
  const melde = (art, text) => { status = [art, text]; hoerer.forEach(f => f(art, text)); };
  function python() {
    if (!lauf) {
      const B = window.TafelBibliothek;
      const holen = d => B.datei(BIB, d);
      lauf = Promise.all([B.text(BIB, 'worker.js'), holen('pyodide.asm.js.gz'), holen('pyodide.asm.wasm.gz'),
        holen('python_stdlib.zip.gz'), holen('pyodide_lock.json.gz'), holen('engine.zip')])
        .then(([worker, asm, wasm, stdlib, lock, engine]) => {
          const url = URL.createObjectURL(new Blob([worker], { type: 'text/javascript' }));
          return new window.CvPython.PythonLauf({ worker: url, pyodide: { asm, wasm, stdlib, lock, engine }, engine: null }, melde);
        });
      lauf.catch(e => melde('kaputt', e.message));
    }
    return lauf;
  }

  let buehnen = 0;   // jede Buehne braucht eine eigene Gitter-id: url(#…) nimmt sonst das Muster einer versteckten Folie
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Blockly-Bilder (Muelleimer, Zoom, Pfeile) liegen eingebettet vor: Verweise auf #pyed-media/... ersetzen
  const MEDIA = '#pyed-media/';
  function bilderErsetzen(wurzel) {
    const pruefe = el => {
      for (const attr of ['href', 'xlink:href']) {
        const wert = el.getAttribute && el.getAttribute(attr);
        if (wert && wert.startsWith(MEDIA) && MEDIA_DATEN[wert.slice(MEDIA.length)]) {
          el.setAttribute(attr, MEDIA_DATEN[wert.slice(MEDIA.length)]);
        }
      }
    };
    new MutationObserver(liste => {
      for (const m of liste) {
        if (m.type === 'attributes') pruefe(m.target);
        else m.addedNodes.forEach(n => { if (n.nodeType === 1) { pruefe(n); n.querySelectorAll('image, img').forEach(pruefe); } });
      }
    }).observe(wurzel, { subtree: true, childList: true, attributes: true, attributeFilter: ['href', 'xlink:href'] });
  }

  window.TafelEigen.registrieren('python', (block, konfig) => {
    const d = konfig.daten || {};
    const start = (d.code || '').replace(/\n?$/, '\n');
    const ED = { modus: d.modus === 'block' ? 'block' : 'text', stil: d.stil || 'natuerlich', blockfaehig: d.bloecke !== false };
    const WELT = d.welt === 'turtle' ? 'turtle' : 'konsole';
    const START = d.start || [0, 0, 0];
    let vollePalette = false;
    block.classList.add('block-pyed');
    block.insertAdjacentHTML('beforeend', `
<div class="pyed${WELT === 'turtle' ? ' pyed-mit-welt' : ''}">
 <div class="ov-level cv-level">
  <div class="ov-arbeitsbereich">${WELT === 'turtle' ? `
   <section class="ov-spalte-aufgabe pyed-weltspalte">
    <div class="ov-welt"><div class="cv-buehne" aria-label="Welt"></div></div>
    <div class="ov-steuerung">
      <button type="button" data-ab="anfang" data-symbol="anfang" aria-label="Zum Anfang">⏮</button>
      <button type="button" data-ab="zurueck" data-symbol="zurueck" aria-label="Einen Schritt zurück">|⏴</button>
      <button type="button" data-ab="play" data-symbol="play" class="ov-play" aria-label="Abspielen">▶</button>
      <button type="button" data-ab="schritt" data-symbol="schritt" aria-label="Einen Schritt weiter">⏵|</button>
      <button type="button" data-ab="ende" data-symbol="ende" aria-label="Zum Ende">⏭</button>
      <label class="ov-tempo">
        <span aria-hidden="true">🐢</span>
        <input type="range" class="pyed-tempo" min="0" max="5" step="1" value="2" aria-label="Tempo">
        <span aria-hidden="true">🐇</span>
        <span class="cv-tempo-anzeige">1×</span>
      </label>
      <span class="ov-schritt-info"></span>
    </div>
   </section>` : ''}
   <section class="ov-spalte-code">
    <div class="ov-code-kopf">
      <div class="ov-datei-tabs" role="tablist">
        <button type="button" role="tab" class="ist-aktiv" aria-selected="true">main.py</button>
      </div>
      <span class="cv-zeilen"></span>
      <span class="cv-editor-wahl"></span>
    </div>
    <section class="python-editor ov-editor" data-python-editor="manual">
      <div class="python-code-shell">
        <pre class="python-code-input" contenteditable="true" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off"
             role="textbox" aria-label="Python-Code" aria-multiline="true" data-initial-code="${esc(JSON.stringify(start))}"></pre>
      </div>
    </section>
    <div class="cv-blockbereich" hidden><div class="cv-blockeditor" aria-label="Programm aus Blöcken"></div></div>
    <div class="ov-code-fuss">
      <button type="button" class="ov-ausfuehren">▶ Ausführen</button>
      <span class="ov-tastenhinweis">${MAC ? '⌘' : 'Strg'} + Enter</span>
      <span class="ov-python-status">Python wird geladen …</span>
    </div>
    <section class="ov-shell" aria-label="Ausgabe des Programms">
      <div class="ov-shell-reiter" role="tablist">
        <button type="button" role="tab" data-shell-reiter="ausgabe" class="ist-aktiv" aria-selected="true">Ausgabe</button>
        <button type="button" role="tab" data-shell-reiter="variablen" aria-selected="false">Variablen</button>
      </div>
      <div class="ov-shell-inhalt" data-shell="ausgabe">
        <pre class="ov-konsole">Noch keine Ausgabe.</pre>
        <div class="cv-eingabezeile" style="display: none">
          <label><span class="cv-eingabe-frage"></span> ↳</label>
          <input class="cv-eingabe" type="text" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="Deine Eingabe für input()">
          <button type="button" class="ov-tastatur-knopf cv-eingabe-ok">⏎ Enter</button>
        </div>
        <div class="ov-codefehler" role="alert" hidden></div>
      </div>
      <div class="ov-shell-inhalt pyed-variablen" data-shell="variablen" hidden>
        <div class="cv-variablen"><p class="ov-inspektor-leer">Noch keine Variablen.</p></div>
      </div>
    </section>
   </section>
  </div>
 </div>
</div>`);
    const $ = s => block.querySelector(s);
    window.AbspielSymbole.einsetzen(block);   // Buch: abspiel-symbole.js (SVG statt ⏮ ⏸ ⏭, auf dem iPad sonst Emojis)
    const pyed = $('.pyed');
    const bereich = $('.ov-arbeitsbereich');
    const editorElement = $('.ov-editor');
    const blockBereich = $('.cv-blockbereich');
    const blockElement = $('.cv-blockeditor');
    const knopf = $('.ov-ausfuehren');
    const konsole = $('.ov-konsole');
    const textEditor = window.PythonEditor.setup(editorElement);
    let blockEditor = null;
    let massstab = 1;
    const imBlockmodus = () => ED.modus === 'block';
    const editor = {
      getCode: () => (imBlockmodus() ? blockEditor.getCode() : textEditor.getCode()),
      markLine: z => (imBlockmodus() ? blockEditor.markLine(z) : textEditor.markLine(z)),
      markRunLine: z => (imBlockmodus() ? blockEditor.markRunLine(z) : textEditor.markRunLine(z)),
    };
    bilderErsetzen(blockBereich);

    // ---------------------------------------------------------------- Turtle (wie zeichneTurtle in cv-aufgabe.js, ohne Zielbild/Shop)
    const buehne = $('.cv-buehne');
    const gitterId = `cv-gitter-${++buehnen}`;
    const mische = (a, b, f) => a + (b - a) * f;
    const startFrames = () => [{ art: 'start', dauer: 0, zeile: null, turtle: { x: START[0], y: START[1], h: START[2], stift: true, sichtbar: true },
      strecken: 0, punkte: 0, flaechen: 0, ausgabe: '' }];
    // Ausschnitt des Buchs (T.ansicht) auf das Seitenverhaeltnis der Buehne erweitern: das Gitter fuellt sie genau
    function ausschnitt(punkte) {
      const [x, y, w, h] = T.ansicht(punkte).split(' ').map(Number);
      const verh = buehne.clientWidth && buehne.clientHeight ? buehne.clientWidth / buehne.clientHeight : w / h;
      const [w2, h2] = w / h < verh ? [h * verh, h] : [w, w / verh];
      return [x - (w2 - w) / 2, y - (h2 - h) / 2, w2, h2];
    }
    let gezeichnet = null;
    function zeichneTurtle(frames, idx, fort, ergebnis) {
      if (!buehne) return;
      gezeichnet = [frames, idx, fort, ergebnis];
      const jetzt = frames[idx];
      const vorher = frames[Math.max(0, idx - 1)];
      const f = idx === 0 ? 1 : fort;
      const tt = f >= 1 ? jetzt.turtle : {
        x: mische(vorher.turtle.x, jetzt.turtle.x, f), y: mische(vorher.turtle.y, jetzt.turtle.y, f), h: mische(vorher.turtle.h, jetzt.turtle.h, f),
      };
      const zeichnung = { strecken: (ergebnis && ergebnis.strecken) || [], punkte: (ergebnis && ergebnis.punkte) || [], flaechen: (ergebnis && ergebnis.flaechen) || [] };
      const bis = f >= 1 ? jetzt : vorher;
      let linien = T.svgInhalt(zeichnung, { strecken: bis.strecken, punkte: bis.punkte || 0, flaechen: bis.flaechen || 0 }, k => G.spurFarbe(null, k));
      if (f < 1 && jetzt.art === 'bewegen' && jetzt.zeichnet && jetzt.strecken === vorher.strecken + 1) {
        const neu = zeichnung.strecken[vorher.strecken] || {};
        linien += `<line x1="${vorher.turtle.x}" y1="${-vorher.turtle.y}" x2="${tt.x}" y2="${-tt.y}" style="stroke:${neu.farbe || G.spurFarbe(null, vorher.strecken)}${neu.breite ? `;stroke-width:${Math.max(2.5, neu.breite)}` : ''}"/>`;
      }
      const punkte = T.allePunkte(zeichnung).concat(frames.map(fr => [fr.turtle.x, fr.turtle.y]));
      const [ax, ay, aw, ah] = ausschnitt(punkte);
      buehne.innerHTML = `<svg class="cv-welt-svg" viewBox="${ax} ${ay} ${aw} ${ah}" preserveAspectRatio="xMidYMid meet">
      <defs><pattern id="${gitterId}" width="25" height="25" patternUnits="userSpaceOnUse">
        <path d="M25 0 H0 V25" fill="none" stroke="#e3e8d3" stroke-width="1"/></pattern></defs>
      <rect x="${ax}" y="${ay}" width="${aw}" height="${ah}" fill="url(#${gitterId})"/>
      <g class="cv-spur">${linien}</g>
      ${jetzt.turtle.sichtbar === false ? '' : `<g transform="translate(${tt.x} ${-tt.y}) rotate(${-tt.h})" opacity="${jetzt.turtle.stift ? 1 : 0.55}">${G.turtleGruppe()}</g>`}
    </svg>`;
    }
    zeichneTurtle(startFrames(), 0, 1, null);
    if (buehne) new ResizeObserver(() => { if (gezeichnet) zeichneTurtle(...gezeichnet); }).observe(buehne);

    // ---------------------------------------------------------------- Status von Python (wie cv-aufgabe.js)
    const statusEl = $('.ov-python-status');
    const zeigeStatus = (art, text) => {
      statusEl.textContent = { laedt: 'Python wird geladen …', bereit: 'Python bereit', kaputt: `Python konnte nicht geladen werden: ${text || ''}` }[art];
      statusEl.classList.toggle('ist-fehler', art === 'kaputt');
    };
    hoerer.add(zeigeStatus);
    python();
    zeigeStatus(...status);

    // ---------------------------------------------------------------- Groesse: Buch-Pixel -> Folie
    // Platz = was Titel und Banner (texte) im Block uebrig lassen: .pyed fuellt ihn (flex: 1)
    function skaliere() {
      const h = pyed.clientHeight;
      const w = pyed.clientWidth;
      if (!h || !w) return;
      massstab = Math.max(0.6, Math.min(h / (d.hoehe || 480), w / (WELT === 'turtle' ? 1000 : 640)));
      pyed.style.setProperty('--pp', `${massstab}px`);
      pyed.style.setProperty('--pr', `${15 * massstab}px`);
      if (blockEditor && imBlockmodus()) { blockEditor.groesse(); blockSkala(); }
    }
    function blockSkala() {
      if (blockEditor && blockEditor.ws) blockEditor.ws.setScale(0.8 * massstab);
    }
    new ResizeObserver(skaliere).observe(pyed);
    skaliere();

    // ---------------------------------------------------------------- Ausfuehren und Abspielen
    let laeuft = false;
    let spielt = 0;                     // laufende Abspiel-Vorgaenge (fuer den Test)
    let abspielNr = 0;
    let zeile = null;

    function zeigeCodefehler(z, text) {
      const box = $('.ov-codefehler');
      box.hidden = !text;
      box.innerHTML = '';
      if (!text) { editor.markLine(null); return; }
      zeigeShell('ausgabe');            // Meldung steht unter der Ausgabe: nicht hinter dem Reiter Variablen verstecken
      const kopf = document.createElement('strong');
      kopf.textContent = z ? (imBlockmodus() ? 'Im markierten Block: ' : `Zeile ${z}: `) : '';
      box.append(kopf, document.createTextNode(text));
      editor.markLine(z || null);
    }

    function laufZeile(z) {
      if (z === zeile) return;
      zeile = z;
      editor.markRunLine(z);
    }

    function anhalten() {
      abspielNr += 1;
      if (WELT === 'turtle') { ab.pause(); nachAbspielen = null; zeigeKnoepfe(); }
      laufZeile(null);
    }

    // ---------------------------------------------------------------- Turtle: Abspieler und Knoepfe des Buchs
    // Wie cv-aufgabe.js: ein Abspieler je Lauf, eine Animationsschleife ruft tick(ms), zeichne() zeigt den Moment.
    let ab = new Abspieler(startFrames(), TEMPI[2]);
    let abErgebnis = null;              // Ergebnis der Engine zum Abspieler (Zeichnung, eingabe_orte)
    let nachAbspielen = null;           // Fehler/Eingabezeile erst zeigen, wenn das Abspielen am Ende ist
    let schleifeAn = false;
    const tempoFeld = $('.pyed-tempo');
    const tempo = () => (tempoFeld ? TEMPI[Number(tempoFeld.value)] : 1);
    function zeigeKnoepfe() {
      if (WELT !== 'turtle') return;
      const play = $('[data-ab="play"]');
      play.classList.toggle('ist-laeuft', ab.laeuft);   // Symbol Play/Pause: abspiel-symbole.js, ventures.css
      play.setAttribute('aria-label', ab.laeuft ? 'Anhalten' : 'Abspielen');
      $('.ov-schritt-info').textContent = ab.frames.length > 1 ? `Schritt ${ab.index}/${ab.frames.length - 1}` : '';
    }
    function zeichne() {
      const frame = ab.aktuellerFrame();
      zeichneTurtle(ab.frames, ab.index, ab.fortschritt, abErgebnis);
      if (frame.ausgabe) zeigeAusgabe(frame.ausgabe, (abErgebnis && abErgebnis.eingabe_orte) || []);
      else konsole.textContent = abErgebnis ? '(keine Ausgabe)' : 'Noch keine Ausgabe.';
      $('.ov-shell-inhalt').scrollTop = 1e9;
      zeigeVariablen(frame, ab.frames[Math.max(0, ab.index - 1)]);
      laufZeile(ab.fertig ? null : frame.zeile || null);
      zeigeKnoepfe();
      if (ab.fertig && nachAbspielen) { const f = nachAbspielen; nachAbspielen = null; f(); }
    }
    function schleife() {
      if (schleifeAn) return;
      schleifeAn = true;
      let letzte = null;
      const tick = zeit => {
        if (!ab.laeuft) { schleifeAn = false; zeichne(); return; }
        ab.tick(letzte === null ? 0 : zeit - letzte);
        letzte = zeit;
        zeichne();
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    /** Kein gueltiger Lauf (Syntaxfehler, Platzhalter offen): zurueck zur Vorschau wie ladeTest im Buch, ▶ startet neu. */
    function ohneErgebnis() {
      if (WELT !== 'turtle') return;
      ab = new Abspieler(startFrames(), tempo());
      abErgebnis = null;
      nachAbspielen = null;
      zeichne();
    }
    function spieleAb(frames, ergebnis, start, danach) {
      ab = new Abspieler(frames, tempo());
      abErgebnis = ergebnis;
      nachAbspielen = danach;
      if (start > 0) ab.index = start;  // nach einer input()-Antwort: nur abspielen, was neu ist
      if (ab.fertig) { zeichne(); return; }
      ab.start();
      zeichne();
      schleife();
    }
    if (WELT === 'turtle') {
      const AKTION = { anfang: () => ab.zuruecksetzen(), zurueck: () => ab.schrittZurueck(), schritt: () => ab.schritt(),
        ende: () => ab.zumEnde(), play: () => (ab.laeuft ? ab.pause() : ab.start()) };
      $('.ov-steuerung').addEventListener('click', e => {
        const k = e.target.closest('[data-ab]');
        if (!k || laeuft) return;
        // Noch kein Lauf (oder der letzte brach mit einem Fehler ab): ▶ startet das Programm wie "Ausführen"
        // (wie im Buch, cv-aufgabe.js und oop-game.js seit Commit 7f404110)
        if (k.dataset.ab === 'play' && !abErgebnis) { ausfuehren(); return; }
        AKTION[k.dataset.ab]();
        zeichne();
        if (ab.laeuft) schleife();
      });
      tempoFeld.addEventListener('input', () => {
        ab.tempo = tempo();
        $('.cv-tempo-anzeige').textContent = `${String(ab.tempo).replace('.', ',')}×`;
      });
    }

    const warte = ms => new Promise(r => setTimeout(r, ms));
    // Turtle: Bewegung eines Frames fliessend zeichnen (wie der Abspieler des Buchs mit "fortschritt")
    function bewege(frames, i, ergebnis, ms, nr) {
      if (ms <= 0 || i === 0) { zeichneTurtle(frames, i, 1, ergebnis); return Promise.resolve(); }
      return new Promise(fertig => {
        const t0 = performance.now();
        const tick = jetzt => {
          if (nr !== abspielNr) { fertig(); return; }
          const f = Math.min(1, (jetzt - t0) / ms);
          zeichneTurtle(frames, i, f, ergebnis);
          if (f < 1) requestAnimationFrame(tick); else fertig();
        };
        requestAnimationFrame(tick);
      });
    }

    // Ausgabe wie im Buch (cv-aufgabe.js, Konsole): eingetippte Werte gelb markiert
    function zeigeAusgabe(text, orte) {
      const zeilen = text.split('\n');
      if (!orte || !orte.length) { konsole.textContent = text; return; }
      konsole.innerHTML = zeilen.map((z, i) => {
        const ort = orte.find(o => o[0] === i && o[1] + o[2] <= z.length);
        if (!ort) return esc(z);
        const [, von, laenge] = ort;
        return `${esc(z.slice(0, von))}<span class="cv-eingabe-wert" title="Eingabe über die Tastatur">${esc(z.slice(von, von + laenge))}</span>${esc(z.slice(von + laenge))}`;
      }).join('\n');
    }

    // Reiter unter dem Editor: Ausgabe | Variablen (wie oop-game.js zeigeShell). Im Buch stehen die Variablen
    // links unter "Verfügbare Funktionen"; das Tafelbild hat dafür keinen Platz, darum ein Reiter neben der Ausgabe.
    function zeigeShell(name) {
      block.querySelectorAll('[data-shell-reiter]').forEach(r => {
        const an = r.dataset.shellReiter === name;
        r.classList.toggle('ist-aktiv', an);
        r.setAttribute('aria-selected', an ? 'true' : 'false');
      });
      block.querySelectorAll('[data-shell]').forEach(b => { b.hidden = b.dataset.shell !== name; });
    }
    block.querySelectorAll('[data-shell-reiter]').forEach(r => r.addEventListener('click', () => zeigeShell(r.dataset.shellReiter)));

    // Variablen wie im Buch (cv-aufgabe.js: pyWert, zeigeVariablen): globale, dann je laufendem Funktionsaufruf die
    // lokalen; was sich seit dem Schritt davor geaendert hat, ist gelb.
    function pyWert(v) {
      if (Array.isArray(v)) return '[' + v.map(pyWert).join(', ') + ']';
      if (typeof v === 'string') return `'${v}'`;
      if (v === true) return 'True';
      if (v === false) return 'False';
      return String(v);
    }
    function zeigeVariablen(frame, davor) {
      const ziel = $('.cv-variablen');
      const global = (frame && frame.variablen) || {};
      const lokal = (frame && frame.lokal) || [];
      const leer = !Object.keys(global).length && !lokal.some(a => Object.keys(a.variablen).length);
      if (leer) { ziel.innerHTML = '<p class="ov-inspektor-leer">Noch keine Variablen.</p>'; return; }
      const davorLokal = (davor && davor.lokal) || [];
      const liste = (werte, vorher) => `<div class="cv-liste">${werte.map((w, i) => {
        const neu = !Array.isArray(vorher) || pyWert(vorher[i]) !== pyWert(w);
        return `<span class="cv-liste-zelle ${neu ? 'ist-neu' : ''}"><small>${i}</small>${esc(pyWert(w))}</span>`;
      }).join('') || '<span class="cv-liste-leer">leere Liste</span>'}</div>`;
      const zeilen = (werte, alt) => Object.keys(werte).map(n => {
        const v = werte[n];
        const wert = pyWert(v);
        const inhalt = Array.isArray(v) ? liste(v, alt[n]) : esc(wert);
        return `<tr class="${pyWert(alt[n]) !== wert ? 'ist-neu' : ''}"><th>${esc(n)}</th><td>${inhalt}</td></tr>`;
      }).join('');
      const kopf = text => `<tr class="cv-variablen-bereich"><th colspan="2">${text}</th></tr>`;
      let html = (lokal.length && Object.keys(global).length ? kopf('Hauptprogramm') : '')
        + zeilen(global, (davor && davor.variablen) || {});
      lokal.forEach((aufruf, k) => {
        const vorher = davorLokal[k] && davorLokal[k].funktion === aufruf.funktion ? davorLokal[k].variablen : {};
        html += kopf(`in <code>${esc(aufruf.funktion)}(…)</code>`) + zeilen(aufruf.variablen, vorher);
      });
      ziel.innerHTML = '<table class="cv-variablen-tabelle">' + html + '</table>';
    }

    async function abspielen(frames, ergebnis, ab = 0) {
      spielt += 1;
      try { return await abspielenNr(frames, ergebnis, ++abspielNr, ab); } finally { spielt -= 1; }
    }
    async function abspielenNr(frames, ergebnis, nr, ab) {
      const gesamt = frames.slice(ab).reduce((s, f) => s + BASIS_MS * (f.dauer || 0), 0);
      const tempo = Math.max(1, gesamt / MAX_ABSPIELEN_MS);
      const orte = (ergebnis && ergebnis.eingabe_orte) || [];
      for (let i = ab; i < frames.length; i += 1) {
        const f = frames[i];
        if (nr !== abspielNr) return false;
        if (f.ausgabe) zeigeAusgabe(f.ausgabe, orte); else konsole.textContent = '(keine Ausgabe)';
        zeigeVariablen(f, frames[Math.max(0, i - 1)]);
        laufZeile(f.zeile || null);
        const ms = (BASIS_MS * (f.dauer || 0)) / tempo;
        if (WELT === 'turtle' && f.turtle) await bewege(frames, i, ergebnis, ms, nr);
        else if (ms > 0) await warte(ms);
        $('.ov-shell-inhalt').scrollTop = 1e9;
      }
      if (nr !== abspielNr) return false;
      laufZeile(null);
      return true;
    }

    // ---------------------------------------------------------------- input(): Eingabezeile wie im Buch
    let iv = null;                      // interaktiver Lauf: {eingaben, ab, seed}
    const eingabeZeile = $('.cv-eingabezeile');
    const eingabeFeld = $('.cv-eingabe');
    const nutztInput = code => /\binput\s*\(/.test(code);
    function zeigeEingabe(frage) {
      eingabeZeile.style.display = frage === null ? 'none' : '';
      if (frage === null) return;
      zeigeShell('ausgabe');
      $('.cv-eingabe-frage').textContent = frage.trim() ? frage.trim() : 'input()';
      eingabeFeld.value = '';
      eingabeFeld.focus({ preventScroll: true });
      $('.ov-shell-inhalt').scrollTop = 1e9;
    }
    function eingabeAbschicken() {
      if (!iv || laeuft) return;
      if (iv.eingaben.length >= MAX_EINGABEN) {
        zeigeEingabe(null);
        iv = null;
        zeigeCodefehler(null, `Zu viele Eingaben. Nach ${MAX_EINGABEN} Antworten ist Schluss – läuft eine Schleife endlos?`);
        return;
      }
      iv.eingaben.push(eingabeFeld.value);
      zeigeEingabe(null);
      lauf();
    }
    eingabeFeld.addEventListener('keydown', e => {
      e.stopPropagation();              // Ziffern, Pfeile, F, S, L gehoeren dem Feld, nicht der Folie
      if (e.key === 'Enter') { e.preventDefault(); eingabeAbschicken(); }
    });
    $('.cv-eingabe-ok').addEventListener('click', eingabeAbschicken);

    /** ▶ Ausfuehren: Programme mit input() laufen interaktiv (wie die Spielwiesen des Buchs). */
    function ausfuehren() {
      if (laeuft) return;
      zeigeEingabe(null);
      iv = nutztInput(editor.getCode()) ? { eingaben: [], ab: 0, seed: Math.floor(Math.random() * 1e9) } : null;
      return lauf();
    }

    async function lauf() {
      if (laeuft) return;
      anhalten();
      const roh = editor.getCode();
      zeigeCodefehler(null, '');
      const offen = Kern.offenePlatzhalter(roh);
      if (offen.length) { ohneErgebnis(); zeigeCodefehler(offen[0].zeile, Kern.meldungOffen(offen)); return; }
      const code = Kern.fuelleOptionale(roh);
      laeuft = true;
      knopf.disabled = true;
      let erg;
      try {
        const basis = WELT === 'turtle' ? { start: START } : {};
        erg = await (await python()).fuehreAus(code, [iv ? { ...basis, eingaben: iv.eingaben, interaktiv: true, seed: iv.seed } : basis], {}, true);
      } catch (e) {
        iv = null;
        ohneErgebnis();
        konsole.textContent = 'Noch keine Ausgabe.';
        zeigeCodefehler(null, `Python konnte das Programm nicht ausführen. ${e.message}`);
        return;
      } finally {
        laeuft = false;
        knopf.disabled = false;
      }
      if (erg.fehler) {                          // Syntaxfehler: nichts lief
        iv = null;
        ohneErgebnis();
        konsole.textContent = 'Noch keine Ausgabe.';
        zeigeCodefehler(erg.fehler.zeile, erg.fehler.text);
        return;
      }
      const test = erg.tests[0] || { frames: [], ausgabe: '' };
      const frames = test.frames.length ? test.frames : [{ ausgabe: test.ausgabe }];
      // Nach einer Antwort nur abspielen, was neu ist (die Engine hat das Programm von vorn wiederholt)
      const abFrame = iv ? Math.min(iv.ab, frames.length - 1) : 0;
      const wartet = iv && !test.fehler && test.wartet !== undefined && test.wartet !== null;
      if (iv) iv.ab = frames.length - 1;
      if (!wartet) iv = null;
      if (WELT === 'turtle') {
        spieleAb(frames, test, abFrame, () => {
          if (test.fehler) zeigeCodefehler(test.fehler.zeile, test.fehler.text);
          if (wartet) zeigeEingabe(test.wartet);
        });
        return;
      }
      const fertig = await abspielen(frames, test, abFrame);
      if (fertig && test.fehler) zeigeCodefehler(test.fehler.zeile, test.fehler.text);
      if (fertig && wartet) zeigeEingabe(test.wartet);
    }

    knopf.addEventListener('click', ausfuehren);
    // Tasten im Editor gehoeren dem Editor: Ziffern, Pfeile, F, S, L wechseln sonst Folie oder Werkzeug
    pyed.addEventListener('keydown', e => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); e.stopPropagation(); ausfuehren(); return; }
      if (e.target.isContentEditable || e.target.matches('input')) e.stopPropagation();   // auch der Tempo-Regler
    });
    editorElement.addEventListener('beforeinput', () => { anhalten(); zeigeCodefehler(null, ''); zeigeEingabe(null); iv = null; });

    // ---------------------------------------------------------------- Text | Bloecke (wie cv-aufgabe.js)
    function blockOptionen() {
      return { welt: WELT, stil: ED.stil, namen: {}, sprache: 'en', bilder: {}, alleBilder: [],
        palette: d.palette || { funktionen: ['print'], bausteine: ['for'] }, modul: d.modul || 10, media: MEDIA, hilfe: {},
        beiAenderung: () => blockSkala() };
    }

    function zeigeEditor() {
      const blockmodus = imBlockmodus();
      editorElement.hidden = blockmodus;
      blockBereich.hidden = !blockmodus;
      bereich.classList.toggle('ist-blockmodus', blockmodus);
      if (blockmodus && !blockEditor) blockEditor = window.CvBlockeditor.setup(blockElement, blockOptionen());
      if (blockmodus) { blockEditor.groesse(); blockSkala(); }
      zeigeEditorWahl();
    }

    function zeigeEditorWahl() {
      let html = '';
      if (ED.blockfaehig) {
        html += `<span class="cv-umschalter" role="group" aria-label="Programmieren mit">
        <button type="button" data-editor="text" class="${imBlockmodus() ? '' : 'ist-aktiv'}" aria-pressed="${!imBlockmodus()}">Text</button>
        <button type="button" data-editor="block" class="${imBlockmodus() ? 'ist-aktiv' : ''}" aria-pressed="${imBlockmodus()}">Blöcke</button></span>`;
      }
      if (imBlockmodus()) {
        html += `<span class="cv-umschalter" role="group" aria-label="Beschriftung der Blöcke">
        <button type="button" data-blockstil="natuerlich" class="${ED.stil === 'python' ? '' : 'ist-aktiv'}" title="Blöcke in Worten beschriften">Klartext</button>
        <button type="button" data-blockstil="python" class="${ED.stil === 'python' ? 'ist-aktiv' : ''}" title="Blöcke wie in Python beschriften">Python</button></span>`;
        html += `<button type="button" class="cv-alle-bloecke${vollePalette ? ' ist-aktiv' : ''}" data-volle-palette aria-pressed="${vollePalette}">
          ${vollePalette ? '◂ Blöcke der Aufgabe' : 'Alle Blöcke ▸'}</button>`;
      }
      $('.cv-editor-wahl').innerHTML = html;
    }

    function wechsleEditor(neu) {
      if (neu === ED.modus) return;
      anhalten();
      const code = editor.getCode();
      zeigeCodefehler(null, '');
      if (neu === 'block') {
        ED.modus = 'block';
        zeigeEditor();
        const fehler = blockEditor.setCode(code);
        if (fehler) {
          ED.modus = 'text';
          zeigeEditor();
          zeigeCodefehler(fehler.zeile || null, `Das geht so nicht als Blöcke. ${fehler.fehler}`);
          return;
        }
        blockSkala();
      } else {
        const lose = blockEditor.lose();
        if (lose && !window.confirm(`${lose === 1 ? 'Ein Block hängt' : `${lose} Blöcke hängen`} nicht am Programm und ${lose === 1 ? 'fällt' : 'fallen'} beim Wechsel weg. Trotzdem zum Text wechseln?`)) return;
        ED.modus = 'text';
        textEditor.setCode(code);
        zeigeEditor();
      }
    }

    $('.cv-editor-wahl').addEventListener('click', e => {
      const wahl = e.target.closest('[data-editor]');
      if (wahl) { wechsleEditor(wahl.dataset.editor); return; }
      const stil = e.target.closest('[data-blockstil]');
      if (stil && stil.dataset.blockstil !== ED.stil) {
        ED.stil = stil.dataset.blockstil;
        blockEditor.setze({ stil: ED.stil });
        zeigeEditorWahl();
        return;
      }
      if (e.target.closest('[data-volle-palette]')) {
        vollePalette = !vollePalette;
        blockEditor.setze({ voll: vollePalette });
        zeigeEditorWahl();
      }
    });

    zeigeEditor();
    if (imBlockmodus()) {
      const fehler = blockEditor.setCode(start);
      if (fehler) { ED.modus = 'text'; textEditor.setCode(start); zeigeEditor(); }
    }
    // Fuer Tests und die Konsole: Zugriff auf die Folie
    block.pyed = { editor, textEditor, get blockEditor() { return blockEditor; }, ausfuehren, wechsleEditor,
      get wartetAufEingabe() { return eingabeZeile.style.display !== 'none'; }, eingabe: text => { eingabeFeld.value = text; eingabeAbschicken(); },
      get modus() { return ED.modus; }, get massstab() { return massstab; }, get spielt() { return spielt > 0 || laeuft || (WELT === 'turtle' && ab.laeuft); },
      get abspieler() { return ab; } };
  });
}());
