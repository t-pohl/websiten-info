/* python_lib.js – von tafelbild aus dem Interaktiven Lehrbuch zusammengesetzt, nicht von Hand aendern.
   Skripte des Buchs fuer die Python-Folie (art "python"). */
;
window.TAFEL_PYTHON_MEDIA = {"1x1.gif": "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAkAAAEALAAAAAABAAEAAAICTAEAOw==", "delete-icon.svg": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgLTk2MCA5NjAgOTYwIiB3aWR0aD0iMjQiIGZpbGw9IiMwNDFFNDkiPjxwYXRoIGQ9Ik0yODAtMTIwcS0zMyAwLTU2LjUtMjMuNVQyMDAtMjAwdi01MjBoLTQwdi04MGgyMDB2LTQwaDI0MHY0MGgyMDB2ODBoLTQwdjUyMHEwIDMzLTIzLjUgNTYuNVQ2ODAtMTIwSDI4MFptNDAwLTYwMEgyODB2NTIwaDQwMHYtNTIwWk0zNjAtMjgwaDgwdi0zNjBoLTgwdjM2MFptMTYwIDBoODB2LTM2MGgtODB2MzYwWk0yODAtNzIwdjUyMC01MjBaIi8+PC9zdmc+", "dropdown-arrow.svg": "data:image/svg+xml;base64,PHN2ZyBpZD0iTGF5ZXJfMSIgZGF0YS1uYW1lPSJMYXllciAxIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMi43MSIgaGVpZ2h0PSI4Ljc5IiB2aWV3Qm94PSIwIDAgMTIuNzEgOC43OSI+PHRpdGxlPmRyb3Bkb3duLWFycm93PC90aXRsZT48ZyBvcGFjaXR5PSIwLjEiPjxwYXRoIGQ9Ik0xMi43MSwyLjQ0QTIuNDEsMi40MSwwLDAsMSwxMiw0LjE2TDguMDgsOC4wOGEyLjQ1LDIuNDUsMCwwLDEtMy40NSwwTDAuNzIsNC4xNkEyLjQyLDIuNDIsMCwwLDEsMCwyLjQ0LDIuNDgsMi40OCwwLDAsMSwuNzEuNzFDMSwwLjQ3LDEuNDMsMCw2LjM2LDBTMTEuNzUsMC40NiwxMiwuNzFBMi40NCwyLjQ0LDAsMCwxLDEyLjcxLDIuNDRaIiBmaWxsPSIjMjMxZjIwIi8+PC9nPjxwYXRoIGQ9Ik02LjM2LDcuNzlhMS40MywxLjQzLDAsMCwxLTEtLjQyTDEuNDIsMy40NWExLjQ0LDEuNDQsMCwwLDEsMC0yYzAuNTYtLjU2LDkuMzEtMC41Niw5Ljg3LDBhMS40NCwxLjQ0LDAsMCwxLDAsMkw3LjM3LDcuMzdBMS40MywxLjQzLDAsMCwxLDYuMzYsNy43OVoiIGZpbGw9IiNmZmYiLz48L3N2Zz4=", "foldout-icon.svg": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgLTk2MCA5NjAgOTYwIiB3aWR0aD0iMjQiIGZpbGw9IiMwNDFFNDkiPjxwYXRoIGQ9Ik00ODAtMzYwIDI4MC01NjBoNDAwTDQ4MC0zNjBaIi8+PC9zdmc+", "pilcrow.png": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAA+CAYAAABQmvmRAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAAHYcAAB2HAY/l8WUAAAAYdEVYdFNvZnR3YXJlAHBhaW50Lm5ldCA0LjEuNv1OCegAAANjSURBVGhD7Zrdiw1hHMd3rXdrI6RtwwVWsrlAqZVw5aV150Jpb5Tc4Er5F4QQSV7CIhFJcoFEebmwKCU3UgiFC8r7+/p8z/M72mfOnHPmOGfGTJ1PfS525vd75ruzZ2eeec401KlTA/r6+pqwFTtwAS43u3AJLsS52I5jcIC1loXaFpyBK7DbNlcGjY04DTfhVfyAv81i5PfL7/gC7+NtvInX8BLewAf4HD/iL8yPq742i1EeihV0Nl5GDZQ0r3GkxSkNhUNwK/7A/8Ez7LQ4paFwMJ5T1z+gX1Afma+5n3y+YKkT8A17cSM2W5zSUKiPgc5sOfQReYj7cQ3Ox/E4FPULH8Mg+mfU/mZcpA0B7mCjRYkGDbOw1Fn4jAdxurWEwv4eFQeYZ7u1f6bb5NFru6ND00XXG8o9nGKlJaEu/sA0TMJiV4O72GKlZaE2kcDrXF8Bn7DdyiJBfSKBj7q+AnqsJDLqca0eNQ/8yPUVsNhKIkNPIoHfuz6PnzjaSiJDT7yBKdb1Mexi/8ZKKoK+2AMPx7DAj62kIuiLPbDucJotBXlpJRVBXyKf4Seuz0P392j39X7Qk0jgk67PQ3PTZVYSGXoSCbze9RWg+XDkpwZBfSKBJ2N+tt8f3a5XW1kkqI8/sKDpiustQFeQVRhp+kddYoE7sdj0Umf/OE7EksHZn1hgXd525dqLo7N9HnXGJ+BAa/8L25IJLGjU89yF3BDl0WXvFeoJeAfqyXot3sIg8QQWNOtWfSQ3TO2IL3AeBtGCxtPccNUTf2DBQMOwG69j2O07KskE7g+DjsOluBnPoB6dtIagRY+3mH/ED7ueJx84DA40CPVXGIFaGxuFJzBIOgKHwcEPuQweqQ58wGXwSHXgfS6DR6oD73UZPFIdeI/L4JHqwLtdBo9UB97pMnikOvB2l8Ej1YG3uQweqQ68xWXwSHVgzTWC1M9wzeDgmfsMZ+4qkbnrcObudJmbS2Rutpa5+XDmnjgy90wX+uW47db+OW6Th74aruzL8WrQwVCvvxxGvWoQRCtIWnvT6wVhq0laNT2FHTZkfHCQqXjaDlotGkOrn602fG1h4A0Ydkar5R122WFqAwOuzA0dH/p2dqwdrnoYrA01M9PSlBa5a+VZ1IsketulyQ5Xp45PQ8Mfso+5zQ0eDnMAAAAASUVORK5CYII=", "quote0.png": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAkCAQAAABY3hDnAAAABGdBTUEAALGPC/xhBQAAAAJiS0dEAP+Hj8y/AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAB3RJTUUH4gkXExow3xLKIAAAAiJJREFUSMe9ls1LlUEUxge5dCvqhn2YdeVCJEkaSosoLQ2tKBcihEQtQgkiKGoVLVwUBX1gi4K2EYhRGBRRCyGhFi0kCKGF0CJod+m/+LXwvjTn3Jkz46Zn/eNh3nPmed5xLiFaecZjWlyW2MA071ifBs/wB4DDWbb9/ARg3MZ284pCi2zO+LJCy7TFwQmkLpm2I/wW9KMwVmFW2dYZjpqWuYfWhRBYZUlhd9hijGBR0U/YEQL38kNg3+gxRtCuDrHCQBjc19hroWusW4PtAzaGwZo67ZC5sG18FfREDKyIadXpNW3LvBW2w3H0obA9mLi3V4TtqTg4IMATCduuRiJXdT4OVvjsgfcTtnIMr40FM+mBy7QnjE+KoXVa+13KDa9zbGLBo6ctdNQDf1FLGPeJbXTHwRaee+CHVJtyw6O/xMPu2MV3D72VrPKPYnEly9jP21jCuCpCf9VCD6mCnGOOeea5y/HmsdChYl/QM5xWTcEQcdU5K/936vu0Jr07bRoDvPHPTVtTW0t9ojXXGC5HZxxSkVsOiNyHtEI1OuOQunOmtqqjazgxXMxHz3n3eCFJXw9l30Kdc5RUwVu0Ku2Qprz1jecbdyXXN2pEpFk3/xX3+wTaJ0LyIkEPxmKtNavS16keVFKyH405BxqaMcO41+pZ37Yn69FovUXYz4zCnrI92oo1bqulvzT+PpTZwxEGGaGfrcmndomOBn2Mne5/6C/wePZF3qWi9AAAACV0RVh0ZGF0ZTpjcmVhdGUAMjAxOC0wOS0yM1QxOToyNjo0OCswMDowMBjAoqIAAAAldEVYdGRhdGU6bW9kaWZ5ADIwMTgtMDktMjNUMTk6MjY6NDgrMDA6MDBpnRoeAAAAAElFTkSuQmCC", "quote1.png": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAkCAQAAABY3hDnAAAAAmJLR0QA/4ePzL8AAAAJcEhZcwAACxMAAAsTAQCanBgAAAAHdElNRQffBQoVHjaJ96CTAAACc0lEQVRIx7WWz0tUURTHv28wHadMGquZfmCFlpUwElJT0gzpGBQhSrgoiIQ2QUF/QIuCIIsKEtoHUtQiimgVPGjTwn5QVJAIGbVQ0U21i+lF3xYz87z3ee89r0VndQ983vede849517gP5mnOsxgK+oRIMAM5r3f7k+ZRgcaESDAAua8sg1r5V2qNs8LbLWKruYYdbvGHSawSLMNG2U7OW2kz0XBHO02YNjbtJU+rYJJPnEIf2G7JpvgOF22exEt0G23NeEugX7MBgBIAMgLJ6ebGxVvvUDvxeaacFlAc+hWvIxAZ3CgJizbSdaF6yaRHuKKuMIpLAvXCyK9Bc0V4R8x0HS4nhXpMv5UhN/EQBdb/ysmxSy3AAnAm8SogDaA4XCZxZgonK7l+AZ8J/odgeLdwYPYQ471HHEc+vdcF+m+o5xz8EVtbDKFAkrYBOAXgBOK0gcc8WYioSSRRx+2V+kS1F/v8V7b93BGiWCKG4QdD0T3ZznHrENBcT/hm5BLdRYHrs5bjqzi+d5PZ7xJ7Ffcd44m4k6tGF1CIvQJfdgV8ZCyforPQiL60RauX+CVPYJ27TD1C/Fm+VahR1xn+r4CPqwMbofwZYV+xpV28Jh2V3cIsiWtGj128KD1cjTRu7SkXbGDvZqskAbmNFnfmgYOa7LP2eKULUbmifl5wxRHNXCCWefQOqvRU9xmBnv48R9kO/kyEm2bCVvDm5Gx53OVVbSZFyP0hHFE8fiSaXrJXjL2LpnD45aS8WrkQdXnLNipOI/GCrpWachb9hRU6Sb6IX2P7lcRB6t13RfrEstXO/KQjCb5iOfZGPN2TPC6vDPgL0FuY1v91jVtAAAAAElFTkSuQmCC", "resize-handle.svg": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDggOCIgd2lkdGg9IjgiIGZpbGw9IiMwNDFFNDkiIHN0cm9rZT0iIzAwMCI+CjxnPjxsaW5lIHgxPSIyLjY3IiB5MT0iNyIgeDI9IjciIHkyPSIyLjY3Ij48L2xpbmU+PGxpbmUgeDE9IjUuMzMiIHkxPSI3IiB4Mj0iNyIgeTI9IjUuMzMiPjwvbGluZT48L2c+Cjwvc3ZnPgo=", "sprites.svg": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2ZXJzaW9uPSIxLjEiIHdpZHRoPSI5NnB4IiBoZWlnaHQ9IjEyNHB4Ij4KICA8c3R5bGUgdHlwZT0idGV4dC9jc3MiPgojYmFja2dyb3VuZCB7CiAgZmlsbDogbm9uZTsKfQouYXJyb3dzIHsKICBmaWxsOiAjMDAwOwogIHN0cm9rZTogbm9uZTsKfQouc2VsZWN0ZWQ+LmFycm93cyB7CiAgZmlsbDogI2ZmZjsKfQouY2hlY2ttYXJrIHsKICBmaWxsOiAjMDAwOwogIGZvbnQtZmFtaWx5OiBzYW5zLXNlcmlmOwogIGZvbnQtc2l6ZTogMTBwdDsKICB0ZXh0LWFuY2hvcjogbWlkZGxlOwp9Ci50cmFzaCB7CiAgZmlsbDogIzg4ODsKfQouem9vbSB7CiAgZmlsbDogbm9uZTsKICBzdHJva2U6ICM4ODg7CiAgc3Ryb2tlLXdpZHRoOiAyOwogIHN0cm9rZS1saW5lY2FwOiByb3VuZDsKfQouem9vbT4uY2VudGVyIHsKICBmaWxsOiAjODg4OwogIHN0cm9rZS13aWR0aDogMDsKfQogIDwvc3R5bGU+CiAgPHJlY3QgaWQ9ImJhY2tncm91bmQiIHdpZHRoPSI5NiIgaGVpZ2h0PSIxMjQiIHg9IjAiIHk9IjAiIC8+CgogIDxnPgogICAgPHBhdGggY2xhc3M9ImFycm93cyIgZD0iTSAxMywxLjUgMTMsMTQuNSAxLjc0LDggeiIgLz4KICAgIDxwYXRoIGNsYXNzPSJhcnJvd3MiIGQ9Ik0gMTcuNSwzIDMwLjUsMyAyNCwxNC4yNiB6IiAvPgogICAgPHBhdGggY2xhc3M9ImFycm93cyIgZD0iTSAzNSwxLjUgMzUsMTQuNSA0Ni4yNiw4IHoiIC8+CiAgPC9nPgogIDxnIGNsYXNzPSJzZWxlY3RlZCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCwgMTYpIj4KICAgIDxwYXRoIGNsYXNzPSJhcnJvd3MiIGQ9Ik0gMTMsMS41IDEzLDE0LjUgMS43NCw4IHoiIC8+CiAgICA8cGF0aCBjbGFzcz0iYXJyb3dzIiBkPSJNIDE3LjUsMyAzMC41LDMgMjQsMTQuMjYgeiIgLz4KICAgIDxwYXRoIGNsYXNzPSJhcnJvd3MiIGQ9Ik0gMzUsMS41IDM1LDE0LjUgNDYuMjYsOCB6IiAvPgogIDwvZz4KCiAgPHRleHQgY2xhc3M9ImNoZWNrbWFyayIgeD0iNTUuNSIgeT0iMjgiPiYjMTAwMDM7PC90ZXh0PgoKICA8ZyBjbGFzcz0idHJhc2giPgogICAgPHBhdGggZD0iTSAyLDQxIHYgNiBoIDQyIHYgLTYgaCAtMTAuNSBsIC0zLC0zIGggLTE1IGwgLTMsMyB6IiAvPgogICAgPHJlY3Qgd2lkdGg9IjM2IiBoZWlnaHQ9IjIwIiB4PSI1IiB5PSI1MCIgLz4KICAgIDxyZWN0IHdpZHRoPSIzNiIgaGVpZ2h0PSI0MiIgeD0iNSIgeT0iNTAiIHJ4PSI0IiByeT0iNCIgLz4KICA8L2c+CgogIDxnIGNsYXNzPSJ6b29tIj4KICAgIDxjaXJjbGUgcj0iMTEuNSIgY3g9IjE2IiBjeT0iMTA4IiAvPgogICAgPGNpcmNsZSByPSI0LjMiIGN4PSIxNiIgY3k9IjEwOCIgY2xhc3M9ImNlbnRlciIgLz4KICAgIDxwYXRoIGQ9Im0gMjgsMTA4IGgzIiAvPgogICAgPHBhdGggZD0ibSAxLDEwOCBoMyIgLz4KICAgIDxwYXRoIGQ9Im0gMTYsMTIwIHYzIiAvPgogICAgPHBhdGggZD0ibSAxNiw5MyB2MyIgLz4KICA8L2c+CgogIDxnIGNsYXNzPSJ6b29tIj4KICAgIDxjaXJjbGUgcj0iMTUiIGN4PSI0OCIgY3k9IjEwOCIgLz4KICAgIDxwYXRoIGQ9Im0gNDgsMTAxLjYgdjEyLjgiIC8+CiAgICA8cGF0aCBkPSJtIDQxLjYsMTA4IGgxMi44IiAvPgogIDwvZz4KCiAgPGcgY2xhc3M9Inpvb20iPgogICAgPGNpcmNsZSByPSIxNSIgY3g9IjgwIiBjeT0iMTA4IiAvPgogICAgPHBhdGggZD0ibSA3My42LDEwOCBoMTIuOCIgLz4KICA8L2c+Cjwvc3ZnPgo="};
;
/* ===== Buch: app/ventures_kern/static/js/oop-game-core.js ===== */
/* OOPventure – reine Logik ohne DOM (im Browser und in Node testbar).
 *
 * Die Engine liefert pro Testfall einen Startzustand und eine Liste von Events.
 * Jedes Event enthaelt den vollstaendigen Zustand aller Objekte danach. Der
 * Abspieler blendet zwischen zwei Zustaenden ueber; die Dauer eines Events
 * (1.0 = 500 ms) wird durch das Tempo geteilt.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.OopGameCore = api;
}(typeof self !== 'undefined' ? self : this, function () {
  const BASIS_MS = 500;

  /** Frames aus einem Testergebnis: Frame 0 ist der Startzustand. */
  function baueFrames(test) {
    const frames = [{ art: 'start', dauer: 0, objekte: test.start || [] }];
    for (const event of test.events || []) frames.push(event);
    return frames;
  }

  function nachId(objekte) {
    const karte = new Map();
    for (const obj of objekte || []) karte.set(obj.id, obj);
    return karte;
  }

  /** Zustand zwischen zwei Frames (t von 0 bis 1). */
  function interpoliere(vorher, nachher, t) {
    const alt = nachId(vorher);
    const neu = nachId(nachher);
    const ergebnis = [];
    for (const obj of nachher || []) {
      const a = alt.get(obj.id);
      if (!a || typeof a.x !== 'number' || typeof obj.x !== 'number' || typeof a.y !== 'number' || typeof obj.y !== 'number') {
        ergebnis.push({ ...obj, alpha: a ? 1 : Math.min(1, t * 2) });
        continue;
      }
      // Sprunghafte Aenderungen (mehr als ein Feld) werden nicht geschoben, sondern gesetzt.
      const weit = Math.abs(obj.x - a.x) + Math.abs(obj.y - a.y) > 1;
      const s = weit ? (t < 0.5 ? 0 : 1) : t;
      ergebnis.push({
        ...obj,
        x: a.x + (obj.x - a.x) * s,
        y: a.y + (obj.y - a.y) * s,
        richtung: t < 0.35 && a.richtung ? a.richtung : obj.richtung,
        // Mitten im Schritt: zweites Laufbild (wo ein Sprite-Paket eins mitbringt)
        laeuft: !weit && (obj.x !== a.x || obj.y !== a.y) && t > 0.25 && t < 0.75,
        alpha: 1,
      });
    }
    // Entfernte Objekte (z. B. eingesammelte Coins) blenden aus.
    for (const obj of vorher || []) {
      if (!neu.has(obj.id)) ergebnis.push({ ...obj, alpha: Math.max(0, 1 - t * 2) });
    }
    return ergebnis;
  }

  /** Ein Objekt mitten in der Bewegung auf ganze Felder gerundet (fuer Anzeigen wie den Inspektor). */
  function aufFeld(obj) {
    const runde = w => (typeof w === 'number' && !Number.isInteger(w) ? Math.round(w) : w);
    return { ...obj, x: runde(obj.x), y: runde(obj.y) };
  }

  function dauerMs(frame, tempo) {
    const dauer = typeof frame.dauer === 'number' ? frame.dauer : 1;
    return (BASIS_MS * dauer) / Math.max(0.05, tempo || 1);
  }

  /** Abspielzustand ohne Timer: Die Oberflaeche ruft tick(ms) pro Animationsframe. */
  class Abspieler {
    constructor(frames, tempo = 1) {
      this.frames = frames;
      this.tempo = tempo;
      this.zuruecksetzen();
    }

    zuruecksetzen() {
      this.index = 0;        // zuletzt vollstaendig erreichter Frame
      this.fortschritt = 1;  // 0..1 Uebergang von index-1 nach index
      this.laeuft = false;
    }

    get fertig() {
      return this.index >= this.frames.length - 1 && this.fortschritt >= 1;
    }

    start() {
      if (this.fertig) this.zuruecksetzen();
      this.laeuft = true;
    }

    pause() {
      this.laeuft = false;
    }

    /** Einen Schritt weiter (ohne Animation abzuwarten). */
    schritt() {
      this.laeuft = false;
      if (this.fortschritt < 1) this.fortschritt = 1;
      else if (this.index < this.frames.length - 1) {
        this.index += 1;
        this.fortschritt = 1;
      }
    }

    /** Einen Schritt zurueck - zum Nachvollziehen, wo es schiefging. */
    schrittZurueck() {
      this.laeuft = false;
      this.index = Math.max(0, this.index - 1);
      this.fortschritt = 1;
    }

    zumEnde() {
      this.laeuft = false;
      this.index = this.frames.length - 1;
      this.fortschritt = 1;
    }

    tick(ms) {
      if (!this.laeuft) return;
      let rest = ms;
      while (rest > 0 && this.laeuft) {
        if (this.fortschritt >= 1) {
          if (this.index >= this.frames.length - 1) {
            this.laeuft = false;
            break;
          }
          this.index += 1;
          this.fortschritt = 0;
        }
        const dauer = dauerMs(this.frames[this.index], this.tempo);
        if (dauer <= 0) {
          this.fortschritt = 1;
          continue;
        }
        const noetig = (1 - this.fortschritt) * dauer;
        if (rest >= noetig) {
          rest -= noetig;
          this.fortschritt = 1;
        } else {
          this.fortschritt += rest / dauer;
          rest = 0;
        }
      }
      if (this.fertig) this.laeuft = false;
    }

    /** Zu zeichnende Objekte im aktuellen Moment. */
    objekte() {
      const aktuell = this.frames[this.index];
      if (this.fortschritt >= 1 || this.index === 0) return interpoliere(aktuell.objekte, aktuell.objekte, 1);
      return interpoliere(this.frames[this.index - 1].objekte, aktuell.objekte, this.fortschritt);
    }

    aktuellerFrame() {
      return this.frames[this.index];
    }

    /** Schlag in drei Bildern (1 ausholen, 2 schlagen, 3 durchziehen) fuer ein Objekt im Zustand "angriff":
     *  Die Engine zeigt den Angreifer in zwei Bildern - erst holt er aus (1 -> 2), dann liegt das Opfer (3). */
    angriffsPhase(id) {
      const vorher = this.index > 0 ? this.frames[this.index - 1] : null;
      const war = vorher && (vorher.objekte || []).find(o => o.id === id);
      if (war && war.zustand === 'angriff') return 3;
      return this.fortschritt < 0.5 ? 1 : 2;
    }
  }

  const STATUS = {
    geloest: { symbol: '✔', klasse: 'ist-geloest', text: 'Geschafft!' },
    ziel_erreicht_tests_fehlgeschlagen: { symbol: '⚠', klasse: 'ist-warnung', text: 'Ziel erreicht – aber interne Tests sind fehlgeschlagen.' },
    ziel_erreicht_stil: { symbol: '⚠', klasse: 'ist-warnung', text: 'Ziel erreicht – aber so ist es nicht gemeint.' },
    nicht_geloest: { symbol: '✘', klasse: 'ist-fehler', text: 'Noch nicht gelöst.' },
    spielwiese: { symbol: '✎', klasse: 'ist-laeuft', text: 'Ausprobiert.' },
    laufzeitfehler: { symbol: '✘', klasse: 'ist-fehler', text: 'Fehler im Programm.' },
    timeout: { symbol: '⌛', klasse: 'ist-fehler', text: 'Das Programm wird nicht fertig.' },
    trick: { symbol: '🧐', klasse: 'ist-warnung', text: 'Geschafft – aber mit einem Trick.' },
  };

  function statusInfo(status) {
    return STATUS[status] || STATUS.nicht_geloest;
  }

  /** Pruefbefunde nach Stufen gruppieren; fehlerhafte Stufen zuerst aufklappen. */
  function gruppiereBefunde(befunde) {
    const reihenfolge = ['import', 'klasse', 'vererbung', 'konstruktor', 'parameter', 'attribute', 'methoden', 'unit_tests'];
    const titel = {
      import: 'Datei laden', klasse: 'Klasse', vererbung: 'Vererbung', konstruktor: 'Konstruktor', parameter: 'Parameter übernehmen',
      attribute: 'Attribute', methoden: 'Methoden', unit_tests: 'Interne Tests',
    };
    const gruppen = new Map();
    for (const b of befunde || []) {
      if (!gruppen.has(b.stufe)) {
        gruppen.set(b.stufe, { stufe: b.stufe, titel: titel[b.stufe] || b.stufe, befunde: [], ok: true, hinweise: 0 });
      }
      const g = gruppen.get(b.stufe);
      g.befunde.push(b);
      // Eine Rueckfrage (ok === 'hinweis') ist kein Fehler: Die Gruppe bleibt bestanden.
      if (b.ok === 'hinweis') g.hinweise += 1;
      else if (!b.ok) g.ok = false;
    }
    return [...gruppen.values()].sort((a, b) => reihenfolge.indexOf(a.stufe) - reihenfolge.indexOf(b.stufe));
  }

  function escapeHtml(text) {
    return String(text).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  /** {{sprite:name}} im Aufgabentext durch kleine Bilder ersetzen. */
  function ersetzeSprites(html, spriteUrl) {
    return String(html || '').replace(/\{\{sprite:([a-z0-9_]+)\}\}/g, (_, name) => {
      const datei = SPRITE_TOKEN[name] || `${name}.png`;
      return `<img class="ov-inline-sprite" src="${spriteUrl}${datei}" alt="${name}">`;
    });
  }

  const SPRITE_TOKEN = {
    held: 'held_down.png', heldin: 'held2_down.png', coin: 'coin.svg', ziel: 'ziel.svg',
    herz: 'herz.png', baum: 'baum.png', knappe: 'knappe_down.png', monster: 'monster_down.png',
    tuer: 'tuer.png', zettel: 'code.png', falle: 'falle.png', wegweiser: 'wegweiser_right.png',
    teleporter: 'portal_blue_1.png', pfeilfeld: 'wind_1.png',
  };

  /** Phase des Schusses (1 spannen, 2 loslassen, 3 nachschauen) aus dem Fortschritt des Uebergangs zum Bild "schuss". */
  function schussPhase(fortschritt) {
    return fortschritt < 0.2 ? 1 : fortschritt < 0.65 ? 2 : 3;
  }

  /** Ork und Bogenschuetze greifen in den Bildern nach rechts an: nach links und oben wird gespiegelt, nach unten wie nach rechts. */
  function angriffGespiegelt(obj) {
    return ['left', 'up'].includes(obj.blick || obj.richtung);
  }

  /** Dateiname des Sprites fuer ein Objekt. */
  function spriteFuer(obj) {
    const blick = obj.blick || obj.richtung;
    const richtung = ['up', 'down', 'left', 'right'].includes(blick) ? blick : 'down';
    switch (obj.rolle) {
      case 'Held': {
        // Heft 20 (Level-Einstellung schwert_im_rucksack): ohne Schwert, bis es im Rucksack liegt - immer der
        // Standard-Held, unabhaengig vom Paket (das Classic Pack und Skins haben diese Bilder nicht)
        const basis = (obj.weiblich === true ? 'held2' : 'held') + (obj.ohne_schwert ? '_ohne_schwert' : '');
        if (obj.ohne_schwert) return `pakete/keyart/${basis}_${obj.zustand === 'ko' ? 'ko' : richtung}.png`;
        return obj.zustand === 'ko' ? `${basis}_ko.png` : `${basis}_${richtung}.png`;
      }
      case 'Knappe': return obj.zustand === 'ko' ? 'knappe_ko.png' : `knappe_${richtung}.png`;
      case 'Monster':
        if (obj.zustand === 'ko') return 'monster_ko.png';
        // Pakete mit Schlag in drei Bildern (monster_att1..3, nach rechts gezeichnet) - sonst das eine Bild (Classic)
        if (obj.zustand === 'angriff') return obj.angriffsPhase ? `monster_att${obj.angriffsPhase}.png` : 'monster_att.png';
        return `monster_${richtung}.png`;
      // Bogenschuetze: im Standard-Look vier Richtungen und Schuss in drei Bildern (archer_att1..3, nach rechts gezeichnet);
      // das Classic Pack hat nur die Vorderansicht (das Spiel setzt dann blick 'down')
      case 'Bogenschuetze':
        if (obj.zustand === 'ko') return 'archer_ko.png';
        if (obj.angriffsPhase) return `archer_att${obj.angriffsPhase}.png`;
        return `archer_${richtung}.png`;
      case 'Medusa': return `medusa_${richtung}.png`;
      case 'Coin': return 'coin.svg';
      case 'Herz': return 'herz.png';
      case 'Falle': return obj.aktiv === false ? 'falle_aus.png' : 'falle.png';
      case 'Zettel': return 'code.png';
      case 'Wegweiser': return `wegweiser_${['up', 'down', 'left', 'right'].includes(obj.richtung) ? obj.richtung : 'right'}.png`;
      case 'Pfeilfeld': return 'wind_1.png';
      case 'Teleporter': return `portal_${obj.farbe || 'blue'}_1.png`;
      case 'Tor': return obj.offen ? 'tor_offen.png' : 'tor_zu.png';
      case 'Tuer':
        if (obj.offen) return 'tuer_offen.png';
        return obj.farbe ? `locked_door_${obj.farbe}.png` : 'tuer.png';
      case 'Schluessel': return `key_${obj.farbe || 'golden'}.png`;
      // Hefte 20-23: Gegenstaende im eigenen Rucksack (Inventarleiste) - das Bild richtet sich nach der Art
      case 'Gegenstand': {
        const art = String(obj.art || '').toLowerCase();
        if (art.startsWith('schwert')) return 'schwert.png';
        if (art.startsWith('trank')) return 'trank.png';
        if (art.startsWith('schl')) return `key_${obj.farbe || 'golden'}.png`;
        return 'gegenstand.png';
      }
      case 'Trank': return 'trank.png';
      // Selbst erzeugte Hindernisse (Blatt 12): Baum, Berg oder Busch
      case 'Hindernis': {
        const art = String(obj.art || 'Baum').toLowerCase();
        return ['baum', 'berg', 'busch'].includes(art) ? `${art}.png` : 'baum.png';
      }
      // Uebungsmodule
      case 'Uhr': return 'uhr.svg';
      case 'Zeiger': return 'zeiger.svg';
      case 'Planer': return 'planer.svg';
      case 'Tag': return 'tag.svg';
      case 'Zoo': return 'zoo.svg';
      case 'Gehege': return 'gehege.svg';
      case 'Tier': return 'tier.svg';
      case 'Station': return 'station.svg';
      case 'Modul': return 'modul.svg';
      case 'Astronaut': return 'astronaut.svg';
      default: return null;
    }
  }

  const ZEICHEN = {
    p: 'Held', k: 'Knappe', o: 'Coin', h: 'Herz', x: 'Monster', y: 'Bogenschuetze',
    c: 'Zettel', d: 'Tuer', g: 'Tor', s: 'Schluessel', u: 'Medusa', f: 'Falle',
    r: 'Wegweiser', e: 'Teleporter', a: 'Pfeilfeld',
  };
  const TERRAIN = { t: 'baum', m: 'berg', b: 'busch' };

  /** Markierte Felder wie in welt.py: Ein vorgeschriebenes erstes Feld der Figur
   *  (variablen_figur.erstes_feld) erscheint als Start - wie das Ziel mit dem Stern. */
  function markierungen(settings) {
    const liste = (settings.markierungen || []).slice();
    const figur = settings.variablen_figur;
    const feld = figur && !Array.isArray(figur) ? figur.erstes_feld : null;
    if (feld && !liste.some(m => m.art === 'start')) liste.push({ x: feld[0], y: feld[1], art: 'start', text: 'Start' });
    return liste;
  }

  /** Startwelt direkt aus der Karte (vor dem ersten Lauf). Objekte, deren Klasse
   *  die Schueler selbst schreiben muessen, erscheinen als Platzhalter mit "?". */
  function vorschau(level, testIndex, weiblich) {
    const test = level.tests[testIndex];
    const farben = test.farben || {};
    const settings = level.settings || {};
    const eigene = settings.class_requirements || {};
    const victory = settings.victory || {};
    const objekte = [];
    const vergeben = new Set();
    let id = 1;
    test.karte.forEach((zeile, y) => {
      [...zeile].forEach((zeichen, x) => {
        const rolle = ZEICHEN[zeichen.toLowerCase()];
        if (!rolle) return;
        const obj = { id: id++, rolle, x, y, richtung: (test.richtungen || {})[`${x},${y}`] || 'down', weiblich: Boolean(weiblich) };
        if (farben[`${x},${y}`]) obj.farbe = farben[`${x},${y}`];
        // Vom Level gestellte Variablen: Grossbuchstabe auf der Karte, der Held
        // immer. So zeigt der Objektinspektor sie schon vor dem ersten Lauf.
        const name = rolle.toLowerCase();
        const gross = zeichen !== zeichen.toLowerCase();
        if ((gross || rolle === 'Held') && !vergeben.has(name)) {
          obj.variable = name;
          vergeben.add(name);
        }
        if (eigene[rolle]) obj.fehlt = ['klasse'];
        objekte.push(obj);
      });
    });
    return {
      welt: {
        breite: Math.max(...test.karte.map(z => z.length)),
        hoehe: test.karte.length,
        terrain: test.karte.map(z => [...z].map(c => (TERRAIN[c] ? c : 'w')).join('')),
        ziel: test.ziel ? test.ziel.slice() : victory.move_to ? [victory.move_to.x, victory.move_to.y] : null,
        vorlagen: victory.nachbau || [],
        markierungen: markierungen(settings).concat(test.markierungen || []),
        nebel: settings.nebel || null,
        schatzkarte: test.schatzkarte || null,
        keine_kollision: Boolean(settings.keine_kollision),
      },
      start: objekte,
      events: [],
    };
  }

  /** Zeile, die im Editor als "laeuft gerade" markiert wird: nur wenn das Event
   *  eine Zeile hat und sie in der gerade offenen Datei steht. */
  function laufzeile(frame, dateiname) {
    if (!frame || !frame.zeile || frame.datei !== dateiname) return null;
    return frame.zeile;
  }

  /* Objektinspektor: didaktisch reduzierte Sicht.
   * Gezeigt wird nur, worauf der Schueler eine Referenz hat - die Objekte, die
   * das Level als Variable stellt, und alles, was er sich selbst geholt hat
   * ("tuer = held.gib_objekt_vor_dir()"). Pro Rolle nur die Attribute, die im
   * Unterricht vorkommen; "coins" und "leben" erscheinen automatisch, sobald die
   * Engine sie mitliefert. */
  const INSPEKTOR_FELDER = {
    Held: ['x', 'y', 'richtung', 'weiblich', 'name', 'coins', 'leben', 'rucksack'],
    Knappe: ['x', 'y', 'richtung', 'name', 'coins', 'rucksack'],
    Monster: ['x', 'y', 'richtung', 'name'],
    Bogenschuetze: ['x', 'y', 'richtung', 'name'],
    Tuer: ['offen', 'farbe', 'richtiger_spruch'],   // richtiger_spruch nur, wo die Engine ihn mitliefert (25B)
    Tor: ['offen'],
    Schluessel: ['farbe'],
    Zettel: ['x', 'y'],
    Coin: ['x', 'y'],
    Herz: ['x', 'y', 'wert'],
    Wegweiser: ['x', 'y', 'richtung'],
    Pfeilfeld: ['x', 'y', 'richtung'],
    Wind: ['x', 'y', 'eingang', 'ausgang'],
    Teleporter: ['x', 'y', 'ziel_x', 'ziel_y'],
    Uhr: [],
    Zeiger: ['art', 'winkel'],
    Planer: [],
    Tag: ['name', 'termine'],
    Zoo: [],
    Gehege: ['name'],
    Tier: ['name', 'art', 'hungrig'],
    Station: [],
    Modul: ['name', 'sauerstoff'],
    Astronaut: ['name', 'im_dienst'],
  };

  function inspektorObjekte(objekte) {
    return (objekte || []).filter(obj => obj.variable).map(obj => ({
      ...obj,
      // Eigene Klassen (Uebungsmodul 3) bringen ihre oeffentlichen Attribute als Python-Text mit
      felder: obj.attribute && typeof obj.attribute === 'object'
        ? Object.entries(obj.attribute).map(([name, wert]) => ({ name, wert }))
        : (INSPEKTOR_FELDER[obj.eingang ? 'Wind' : obj.rolle] || ['x', 'y'])
        .filter(feld => obj[feld] !== undefined && obj[feld] !== null)
        .map(feld => ({ name: feld, wert: obj[feld] })),
    }));
  }

  /** Sichtbarer Ausschnitt. Eine offene Welt hat keine Raender: Der Ausschnitt
   *  waechst so weit mit, dass der ganze Weg und der Ursprung hineinpassen -
   *  genau das macht den Zufallsspaziergang anschaulich. */
  function ausschnitt(welt, frames, rand = 2, bisIndex = Infinity, verhaeltnis = 0) {
    if (!welt || !welt.offen) {
      return { x0: 0, y0: 0, breite: (welt && welt.breite) || 1, hoehe: (welt && welt.hoehe) || 1 };
    }
    let minX = 0; let maxX = 0; let minY = 0; let maxY = 0;
    const liste = frames || [];
    const bis = Math.min(bisIndex, liste.length - 1);
    for (let i = 0; i <= bis; i += 1) {
      for (const obj of liste[i].objekte || []) {
        if (typeof obj.x !== 'number' || typeof obj.y !== 'number') continue;
        minX = Math.min(minX, obj.x); maxX = Math.max(maxX, obj.x);
        minY = Math.min(minY, obj.y); maxY = Math.max(maxY, obj.y);
      }
    }
    let breite = maxX - minX + 1 + 2 * rand;
    let hoehe = maxY - minY + 1 + 2 * rand;
    // Der Ausschnitt bekommt die Form des Platzes, den er ausfuellen soll -
    // sonst bleiben die Felder zwar quadratisch, aber die Haelfte des Rahmens leer.
    const form = verhaeltnis || welt.breite / welt.hoehe;
    if (breite / hoehe < form) breite = Math.ceil(hoehe * form);
    else hoehe = Math.ceil(breite / form);
    breite = Math.max(breite, welt.breite);
    hoehe = Math.max(hoehe, welt.hoehe);
    const mitteX = (minX + maxX) / 2;
    const mitteY = (minY + maxY) / 2;
    return {
      x0: Math.round(mitteX - (breite - 1) / 2),
      y0: Math.round(mitteY - (hoehe - 1) / 2),
      breite, hoehe,
    };
  }

  /** Bisher betretene Felder - der zurueckgelegte Weg. */
  function spur(frames, bisIndex) {
    const gesehen = new Set();
    const punkte = [];
    for (let i = 0; i <= Math.min(bisIndex, (frames || []).length - 1); i += 1) {
      for (const obj of frames[i].objekte || []) {
        if (typeof obj.x !== 'number' || typeof obj.y !== 'number') continue;
        const schluessel = obj.x + ',' + obj.y;
        if (gesehen.has(schluessel)) continue;
        gesehen.add(schluessel);
        punkte.push({ x: obj.x, y: obj.y });
      }
    }
    return punkte;
  }

  const TEILENDE_ROLLEN = new Set(['Held', 'Knappe']);

  /**
   * Stehen mehrere Figuren auf demselben Feld (Duell: Held und Heldin starten gemeinsam),
   * teilen sie sich das Feld und werden kleiner nebeneinander gezeichnet.
   * Liefert pro Objekt null oder { s, dx, dy } in Feldbruchteilen (Mitte = 0).
   */
  function feldTeilen(objekte) {
    const gruppen = new Map();
    (objekte || []).forEach((obj, i) => {
      if (!TEILENDE_ROLLEN.has(obj.rolle) || typeof obj.x !== 'number' || typeof obj.y !== 'number') return;
      const schluessel = Math.round(obj.x) + ',' + Math.round(obj.y);
      if (!gruppen.has(schluessel)) gruppen.set(schluessel, []);
      gruppen.get(schluessel).push(i);
    });
    const teile = (objekte || []).map(() => null);
    for (const indizes of gruppen.values()) {
      const n = indizes.length;
      if (n < 2) continue;
      const s = n === 2 ? 0.62 : 0.5;
      const spanne = 1 - s;   // so weit duerfen die Mitten auseinanderliegen
      indizes.forEach((index, k) => {
        teile[index] = { s, dx: -spanne / 2 + spanne * k / (n - 1), dy: (1 - s) / 2 - 0.04 };
      });
    }
    return teile;
  }

  function terrainSprite(zeichen) {
    return TERRAIN[zeichen] ? `${TERRAIN[zeichen]}.png` : null;
  }

  /** Fester Zufallswert in [0, 1) zu einem Text (FNV-1a mit Nachmischen; tools/gelaende.py rechnet gleich). */
  function streuwert(text) {
    let h = 0x811c9dc5;
    for (const z of String(text)) h = Math.imul(h ^ z.charCodeAt(0), 0x01000193) >>> 0;
    h ^= h >>> 16;
    h = Math.imul(h, 0x85ebca6b) >>> 0;
    h ^= h >>> 13;
    h = Math.imul(h, 0xc2b2ae35) >>> 0;
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  }

  /** Gelaende nach Jahreszeit (app/oopventure/gelaende.py): Bild fuer Boden/Baum/Berg/Busch auf Feld (x|y).
   *  ersatz.mischung = {original: [[datei, gewicht], ...]}; ausgelost fest je Saat (Level) und Feld.
   *  Ohne Mischung bleibt der Name (der Aufrufer wendet ersatz wie sonst an). */
  function gelaendeBild(name, x, y, ersatz, saat) {
    const liste = name && ersatz && ersatz.mischung && ersatz.mischung[name];
    if (!liste || !liste.length) return name;
    let rest = streuwert(`${saat}|${name}|${x}|${y}`) * liste.reduce((s, e) => s + e[1], 0);
    for (const [datei, gewicht] of liste) {
      rest -= gewicht;
      if (rest < 0) return datei;
    }
    return liste[liste.length - 1][0];
  }

  /** Blatt 14: nur die Klassendefinition aus einem Programm (ohne Hauptprogramm darunter).
   *  Zur Klasse gehoert alles Eingerueckte bis zur ersten Zeile, die wieder ganz links steht;
   *  Kommentare direkt darueber kommen mit. Ohne passende Klasse: null. */
  function klasseAusschneiden(code, klasse) {
    const zeilen = String(code || '').replace(/\r\n?/g, '\n').split('\n');
    const start = zeilen.findIndex(z => new RegExp(`^class\\s+${klasse}\\b`).test(z));
    if (start === -1) return null;
    let ende = start + 1;
    while (ende < zeilen.length && (/^\s/.test(zeilen[ende]) || zeilen[ende].trim() === '')) ende += 1;
    let anfang = start;
    while (anfang > 0 && /^#/.test(zeilen[anfang - 1])) anfang -= 1;
    return zeilen.slice(anfang, ende).join('\n').replace(/\s+$/, '') + '\n';
  }

  /** Blatt 14: Speichern unter … – passt der gewaehlte Ort? Liefert einen Hinweis oder null.
   *  ziel: "klassen/held.py"; vorhanden: Dateinamen, die im gewaehlten Ordner schon liegen. */
  function pruefeSpeicherort(ordner, name, ziel, vorhanden) {
    const teile = ziel.split('/');
    const zielName = teile.pop();
    const zielOrdner = teile.join('/');
    const datei = String(name || '').trim();
    if (!datei) return 'Gib einen Dateinamen ein.';
    if (ordner !== zielOrdner) {
      if (ordner === 'framework') return `Im Ordner framework liegen die Dateien des Spiels. Eigene Klassen gehören in den Ordner ${zielOrdner}.`;
      if (ordner === '') return `Hier liegt das Hauptprogramm main.py. Damit es übersichtlich bleibt, gehören Klassen in den Unterordner ${zielOrdner}.`;
      return `In diesem Ordner sucht das Spiel keine Klassen. Wähle den Ordner ${zielOrdner}.`;
    }
    if ((vorhanden || []).includes(datei)) return `Die Datei ${datei} gibt es hier schon – sie würde überschrieben.`;
    if (datei === zielName) return null;
    if (datei.toLowerCase() === zielName.toLowerCase()) return `Dateinamen schreibt man in Python klein: ${zielName}`;
    if (!datei.endsWith('.py')) return `Python-Dateien enden auf .py – zum Beispiel ${zielName}.`;
    return `Die Datei soll heißen wie die Klasse darin, nur klein geschrieben: ${zielName}`;
  }

  /** Uebungsmodul 3, "Testergebnisse zeigen": Die Spuren der internen Tests als Folge von
   *  Bildern, die der Pruefstand nacheinander zeigt. Je Schritt ein Bild (Objekt erscheint,
   *  Attribut gesetzt, Methode aufgerufen); der Schritt mit den Erwartungen bekommt danach
   *  ein eigenes Bild "pruefung", in dem Soll und Ist verglichen werden.
   *  Bild: {test, schritt, art: 'neu'|'setze'|'aufruf'|'pruefung'|'abbruch'|'notiz', letztes}. */
  function vorfuehrungsBilder(befunde) {
    const tests = (befunde || []).filter(b => b.spur);
    const bilder = [];
    tests.forEach((befund, t) => {
      const schritte = befund.spur.schritte || [];
      const start = bilder.length;
      schritte.forEach((s, i) => {
        let art = 'aufruf';
        if (!s.zustand) art = s.notiz ? 'notiz' : 'abbruch';
        else if (i === 0 || s.neu) art = 'neu';
        else if (!/\(/.test(s.code) && / = /.test(s.code)) art = 'setze';
        bilder.push({ test: t, schritt: i, art });
        if (s.zustand && s.pruefungen && s.pruefungen.length) bilder.push({ test: t, schritt: i, art: 'pruefung' });
      });
      // Ein Test ohne Pruefbild (er bricht ab oder vergleicht nur Rueckgaben mehrerer Objekte): Das
      // letzte Bild zeigt das Ergebnis.
      if (bilder.length === start) bilder.push({ test: t, schritt: -1, art: 'abbruch' });
      bilder[bilder.length - 1].letztes = true;
    });
    return bilder;
  }

  /** Nebel (Heft 9): Felder im Umkreis "radius" um Held und Knappe sind sichtbar, schon
   *  gesehene Felder bleiben gedaempft. frames: Bilder des Abspielers bis einschliesslich index,
   *  jetzt: die Objekte des aktuellen (interpolierten) Bilds. */
  function nebelFelder(radius, frames, index, jetzt) {
    if (radius === 'dicht') radius = 0;   // Heft 21: nur das eigene Feld (Schatzkarte)
    const umkreis = (objekte, ziel) => (objekte || []).forEach(o => {
      if (!['Held', 'Knappe'].includes(o.rolle) || typeof o.x !== 'number') return;
      const cx = Math.round(o.x), cy = Math.round(o.y);
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) ziel.add(`${cx + dx},${cy + dy}`);
      }
      // Algorithmik ab A3: was der Held mit schaue(...) gesehen hat (welt.blickfelder)
      (o.gesehen || []).forEach(([x, y]) => ziel.add(`${x},${y}`));
    });
    const sicht = new Set();
    umkreis(jetzt, sicht);
    const gesehen = new Set(sicht);
    (frames || []).slice(0, (index || 0) + 1).forEach(f => umkreis(f.objekte, gesehen));
    return { sicht, gesehen };
  }

  /** Windfeld (Pfeilfeld): gerades Stueck oder Kurve, Drehung und Ein-/Ausblenden.
   *  Die Bilder wehen von links nach rechts; die Kurve kommt von links und geht nach oben
   *  (Linkskurve). Eine Rechtskurve ist dieselbe Kurve, an der Waagerechten gespiegelt.
   *  drehung: Grad im Uhrzeigersinn (wie canvas.rotate).
   *  Ein Wind(x, y, eingang, ausgang) aus Heft 12 bringt seinen Eingang selbst mit. */
  const WIND_DREHUNG = { right: 0, down: 90, left: 180, up: -90 };
  const WIND_LINKS = { right: 'up', up: 'left', left: 'down', down: 'right' };
  const WIND_DELTA = { right: [1, 0], left: [-1, 0], up: [0, -1], down: [0, 1] };
  const WIND_GEGEN = { right: 'left', left: 'right', up: 'down', down: 'up' };
  function windForm(feld, objekte) {
    const r = WIND_DELTA[feld.richtung] ? feld.richtung : 'right';
    const winde = (objekte || []).filter(o => o.rolle === 'Pfeilfeld' && WIND_DELTA[o.richtung]);
    const zeigtHier = o => o.x + WIND_DELTA[o.richtung][0] === feld.x && o.y + WIND_DELTA[o.richtung][1] === feld.y;
    const vorher = winde.find(o => o !== feld && zeigtHier(o));
    const [dx, dy] = WIND_DELTA[r];
    const nachher = winde.find(o => o.x === feld.x + dx && o.y === feld.y + dy);
    const p = WIND_GEGEN[feld.eingang] || (vorher ? vorher.richtung : r);
    const kurve = p !== r && WIND_DELTA[p][0] !== -dx;
    return {
      bild: kurve ? 'kurve' : 'gerade',
      drehung: WIND_DREHUNG[kurve ? p : r],
      spiegeln: kurve && WIND_LINKS[p] !== r,
      ein: !vorher,
      aus: !nachher,
    };
  }

  /** Sichtbarkeit wie im Klassendiagramm: __x -> "-", _x -> "#", sonst "+" (Dunder wie __init__ zaehlen als oeffentlich). */
  function sichtbarkeit(name) {
    if (name.startsWith('__') && !name.endsWith('__')) return ['-', name.slice(2)];
    if (name.startsWith('_') && !name.startsWith('__')) return ['#', name.slice(1)];
    return ['+', name];
  }

  /** Klassen im Schuelercode fuer das Feld "Deine Klasse" (Fokus-Modus, ohne Python): je Klasse Name, Oberklasse,
   *  Attribute aus den self.-Zuweisungen im Konstruktor und die Methoden mit Parametern - wie oberklassen._aus_quelltext.
   *  Liefert [{name, ober, attribute: ['# x'], methoden: ['Held(x, y)', '+ geh()'], start}] (start: Zeile ab 0). */
  function klassenAusCode(code) {
    const klassen = [];
    let k = null;
    let imInit = false;
    let initEinzug = 0;
    String(code || '').split('\n').forEach((roh, nr) => {
      const z = roh.replace(/\s+#.*$|^#.*$/, '');
      if (!z.trim()) return;
      const einzug = z.match(/^ */)[0].length;
      const kopf = einzug === 0 && z.match(/^class\s+([A-Za-z_]\w*)\s*(?:\(\s*([A-Za-z_][\w.]*)?\s*\))?\s*:/);
      if (kopf) {
        k = { name: kopf[1], ober: kopf[2] || null, attribute: [], methoden: [], start: nr, koerper: null };
        klassen.push(k);
        imInit = false;
        return;
      }
      if (!k) return;
      if (einzug === 0) { k = null; return; }
      if (k.koerper === null) k.koerper = einzug;
      const def = einzug === k.koerper && z.match(/^\s*def\s+([A-Za-z_]\w*)\s*\(([^)]*)\)?/);
      if (def) {
        imInit = def[1] === '__init__';
        initEinzug = einzug;
        const params = (def[2] || '').split(',').map(p => p.split(/[:=]/)[0].trim()).filter(p => p && p !== 'self');
        if (imInit) k.methoden.unshift(`${k.name}(${params.join(', ')})`);
        else if (!(def[1].startsWith('__') && def[1].endsWith('__'))) {
          const [zeichen] = sichtbarkeit(def[1]);
          k.methoden.push(`${zeichen} ${def[1]}(${params.join(', ')})`);
        }
        return;
      }
      if (imInit && einzug > initEinzug) {
        const re = /self\.([A-Za-z_]\w*)\s*(?::[^=]*)?=(?!=)/g;
        let m;
        while ((m = re.exec(z))) {
          const [zeichen, kurz] = sichtbarkeit(m[1]);
          const zeile = `${zeichen} ${kurz}`;
          if (!k.attribute.includes(zeile)) k.attribute.push(zeile);
        }
      } else if (einzug <= initEinzug) imInit = false;
    });
    return klassen.map(({ koerper, ...rest }) => rest);
  }

  return {
    klassenAusCode,
    windForm,
    nebelFelder,
    vorfuehrungsBilder,
    BASIS_MS, baueFrames, interpoliere, aufFeld, dauerMs, Abspieler, statusInfo, gruppiereBefunde,
    escapeHtml, ersetzeSprites, spriteFuer, angriffGespiegelt, schussPhase, vorschau, terrainSprite, streuwert, gelaendeBild, laufzeile,
    INSPEKTOR_FELDER, inspektorObjekte, ausschnitt, spur, feldTeilen,
    klasseAusschneiden, pruefeSpeicherort,
  };
}));

;
/* ===== Buch: app/ventures_kern/static/js/abspiel-symbole.js ===== */
/* Symbole der Abspiel-Knoepfe (.ov-steuerung: Anfang, Schritt zurueck, Abspielen/Anhalten, Schritt weiter, Ende) als SVG.
 *
 * Bisher standen dort Schriftzeichen (⏮ |⏴ ▶ ⏸ ⏵| ⏭). iOS zeigt ⏮, ⏸ und ⏭ als bunte Emojis mit grauem Kasten,
 * die anderen als Text - die Knoepfe sahen auf dem iPad uneinheitlich aus. SVG sieht ueberall gleich aus.
 *
 * Knoepfe tragen data-symbol="anfang|zurueck|play|schritt|ende"; das Zeichen im Knopf bleibt als Ersatz, falls dieses
 * Skript fehlt. Der Play-Knopf bekommt beide Symbole; die Klasse "ist-laeuft" am Knopf zeigt Pause statt Play
 * (Stil in ventures.css). Neue Knoepfe nach dem Laden: AbspielSymbole.einsetzen(wurzel).
 */
(function () {
  'use strict';
  // viewBox 0 0 24 24, gefuellt mit currentColor (weiss auf dem gruenen Knopf)
  const PFADE = {
    anfang: 'M5 6h2.2v12H5zM12.6 6v12L7.4 12zM19 6v12l-5.2-6z',
    zurueck: 'M6.5 6h2.4v12H6.5zM17.5 6v12l-7.4-6z',
    play: 'M8.5 5.5v13l10.5-6.5z',
    pause: 'M7 6h3.6v12H7zM13.4 6H17v12h-3.6z',
    schritt: 'M6.5 6v12l7.4-6zM15.1 6h2.4v12h-2.4z',
    ende: 'M5 6v12l5.2-6zM11.4 6v12l5.2-6zM16.8 6H19v12h-2.2z',
  };

  function svg(name, klasse) {
    return `<svg class="ov-symbol${klasse ? ` ${klasse}` : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">`
      + `<path d="${PFADE[name]}"/></svg>`;
  }

  function einsetzen(wurzel) {
    (wurzel || document).querySelectorAll('[data-symbol]').forEach(knopf => {
      const name = knopf.dataset.symbol;
      if (!PFADE[name]) return;
      knopf.innerHTML = name === 'play' ? svg('play', 'ov-symbol-play') + svg('pause', 'ov-symbol-pause') : svg(name);
    });
  }

  window.AbspielSymbole = { einsetzen, svg, PFADE };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => einsetzen());
  else einsetzen();
}());

;
/* ===== Buch: app/ventures_kern/static/js/python-editor-core.js ===== */
/* Python-Editor – reine Logik ohne DOM (im Browser und in Node testbar).
 *
 * Platzhalter: Bausteine aus der Palette bringen Luecken mit, z. B.
 * "for ⟨i⟩ in range(⟨anzahl⟩):". Ein Klick in die Luecke markiert sie ganz,
 * wer dann tippt, ersetzt sie. Bleibt eine Luecke stehen, wird nicht ausgefuehrt –
 * ausser der Laufvariable einer for-Schleife: "for ⟨i⟩ in" laeuft einfach mit i.
 * Verschachtelte Schleifen bekommen der Reihe nach i, j, k, …
 *
 * Verlauf: Der Editor faengt jede Eingabe selbst ab, deshalb kennt der Browser
 * kein Rueckgaengig. Der Verlauf merkt sich Code und Auswahl; Tippen und Loeschen
 * in einem Zug (Pause unter 1,5 s) werden zu einem Schritt zusammengefasst.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.PythonEditorCore = api;
}(typeof self !== 'undefined' ? self : this, function () {
  const AUF = '⟨';
  const ZU = '⟩';
  const PLATZHALTER = /⟨[^⟨⟩\n]*⟩/g;

  /** Alle Platzhalter als {start, end, name}; end zeigt hinter das schliessende Zeichen. */
  function platzhalter(code) {
    const liste = [];
    PLATZHALTER.lastIndex = 0;
    let treffer;
    while ((treffer = PLATZHALTER.exec(code))) {
      liste.push({ start: treffer.index, end: treffer.index + treffer[0].length, name: treffer[0].slice(1, -1) });
    }
    return liste;
  }

  /** Der Platzhalter, in dem (oder direkt an dem) die Position liegt, sonst null. */
  function platzhalterBei(code, position) {
    return platzhalter(code).find(p => p.start <= position && position <= p.end) || null;
  }

  /** Der naechste Platzhalter ab `position` in derselben Zeile, sonst null.
   *  Nur dann springt Tab dorthin – sonst rueckt Tab wie gewohnt ein. */
  function naechsterInZeile(code, position) {
    let zeilenEnde = code.indexOf('\n', position);
    if (zeilenEnde === -1) zeilenEnde = code.length;
    return platzhalter(code).find(p => p.start >= position && p.end <= zeilenEnde) || null;
  }

  const BEZEICHNER = /^[A-Za-z_][A-Za-z0-9_]*$/;

  /** Die Laufvariable einer for-Schleife darf als Luecke stehen bleiben. */
  function istOptional(code, p) {
    return BEZEICHNER.test(p.name) && /(^|[\s:])for\s+$/.test(code.slice(0, p.start));
  }

  /** Offene Luecken mit Zeilennummer (ab 1), fuer die Meldung vor dem Ausfuehren. */
  function offenePlatzhalter(code) {
    return platzhalter(code).filter(p => !istOptional(code, p))
      .map(p => ({ zeile: code.slice(0, p.start).split('\n').length, name: p.name }));
  }

  /** Code zum Ausfuehren: stehengelassene Laufvariablen werden zu ihrem Namen. */
  function fuelleOptionale(code) {
    let ergebnis = code;
    for (const p of platzhalter(code).reverse()) {
      if (istOptional(code, p)) ergebnis = ergebnis.slice(0, p.start) + p.name + ergebnis.slice(p.end);
    }
    return ergebnis;
  }

  const LAUFVARIABLEN = ['i', 'j', 'k', 'l', 'm', 'n'];

  /** Name fuer eine neue Schleife mit diesem Einzug vor `position`: i, in einer Schleife j, darin k … */
  function laufvariable(code, position, einzug) {
    const belegt = new Set();
    let grenze = einzug.length;
    const zeilen = code.slice(0, position).split('\n');
    zeilen.pop();   // die Zeile, in der eingefuegt wird
    for (let z = zeilen.length - 1; z >= 0 && grenze > 0; z--) {
      const zeile = zeilen[z];
      if (!zeile.trim()) continue;
      const tiefe = zeile.match(/^ */)[0].length;
      if (tiefe >= grenze) continue;
      grenze = tiefe;
      const treffer = zeile.match(/^\s*for\s+⟨?([A-Za-z_][A-Za-z0-9_]*)⟩?\s+in\b/);
      if (treffer) belegt.add(treffer[1]);
    }
    return LAUFVARIABLEN.find(n => !belegt.has(n)) || 'i';
  }

  function meldungOffen(offen, datei) {
    const erste = offen[0];
    const wo = datei ? `${datei}, Zeile ${erste.zeile}` : `Zeile ${erste.zeile}`;
    const mehr = offen.length > 1 ? ` (insgesamt ${offen.length} Lücken)` : '';
    return `In ${wo} ist noch eine Lücke offen: „${erste.name}“${mehr}. Klicke hinein und schreibe, was dort hingehört.`;
  }

  const ZUSAMMENFASSEN_MS = 1500;
  const MAX_SCHRITTE = 200;

  /** Rueckgaengig/Wiederholen fuer einen Editor. */
  class Verlauf {
    constructor() { this.leeren(); }

    leeren() {
      this.zurueckListe = [];
      this.vorListe = [];
      this.stand = null;
      this.art = null;
      this.zeit = 0;
    }

    /** Nach jedem Zeichnen aufrufen. `art`: 'tippen', 'loeschen' oder etwas anderes. */
    merke(code, auswahl, art, zeit) {
      if (!this.stand) { this.stand = { code, auswahl }; return; }
      if (code === this.stand.code) { this.stand.auswahl = auswahl; return; }
      const zusammen = (art === 'tippen' || art === 'loeschen') && art === this.art
        && zeit - this.zeit < ZUSAMMENFASSEN_MS;
      if (!zusammen) {
        this.zurueckListe.push(this.stand);
        if (this.zurueckListe.length > MAX_SCHRITTE) this.zurueckListe.shift();
      }
      this.vorListe = [];
      this.stand = { code, auswahl };
      this.art = art;
      this.zeit = zeit;
    }

    /** Liefert den Stand, der jetzt gilt, oder null, wenn es nichts zurueckzunehmen gibt. */
    zurueck() { return this._schritt(this.zurueckListe, this.vorListe); }
    vor() { return this._schritt(this.vorListe, this.zurueckListe); }

    _schritt(von, nach) {
      if (!von.length) return null;
      nach.push(this.stand);
      this.stand = von.pop();
      this.art = null;
      return this.stand;
    }
  }

  /** iPads und Macs setzen beim Tippen typografische Zeichen ein ("Intelligente Interpunktion"),
   *  auch mit Hardware-Tastatur: aus " wird „ oder “, aus ' wird ’, aus -- ein Gedankenstrich.
   *  Python versteht nur die einfachen Zeichen. Dieselbe Tabelle steht in ventures_kern/zeichen.py. */
  const TYPOGRAFISCH = { '„': '"', '“': '"', '”': '"', '″': '"', '‚': "'", '‘': "'", '’': "'", '′': "'", '—': '--', '–': '-' };
  function einfacheZeichen(text) {
    return String(text).replace(/[„“”″‚‘’′—–]/g, z => TYPOGRAFISCH[z]);
  }

  /** Eine Zeile in Code und Kommentar zerlegen. Kommentar ist "# …" (aber nicht in einem
   *  String) und alles in dreifachen Anfuehrungszeichen – auch ueber mehrere Zeilen.
   *  offen: das noch offene '"""' bzw. "'''" aus der Zeile davor, sonst null.
   *  Liefert {teile: [{art: 'code'|'kommentar', text}], offen} fuer die naechste Zeile. */
  function zeileZerlegen(zeile, offen) {
    const teile = [];
    const dazu = (art, text) => {
      if (!text) return;
      const letztes = teile[teile.length - 1];
      if (letztes && letztes.art === art) letztes.text += text;
      else teile.push({ art, text });
    };
    let i = 0;
    while (i < zeile.length) {
      if (offen) {
        const ende = zeile.indexOf(offen, i);
        if (ende === -1) { dazu('kommentar', zeile.slice(i)); return { teile, offen }; }
        dazu('kommentar', zeile.slice(i, ende + 3));
        i = ende + 3;
        offen = null;
        continue;
      }
      const drei = zeile.slice(i, i + 3);
      if (drei === '"""' || drei === "'''") { dazu('kommentar', drei); offen = drei; i += 3; continue; }
      const zeichen = zeile[i];
      if (zeichen === '#') { dazu('kommentar', zeile.slice(i)); return { teile, offen: null }; }
      if (zeichen === '"' || zeichen === "'") {
        let ende = i + 1;
        while (ende < zeile.length && zeile[ende] !== zeichen) ende += zeile[ende] === '\\' ? 2 : 1;
        dazu('code', zeile.slice(i, ende + 1));
        i = ende + 1;
        continue;
      }
      dazu('code', zeichen);
      i += 1;
    }
    return { teile, offen };
  }

  /** Fuer jede Zeile das offene dreifache Anfuehrungszeichen an ihrem Anfang (oder null). */
  function offeneKommentare(zeilen) {
    let offen = null;
    return zeilen.map(zeile => {
      const amAnfang = offen;
      offen = zeileZerlegen(zeile, offen).offen;
      return amAnfang;
    });
  }

  /** Fuer jede Stelle des Codes: Zaehlt sie als Code (true) oder steht sie in einem Text oder Kommentar? */
  function codeMaske(code) {
    const maske = new Array(code.length).fill(true);
    let i = 0;
    while (i < code.length) {
      const drei = code.slice(i, i + 3);
      const zeichen = code[i];
      let ende = i + 1;
      if (drei === '"""' || drei === "'''") {
        const zu = code.indexOf(drei, i + 3);
        ende = zu === -1 ? code.length : zu + 3;
      } else if (zeichen === '#') {
        const zu = code.indexOf('\n', i);
        ende = zu === -1 ? code.length : zu;
      } else if (zeichen === '"' || zeichen === "'") {
        while (ende < code.length && code[ende] !== zeichen && code[ende] !== '\n') ende += code[ende] === '\\' ? 2 : 1;
        ende = Math.min(ende + 1, code.length);
      } else {
        i += 1;
        continue;
      }
      for (let k = i; k < ende; k += 1) maske[k] = false;
      i = ende;
    }
    return maske;
  }

  const KLAMMERN = { '(': ')', '[': ']', '{': '}' };
  const GEGENSTUECK = { ')': '(', ']': '[', '}': '{' };

  /** Die Klammer am Cursor (direkt davor, sonst direkt dahinter) und ihr Gegenstueck:
   *  {klammer, partner} als Positionen - partner ist null, wenn die Klammer allein steht.
   *  Klammern in Texten und Kommentaren zaehlen nicht. Ohne Klammer am Cursor: null. */
  function klammerPaar(code, position) {
    const maske = codeMaske(code);
    const istKlammer = p => p >= 0 && p < code.length && maske[p] && (KLAMMERN[code[p]] || GEGENSTUECK[code[p]]);
    const klammer = istKlammer(position - 1) ? position - 1 : istKlammer(position) ? position : null;
    if (klammer === null) return null;
    const z = code[klammer];
    const auf = KLAMMERN[z] ? z : GEGENSTUECK[z];
    const zu = KLAMMERN[auf];
    const schritt = KLAMMERN[z] ? 1 : -1;
    let tiefe = 0;
    for (let p = klammer; p >= 0 && p < code.length; p += schritt) {
      if (!maske[p]) continue;
      if (code[p] === z) tiefe += 1;
      else if (code[p] === (schritt === 1 ? zu : auf)) {
        tiefe -= 1;
        if (tiefe === 0) return { klammer, partner: p };
      }
    }
    return { klammer, partner: null };
  }

  /** Einklappbare Bereiche: Kopf "def …"/"class …" und sein Rumpf (bis vor die naechste nicht leere Zeile mit
   *  hoechstens gleichem Einzug; Zeilen in """-Kommentaren beenden nichts, leere Zeilen am Ende gehoeren nicht dazu).
   *  Liefert [{start, ende, art: 'def'|'class', name, klasse, einzug, schluessel}] - Zeilennummern ab 0.
   *  schluessel ("Held.geh", bei Wiederholung "Held.geh#2") ueberdauert Aenderungen an anderen Stellen. */
  function faltbereiche(zeilen) {
    const offen = offeneKommentare(zeilen);
    const einzugVon = z => z.match(/^ */)[0].length;
    const bereiche = [];
    const klassen = [];   // offene Klassen [{einzug, name}] fuer den Schluessel
    const gesehen = {};
    zeilen.forEach((zeile, i) => {
      if (offen[i] || !zeile.trim()) return;
      const einzug = einzugVon(zeile);
      while (klassen.length && klassen[klassen.length - 1].einzug >= einzug) klassen.pop();
      const kopf = zeile.match(/^ *(def|class)\s+([A-Za-z_]\w*)/);
      if (!kopf) return;
      let ende = i;
      for (let j = i + 1; j < zeilen.length; j += 1) {
        if (!zeilen[j].trim()) continue;
        if (!offen[j] && einzugVon(zeilen[j]) <= einzug) break;
        ende = j;
      }
      const klasse = klassen.length ? klassen[klassen.length - 1].name : null;
      if (kopf[1] === 'class') klassen.push({ einzug, name: kopf[2] });
      if (ende === i) return;
      const basis = (kopf[1] === 'def' && klasse ? `${klasse}.` : '') + kopf[2];
      gesehen[basis] = (gesehen[basis] || 0) + 1;
      bereiche.push({ start: i, ende, art: kopf[1], name: kopf[2], klasse: kopf[1] === 'def' ? klasse : null, einzug,
                      schluessel: gesehen[basis] > 1 ? `${basis}#${gesehen[basis]}` : basis });
    });
    return bereiche;
  }

  /** Zeilen (ab 0), die bei diesen eingeklappten Schluesseln verborgen sind - der Kopf bleibt sichtbar. */
  function verborgeneZeilen(bereiche, eingeklappt) {
    const verborgen = new Set();
    bereiche.forEach(b => {
      if (!eingeklappt.has(b.schluessel)) return;
      for (let z = b.start + 1; z <= b.ende; z += 1) verborgen.add(z);
    });
    return verborgen;
  }

  /** Schluessel fuer "alle einklappen": jede Methode/Funktion, der Konstruktor bleibt offen; Klassen bleiben offen. */
  function alleMethoden(bereiche, ausser) {
    const offenLassen = new Set(ausser || ['__init__']);
    return bereiche.filter(b => b.art === 'def' && !offenLassen.has(b.name)).map(b => b.schluessel);
  }

  /** Enter wie in Thonny oder VS Code: Der Einzug der neuen Zeile richtet sich nach dem Text VOR dem Cursor, nicht
   *  nach der ganzen Zeile (frueher: Cursor vor "for …:" + Enter rueckte die for-Zeile ein, weil die Zeile auf ":" endet).
   *  Steht vor dem Cursor nur Einzug oder nichts, rutscht die Zeile unveraendert nach unten, darueber bleibt eine leere
   *  Zeile ohne Leerzeichen, der Cursor bleibt an seiner Stelle in der Zeile.
   *  Liefert {start, end, text, caret}: code[start, end) durch text ersetzen, danach steht der Cursor auf caret. */
  function zeilenumbruch(code, start, end = start) {
    const anfang = start <= 0 ? 0 : code.lastIndexOf('\n', start - 1) + 1;
    const vorher = code.slice(anfang, start);
    if (start === end && !vorher.trim()) return { start: anfang, end: anfang, text: '\n', caret: start + 1 };
    const einzug = vorher.match(/^ */)[0] + (vorher.trimEnd().endsWith(':') ? '    ' : '');
    return { start, end, text: '\n' + einzug, caret: start + 1 + einzug.length };
  }

  /** Hervorhebung: der Block der Cursorzeile (Zeilen ab 0) als {start, ende}. Ist die Zeile selbst ein Kopf ("…:"),
   *  ihr eigener Block; sonst die naechste Kopfzeile darueber mit KLEINEREM Einzug samt Rumpf. Leere Zeilen zaehlen mit
   *  ihren Leerzeichen: "" gehoert zu keinem Block, "    " zum umgebenden - wer den Einzug wegloescht, verlaesst den Block.
   *  Am Ende eines Blocks gehoeren leere Zeilen nur dazu, wenn sie tiefer eingerueckt sind als der Kopf, in der Mitte immer.
   *  Ohne Block: nur die Zeile selbst. (Frueher: Kopf mit gleichem Einzug zaehlte, leere Zeilen am Ende immer - die leere
   *  Zeile ganz vorne unter einer Schleife und "left(120)" nach einer inneren Schleife landeten im falschen Block.) */
  function aktiverBlock(zeilen, aktuell) {
    const einzug = z => z.match(/^ */)[0].length;
    const istKopf = z => !!z.trim() && z.trimEnd().endsWith(':');
    const zeile = zeilen[aktuell] || '';
    let kopf = istKopf(zeile) ? aktuell : -1;
    for (let i = aktuell - 1; kopf < 0 && i >= 0; i -= 1) {
      if (!zeilen[i].trim()) continue;
      if (einzug(zeilen[i]) < einzug(zeile)) {
        if (istKopf(zeilen[i])) kopf = i;
        break;
      }
    }
    if (kopf < 0) return { start: aktuell, ende: aktuell };
    const kopfEinzug = einzug(zeilen[kopf]);
    let ende = kopf;
    for (let i = kopf + 1; i < zeilen.length; i += 1) {
      if (einzug(zeilen[i]) > kopfEinzug) ende = i;
      else if (zeilen[i].trim()) break;
    }
    return { start: kopf, ende };
  }

  /** Pfeil hoch (richtung -1) oder runter (+1) von `position` aus: Ziel im Code. Spalte = `spalte` (die beim ersten
   *  Pfeil gemerkte) oder die jetzige, hoechstens bis zum Zeilenende. Zeilen mit sichtbar(nr) === false (eingeklappt)
   *  werden uebersprungen; ueber die erste Zeile hinaus geht es an den Anfang, unter die letzte ans Ende (wie im Browser).
   *  Der Editor macht Pfeil hoch/runter damit immer selbst: Chromium sprang aus leeren Zeilen und vom Zeilenanfang
   *  in Zeile 1 oder blieb stehen. */
  function senkrecht(code, position, richtung, spalte = null, sichtbar = () => true) {
    const zeilen = code.split('\n');
    const nr = code.slice(0, position).split('\n').length - 1;
    const ziel = spalte === null ? position - (position <= 0 ? 0 : code.lastIndexOf('\n', position - 1) + 1) : spalte;
    let n = nr + richtung;
    while (n >= 0 && n < zeilen.length && !sichtbar(n)) n += richtung;
    if (n < 0) return 0;
    if (n >= zeilen.length) return code.length;
    const anfang = zeilen.slice(0, n).reduce((summe, z) => summe + z.length + 1, 0);
    return anfang + Math.min(ziel, zeilen[n].length);
  }

  /** Pfeil links (richtung -1) oder rechts (+1) von `position` aus: Ziel im Code, ein Zeichen weiter (ein Paar aus
   *  zwei UTF-16-Einheiten wie ein Emoji zaehlt als eines). Am Zeilenende geht es an den Anfang der naechsten Zeile, am
   *  Zeilenanfang ans Ende der vorigen; eingeklappte Zeilen (sichtbar(nr) === false) werden uebersprungen, am Rand des
   *  Codes bleibt der Cursor stehen. Der Editor macht Pfeil links/rechts damit immer selbst: Firefox blieb in den
   *  Einzugslinien stehen und sprang am Zeilenende nicht weiter, Chromium blieb in leeren Zeilen haengen. */
  function waagerecht(code, position, richtung, sichtbar = () => true) {
    const zeileVon = p => code.slice(0, p).split('\n').length - 1;
    let ziel = position + richtung;
    if (ziel < 0 || ziel > code.length) return position;
    const imPaar = p => p > 0 && p < code.length && /[\uD800-\uDBFF]/.test(code[p - 1]) && /[\uDC00-\uDFFF]/.test(code[p]);
    if (imPaar(ziel)) ziel += richtung;
    const zeilen = code.split('\n');
    let n = zeileVon(ziel);
    if (n === zeileVon(position) || sichtbar(n)) return ziel;
    while (n >= 0 && n < zeilen.length && !sichtbar(n)) n += richtung;
    if (n < 0 || n >= zeilen.length) return position;
    const anfang = zeilen.slice(0, n).reduce((summe, z) => summe + z.length + 1, 0);
    return richtung > 0 ? anfang : anfang + zeilen[n].length;
  }

  /** Die ganzen Zeilen, die eine Auswahl von start bis end beruehrt: { von, bis } (von = Anfang der ersten Zeile,
   *  bis = Ende der letzten, ohne den Umbruch). Endet die Auswahl am Anfang einer Zeile (Spalte 0, etwa nach
   *  Umschalt+Pfeil runter), gehoert diese Zeile nicht dazu - sonst rueckte Tab sie mit ein. Ebenso eine Zeile, von
   *  der nur der Umbruch am Ende markiert ist (Auswahl beginnt am Zeilenende und reicht weiter, etwa nach oben
   *  markiert ueber den Anfang der Zeile darunter hinaus): Man sieht dort nichts markiert (Fehler vom 12.12.2026). */
  function zeilenBereich(code, start, end) {
    const anfang = end > start + 1 && code[start] === '\n' ? start + 1 : start;
    const von = anfang <= 0 ? 0 : code.lastIndexOf('\n', anfang - 1) + 1;
    const letzte = end > start && end > von && code[end - 1] === '\n' ? end - 1 : end;
    let bis = code.indexOf('\n', letzte);
    if (bis === -1) bis = code.length;
    return { von, bis };
  }

  /** Text zum Einfuegen an start..end anpassen (Strg+V, Ziehen): Ein mehrzeiliger Block behaelt die Einrueckung
   *  seiner Zeilen untereinander und wird als Ganzes an die Einfuegestelle gerueckt - wie in Thonny oder VS Code.
   *  Vorher blieb nur die erste Zeile an der Cursorspalte, die uebrigen behielten ihren alten Einzug, und der Rumpf
   *  einer kopierten Schleife stand nicht mehr unter ihrem Kopf (Fehler vom 12.12.2026).
   *  - Ziel: steht vor dem Cursor nur Leerraum, die Cursorspalte; sonst der Einzug der Cursorzeile. Ganz vorne
   *    (Spalte 0) bleibt der Block, wie er ist: ganze kopierte Zeilen behalten dort ihren Einzug.
   *  - Grundeinzug des Blocks: der kleinste Einzug seiner Zeilen. Hat die erste Zeile keinen Einzug, aber die
   *    folgenden, ist sie meist erst ab dem Text kopiert: Sie zaehlt dann wie die folgenden, endet sie auf ":"
   *    eine Stufe weniger.
   *  - Endet der Block mit einem Umbruch (ganze Zeilen kopiert, etwa mit Umschalt+Pfeil runter - der Umbruch ist
   *    nicht zu sehen): Steht hinter der Einfuegestelle in der Zeile nichts mehr, faellt er weg - sonst entstand eine
   *    ungewollte leere Zeile (Fehler vom 12.12.2026). Steht dort noch Code, rueckt der in eine eigene Zeile auf dem
   *    Ziel-Einzug.
   *  Tabs im Einzug zaehlen als vier Leerzeichen, Windows-Umbrueche werden zu "\n". Liefert den Text. */
  function einfuegen(code, start, end, text) {
    const zeilenEnde = code.indexOf('\n', end);
    const dahinter = code.slice(end, zeilenEnde === -1 ? code.length : zeilenEnde);
    let roh = String(text).replace(/\r\n?/g, '\n');
    if (roh.endsWith('\n') && dahinter.trim() === '') roh = roh.slice(0, -1);
    const zeilen = roh.split('\n')
      .map(z => z.replace(/^[ \t]+/, w => w.replace(/\t/g, '    ')));
    if (zeilen.length === 1) return zeilen[0];
    const breite = z => z.match(/^ */)[0].length;
    const leer = z => z.trim() === '';
    const zeilenStart = start <= 0 ? 0 : code.lastIndexOf('\n', start - 1) + 1;
    const davor = code.slice(zeilenStart, start);
    if (davor === '') return zeilen.join('\n');
    const ziel = davor.trim() === '' ? davor.length : breite(davor);
    const rest = zeilen.slice(1).filter(z => !leer(z)).map(breite);
    const restMin = rest.length ? Math.min(...rest) : null;
    let ersteBreite = breite(zeilen[0]);
    if (ersteBreite === 0 && !leer(zeilen[0]) && restMin !== null) {
      ersteBreite = zeilen[0].trimEnd().endsWith(':') ? Math.max(0, restMin - 4) : restMin;
    }
    const kandidaten = (leer(zeilen[0]) ? [] : [ersteBreite]).concat(rest);
    const basis = kandidaten.length ? Math.min(...kandidaten) : 0;
    const raus = zeilen.map((z, i) => {
      if (i === 0) return leer(z) ? '' : ' '.repeat(Math.max(0, ersteBreite - basis)) + z.trimStart();
      if (i === zeilen.length - 1 && z === '') return ' '.repeat(ziel);
      if (leer(z)) return '';
      return ' '.repeat(ziel + breite(z) - basis) + z.trimStart();
    });
    return raus.join('\n');   // die erste Zeile steht hinter dem, was schon vor dem Cursor ist
  }

  /** Strg+Pfeil (Mac: Wahl+Pfeil) nach rechts (richtung +1) oder links (-1): Ziel im Code - genau wie Chrome im
   *  Editor (dort nachgemessen); Firefox blieb in den Einzugslinien stehen (Fehler vom 12.12.2026).
   *  Rechts: am Zeilenende an den Anfang der naechsten Zeile. Sonst Leerraum der Zeile ueberspringen; steht der Cursor
   *  dann am Zeilenende, bleibt er dort, sonst hinter die naechste Folge gleicher Art - ein Wort (Buchstaben, Ziffern,
   *  _) oder Satzzeichen wie "(" oder "):". In "    forward(30)" von vorne: hinter forward, (, 30, ).
   *  Links: Leerraum der Zeile ueberspringen; steht der Cursor dann am Zeilenanfang, ans Ende der Zeile davor, sonst
   *  vor die Folge gleicher Art. Landet er in einer eingeklappten Zeile (sichtbar(nr) === false), geht es weiter. */
  function wortSprung(code, position, richtung, sichtbar = () => true) {
    const zeileVon = p => code.slice(0, p).split('\n').length - 1;
    let p = schritt(position);
    while (p !== position && !sichtbar(zeileVon(p))) {
      const weiter = schritt(p);
      if (weiter === p) break;
      p = weiter;
    }
    return p;

    function schritt(von) {
      const art = z => (/[ \t]/.test(z) ? 0 : /[\p{L}\p{N}_]/u.test(z) ? 1 : 2);
      let q = von;
      if (richtung > 0) {
        if (q >= code.length) return q;
        if (code[q] === '\n') return q + 1;
        while (q < code.length && art(code[q]) === 0) q += 1;
        if (q >= code.length || code[q] === '\n') return q;
        const a = art(code[q]);
        while (q < code.length && code[q] !== '\n' && art(code[q]) === a) q += 1;
        return q;
      }
      if (q <= 0) return 0;
      while (q > 0 && code[q - 1] !== '\n' && art(code[q - 1]) === 0) q -= 1;
      if (q === 0) return 0;
      if (code[q - 1] === '\n') return q - 1;
      const a = art(code[q - 1]);
      while (q > 0 && code[q - 1] !== '\n' && art(code[q - 1]) === a) q -= 1;
      return q;
    }
  }

  /** Strg+Ruecktaste (richtung -1) bzw. Strg+Entf (+1), Mac: Wahl+Ruecktaste/-Entf: Bereich { start, end }, der
   *  geloescht wird - genau das, worueber Strg+Pfeil in diese Richtung springt (wortSprung). In einer leeren Zeile
   *  verschwindet so nur diese Zeile, der Cursor steht am Ende der Zeile davor. Eine Auswahl wird ganz geloescht.
   *  Vorher loeschte der Browser selbst: Firefox nahm in einer leeren Zeile alles darunter und das letzte Wort der
   *  Zeile davor mit, Chromium klebte Zeilen zusammen (Fehler vom 13.12.2026). Eingeklappte Zeilen zaehlen hier mit,
   *  sonst verschwaende ein ganzer verborgener Rumpf.
   *  Ausnahme rueckwaerts: Steht vor dem Cursor in der Zeile nur Einzug, geht nur der Einzug weg (wie in VS Code) -
   *  Strg+Pfeil springt dort ans Ende der Zeile davor, und die Zeilen klebten zusammen. */
  function wortLoeschen(code, start, end, richtung) {
    if (start !== end) return { start: Math.min(start, end), end: Math.max(start, end) };
    if (richtung < 0) {
      const zeilenStart = start <= 0 ? 0 : code.lastIndexOf('\n', start - 1) + 1;
      if (start > zeilenStart && /^[ \t]+$/.test(code.slice(zeilenStart, start))) return { start: zeilenStart, end: start };
    }
    const ziel = wortSprung(code, start, richtung);
    return richtung < 0 ? { start: ziel, end: start } : { start, end: ziel };
  }

  return {
    AUF, ZU, zeileZerlegen, offeneKommentare, klammerPaar, platzhalter, platzhalterBei, naechsterInZeile, offenePlatzhalter, meldungOffen,
    fuelleOptionale, laufvariable, Verlauf, einfacheZeichen, faltbereiche, verborgeneZeilen, alleMethoden, zeilenumbruch, aktiverBlock,
    senkrecht, waagerecht, zeilenBereich, einfuegen, wortSprung, wortLoeschen,
  };
}));

;
/* ===== Buch: app/ventures_kern/static/js/python-editor.js ===== */
(function () {
  const keywords = new Set([
    'False', 'None', 'True', 'and', 'as', 'assert', 'break', 'class', 'continue',
    'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global',
    'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise',
    'return', 'try', 'while', 'with', 'yield'
  ]);
  const builtins = new Set(['print', 'input', 'range', 'len', 'type', 'id', 'str', 'int', 'float', 'bool', 'list', 'tuple', 'dict', 'set', 'sum', 'min', 'max', 'abs',
    'round', 'sorted', 'ord', 'chr', 'isinstance', 'super']);
  // Platzhalter und Verlauf: python-editor-core.js muss vorher geladen sein.
  const Kern = window.PythonEditorCore;
  const EINGABEN = new WeakSet();   // alle eingerichteten Editoren (Klammern beim Verschieben des Cursors)
  // Mac und iPad (melden sich als "MacIntel"): Wahl+Pfeil springt wortweise, ⌘ statt Strg in den Hinweisen
  const MAC = /Mac|iPhone|iPad/.test(navigator.platform || '');

  function escapeHtml(value) {
    return value.replace(/[&<>]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[char]));
  }

  function tokenClass(token) {
    if (keywords.has(token)) return 'tok-keyword';
    if (token === 'self') return 'tok-self';   // eigene Farbe: das Objekt selbst (wie in VS Code)
    if (builtins.has(token)) return 'tok-builtin';
    if (/^\d+(\.\d+)?$/.test(token)) return 'tok-number';
    return '';
  }

  function highlightCode(code) {
    let html = '';
    let index = 0;
    while (index < code.length) {
      const char = code[index];
      if (char === Kern.AUF) {
        const ende = code.indexOf(Kern.ZU, index);
        if (ende !== -1) {
          const name = escapeHtml(code.slice(index + 1, ende));
          html += `<span class="platzhalter"><span class="platzhalter-rand">${Kern.AUF}</span>${name}<span class="platzhalter-rand">${Kern.ZU}</span></span>`;
          index = ende + 1;
          continue;
        }
      }
      if (char === '"' || char === "'") {
        const quote = char;
        let end = index + 1;
        while (end < code.length) {
          if (code[end] === '\\') end += 2;
          else if (code[end] === quote) { end += 1; break; }
          else end += 1;
        }
        html += `<span class="tok-string">${escapeHtml(code.slice(index, end))}</span>`;
        index = end;
        continue;
      }
      const match = code.slice(index).match(/^(\b[A-Za-z_]\w*\b|\b\d+(?:\.\d+)?\b)/);
      if (match) {
        const token = match[0];
        const klass = tokenClass(token);
        html += klass ? `<span class="${klass}">${token}</span>` : escapeHtml(token);
        index += token.length;
        continue;
      }
      html += escapeHtml(char);
      index += 1;
    }
    return html;
  }

  /** offen: Steht die Zeile in einem mehrzeiligen """-Kommentar, das offene Anfuehrungszeichen. */
  function highlightLine(line, offen) {
    const indent = offen ? '' : line.match(/^ */)[0];
    let indentHtml = '';
    for (let index = 0; index < indent.length; index += 1) {
      const atLevelStart = index % 4 === 0;
      indentHtml += atLevelStart ? '<span class="indent-guide"> </span>' : ' ';
    }
    // Code und Kommentare ("# …", aber nicht in Strings, und alles in dreifachen Anfuehrungszeichen)
    const highlighted = Kern.zeileZerlegen(line.slice(indent.length), offen).teile.map(t => (t.art === 'kommentar'
      ? `<span class="tok-comment">${escapeHtml(t.text)}</span>` : highlightCode(t.text))).join('');
    // Leere Zeilen bleiben wirklich leer; ihre Höhe kommt aus dem CSS. Ein Platzhalterzeichen
    // würde beim Zählen der Cursorposition mitgezählt und den Cursor je Leerzeile verschieben.
    return indentHtml + highlighted;
  }

  function lineInfo(text, position) {
    const before = text.slice(0, position);
    const line = before.split('\n').length - 1;
    const lines = text.split('\n');
    return { line, lines };
  }

  function selectionRange(input) {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return { start: 0, end: 0 };
    const range = selection.getRangeAt(0);
    if (!input.contains(range.startContainer)) return { start: 0, end: 0 };
    const beforeStart = range.cloneRange();
    beforeStart.selectNodeContents(input);
    beforeStart.setEnd(range.startContainer, range.startOffset);
    const beforeEnd = range.cloneRange();
    beforeEnd.selectNodeContents(input);
    beforeEnd.setEnd(range.endContainer, range.endOffset);
    const start = beforeStart.toString().length;
    const end = beforeEnd.toString().length;
    // Nach oben/links markiert (Fokus vor dem Anker)? Das Neuzeichnen muss die Richtung erhalten, sonst vertauscht es
    // Anker und Fokus: Umschalt+Pfeil und Ziehen nach oben kamen nur eine Zeile weit (Fehler vom 12.12.2026).
    const rueckwaerts = start !== end && input.contains(selection.anchorNode) && input.contains(selection.focusNode)
      && codeStelle(input, selection.focusNode, selection.focusOffset) < codeStelle(input, selection.anchorNode, selection.anchorOffset);
    return { start, end, rueckwaerts };
  }

  /** Auswahl von start bis end setzen; mit rueckwaerts steht der Anker am Ende und der Fokus am Anfang (wie nach dem
   *  Markieren nach oben), damit Umschalt+Pfeil danach das richtige Ende bewegt. */
  function setSelectionRange(input, start, end = start, rueckwaerts = false) {
    const walker = document.createTreeWalker(input, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    let node = walker.nextNode();
    let position = 0;
    let startSet = false;
    let endSet = false;
    while (node) {
      const nextPosition = position + node.nodeValue.length;
      if (!startSet && start <= nextPosition) {
        range.setStart(node, Math.max(0, start - position));
        startSet = true;
      }
      if (!endSet && end <= nextPosition) {
        range.setEnd(node, Math.max(0, end - position));
        endSet = true;
        break;
      }
      position = nextPosition;
      node = walker.nextNode();
    }
    if (!startSet) range.setStart(input, input.childNodes.length);
    if (!endSet) range.setEnd(input, input.childNodes.length);
    // In einer leeren Zeile gibt es keinen Textknoten; der Cursor gehört dann in deren Zeilen-Element.
    const emptyStart = emptyLineAt(input, start);
    if (emptyStart) range.setStart(emptyStart, 0);
    const emptyEnd = emptyLineAt(input, end);
    if (emptyEnd) range.setEnd(emptyEnd, 0);
    const selection = window.getSelection();
    if (rueckwaerts && start !== end) {
      selection.setBaseAndExtent(range.endContainer, range.endOffset, range.startContainer, range.startOffset);
      return;
    }
    selection.removeAllRanges();
    selection.addRange(range);
  }

  /** Stelle im Code zu einem Punkt im DOM (Knoten + Versatz), wie selectionRange fuer ein Ende der Auswahl. */
  function codeStelle(input, knoten, versatz) {
    const bis = document.createRange();
    bis.selectNodeContents(input);
    bis.setEnd(knoten, versatz);
    return bis.toString().length;
  }

  /** Punkt im DOM zu einer Stelle im Code (Gegenstueck zu codeStelle; leere Zeile: ihr Zeilen-Element). */
  function domStelle(input, position) {
    const leer = emptyLineAt(input, position);
    if (leer) return { knoten: leer, versatz: 0 };
    const walker = document.createTreeWalker(input, NodeFilter.SHOW_TEXT);
    let bisher = 0;
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (position <= bisher + node.nodeValue.length) return { knoten: node, versatz: position - bisher };
      bisher += node.nodeValue.length;
    }
    return { knoten: input, versatz: input.childNodes.length };
  }

  /** Zielzeile eines Pfeils ins Bild holen, nur senkrecht. scrollIntoView verschob sonst auch seitlich - sogar den
   *  Rahmen des Editors (.python-code-shell, overflow: hidden), und die Zeilennummern verschwanden. */
  function zeileInsBild(zeile) {
    const seitlich = [];
    for (let e = zeile.parentElement; e; e = e.parentElement) seitlich.push([e, e.scrollLeft]);
    const fenster = window.scrollX;
    zeile.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    seitlich.forEach(([e, links]) => { if (e.scrollLeft !== links) e.scrollLeft = links; });
    if (window.scrollX !== fenster) window.scrollTo(fenster, window.scrollY);
  }

  /** Pfeil hoch/runter immer selbst ausfuehren, nie dem Browser ueberlassen: Chromium findet aus leeren Zeilen (nur
   *  ::before, kein Text) und vom Zeilenanfang (Cursor im Umbruch zwischen zwei Zeilen) keinen Weg - Pfeil hoch sprang
   *  in Zeile 1, Pfeil runter blieb stehen. Firefox uebersprang eine leere Zeile. Die Spalte vom ersten Pfeil einer
   *  Folge bleibt gemerkt (input.pfeilSpalte), damit man nach einer kurzen oder leeren Zeile wieder in derselben Spalte
   *  landet - aber nur, solange der Cursor noch dort steht, wo der letzte Pfeil ihn hingesetzt hat, und der Code gleich
   *  ist (sonst hat ihn etwas anderes bewegt: Klick, Tippen, Suche, setCode). Liefert false nur, wenn der Cursor nicht
   *  im Editor steht. */
  function pfeilSenkrecht(input, richtung, erweitern) {
    const auswahl = window.getSelection();
    if (!auswahl || !auswahl.rangeCount || !input.contains(auswahl.focusNode)) return false;
    const code = codeOf(input);
    const fokus = codeStelle(input, auswahl.focusNode, auswahl.focusOffset);
    const gemerkt = input.pfeilSpalte;
    const spalte = gemerkt && gemerkt.stelle === fokus && gemerkt.code === code ? gemerkt.spalte : fokus - zeilenAnfang(code, fokus);
    const zeilen = input.querySelectorAll('.python-line');
    const ziel = Kern.senkrecht(code, fokus, richtung, spalte, n => !zeilen[n] || zeilen[n].getClientRects().length > 0);
    input.pfeilSpalte = { spalte, stelle: ziel, code };
    if (erweitern) {
      const basis = codeStelle(input, auswahl.anchorNode, auswahl.anchorOffset);
      const a = domStelle(input, basis);
      const z = domStelle(input, ziel);
      auswahl.setBaseAndExtent(a.knoten, a.versatz, z.knoten, z.versatz);
    } else {
      setSelectionRange(input, ziel);
    }
    const zeile = zeilen[code.slice(0, ziel).split('\n').length - 1];
    if (zeile) zeileInsBild(zeile);   // wie der Browser: die Zielzeile bleibt im Bild
    return true;
  }

  /** Pfeil links/rechts immer selbst ausfuehren (Ziel aus Kern.waagerecht): Firefox kam nicht durch die Einzugslinien
   *  (inline-block) und sprang am Zeilenende nicht in die naechste Zeile, Chromium blieb in leeren Zeilen haengen.
   *  Ohne Umschalt faellt eine Auswahl wie im Browser auf ihren Anfang (links) bzw. ihr Ende (rechts) zusammen.
   *  Mit wort (Strg+Pfeil, Mac: Wahl+Pfeil) springt er wortweise (Kern.wortSprung) - auch das blieb in Firefox im
   *  Einzug haengen. Liefert false nur, wenn der Cursor nicht im Editor steht. */
  function pfeilWaagerecht(input, richtung, erweitern, wort = false) {
    const auswahl = window.getSelection();
    if (!auswahl || !auswahl.rangeCount || !input.contains(auswahl.focusNode)) return false;
    const code = codeOf(input);
    const fokus = codeStelle(input, auswahl.focusNode, auswahl.focusOffset);
    const basis = codeStelle(input, auswahl.anchorNode, auswahl.anchorOffset);
    const zeilen = input.querySelectorAll('.python-line');
    let ziel;
    const sichtbar = n => !zeilen[n] || zeilen[n].getClientRects().length > 0;
    if (wort) ziel = Kern.wortSprung(code, fokus, richtung, sichtbar);
    else if (!erweitern && basis !== fokus) ziel = richtung < 0 ? Math.min(basis, fokus) : Math.max(basis, fokus);
    else ziel = Kern.waagerecht(code, fokus, richtung, sichtbar);
    if (erweitern) {
      const a = domStelle(input, basis);
      const z = domStelle(input, ziel);
      auswahl.setBaseAndExtent(a.knoten, a.versatz, z.knoten, z.versatz);
    } else {
      setSelectionRange(input, ziel);
    }
    const zeile = zeilen[code.slice(0, ziel).split('\n').length - 1];
    if (zeile) zeileInsBild(zeile);
    cursorWaagerechtImBild(input);
    return true;
  }

  /** Nach einer Eingabe (Enter, Tippen, Einfuegen, Loeschen) die Zeile des Cursors ins Bild holen: render() setzt den
   *  Cursor selbst (innerHTML + setSelectionRange), dabei scrollt kein Browser mit - Enter in der letzten sichtbaren
   *  Zeile schob den Cursor sonst unten aus dem Editor (Bildschirmaufnahme 13.12.2026). */
  function cursorInsBild(input) {
    const code = codeOf(input);
    const caret = Math.min(Number(input.dataset.caret || 0), code.length);
    const zeile = input.querySelectorAll('.python-line')[code.slice(0, caret).split('\n').length - 1];
    if (zeile) zeileInsBild(zeile);
    cursorWaagerechtImBild(input);
  }

  /** Lange Zeilen scrollen seitlich (white-space: pre): den Cursor wie der Browser sichtbar halten. */
  function cursorWaagerechtImBild(input) {
    const auswahl = window.getSelection();
    if (!auswahl.rangeCount) return;
    const bereich = auswahl.getRangeAt(0).cloneRange();
    bereich.setStart(auswahl.focusNode, auswahl.focusOffset);
    bereich.collapse(true);
    const punkt = bereich.getClientRects()[0];
    if (!punkt) return;
    const rahmen = input.getBoundingClientRect();
    const rand = 24;
    if (punkt.left < rahmen.left + rand) input.scrollLeft -= rahmen.left + rand - punkt.left;
    else if (punkt.right > rahmen.left + input.clientWidth - rand) input.scrollLeft += punkt.right - (rahmen.left + input.clientWidth - rand);
  }

  /** Wo die Zeile beginnt, in der `position` liegt. Achtung: lastIndexOf(umbruch, -1) findet einen
   *  Umbruch an Stelle 0 - ohne die Abfrage war eine leere erste Zeile nicht erreichbar. */
  function zeilenAnfang(code, position) {
    return position <= 0 ? 0 : code.lastIndexOf('\n', position - 1) + 1;
  }

  /** Das Zeilen-Element, wenn `position` in einer leeren Zeile liegt, sonst null. */
  function emptyLineAt(input, position) {
    const code = codeOf(input);
    if (position > code.length) return null;
    const lineStart = zeilenAnfang(code, position);
    const lineEnd = code.indexOf('\n', position);
    if (lineStart !== position || (lineEnd !== -1 ? lineEnd : code.length) !== position) return null;
    const index = code.slice(0, position).split('\n').length - 1;
    const line = input.querySelectorAll('.python-line')[index];
    return line && !line.textContent ? line : null;
  }

  /** Block der Cursorzeile fuer die Hervorhebung - Logik im Kern (aktiverBlock), dort getestet. */
  function blockRange(lines, current) {
    const block = Kern.aktiverBlock(lines, current);
    return { start: block.start, end: block.ende };
  }

  /** Startposition der leeren Zeile unter dem Mausklick - null, wenn dort keine leere Zeile ist
   *  oder gerade Text markiert wird. */
  function leereZeileUnter(input, event) {
    const { start, end } = selectionRange(input);
    if (start !== end) return null;
    const zeilen = [...input.querySelectorAll('.python-line')];
    const nr = zeilen.findIndex(zeile => {
      const rahmen = zeile.getBoundingClientRect();
      return event.clientY >= rahmen.top && event.clientY < rahmen.bottom;
    });
    const code = codeOf(input).split('\n');
    if (nr < 0 || code[nr] !== '') return null;
    return code.slice(0, nr).reduce((summe, zeile) => summe + zeile.length + 1, 0);
  }

  function codeOf(input) {
    return input.dataset.code || '';
  }

  function replaceCode(input, start, end, value) {
    const code = codeOf(input);
    input.dataset.code = code.slice(0, start) + value + code.slice(end);
    return start + value.length;
  }

  /** Markierung der gerade laufenden Zeile umhaengen, ohne neu zu rendern und
   *  ohne den Cursor anzufassen – das passiert pro Abspielschritt. */
  function paintRunLine(input) {
    const runLine = Number(input.dataset.runLine || 0);
    input.querySelectorAll('.python-line').forEach((span, index) => {
      span.classList.toggle('run-line', index + 1 === runLine);
    });
  }

  /** Klammer am Cursor und ihr Gegenstueck markieren (CSS Custom Highlight API, ohne das HTML
   *  anzufassen - der Cursor bleibt, wo er ist). Steht die Klammer allein, wird sie rot. */
  function markiereKlammern(input) {
    if (!window.CSS || !CSS.highlights || typeof Highlight === 'undefined') return;
    CSS.highlights.delete('klammer-paar');
    CSS.highlights.delete('klammer-allein');
    if (document.activeElement !== input) return;
    const auswahl = selectionRange(input);
    if (auswahl.start !== auswahl.end) return;
    const paar = Kern.klammerPaar(codeOf(input), auswahl.start);
    if (!paar) return;
    const bereiche = [paar.klammer, paar.partner].filter(p => p !== null).map(p => zeichenBereich(input, p)).filter(Boolean);
    if (bereiche.length) CSS.highlights.set(paar.partner === null ? 'klammer-allein' : 'klammer-paar', new Highlight(...bereiche));
  }

  /** Range ueber genau ein Zeichen an Position `position` des Codes. */
  function zeichenBereich(input, position) {
    const walker = document.createTreeWalker(input, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    let stelle = 0;
    while (node) {
      const ende = stelle + node.nodeValue.length;
      if (position < ende) {
        const range = document.createRange();
        range.setStart(node, position - stelle);
        range.setEnd(node, position - stelle + 1);
        return range;
      }
      stelle = ende;
      node = walker.nextNode();
    }
    return null;
  }

  function optionenVon(input) {
    return input.optionen || { hervorhebung: true, faltbar: true };
  }

  function eingeklapptVon(input) {
    if (!input.eingeklappt) input.eingeklappt = new Set();
    return input.eingeklappt;
  }

  /** Eingeklappte Bereiche, in denen eine dieser Zeilen (ab 0) liegt, wieder aufklappen - der Cursor, eine
   *  Fehler- oder Laufzeile und Suchtreffer sollen nie verborgen sein. */
  function aufklappenFuer(input, bereiche, zeilen) {
    const eingeklappt = eingeklapptVon(input);
    bereiche.forEach(b => {
      if (eingeklappt.has(b.schluessel) && zeilen.some(z => z > b.start && z <= b.ende)) eingeklappt.delete(b.schluessel);
    });
  }

  function render(editor, selection) {
    const input = editor.querySelector('.python-code-input');
    const selected = selection || selectionRange(input);
    const code = codeOf(input);
    const { line, lines } = lineInfo(code, selected.start);
    const optionen = optionenVon(input);
    const active = optionen.hervorhebung ? blockRange(lines, line) : { start: -1, end: -1 };
    const errorLine = Number(input.dataset.errorLine || 0);
    const runLine = Number(input.dataset.runLine || 0);
    const offen = Kern.offeneKommentare(lines);
    // Methoden einklappen: der verborgene Rumpf bleibt als Text im DOM (Cursor, Kopieren, getCode zaehlen weiter richtig)
    const bereiche = optionen.faltbar ? Kern.faltbereiche(lines) : [];
    const eingeklappt = eingeklapptVon(input);
    const gueltig = new Set(bereiche.map(b => b.schluessel));
    [...eingeklappt].forEach(k => { if (!gueltig.has(k)) eingeklappt.delete(k); });
    aufklappenFuer(input, bereiche, [line, lineInfo(code, selected.end).line, errorLine - 1, runLine - 1].filter(z => z >= 0));
    const verborgen = Kern.verborgeneZeilen(bereiche, eingeklappt);
    const kopf = {};
    bereiche.forEach(b => { kopf[b.start] = b; });
    let html = '';
    let inFalte = false;
    lines.forEach((text, index) => {
      const classes = ['python-line'];
      if (index >= active.start && index <= active.end) classes.push('active-block');
      if (index + 1 === runLine) classes.push('run-line');
      if (index + 1 === errorLine) classes.push('error-line');
      let falte = '';
      if (kopf[index]) {
        classes.push('faltbar');
        if (eingeklappt.has(kopf[index].schluessel)) classes.push('gefaltet');
        if (input.gedaempft && input.gedaempft.has(kopf[index].schluessel)) classes.push('gedaempft');
        falte = ` data-falte="${escapeHtml(kopf[index].schluessel)}"`;
      }
      const zeile = `<span class="${classes.join(' ')}" data-nr="${index + 1}"${falte}>${highlightLine(text, offen[index])}</span>`;
      const versteckt = verborgen.has(index);
      if (versteckt && !inFalte) { html += '<span class="python-fold-body">'; inFalte = true; }
      if (!versteckt && inFalte) { html += '</span>'; inFalte = false; }
      html += (index ? '\n' : '') + zeile;
    });
    if (inFalte) html += '</span>';
    input.innerHTML = html;
    const leiste = editor.faltLeiste;
    if (leiste) leiste.hidden = !bereiche.some(b => b.art === 'def');
    const boundedStart = Math.min(selected.start, code.length);
    const boundedEnd = Math.min(selected.end, code.length);
    setSelectionRange(input, boundedStart, boundedEnd, Boolean(selected.rueckwaerts));
    // Letzte Cursorposition merken: Einfuegen per Palette passiert, waehrend der Editor keinen Fokus hat.
    input.dataset.caret = String(boundedStart);
    input.dataset.caretEnde = String(boundedEnd);
    markiereKlammern(input);
    verlaufVon(input).merke(code, { start: boundedStart, end: boundedEnd }, input.dataset.aenderung, Date.now());
    delete input.dataset.aenderung;
    saveDraft(editor, code);
    if (code !== input.dataset.lastCode) {
      input.dataset.lastCode = code;
      editor.dispatchEvent(new CustomEvent('python-change', { detail: { code } }));
    }
  }

  function verlaufVon(input) {
    if (!input.verlauf) input.verlauf = new Kern.Verlauf();
    return input.verlauf;
  }

  /** Strg+Z (richtung -1) bzw. Strg+Y (richtung +1). */
  function blaettern(editor, richtung) {
    const input = editor.querySelector('.python-code-input');
    const verlauf = verlaufVon(input);
    const stand = richtung < 0 ? verlauf.zurueck() : verlauf.vor();
    if (!stand) return;
    input.dataset.code = stand.code;
    delete input.dataset.errorLine;
    delete input.dataset.runLine;
    render(editor, stand.auswahl);
  }

  /** Nach dem Einfuegen die erste Luecke im eingefuegten Bereich markieren, damit man sofort tippen kann. */
  function ersteLueckeIn(input, von, bis) {
    return Kern.platzhalter(codeOf(input)).find(p => p.start >= von && p.end <= bis) || null;
  }

  /** Fuegt Text ein: in einer leeren Zeile an deren Stelle, sonst als neue Zeile darunter. */
  function insertSnippet(editor, text) {
    const input = editor.querySelector('.python-code-input');
    const code = codeOf(input);
    const caret = Math.min(Number(input.dataset.caret || code.length), code.length);
    const lineStart = zeilenAnfang(code, caret);
    let lineEnd = code.indexOf('\n', caret);
    if (lineEnd === -1) lineEnd = code.length;
    const line = code.slice(lineStart, lineEnd);
    let value;
    let von;
    if (!line.trim()) {
      value = line + text.replace(/\n/g, '\n' + line);
      input.dataset.code = code.slice(0, lineStart) + value + code.slice(lineEnd);
      von = lineStart;
    } else {
      const indent = line.match(/^ */)[0] + (line.trimEnd().endsWith(':') ? '    ' : '');
      value = '\n' + indent + text.replace(/\n/g, '\n' + indent);
      input.dataset.code = code.slice(0, lineEnd) + value + code.slice(lineEnd);
      von = lineEnd;
    }
    const position = von + value.length;
    delete input.dataset.errorLine;
    render(editor, ersteLueckeIn(input, von, position) || { start: position, end: position });
    input.focus();
  }

  /** Einfuegen aus der Palette. Die Vorschlaege sind nicht an ein Objekt gebunden:
   *  Wer "held." schreibt und dann geh() anklickt, bekommt "held.geh()".
   *
   *  - endet mit '.'  -> Bruchstueck (self.), der Cursor bleibt dahinter
   *  - endet mit ':'  -> Baustein, kommt in eine eigene Zeile, danach eine eingerueckte
   *  - sonst          -> Methode, kommt an den Cursor, danach die naechste Zeile
   */
  function insertFromPalette(editor, text, praefix, springen = true) {
    const input = editor.querySelector('.python-code-input');
    const code = codeOf(input);
    const caret = Math.min(Number(input.dataset.caret || code.length), code.length);
    const lineStart = zeilenAnfang(code, caret);
    let lineEnd = code.indexOf('\n', caret);
    if (lineEnd === -1) lineEnd = code.length;
    const zeile = code.slice(lineStart, lineEnd);
    const einzug = zeile.match(/^ */)[0];
    // Schleife in einer Schleife: j statt i, darin k …
    if (text.includes('for ⟨i⟩')) text = text.replace('for ⟨i⟩', `for ⟨${Kern.laufvariable(code, caret, einzug)}⟩`);
    // Steht der Cursor in einer Luecke, ersetzt das Eingefuegte die ganze Luecke:
    // "while ⟨bedingung⟩:" und dann ist_auf_coin() ergibt "while held.ist_auf_coin():".
    const caretEnde = Math.min(Number(input.dataset.caretEnde || caret), code.length);
    const luecke = Kern.platzhalterBei(code, caret);
    const inLuecke = luecke && (caretEnde === caret || (caret === luecke.start && caretEnde === luecke.end));
    const von = inLuecke ? luecke.start : caret;
    const bis = inLuecke ? luecke.end : caret;
    // Cursor am Anfang einer Zeile mit Inhalt: Dann gehoert das Neue davor, nicht dahinter.
    // Sonst liesse sich vor der ersten Zeile nie etwas einfuegen.
    const amZeilenanfang = !inLuecke && caret === caretEnde && zeile.trim() !== ''
      && code.slice(lineStart, caret).trim() === '';
    const mehrereZeilen = !inLuecke && caretEnde > caret && code.slice(caret, caretEnde).includes('\n');
    let position;

    if (text.endsWith('.')) {
      position = replaceCode(input, von, bis, text);
    } else if (text.trimEnd().endsWith(':') && (amZeilenanfang || mehrereZeilen)) {
      // Ein Block umschliesst die Zeile (bzw. die markierten Zeilen): Sie wird sein Rumpf.
      const bereich = zeilenBereich(code, caret, caretEnde);
      const zeilen = code.slice(bereich.von, bereich.bis);
      const kopfEinzug = zeilen.match(/^ */)[0];
      const wert = kopfEinzug + text.trim() + '\n' + zeilen.replace(/^/gm, '    ');
      replaceCode(input, bereich.von, bereich.bis, wert);
      render(editor, ersteLueckeIn(input, bereich.von, bereich.von + wert.length)
        || { start: bereich.von + wert.length, end: bereich.von + wert.length });
      input.focus();
      return;
    } else if (text.trimEnd().endsWith(':')) {
      const tiefer = einzug + '    ';
      let anfang;
      if (zeile.trim()) {
        const wert = '\n' + einzug + text.trim() + '\n' + tiefer;
        anfang = lineEnd;
        position = replaceCode(input, lineEnd, lineEnd, wert);
      } else {
        const wert = einzug + text.trim() + '\n' + tiefer;
        anfang = lineStart;
        position = replaceCode(input, lineStart, lineEnd, wert);
      }
      const ersteLuecke = ersteLueckeIn(input, anfang, position);
      if (ersteLuecke) {
        render(editor, ersteLuecke);
        input.focus();
        return;
      }
    } else {
      // Praefix nur, wenn nicht schon ein Objekt vor dem Cursor steht:
      // Wer "knappe." selbst tippt, bekommt kein zweites "held." davor.
      const davor = code.slice(lineStart, von);
      const schonObjekt = /[A-Za-z_][A-Za-z0-9_]*\.$/.test(davor);
      const einfuegen = praefix && !schonObjekt ? praefix + text : text;
      if (amZeilenanfang) {
        // Als eigene Zeile darueber. Der Cursor bleibt vor der alten Zeile, so landen
        // mehrere Klicks nacheinander in der richtigen Reihenfolge.
        const neueZeile = einzug + einfuegen + '\n';
        replaceCode(input, lineStart, lineStart, neueZeile);
        const luckeNeu = ersteLueckeIn(input, lineStart, lineStart + neueZeile.length);
        const zurueck = lineStart + neueZeile.length + einzug.length;
        render(editor, luckeNeu || { start: zurueck, end: zurueck });
        input.focus();
        return;
      }
      const nachher = replaceCode(input, von, bis, einfuegen);
      const eigeneLuecke = ersteLueckeIn(input, von, nachher);
      if (eigeneLuecke) {
        render(editor, eigeneLuecke);
        input.focus();
        return;
      }
      if (!springen) {
        // Anfrage: Hier fehlt noch der Vergleich, also bleibt der Cursor dahinter.
        setSelectionRange(input, nachher);
        render(editor, { start: nachher, end: nachher });
        input.focus();
        return;
      }
      const neu = codeOf(input);
      let naechste = neu.indexOf('\n', nachher);
      if (naechste === -1) {
        position = replaceCode(input, neu.length, neu.length, '\n' + einzug);
      } else {
        // Hinter den Einzug der naechsten Zeile, damit man dort weiterschreibt.
        naechste += 1;
        const rest = neu.slice(naechste);
        position = naechste + (rest.match(/^ */) || [''])[0].length;
      }
    }
    render(editor, { start: position, end: position });
    input.focus();
  }

  function replaceSelection(input, value) {
    const { start, end } = selectionRange(input);
    const caret = replaceCode(input, start, end, value);
    setSelectionRange(input, caret);
    return caret;
  }

  /** Einfuegen (Strg+V, iPad): mehrzeilige Bloecke an die Einrueckung der Einfuegestelle anpassen (Kern.einfuegen). */
  function einfuegenAngepasst(input, text) {
    const { start, end } = selectionRange(input);
    return replaceSelection(input, Kern.einfuegen(codeOf(input), start, end, Kern.einfacheZeichen(text)));
  }

  /** Ganze Zeilen der Auswahl - im Kern (zeilenBereich), dort getestet. */
  function zeilenBereich(code, start, end) {
    return Kern.zeilenBereich(code, start, end);
  }

  /** Alle Zeilen der Auswahl um eine Stufe einruecken (wie in Thonny oder VS Code).
   *  Ohne Auswahl bleibt es beim Einfuegen von vier Leerzeichen. */
  function indentSelection(input) {
    const { start, end, rueckwaerts } = selectionRange(input);
    const code = codeOf(input);
    if (start === end || !code.slice(start, end).includes('\n')) {
      const caret = replaceCode(input, start, end, '    ');
      setSelectionRange(input, caret);
      return { start: caret, end: caret };
    }
    const { von, bis } = zeilenBereich(code, start, end);
    const neu = code.slice(von, bis).replace(/^/gm, '    ');
    input.dataset.code = code.slice(0, von) + neu + code.slice(bis);
    setSelectionRange(input, von, von + neu.length, rueckwaerts);
    return { start: von, end: von + neu.length, rueckwaerts };
  }

  /** Gegenstueck: eine Stufe zurueck. Zeilen ohne Einrueckung bleiben stehen. */
  function unindentSelection(input) {
    const { start, end, rueckwaerts } = selectionRange(input);
    const code = codeOf(input);
    const { von, bis } = zeilenBereich(code, start, end);
    const neu = code.slice(von, bis).replace(/^ {1,4}/gm, '');
    input.dataset.code = code.slice(0, von) + neu + code.slice(bis);
    const mehrzeilig = code.slice(start, end).includes('\n');
    if (mehrzeilig) {
      setSelectionRange(input, von, von + neu.length, rueckwaerts);
      return { start: von, end: von + neu.length, rueckwaerts };
    }
    // Einzelne Zeile: Cursor dort lassen, wo er war - um das Entfernte verschoben.
    const weniger = (bis - von) - neu.length;
    const caret = Math.max(von, start - weniger);
    setSelectionRange(input, caret);
    return { start: caret, end: caret };
  }

  function removeBackward(input) {
    const { start, end } = selectionRange(input);
    if (start !== end) return replaceCode(input, start, end, '');
    if (start === 0) return 0;
    return replaceCode(input, start - 1, start, '');
  }

  function removeForward(input) {
    const { start, end } = selectionRange(input);
    const code = codeOf(input);
    if (start !== end) return replaceCode(input, start, end, '');
    if (start >= code.length) return start;
    return replaceCode(input, start, start + 1, '');
  }

  async function runCode(editor) {
    const button = editor.querySelector('[data-python-run]');
    const consoleBox = editor.querySelector('.python-console');
    const code = Kern.fuelleOptionale(codeOf(editor.querySelector('.python-code-input')));
    const offen = Kern.offenePlatzhalter(code);
    if (offen.length) {
      consoleBox.textContent = Kern.meldungOffen(offen);
      consoleBox.classList.add('python-console-error');
      return;
    }
    button.disabled = true;
    consoleBox.classList.remove('python-console-error');
    consoleBox.textContent = 'Wird ausgeführt ...';
    // Eine Spielwelt neben dem Editor bestellt den Mitschnitt ihrer Variablen und freigegebene Module.
    const request = { code };
    if (editor.dataset.trace) request.trace = JSON.parse(editor.dataset.trace);
    if (editor.dataset.modules) request.modules = JSON.parse(editor.dataset.modules);
    editor.dispatchEvent(new CustomEvent('python-run-start'));
    try {
      const response = await fetch(editor.dataset.runUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request)
      });
      const result = await response.json();
      const output = [result.stdout, result.stderr].filter(Boolean).join('\n');
      consoleBox.textContent = output || '(keine Ausgabe)';
      if (!result.ok) consoleBox.classList.add('python-console-error');
      editor.dispatchEvent(new CustomEvent('python-run', { detail: result }));
    } catch (error) {
      consoleBox.textContent = 'Ausführung fehlgeschlagen.';
      consoleBox.classList.add('python-console-error');
    } finally {
      button.disabled = false;
    }
  }

  /** Entwurf im Browser merken, damit Code beim Neuladen nicht verloren geht. */
  function loadDraft(editor) {
    if (!editor.dataset.draftKey) return null;
    try { return window.localStorage.getItem(editor.dataset.draftKey); } catch (error) { return null; }
  }

  function saveDraft(editor, code) {
    if (!editor.dataset.draftKey) return;
    try {
      const input = editor.querySelector('.python-code-input');
      if (code === input.dataset.initialCode) window.localStorage.removeItem(editor.dataset.draftKey);
      else window.localStorage.setItem(editor.dataset.draftKey, code);
    } catch (error) { /* Ohne Speicher arbeitet der Editor einfach ohne Entwurf. */ }
  }

  /** Suchen & Ersetzen (Strg + H oder api.suchen()): Leiste ueber dem Code, z. B. OOPventure 43A
   *  ("self.x" -> "self.__x" in allen Methoden). Gross-/Kleinschreibung zaehlt, Rueckgaengig geht wie sonst. */
  function suchleiste(editor) {
    let leiste = editor.suchleiste;
    if (leiste) return leiste;
    const input = editor.querySelector('.python-code-input');
    leiste = document.createElement('div');
    leiste.className = 'python-suche';
    leiste.hidden = true;
    leiste.innerHTML = `<input type="text" data-suche placeholder="Suchen" aria-label="Suchen" spellcheck="false" autocapitalize="off" autocomplete="off">
      <input type="text" data-ersetze placeholder="Ersetzen durch" aria-label="Ersetzen durch" spellcheck="false" autocapitalize="off" autocomplete="off">
      <button type="button" data-suche-weiter title="Nächste Stelle markieren (Enter)">Weiter</button>
      <button type="button" data-suche-ersetzen title="Markierte Stelle ersetzen">Ersetzen</button>
      <button type="button" data-suche-alle>Alle ersetzen</button>
      <span class="python-suche-info" role="status"></span>
      <button type="button" data-suche-zu class="python-suche-zu" aria-label="Suchen schließen">×</button>`;
    // Vor dem Editor, nicht darin: Manche Seiten legen den Editor als festes Raster an (OOPventure)
    editor.parentNode.insertBefore(leiste, editor);
    editor.suchleiste = leiste;
    const feld = leiste.querySelector('[data-suche]');
    const ersatzFeld = leiste.querySelector('[data-ersetze]');
    const info = leiste.querySelector('.python-suche-info');
    const nurLesen = () => input.getAttribute('contenteditable') === 'false';
    const anzahl = () => (feld.value ? codeOf(input).split(feld.value).length - 1 : 0);
    const zeigeAnzahl = () => { info.textContent = feld.value ? `${anzahl()} Treffer` : ''; };
    function weiter() {
      const such = feld.value;
      if (!such) return;
      const code = codeOf(input);
      const ab = Number(input.dataset.caretEnde || 0);
      let stelle = code.indexOf(such, ab);
      if (stelle < 0) stelle = code.indexOf(such);   // am Ende wieder von vorn
      if (stelle < 0) { info.textContent = 'Nicht gefunden'; return; }
      render(editor, { start: stelle, end: stelle + such.length });
      const zeile = input.querySelectorAll('.python-line')[lineInfo(code, stelle).line];
      if (zeile) zeile.scrollIntoView({ block: 'nearest' });
      zeigeAnzahl();
    }
    function ersetzen() {
      const such = feld.value;
      if (!such) return;
      if (nurLesen()) { info.textContent = 'Diese Datei lässt sich nicht ändern.'; return; }
      const start = Number(input.dataset.caret || 0);
      const ende = Number(input.dataset.caretEnde || 0);
      if (codeOf(input).slice(start, ende) !== such) { weiter(); return; }   // erst eine Stelle markieren
      const caret = replaceCode(input, start, ende, ersatzFeld.value);
      render(editor, { start: caret, end: caret });
      weiter();
      zeigeAnzahl();
    }
    function alleErsetzen() {
      const such = feld.value;
      if (!such) return;
      if (nurLesen()) { info.textContent = 'Diese Datei lässt sich nicht ändern.'; return; }
      const n = anzahl();
      if (!n) { info.textContent = 'Nicht gefunden'; return; }
      input.dataset.code = codeOf(input).split(such).join(ersatzFeld.value);
      delete input.dataset.errorLine;
      render(editor, { start: 0, end: 0 });
      info.textContent = `${n} ${n === 1 ? 'Stelle' : 'Stellen'} ersetzt`;
    }
    feld.addEventListener('input', () => { input.dataset.caretEnde = input.dataset.caret || '0'; zeigeAnzahl(); });
    feld.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); weiter(); } });
    ersatzFeld.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ersetzen(); } });
    leiste.addEventListener('keydown', e => { if (e.key === 'Escape') { leiste.hidden = true; input.focus(); } });
    leiste.querySelector('[data-suche-weiter]').addEventListener('click', weiter);
    leiste.querySelector('[data-suche-ersetzen]').addEventListener('click', ersetzen);
    leiste.querySelector('[data-suche-alle]').addEventListener('click', alleErsetzen);
    leiste.querySelector('[data-suche-zu]').addEventListener('click', () => { leiste.hidden = true; });
    // Neuer Inhalt (anderer Datei-Reiter): Trefferzahl neu
    editor.addEventListener('python-change', () => { if (!leiste.hidden) zeigeAnzahl(); });
    return leiste;
  }

  function sucheOeffnen(editor) {
    const input = editor.querySelector('.python-code-input');
    const leiste = suchleiste(editor);
    leiste.hidden = false;
    const feld = leiste.querySelector('[data-suche]');
    // Markierter Text (eine Zeile) wird gleich zum Suchbegriff
    const markiert = codeOf(input).slice(Number(input.dataset.caret || 0), Number(input.dataset.caretEnde || 0));
    if (markiert && !markiert.includes('\n')) feld.value = markiert;
    feld.focus();
    feld.select();
    feld.dispatchEvent(new Event('input'));
  }

  /** Methoden ein-/ausklappen. art: 'alle' (alle Methoden ausser dem Konstruktor) | 'keine' | Schluessel (umschalten). */
  function falten(editor, art) {
    const input = editor.querySelector('.python-code-input');
    const lines = codeOf(input).split('\n');
    const bereiche = Kern.faltbereiche(lines);
    const eingeklappt = eingeklapptVon(input);
    if (art === 'alle') Kern.alleMethoden(bereiche).forEach(k => eingeklappt.add(k));
    else if (art === 'keine') eingeklappt.clear();
    else if (eingeklappt.has(art)) eingeklappt.delete(art);
    else eingeklappt.add(art);
    // Steht der Cursor in einem Rumpf, der jetzt zugeht, wandert er ans Ende von dessen Kopfzeile
    let start = Number(input.dataset.caret || 0);
    const zeile = lineInfo(codeOf(input), start).line;
    const zu = bereiche.find(b => eingeklappt.has(b.schluessel) && zeile > b.start && zeile <= b.ende);
    if (zu) start = lines.slice(0, zu.start + 1).join('\n').length;
    render(editor, { start, end: start });
  }

  function faltLeiste(editor) {
    const shell = editor.querySelector('.python-code-shell');
    if (!shell || editor.faltLeiste) return;
    const leiste = document.createElement('div');
    leiste.className = 'python-falt-leiste';
    leiste.hidden = true;
    leiste.innerHTML = '<button type="button" data-falten="alle" title="Alle Methoden einklappen (der Konstruktor bleibt offen)" aria-label="Alle Methoden einklappen">⊟</button>'
      + '<button type="button" data-falten="keine" title="Alle Methoden ausklappen" aria-label="Alle Methoden ausklappen">⊞</button>';
    leiste.addEventListener('mousedown', ev => ev.preventDefault());   // der Cursor bleibt im Code
    leiste.addEventListener('click', ev => {
      const knopf = ev.target.closest('[data-falten]');
      if (knopf) falten(editor, knopf.dataset.falten);
    });
    shell.appendChild(leiste);
    editor.faltLeiste = leiste;
  }

  /** setup(editor, {hervorhebung: false}) - ohne blauen aktiven Block (Probe-Abitur/-Kursarbeit);
   *  {faltbar: false} - ohne Einklappen. Ohne Hervorhebung auch per data-ohne-hervorhebung am Editor. */
  function setupEditor(editor, opt) {
    const input = editor.querySelector('.python-code-input');
    const o = opt && typeof opt === 'object' ? opt : {};
    input.optionen = {
      hervorhebung: o.hervorhebung !== false && !editor.hasAttribute('data-ohne-hervorhebung'),
      faltbar: o.faltbar !== false,
    };
    if (input.optionen.faltbar) faltLeiste(editor);
    input.dataset.initialCode = JSON.parse(input.dataset.initialCode || '""');
    const draft = loadDraft(editor);
    input.dataset.code = draft !== null ? draft : input.dataset.initialCode;
    input.addEventListener('beforeinput', () => {
      delete input.dataset.errorLine;
      delete input.dataset.runLine;
    });
    input.addEventListener('beforeinput', event => {
      if (event.inputType === 'historyUndo' || event.inputType === 'historyRedo') {
        // Rueckgaengig aus dem Kontextmenue: der Browser kennt unseren Verlauf nicht.
        event.preventDefault();
        blaettern(editor, event.inputType === 'historyUndo' ? -1 : 1);
        return;
      }
      if (event.inputType === 'insertText') input.dataset.aenderung = 'tippen';
      if (event.inputType.startsWith('delete')) input.dataset.aenderung = 'loeschen';
      if (event.inputType === 'insertText') {
        event.preventDefault();
        const caret = replaceSelection(input, Kern.einfacheZeichen(event.data || ''));
        render(editor, { start: caret, end: caret });
      } else if (event.inputType === 'insertFromPaste') {
        event.preventDefault();
        const pasted = event.dataTransfer ? event.dataTransfer.getData('text/plain') : '';
        const caret = einfuegenAngepasst(input, pasted);
        render(editor, { start: caret, end: caret });
      } else if (event.inputType === 'deleteContentBackward') {
        event.preventDefault();
        const caret = removeBackward(input);
        render(editor, { start: caret, end: caret });
      } else if (event.inputType === 'deleteContentForward') {
        event.preventDefault();
        const caret = removeForward(input);
        render(editor, { start: caret, end: caret });
      } else if (event.inputType === 'deleteWordBackward' || event.inputType === 'deleteWordForward') {
        // Strg+Ruecktaste/Strg+Entf (Mac: Wahl+…) selbst: der Browser loeschte in leeren Zeilen viel zu viel
        event.preventDefault();
        const { start, end } = selectionRange(input);
        const weg = Kern.wortLoeschen(codeOf(input), start, end, event.inputType === 'deleteWordBackward' ? -1 : 1);
        const caret = replaceCode(input, weg.start, weg.end, '');
        render(editor, { start: caret, end: caret });
      } else if (event.inputType === 'insertParagraph' || event.inputType === 'insertLineBreak') {
        event.preventDefault();
        const { start, end } = selectionRange(input);
        const umbruch = Kern.zeilenumbruch(codeOf(input), start, end);
        replaceCode(input, umbruch.start, umbruch.end, umbruch.text);
        render(editor, { start: umbruch.caret, end: umbruch.caret });
      }
      if (event.defaultPrevented) cursorInsBild(input);
    });
    input.addEventListener('click', event => {
      // Klick links neben eine Kopfzeile (Pfeil am Rand): Methode ein-/ausklappen
      let kopfzeile = event.target.closest && event.target.closest('.python-line.faltbar');
      if (!kopfzeile && event.target === input) {
        // Der Rand gehoert zum <pre>, nicht zur Zeile: die Kopfzeile auf Hoehe des Klicks suchen
        kopfzeile = [...input.querySelectorAll('.python-line.faltbar')].find(z => {
          const rahmen = z.getBoundingClientRect();
          return rahmen.height && event.clientY >= rahmen.top && event.clientY < rahmen.bottom;
        }) || null;
      }
      if (kopfzeile && event.clientX < kopfzeile.getBoundingClientRect().left) {
        falten(editor, kopfzeile.dataset.falte);
        return;
      }
      // Leere Zeilen haben keinen Text, in den der Browser den Cursor setzen kann - manche Browser
      // landen dann am Ende einer Nachbarzeile. Wir sehen selbst nach, welche Zeile unter dem Klick liegt.
      const leer = leereZeileUnter(input, event);
      if (leer !== null) {
        render(editor, { start: leer, end: leer });
        return;
      }
      // Ein Klick in eine Luecke markiert sie ganz – wer tippt, ersetzt sie.
      const { start, end } = selectionRange(input);
      const luecke = start === end ? Kern.platzhalterBei(codeOf(input), start) : null;
      render(editor, luecke || undefined);
    });
    // Alles, was oben nicht abgefangen wird, aendert der Browser selbst: bis Zeilenanfang loeschen (⌘⌫),
    // Autokorrektur, Akzente ueber Tottasten (^, ~, ´).
    // Danach gilt der angezeigte Text - sonst stellte das naechste Zeichnen den alten Code her.
    const uebernimmAnzeige = () => {
      const auswahl = selectionRange(input);
      input.dataset.code = Kern.einfacheZeichen(input.textContent);
      render(editor, auswahl);
    };
    input.addEventListener('compositionstart', () => { input.dataset.komposition = '1'; });
    input.addEventListener('compositionend', () => { delete input.dataset.komposition; uebernimmAnzeige(); });
    input.addEventListener('input', event => {
      if (!event.isComposing && !input.dataset.komposition) uebernimmAnzeige();
    });
    input.addEventListener('keyup', () => { if (!input.dataset.komposition) render(editor); });
    // Klick oder Pfeiltasten verschieben den Cursor ohne neues Zeichnen - die Klammern folgen trotzdem
    EINGABEN.add(input);
    input.addEventListener('blur', () => markiereKlammern(input));
    input.addEventListener('paste', event => {
      event.preventDefault();
      const caret = einfuegenAngepasst(input, event.clipboardData.getData('text/plain'));
      render(editor, { start: caret, end: caret });
      cursorInsBild(input);
    });
    // Kopieren und Ausschneiden aus dem Code selbst, nicht aus dem eingefaerbten HTML.
    // Ohne das loeschte Strg+X nichts: Das naechste Zeichnen stellte den alten Code wieder her.
    const markierterCode = () => {
      const { start, end } = selectionRange(input);
      return { start, end, text: codeOf(input).slice(start, end) };
    };
    input.addEventListener('copy', event => {
      const { text } = markierterCode();
      if (!text) return;
      event.preventDefault();
      event.clipboardData.setData('text/plain', text);
    });
    input.addEventListener('cut', event => {
      const { text } = markierterCode();
      if (!text) return;
      event.preventDefault();
      event.clipboardData.setData('text/plain', text);
      input.dataset.aenderung = 'loeschen';
      const caret = replaceSelection(input, '');
      render(editor, { start: caret, end: caret });
    });
    input.addEventListener('keydown', event => {
      if (event.isComposing || input.dataset.komposition) return;
      const strg = event.ctrlKey || event.metaKey;
      const taste = event.key.toLowerCase();
      if (strg && !event.altKey && (taste === 'z' || taste === 'y')) {
        event.preventDefault();
        blaettern(editor, taste === 'y' || event.shiftKey ? 1 : -1);
        return;
      }
      if (strg && !event.altKey && taste === 'h') {
        event.preventDefault();
        sucheOeffnen(editor);
        return;
      }
      if ((event.key === 'ArrowUp' || event.key === 'ArrowDown') && !strg && !event.altKey) {
        if (pfeilSenkrecht(input, event.key === 'ArrowUp' ? -1 : 1, event.shiftKey)) event.preventDefault();
        return;
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        // Wortweise: Strg+Pfeil, auf Mac/iPad Wahl+Pfeil (⌘+Pfeil = Zeilenanfang/-ende macht weiter der Browser)
        const wort = MAC ? event.altKey && !event.metaKey && !event.ctrlKey : event.ctrlKey && !event.altKey && !event.metaKey;
        if ((wort || (!strg && !event.altKey))
            && pfeilWaagerecht(input, event.key === 'ArrowLeft' ? -1 : 1, event.shiftKey, wort)) event.preventDefault();
        return;
      }
      if (event.key === 'Tab') {
        event.preventDefault();
        // Tab springt zur naechsten Luecke in dieser Zeile; gibt es keine, rueckt er ein.
        const { start, end } = selectionRange(input);
        const code = codeOf(input);
        const naechste = event.shiftKey ? null : Kern.naechsterInZeile(code, end > start ? end : start);
        const markiert = Kern.platzhalterBei(code, start);
        const nurLuecke = markiert && markiert.start === start && markiert.end === end;
        let bereich;
        if (naechste) bereich = naechste;
        else if (nurLuecke && !event.shiftKey) bereich = { start: end, end };  // nicht mit Leerzeichen ueberschreiben
        else bereich = event.shiftKey ? unindentSelection(input) : indentSelection(input);
        render(editor, bereich);
      } else if (event.key === 'Enter' && !strg) {  // Strg/⌘+Enter fuehrt aus, das faengt die Seite ab
        const { start, end } = selectionRange(input);
        event.preventDefault();
        const umbruch = Kern.zeilenumbruch(codeOf(input), start, end);
        replaceCode(input, umbruch.start, umbruch.end, umbruch.text);
        render(editor, { start: umbruch.caret, end: umbruch.caret });
        cursorInsBild(input);
      }
    });
    const runButton = editor.querySelector('[data-python-run]');
    if (runButton) runButton.addEventListener('click', () => runCode(editor));
    const resetButton = editor.querySelector('[data-python-reset]');
    if (resetButton) resetButton.addEventListener('click', () => {
      input.dataset.code = input.dataset.initialCode;
      editor.dispatchEvent(new CustomEvent('python-reset'));
      editor.querySelector('.python-console').textContent = 'Noch keine Ausgabe.';
      editor.querySelector('.python-console').classList.remove('python-console-error');
      render(editor, { start: 0, end: 0 });
      input.focus();
    });
    input.dataset.lastCode = input.dataset.code;
    render(editor, { start: 0, end: 0 });

    // Programmierschnittstelle fuer Widgets mit eigenem Ablauf (z. B. OOPventure mit Datei-Reitern).
    const api = {
      getCode: () => codeOf(input),
      /** Cursorstelle im Code - null, wenn der Cursor gerade nicht im Editor steht. */
      caret() {
        const selection = window.getSelection();
        if (!selection || !selection.rangeCount || !input.contains(selection.getRangeAt(0).startContainer)) return null;
        return selectionRange(input).start;
      },
      setCode(code) {
        input.dataset.code = code;
        input.dataset.lastCode = code;
        delete input.dataset.errorLine;
        delete input.dataset.runLine;
        // Anderer Inhalt (z. B. anderer Datei-Reiter): Rueckgaengig soll nicht in die alte Datei fuehren.
        verlaufVon(input).leeren();
        input.eingeklappt = new Set();
        input.gedaempft = new Set();
        render(editor, { start: 0, end: 0 });
      },
      /** Ganzen Inhalt ersetzen wie eine Bearbeitung: Rueckgaengig holt den alten Code zurueck (OOPventure: Datei zuruecksetzen). */
      ersetzen(code) {
        input.dataset.code = code;
        input.dataset.aenderung = 'ersetzen';
        delete input.dataset.errorLine;
        delete input.dataset.runLine;
        render(editor, { start: 0, end: 0 });
      },
      undo: () => blaettern(editor, -1),
      redo: () => blaettern(editor, 1),
      insert: text => insertSnippet(editor, text),
      /** Zeichen an der Cursorstelle einsetzen, als waeren sie getippt (Zeichenleiste auf dem Tablet, gos.prog). */
      tippe(text) {
        const code = codeOf(input);
        const imEditor = api.caret() !== null;
        const auswahl = imEditor ? selectionRange(input) : { start: Math.min(Number(input.dataset.caret || code.length), code.length) };
        input.dataset.aenderung = 'tippen';
        delete input.dataset.errorLine;
        delete input.dataset.runLine;
        const caret = replaceCode(input, auswahl.start, auswahl.end === undefined ? auswahl.start : auswahl.end, text);
        input.focus();
        render(editor, { start: caret, end: caret });
      },
      insertPalette: (text, praefix, springen) => insertFromPalette(editor, text, praefix, springen),
      markLine(line) {
        if (line) input.dataset.errorLine = String(line);
        else delete input.dataset.errorLine;
        // Wer gerade tippt, behaelt seinen Cursor (die Werkbank markiert Fehler schon beim Tippen)
        render(editor, document.activeElement === input ? undefined : { start: 0, end: 0 });
      },
      markRunLine(line) {
        if (line) input.dataset.runLine = String(line);
        else delete input.dataset.runLine;
        const zeile = line ? input.querySelectorAll('.python-line')[line - 1] : null;
        if (zeile && zeile.closest('.python-fold-body')) {
          // Die laufende Zeile liegt in einer eingeklappten Methode: aufklappen (render tut das)
          const start = Number(input.dataset.caret || 0);
          render(editor, { start, end: Number(input.dataset.caretEnde || start) });
          return;
        }
        paintRunLine(input);
      },
      /** Methoden einklappen: 'alle' (ausser dem Konstruktor), 'keine' oder ein Schluessel (umschalten). */
      falten(art) { falten(editor, art); },
      getFaltung: () => [...eingeklapptVon(input)],
      setFaltung(liste) {
        input.eingeklappt = new Set(liste || []);
        const start = document.activeElement === input ? Number(input.dataset.caret || 0) : 0;
        render(editor, { start, end: start });
      },
      faltbereiche: () => Kern.faltbereiche(codeOf(input).split('\n')),
      /** Fokus-Modus: Kopfzeilen dieser Methoden blass zeigen (nicht Teil der Aufgabe). */
      setGedaempft(liste) {
        input.gedaempft = new Set(liste || []);
        const start = document.activeElement === input ? Number(input.dataset.caret || 0) : 0;
        render(editor, { start, end: start });
      },
      focus: () => input.focus(),
      /** Leiste "Suchen & Ersetzen" oeffnen (auch Strg + H). */
      suchen: () => sucheOeffnen(editor),
    };
    editor.pythonEditor = api;
    return api;
  }

  // Auf iPad und Mac heisst die Taste ⌘ (Strg geht dort auch, ist aber ungewohnt).
  // iPads melden sich als "MacIntel".
  if (MAC) {
    document.querySelectorAll('.ov-tastenhinweis').forEach(e => { e.textContent = e.textContent.replace('Strg', '⌘'); });
  }

  /** HTML einer Codestelle in den Farben des Editors - fuer Code ausserhalb des Editors (gos.prog: Hefte, Auftraege, Shell). */
  function faerben(code) {
    let offen = null;
    return code.split('\n').map(zeile => {
      const zerlegt = Kern.zeileZerlegen(zeile, offen);
      offen = zerlegt.offen;
      return zerlegt.teile.map(t => (t.art === 'kommentar' ? `<span class="tok-comment">${escapeHtml(t.text)}</span>` : highlightCode(t.text))).join('');
    }).join('\n');
  }

  window.PythonEditor = { setup: setupEditor, faerben };
  // Ein einziger Listener fuer alle Editoren (vorher kam bei jedem setup einer dazu)
  document.addEventListener('selectionchange', () => {
    const aktiv = document.activeElement;
    if (aktiv && EINGABEN.has(aktiv)) markiereKlammern(aktiv);
  });
  // Editoren mit data-python-editor="manual" richtet ihr Widget selbst ein.
  document.querySelectorAll('[data-python-editor]:not([data-python-editor="manual"])').forEach(setupEditor);
}());
;
/* ===== Buch: app/ventures_kern/static/js/cv-python.js ===== */
/* ProgVenture – Verbindung zum Python-Worker: laden, ausfuehren, bei Endlosschleifen neu starten. */
(function () {
  'use strict';
  const ZEITLIMIT_MS = 10000;

  class PythonLauf {
    constructor({ worker, pyodide, engine }, beiStatus) {
      this.urls = { worker, pyodide, engine };
      this.beiStatus = beiStatus || (() => {});
      this.naechsteId = 1;
      this.offen = new Map();
      this.starte();
    }

    starte() {
      this.istBereit = false;
      this.beiStatus('laedt');
      this.worker = new Worker(this.urls.worker);
      this.bereit = new Promise((aufloesen, ablehnen) => {
        this.worker.onmessage = e => {
          const n = e.data;
          if (n.typ === 'bereit') {
            this.istBereit = true;
            this.beiStatus('bereit');
            aufloesen();
            return;
          }
          const auftrag = this.offen.get(n.id);
          if (n.typ === 'fehler' && !auftrag) {
            this.beiStatus('kaputt', n.meldung);
            ablehnen(new Error(n.meldung));
            return;
          }
          if (!auftrag) return;
          this.offen.delete(n.id);
          clearTimeout(auftrag.uhr);
          if (n.typ === 'ergebnis') auftrag.aufloesen(n.ergebnis);
          else auftrag.ablehnen(new Error(n.meldung));
        };
        this.worker.onerror = e => {
          this.beiStatus('kaputt', e.message);
          ablehnen(new Error(e.message || 'Python konnte nicht gestartet werden.'));
        };
      });
      this.bereit.catch(() => {});
      this.worker.postMessage({ typ: 'init', pyodideUrl: this.urls.pyodide, engineUrl: this.urls.engine });
    }

    /** Ergebnis von codeventure.fuehre_aus. Laeuft das Programm zu lange, wird der Worker neu gestartet.
     *  weiteres: {dateien: {'bib.py': code}, typen: true} (gos.prog). */
    fuehreAus(code, tests, anforderungen = null, schritte = false, weiteres = {}) {
      return this.sende({ typ: 'run', code, tests, anforderungen, schritte, ...weiteres }, fehler => ({ fehler, tests: [] }));
    }

    /** Shell-Sitzung (engine sitzung.py), ab Teil ab: {teile: [...], strecken, …} oder {fehler, teile: []}. */
    sitzung(sitzung, ab = 0) {
      return this.sende({ typ: 'sitzung', sitzung, ab }, fehler => ({ fehler, teile: [] }));
    }

    async sende(nachricht, beiAbbruch) {
      await this.bereit;
      const id = this.naechsteId++;
      return new Promise((aufloesen, ablehnen) => {
        const uhr = setTimeout(() => {
          this.offen.delete(id);
          this.worker.terminate();
          this.starte();
          aufloesen(beiAbbruch({ zeile: null, text: 'Das Programm läuft zu lange und wurde abgebrochen – vielleicht eine Endlosschleife?' }));
        }, ZEITLIMIT_MS);
        this.offen.set(id, { aufloesen, ablehnen, uhr });
        this.worker.postMessage({ ...nachricht, id });
      });
    }
  }

  window.CvPython = { PythonLauf };
}());

;
/* ===== Buch: app/ventures_kern/static/js/cv-turtle-core.js ===== */
/* ProgVenture – Turtle ohne DOM (im Browser und in Node testbar).
 *
 * - Mini-Interpreter fuer Mockup und Vorschau beim Ordnen: versteht einen kleinen Ausschnitt
 *   von Python (Turtle-Befehle samt Farbe, Breite, dot, circle und Fuellen, print(…),
 *   Rechnungen ohne Variablen und for … in range(…)). Echte Programme laufen in der Engine.
 * - Vergleich mit dem Zielbild (Hausdorff-Abstand, wahlweise mit Farben und verschiebbar).
 * - Zeichnung als SVG: Flaechen, Strecken, Punkte.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CvTurtleCore = api;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const BEFEHLE = {
    forward: 'vor', fd: 'vor', back: 'zurueck', bk: 'zurueck', backward: 'zurueck',
    left: 'links', lt: 'links', right: 'rechts', rt: 'rechts',
    penup: 'hoch', pu: 'hoch', up: 'hoch', pendown: 'runter', pd: 'runter', down: 'runter',
    pencolor: 'stiftfarbe', color: 'farbe', fillcolor: 'fuellfarbe', pensize: 'breite', width: 'breite',
    dot: 'punkt', circle: 'kreis', begin_fill: 'fuellanfang', end_fill: 'fuellende',
    hideturtle: 'verstecken', ht: 'verstecken', showturtle: 'zeigen', st: 'zeigen', speed: 'nichts',
  };
  const MIT_ZAHL = new Set(['vor', 'zurueck', 'links', 'rechts', 'breite', 'kreis']);
  const MIT_TEXT = new Set(['stiftfarbe', 'farbe', 'fuellfarbe']);
  const MAX_FRAMES = 800;

  /** Kommentar abschneiden, aber nicht innerhalb von Text in Anfuehrungszeichen. */
  function ohneKommentar(zeile) {
    let quote = null;
    for (let i = 0; i < zeile.length; i++) {
      const c = zeile[i];
      if (quote) { if (c === '\\') i++; else if (c === quote) quote = null; } else if (c === '"' || c === "'") quote = c;
      else if (c === '#') return zeile.slice(0, i);
    }
    return zeile;
  }

  /** Verstaendliche Meldung fuer typische Anfaengerfehler, wie spaeter in der Engine. */
  function erklaereFehler(text) {
    const name = (text.match(/^([A-Za-z_]\w*)/) || [])[1];
    const bekannt = n => !!BEFEHLE[n] || n === 'print' || n === 'for';
    if (name && !bekannt(name) && bekannt(name.toLowerCase())) {
      return `Python unterscheidet Groß- und Kleinschreibung: Schreibe ${name.toLowerCase()} statt ${name}.`;
    }
    if (name && bekannt(name) && name !== 'for' && !text.slice(name.length).trimStart().startsWith('(')) {
      const beispiel = name === 'print' ? '"Hallo"' : MIT_ZAHL.has(BEFEHLE[name]) ? '50' : '';
      return `Nach ${name} fehlen die runden Klammern, z. B. ${name}(${beispiel}).`;
    }
    const auf = (text.match(/\(/g) || []).length;
    const zu = (text.match(/\)/g) || []).length;
    if (auf > zu) return 'Hier fehlt eine schließende Klammer ).';
    if (zu > auf) return 'Hier ist eine Klammer ) zu viel.';
    if (name && !bekannt(name)) return `Den Befehl ${name} kennt die Turtle nicht.`;
    return 'Das versteht das Mockup nicht. Erlaubt sind die Turtle-Befehle, print(…), Rechnungen und for … in range(…):';
  }

  // ---------------------------------------------------------------- Werte: Zahlen, Text, Rechnungen
  const zahl = (v, float) => ({ art: 'zahl', v, float: !!float });
  const text = v => ({ art: 'text', v });

  /** Wie Python den Wert ausgibt: 72.0 statt 72 bei Kommazahlen. */
  function pyText(wert) {
    if (wert.art === 'text') return wert.v;
    if (wert.float && Number.isInteger(wert.v) && Math.abs(wert.v) < 1e16) return wert.v.toFixed(1);
    return String(wert.v);
  }

  function tokens(ausdruck, zeile) {
    const liste = [];
    let i = 0;
    while (i < ausdruck.length) {
      const c = ausdruck[i];
      if (c === ' ' || c === '\t') { i++; continue; }
      if (c === '"' || c === "'") {
        // Text bis zum passenden Anfuehrungszeichen; \n, \t, \\, \" und \' wie in Python
        const ESC = { n: '\n', t: '\t', '\\': '\\', '"': '"', "'": "'" };
        let inhalt = '';
        let k = i + 1;
        while (k < ausdruck.length && ausdruck[k] !== c) {
          if (ausdruck[k] === '\\' && k + 1 < ausdruck.length) {
            const n = ausdruck[k + 1];
            inhalt += ESC[n] !== undefined ? ESC[n] : '\\' + n;
            k += 2;
          } else {
            inhalt += ausdruck[k];
            k += 1;
          }
        }
        if (k >= ausdruck.length) throw { zeile, text: `Der Text wird nicht mit demselben Anführungszeichen ${c} beendet, mit dem er beginnt.` };
        liste.push({ art: 'text', v: inhalt });
        i = k + 1;
        continue;
      }
      const rest = ausdruck.slice(i);
      let m;
      if ((m = rest.match(/^(\d+\.\d*|\.\d+|\d+)/))) liste.push({ art: 'zahl', v: Number(m[1]), float: m[1].includes('.') });
      else if ((m = rest.match(/^(\*\*|\/\/|[+\-*/%(),])/))) liste.push({ art: 'op', v: m[1] });
      else if ((m = rest.match(/^[A-Za-z_]\w*/))) liste.push({ art: 'name', v: m[0] });
      else throw { zeile, text: `Das Zeichen ${c} versteht Python an dieser Stelle nicht.` };
      i += m[0].length;
    }
    return liste;
  }

  function rechne(op, a, b, zeile) {
    if (a.art === 'text' || b.art === 'text') {
      if (op === '+' && a.art === 'text' && b.art === 'text') return text(a.v + b.v);
      if (op === '*' && a.art !== b.art) {
        const [t, n] = a.art === 'text' ? [a, b] : [b, a];
        if (n.float) throw { zeile, text: 'Text kann man nur mit einer ganzen Zahl malnehmen.' };
        if (t.v.length * n.v > 10000) throw { zeile, text: 'Dieser Text wird zu lang.' };
        return text(t.v.repeat(Math.max(0, n.v)));
      }
      throw {
        zeile,
        text: op === '+' ? 'Text und Zahl kann man nicht mit + verbinden. In print(…) trennst du sie mit einem Komma.'
          : `Mit Text kann man nicht ${op} rechnen.`,
      };
    }
    const float = a.float || b.float;
    if (['/', '//', '%'].includes(op) && b.v === 0) throw { zeile, text: 'Durch 0 kann man nicht teilen.' };
    switch (op) {
      case '+': return zahl(a.v + b.v, float);
      case '-': return zahl(a.v - b.v, float);
      case '*': return zahl(a.v * b.v, float);
      case '/': return zahl(a.v / b.v, true);
      case '//': return zahl(Math.floor(a.v / b.v), float);
      case '%': return zahl(a.v - b.v * Math.floor(a.v / b.v), float);
      default: return zahl(Math.pow(a.v, b.v), float || b.v < 0);
    }
  }

  /** Die durch Kommas getrennten Werte in einer Klammer, z. B. "360 / 5" oder '"Hip", 3 * 2'. */
  function werteAus(ausdruck, zeile) {
    const t = tokens(ausdruck, zeile);
    let pos = 0;
    const ist = v => pos < t.length && t[pos].art === 'op' && t[pos].v === v;
    const kaputt = () => { throw { zeile, text: 'Diese Rechnung ist unvollständig oder falsch geklammert.' }; };
    function atom() {
      const tok = t[pos];
      if (!tok) kaputt();
      if (tok.art === 'zahl') { pos++; return zahl(tok.v, tok.float); }
      if (tok.art === 'text') { pos++; return text(tok.v); }
      if (tok.art === 'name') {
        throw { zeile, text: `Den Namen ${tok.v} kennt Python hier nicht. Text gehört in Anführungszeichen, z. B. "${tok.v}".` };
      }
      if (!ist('(')) kaputt();
      pos++;
      const w = summe();
      if (!ist(')')) kaputt();
      pos++;
      return w;
    }
    // Wie in Python bindet ** staerker als ein Minus davor: -2 ** 2 ist -4
    function unaer() {
      if (ist('-') || ist('+')) {
        const op = t[pos++].v;
        const w = unaer();
        if (w.art !== 'zahl') throw { zeile, text: `Vor einen Text kann man kein ${op} setzen.` };
        return op === '-' ? zahl(-w.v, w.float) : w;
      }
      const basis = atom();
      if (!ist('**')) return basis;
      pos++;
      return rechne('**', basis, unaer(), zeile);
    }
    function produkt() {
      let a = unaer();
      while (ist('*') || ist('/') || ist('//') || ist('%')) {
        const op = t[pos++].v;
        a = rechne(op, a, unaer(), zeile);
      }
      return a;
    }
    function summe() {
      let a = produkt();
      while (ist('+') || ist('-')) {
        const op = t[pos++].v;
        a = rechne(op, a, produkt(), zeile);
      }
      return a;
    }
    const werte = [];
    if (t.length) {
      werte.push(summe());
      while (ist(',')) { pos++; werte.push(summe()); }
    }
    if (pos < t.length) kaputt();
    return werte;
  }

  // ---------------------------------------------------------------- Zeilen lesen
  /** Index der Klammer, die die Klammer bei start schliesst (Text in Anfuehrungszeichen zaehlt nicht). */
  function klammerEnde(zeile, start) {
    let tiefe = 0;
    let quote = null;
    for (let i = start; i < zeile.length; i++) {
      const c = zeile[i];
      if (quote) { if (c === '\\') i++; else if (c === quote) quote = null; } else if (c === '"' || c === "'") quote = c;
      else if (c === '(') tiefe++;
      else if (c === ')' && --tiefe === 0) return i;
    }
    return -1;
  }

  function forZeile(text, zeile, einzug) {
    const m = text.match(/^for\s+([A-Za-z_]\w*)\s+in\s+range\s*\((.*)\)\s*:$/);
    if (!m) {
      let meldung = 'So ist die for-Zeile nicht richtig aufgebaut. Richtig ist zum Beispiel: for i in range(4):';
      if (!text.endsWith(':')) meldung = 'Am Ende der for-Zeile fehlt der Doppelpunkt :';
      else if (!/^for\s+[A-Za-z_]\w*\s+in\b/.test(text)) meldung = 'So beginnt eine Zählschleife: for i in range(4): – hier fehlt die Zählvariable oder das Wort in.';
      else if (!/range\s*\(/.test(text)) meldung = 'Hinter range stehen runde Klammern mit der Anzahl, z. B. range(4).';
      throw { zeile, text: meldung };
    }
    const werte = werteAus(m[2], zeile);
    if (werte.length !== 1) throw { zeile, text: 'Im Mockup bekommt range(…) genau eine Zahl: wie oft wiederholt wird.' };
    const w = werte[0];
    if (w.art !== 'zahl') throw { zeile, text: 'In range(…) gehört eine Zahl, kein Text.' };
    if (w.float) {
      throw { zeile, text: `range(…) braucht eine ganze Zahl. ${pyText(w)} ist eine Kommazahl – mit // statt / rechnet Python ganzzahlig.` };
    }
    return { zeile, einzug, art: 'for', variable: m[1], anzahl: w.v };
  }

  function aufruf(name, innen, zeile, einzug) {
    const werte = werteAus(innen, zeile);
    if (name === 'print') return { zeile, einzug, art: 'print', text: werte.map(pyText).join(' ') };
    const art = BEFEHLE[name];
    if (MIT_TEXT.has(art)) {
      if (!werte.length || werte.some(w => w.art !== 'text')) throw { zeile, text: `${name}(…) braucht eine Farbe in Anführungszeichen, z. B. ${name}("red").` };
      return { zeile, einzug, art, farben: werte.map(w => w.v.toLowerCase()) };
    }
    if (art === 'punkt') {
      const groesse = werte.find(w => w.art === 'zahl');
      const farbe = werte.find(w => w.art === 'text');
      return { zeile, einzug, art, wert: groesse ? groesse.v : null, farben: farbe ? [farbe.v.toLowerCase()] : [] };
    }
    if (!MIT_ZAHL.has(art)) {
      if (werte.length) throw { zeile, text: `${name}() bekommt nichts in die Klammern.` };
      return { zeile, einzug, art, wert: 0 };
    }
    if (!werte.length) throw { zeile, text: `${name}(…) braucht eine Zahl in den Klammern.` };
    if (werte.length === 2 && werte.every(w => w.art === 'zahl' && !w.float && w.v >= 0)) {
      throw { zeile, text: `Kommazahlen schreibst du mit Punkt: ${name}(${werte[0].v}.${werte[1].v}).` };
    }
    if (werte.length > 1) throw { zeile, text: `${name}(…) bekommt nur eine Zahl.` };
    if (werte[0].art !== 'zahl') throw { zeile, text: `${name}(…) braucht eine Zahl, keinen Text.` };
    return { zeile, einzug, art, wert: werte[0].v };
  }

  function parse(code) {
    const anweisungen = [];
    code.split('\n').forEach((roh, i) => {
      const zeile = i + 1;
      const ohne = ohneKommentar(roh).replace(/^\t+/, tabs => '    '.repeat(tabs.length)).replace(/\s+$/, '');
      if (!ohne.trim()) return;
      const einzug = ohne.match(/^ */)[0].length;
      const text = ohne.trim();
      if (text === 'from turtle import *') return;
      if (/^for\b/.test(text)) {
        anweisungen.push(forZeile(text, zeile, einzug));
        return;
      }
      const m = text.match(/^([A-Za-z_]\w*)\s*\(/);
      if (m && (BEFEHLE[m[1]] || m[1] === 'print')) {
        const start = m[0].length - 1;
        const ende = klammerEnde(text, start);
        if (ende < 0) {
          const offen = ['"', "'"].find(q => text.split(q).length % 2 === 0);
          throw { zeile, text: offen ? `Der Text wird nicht mit dem Anführungszeichen ${offen} beendet.` : 'Hier fehlt eine schließende Klammer ).' };
        }
        if (ende < text.length - 1) {
          const rest = text.slice(ende + 1).trim();
          throw {
            zeile,
            text: /^[A-Za-z_]/.test(rest) ? 'In jede Zeile gehört nur eine Anweisung. Schreibe die zweite in eine neue Zeile.'
              : rest === ':' ? `Hinter ${m[1]}(…) steht kein Doppelpunkt – den gibt es nur am Ende der for-Zeile.`
                : 'Hinter der schließenden Klammer ) steht noch etwas, das nicht dorthin gehört.',
          };
        }
        anweisungen.push(aufruf(m[1], text.slice(start + 1, ende), zeile, einzug));
        return;
      }
      throw { zeile, text: erklaereFehler(text) };
    });
    let pos = 0;
    function block(einzug) {
      const liste = [];
      while (pos < anweisungen.length && anweisungen[pos].einzug === einzug) {
        const a = anweisungen[pos++];
        if (a.art === 'for') {
          const rumpf = anweisungen[pos];
          if (!rumpf || rumpf.einzug <= einzug) throw { zeile: a.zeile, text: 'Nach dem Doppelpunkt fehlt der eingerückte Schleifenrumpf.' };
          a.rumpf = block(rumpf.einzug);
        }
        liste.push(a);
      }
      return liste;
    }
    const programm = block(0);
    if (pos < anweisungen.length) {
      const a = anweisungen[pos];
      const davor = anweisungen[pos - 1];
      throw {
        zeile: a.zeile,
        text: a.einzug > (davor ? davor.einzug : 0)
          ? 'Diese Zeile ist eingerückt, gehört aber zu keiner Schleife. Nimm die Leerzeichen am Anfang weg.'
          : 'Die Einrückung dieser Zeile passt zu keiner Zeile darüber.',
      };
    }
    return programm;
  }

  /** Frames fuer den Abspieler, die gezeichneten Strecken und die Ausgabe. start = [x, y, richtung]. */
  function fuehreAus(programm, start) {
    const t = { x: start[0], y: start[1], h: start[2], stift: true, sichtbar: true };
    const strecken = [];
    const punkte = [];
    const flaechen = [];
    const stil = { farbe: null, fuell: 'black', breite: 1, fuellung: null };
    const variablen = {};
    let ausgabe = '';
    const frames = [{ art: 'start', dauer: 0, zeile: null, turtle: { ...t }, strecken: 0, punkte: 0, flaechen: 0, variablen: {}, ausgabe }];
    const neu = (art, dauer, zeile, extra) => frames.push({
      art, dauer, zeile, turtle: { ...t }, strecken: strecken.length, punkte: punkte.length, flaechen: flaechen.length,
      variablen: { ...variablen }, ausgabe, ...extra,
    });
    const linieNach = (x, y) => {
      const von = { x: t.x, y: t.y };
      t.x = x; t.y = y;
      if (t.stift && (von.x !== x || von.y !== y)) {
        const s = { x1: von.x, y1: von.y, x2: x, y2: y };
        if (stil.farbe) s.farbe = stil.farbe;
        if (stil.breite !== 1) s.breite = stil.breite;
        strecken.push(s);
      }
      if (stil.fuellung) stil.fuellung.push([x, y]);
    };
    (function lauf(liste) {
      for (const a of liste) {
        if (frames.length > MAX_FRAMES) throw { zeile: a.zeile, text: `Zu viele Schritte – das Mockup bricht nach ${MAX_FRAMES} Befehlen ab.` };
        if (a.art === 'for') {
          for (let k = 0; k < a.anzahl; k++) { variablen[a.variable] = k; lauf(a.rumpf); }
        } else if (a.art === 'print') {
          ausgabe += a.text + '\n';
          neu('ausgabe', 0.35, a.zeile);
        } else if (a.art === 'vor' || a.art === 'zurueck') {
          const d = a.art === 'vor' ? a.wert : -a.wert;
          const rad = t.h * Math.PI / 180;
          linieNach(t.x + d * Math.cos(rad), t.y + d * Math.sin(rad));
          neu('bewegen', Math.max(0.3, Math.abs(d) / 50), a.zeile, { zeichnet: t.stift });
        } else if (a.art === 'kreis') {
          // wie circle(r) im Python-Modul turtle: Mittelpunkt links der Turtle
          const r = a.wert;
          const schritte = 1 + Math.floor(Math.min(11 + Math.abs(r) / 6, 59));
          let w = 360 / schritte;
          let laenge = 2 * r * Math.sin(w / 2 * Math.PI / 180);
          if (r < 0) { laenge = -laenge; w = -w; }
          t.h += w / 2;
          for (let k = 0; k < schritte; k++) {
            const rad = t.h * Math.PI / 180;
            linieNach(t.x + laenge * Math.cos(rad), t.y + laenge * Math.sin(rad));
            t.h += w;
          }
          t.h -= w / 2;
          neu('bewegen', 1, a.zeile, { zeichnet: t.stift });
        } else if (a.art === 'stiftfarbe' || a.art === 'farbe' || a.art === 'fuellfarbe') {
          if (a.art !== 'fuellfarbe') stil.farbe = a.farben[0];
          if (a.art !== 'stiftfarbe') stil.fuell = a.farben[a.farben.length - 1];
          neu('stift', 0.15, a.zeile);
        } else if (a.art === 'breite') {
          stil.breite = a.wert;
          neu('stift', 0.15, a.zeile);
        } else if (a.art === 'punkt') {
          punkte.push({ x: t.x, y: t.y, d: a.wert || Math.max(stil.breite + 4, 2 * stil.breite), farbe: a.farben[0] || stil.farbe || 'black' });
          neu('punkt', 0.3, a.zeile);
        } else if (a.art === 'fuellanfang') {
          stil.fuellung = [[t.x, t.y]];
          neu('stift', 0.1, a.zeile);
        } else if (a.art === 'fuellende') {
          if (stil.fuellung && stil.fuellung.length >= 3) flaechen.push({ punkte: stil.fuellung, farbe: stil.fuell });
          stil.fuellung = null;
          neu('flaeche', 0.4, a.zeile);
        } else if (a.art === 'verstecken' || a.art === 'zeigen') {
          t.sichtbar = a.art === 'zeigen';
          neu('stift', 0.1, a.zeile);
        } else if (a.art === 'nichts') {
          // speed(…) aendert hier nichts
        } else if (a.art === 'links' || a.art === 'rechts') {
          t.h += a.art === 'links' ? a.wert : -a.wert;
          neu('drehen', 0.2 + Math.min(1, Math.abs(a.wert) / 90) * 0.4, a.zeile);
        } else {
          t.stift = a.art === 'runter';
          neu('stift', 0.2, a.zeile);
        }
      }
    }(programm));
    return { frames, strecken, punkte, flaechen, ausgabe };
  }

  function lauf(code, start) {
    return fuehreAus(parse(code), start);
  }

  function abtasten(strecken) {
    const punkte = [];
    for (const s of strecken) {
      const n = Math.max(1, Math.ceil(Math.hypot(s.x2 - s.x1, s.y2 - s.y1) / 4));
      for (let k = 0; k <= n; k++) punkte.push([s.x1 + (s.x2 - s.x1) * k / n, s.y1 + (s.y2 - s.y1) * k / n]);
    }
    return punkte;
  }

  function gerichtet(a, b) {
    let max = 0;
    for (const p of a) {
      let min = Infinity;
      for (const q of b) {
        min = Math.min(min, Math.hypot(p[0] - q[0], p[1] - q[1]));
        if (min <= max) break;
      }
      max = Math.max(max, min);
    }
    return max;
  }

  /** Groesster Abstand zwischen zwei Zeichnungen (Hausdorff-Abstand der abgetasteten Strecken). */
  function abstand(strecken, ziel) {
    return Math.max(gerichtet(abtasten(strecken), abtasten(ziel)), gerichtet(abtasten(ziel), abtasten(strecken)));
  }

  /** Abgetastete Punkte einer Zeichnung, gruppiert: Strecken, Punkte (dot) und Flaechen getrennt,
   *  mit farbe: true zusaetzlich nach Farbe. */
  function gruppen(z, farbe) {
    const g = {};
    const dazu = (schluessel, punkte) => { (g[schluessel] = g[schluessel] || []).push(...punkte); };
    for (const s of z.strecken || []) dazu(farbe ? `linie:${s.farbe || 'black'}` : 'linie', abtasten([s]));
    for (const p of z.punkte || []) {
      const r = p.d / 2;
      const rand = [[p.x, p.y]];
      for (let k = 0; k < 8; k++) rand.push([p.x + r * Math.cos(k * Math.PI / 4), p.y + r * Math.sin(k * Math.PI / 4)]);
      dazu(farbe ? `punkt:${p.farbe}` : 'punkt', rand);
    }
    for (const f of z.flaechen || []) {
      const ecken = f.punkte;
      const rand = ecken.map((e, k) => ({ x1: e[0], y1: e[1], x2: ecken[(k + 1) % ecken.length][0], y2: ecken[(k + 1) % ecken.length][1] }));
      dazu(farbe ? `flaeche:${f.farbe}` : 'flaeche', abtasten(rand));
    }
    return g;
  }

  function linksUnten(g) {
    let x = Infinity;
    let y = Infinity;
    Object.values(g).forEach(liste => liste.forEach(p => { x = Math.min(x, p[0]); y = Math.min(y, p[1]); }));
    return [x === Infinity ? 0 : x, y === Infinity ? 0 : y];
  }

  /** Vergleich mit dem Zielbild. ist/soll: {strecken, punkte, flaechen}; optionen: {farbe, verschiebbar}.
   *  Liefert {abstand, grund}: grund nennt, *was* nicht passt ('farbe', 'punkte', 'flaechen', 'form'),
   *  ohne zu verraten, wie es richtig waere. */
  function vergleiche(ist, soll, optionen = {}) {
    const a = gruppen(ist, !!optionen.farbe);
    const b = gruppen(soll, !!optionen.farbe);
    if (optionen.verschiebbar) {
      const [ax, ay] = linksUnten(a);
      const [bx, by] = linksUnten(b);
      Object.values(a).forEach(liste => liste.forEach(p => { p[0] += bx - ax; p[1] += by - ay; }));
    }
    const art = k => k.split(':')[0];
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (!a[k] || !b[k]) {
        const ohneFarbe = Object.keys(a).some(x => art(x) === art(k)) && Object.keys(b).some(x => art(x) === art(k));
        return { abstand: Infinity, grund: ohneFarbe ? 'farbe' : { linie: 'form', punkt: 'punkte', flaeche: 'flaechen' }[art(k)] };
      }
    }
    let max = 0;
    for (const k of Object.keys(b)) max = Math.max(max, gerichtet(a[k], b[k]), gerichtet(b[k], a[k]));
    return { abstand: max, grund: 'form' };
  }

  const escAttr = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /** SVG-Inhalt einer Zeichnung (y nach oben). bis: {strecken, punkte, flaechen} begrenzt, was schon
   *  gezeichnet ist; spurFarbe(k) liefert die Farbe einer Strecke ohne eigene Stiftfarbe. */
  function svgInhalt(z, bis = {}, spurFarbe = () => '#1f2712') {
    const nimm = (liste, n) => (liste || []).slice(0, n === undefined ? (liste || []).length : n);
    const flaechen = nimm(z.flaechen, bis.flaechen).map(f =>
      `<polygon points="${f.punkte.map(p => `${p[0]},${-p[1]}`).join(' ')}" fill="${escAttr(f.farbe)}" stroke="none"/>`).join('');
    const linien = nimm(z.strecken, bis.strecken).map((s, k) =>
      // Inline-Stil, damit Farbe und Breite des Programms vor den CSS-Regeln der Spur gelten
      `<line x1="${s.x1}" y1="${-s.y1}" x2="${s.x2}" y2="${-s.y2}" style="stroke:${escAttr(s.farbe || spurFarbe(k))}${s.breite ? `;stroke-width:${Math.max(2.5, s.breite)}` : ''}"/>`).join('');
    const punkte = nimm(z.punkte, bis.punkte).map(p =>
      `<circle cx="${p.x}" cy="${-p.y}" r="${p.d / 2}" fill="${escAttr(p.farbe)}"/>`).join('');
    return flaechen + linien + punkte;
  }

  /** Alle Eckpunkte einer Zeichnung (fuer die Ansicht). */
  function allePunkte(z) {
    return (z.strecken || []).flatMap(s => [[s.x1, s.y1], [s.x2, s.y2]])
      .concat((z.punkte || []).flatMap(p => [[p.x - p.d / 2, p.y - p.d / 2], [p.x + p.d / 2, p.y + p.d / 2]]))
      .concat((z.flaechen || []).flatMap(f => f.punkte));
  }

  /** Zeilen, die zaehlen: nicht leer und nicht nur Kommentar. */
  function zaehleZeilen(code) {
    return code.split('\n').filter(z => z.trim() && !z.trim().startsWith('#')).length;
  }

  /** Feste Ansicht als SVG-viewBox: Punkte passen hinein, mindestens 4:3. */
  function ansicht(punkte, rand = 28) {
    let [minX, maxX, minY, maxY] = [Infinity, -Infinity, Infinity, -Infinity];
    for (const [x, y] of punkte) {
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    }
    if (!punkte.length) { minX = maxX = minY = maxY = 0; }
    let breite = Math.max(maxX - minX + 2 * rand, 160);
    let hoehe = Math.max(maxY - minY + 2 * rand, 120);
    if (breite < hoehe * 4 / 3) breite = hoehe * 4 / 3; else hoehe = Math.max(hoehe, breite * 3 / 4);
    const mx = (minX + maxX) / 2;
    const my = (minY + maxY) / 2;
    return `${mx - breite / 2} ${-my - hoehe / 2} ${breite} ${hoehe}`;
  }

  return {
    BEFEHLE, ohneKommentar, werteAus, pyText, parse, fuehreAus, lauf, abtasten, abstand, vergleiche, svgInhalt, allePunkte,
    zaehleZeilen, ansicht,
  };
}));

;
/* ===== Buch: app/codeventure/static/js/cv-mock-grafik.js ===== */
/* ProgVenture-Mockup – Grafiken als SVG-Text und die Fake-Waren des Shops.
 *
 * Avatar-Ebenen sind 64x64 und schauen nach rechts. Fuer den Blick nach links
 * wird gespiegelt; Waren mit nicht_spiegeln (Schrift, Logo) bleiben ungespiegelt.
 * Farben laufen ueber CSS-Variablen (--cv-haut, --cv-haar, --cv-haar2 fuer die Straehne), damit eine Ware
 * Grafik plus Farbe sein kann.
 */
(function (root) {
  'use strict';

  // Reihenfolge der Avatar-Ebenen von hinten nach vorn.
  const EBENEN = ['basis', 'oberteil', 'haare', 'kopf', 'accessoire'];
  // Arten, die den Schueler-Avatar veraendern: die Ebenen plus die Haarfarbe (faerbt die Frisur)
  const AVATAR_ARTEN = [...EBENEN, 'haarfarbe'];

  const ARTEN = [
    { id: 'basis', titel: 'Basis', text: 'Hautton – alle gratis.' },
    { id: 'haare', titel: 'Frisur', text: 'Die Farbe wählst du unter Haarfarbe.' },
    { id: 'haarfarbe', titel: 'Haarfarbe', text: 'Alle Haarfarben gratis – mit Strähne kostet es etwas.' },
    { id: 'kopf', titel: 'Kopf', text: 'Was auf dem Kopf sitzt.' },
    { id: 'oberteil', titel: 'Oberteil', text: 'Shirts, Hoodies und Kleider.' },
    { id: 'accessoire', titel: 'Accessoire', text: 'Kleinigkeiten fürs Gesicht und den Hals.' },
    { id: 'begleiter', titel: 'Begleiter', text: 'Läuft nur in der Raster-Welt und auf der Übersicht mit – nie bei Turtle, Konsole, Calliope oder Liste.' },
    { id: 'turtle', titel: 'Turtle', text: 'Aussehen der Turtle.' },
    { id: 'spur', titel: 'Spur', text: 'Farbe der gezeichneten Linien – nur Optik, die Prüfung ignoriert sie.' },
    { id: 'calliope', titel: 'Calliope', text: 'Gehäusefarbe im Simulator.' },
    { id: 'coin', titel: 'Coin', text: 'So sehen deine Coins aus – auch beim Coin-Regen, wenn ein Heft geschafft ist.' },
    { id: 'effekt', titel: 'Jubel-Effekt', text: 'Was aufsteigt, wenn eine Aufgabe gelöst oder eine Antwort im Heft richtig ist.' },
    { id: 'deko', titel: 'Banner', text: 'Für das Banner auf der Übersicht. Alles, was du kaufst, steht dort – dein Avatar besucht die Stationen.' },
  ];

  const W = (id, art, name, preis, extra) => Object.assign({ id, art, name, preis }, extra || {});

  // Jede Art ausser "begleiter" hat mindestens eine Gratis-Ware. "figur" gibt es nur fuer Lehrkraefte.
  const WAREN = [
    W('figur-lehrer', 'figur', 'Lehrer', 0),
    W('figur-lehrerin', 'figur', 'Lehrerin', 0),
    W('figur-schueler', 'figur', 'Schüler-Avatar', 0),
    W('haut-1', 'basis', 'Hell', 0, { haut: '#f6d3b3' }),
    W('haut-2', 'basis', 'Mittel', 0, { haut: '#e0ac7e' }),
    W('haut-3', 'basis', 'Braun', 0, { haut: '#b57a4c' }),
    W('haut-4', 'basis', 'Dunkel', 0, { haut: '#7a4a2a' }),
    W('haare-kurz', 'haare', 'Kurz', 0, { form: 'kurz' }),
    W('haare-zopf', 'haare', 'Zopf', 15, { form: 'zopf' }),
    W('haare-locken', 'haare', 'Locken', 20, { form: 'locken' }),
    // Einfarbig alle gratis (die eigene Haarfarbe soll jeder haben), mit Straehne kostet es
    W('haarfarbe-braun', 'haarfarbe', 'Braun', 0, { haar: '#6b3f1f' }),
    W('haarfarbe-dunkelbraun', 'haarfarbe', 'Dunkelbraun', 0, { haar: '#3f2416' }),
    W('haarfarbe-hellbraun', 'haarfarbe', 'Hellbraun', 0, { haar: '#94603a' }),
    W('haarfarbe-schwarz', 'haarfarbe', 'Schwarz', 0, { haar: '#222222' }),
    W('haarfarbe-dunkelblond', 'haarfarbe', 'Dunkelblond', 0, { haar: '#a9804c' }),
    W('haarfarbe-blond', 'haarfarbe', 'Blond', 0, { haar: '#e2b84a' }),
    W('haarfarbe-hellblond', 'haarfarbe', 'Hellblond', 0, { haar: '#f1dc9a' }),
    W('haarfarbe-rotblond', 'haarfarbe', 'Rotblond', 0, { haar: '#d0813f' }),
    W('haarfarbe-rot', 'haarfarbe', 'Rot', 0, { haar: '#b5442a' }),
    W('haarfarbe-grau', 'haarfarbe', 'Grau', 0, { haar: '#9a9894' }),
    W('haarfarbe-weiss', 'haarfarbe', 'Weiß', 0, { haar: '#ebe8e2' }),
    W('haarfarbe-blau', 'haarfarbe', 'Blau', 0, { haar: '#2f6fcf' }),
    W('haarfarbe-pink', 'haarfarbe', 'Pink', 0, { haar: '#e65aa6' }),
    W('haarfarbe-lila', 'haarfarbe', 'Lila', 0, { haar: '#8a55b8' }),
    W('haarfarbe-gruen', 'haarfarbe', 'Grün', 0, { haar: '#2f9e68' }),
    W('haarfarbe-schwarz-blau', 'haarfarbe', 'Schwarz mit blauer Strähne', 10, { haar: '#222222', straehne: '#2f6fcf' }),
    W('haarfarbe-schwarz-rot', 'haarfarbe', 'Schwarz mit roter Strähne', 10, { haar: '#222222', straehne: '#c8372d' }),
    W('haarfarbe-schwarz-weiss', 'haarfarbe', 'Schwarz mit weißer Strähne', 10, { haar: '#222222', straehne: '#ebe8e2' }),
    W('haarfarbe-dunkelbraun-lila', 'haarfarbe', 'Dunkelbraun mit lila Strähne', 10, { haar: '#3f2416', straehne: '#9b62c9' }),
    W('haarfarbe-braun-blond', 'haarfarbe', 'Braun mit blonder Strähne', 10, { haar: '#6b3f1f', straehne: '#e2b84a' }),
    W('haarfarbe-blond-pink', 'haarfarbe', 'Blond mit pinker Strähne', 10, { haar: '#e2b84a', straehne: '#e65aa6' }),
    W('haarfarbe-blond-tuerkis', 'haarfarbe', 'Blond mit türkiser Strähne', 10, { haar: '#e2b84a', straehne: '#1fb5a3' }),
    W('haarfarbe-rot-blond', 'haarfarbe', 'Rot mit blonder Strähne', 10, { haar: '#b5442a', straehne: '#f1dc9a' }),
    W('kopf-ohne', 'kopf', 'ohne', 0),
    W('kopf-kappe', 'kopf', 'Kappe', 10),
    W('kopf-krone', 'kopf', 'Krone', 60),
    W('kopf-muetze', 'kopf', 'Weihnachtsmütze', 20),   // Saisonware: nur im Dezember kaufbar (shop.py)
    W('oberteil-shirt', 'oberteil', 'T-Shirt grün', 0, { farbe: '#7f9a0f' }),
    W('oberteil-hoodie', 'oberteil', 'Hoodie blau', 25, { farbe: '#3a5a8c', form: 'hoodie' }),
    W('oberteil-py', 'oberteil', 'Py-Shirt', 30, { farbe: '#f2c94c', nicht_spiegeln: true }),
    W('oberteil-shirt-rot', 'oberteil', 'T-Shirt rot', 8, { farbe: '#c0392b' }),
    W('oberteil-shirt-weiss', 'oberteil', 'T-Shirt weiß', 8, { farbe: '#f4f4f0' }),
    W('oberteil-shirt-schwarz', 'oberteil', 'T-Shirt schwarz', 8, { farbe: '#2b2b30' }),
    W('oberteil-shirt-orange', 'oberteil', 'T-Shirt orange', 8, { farbe: '#e67e22' }),
    W('oberteil-shirt-lila', 'oberteil', 'T-Shirt lila', 8, { farbe: '#8e5bb5' }),
    W('oberteil-shirt-tuerkis', 'oberteil', 'T-Shirt türkis', 8, { farbe: '#1abc9c' }),
    W('oberteil-shirt-rosa', 'oberteil', 'T-Shirt rosa', 8, { farbe: '#f19cbb' }),
    W('oberteil-hoodie-grau', 'oberteil', 'Hoodie grau', 25, { farbe: '#8a8f98', form: 'hoodie' }),
    W('oberteil-hoodie-schwarz', 'oberteil', 'Hoodie schwarz', 25, { farbe: '#2b2b30', form: 'hoodie' }),
    W('oberteil-hoodie-rot', 'oberteil', 'Hoodie rot', 25, { farbe: '#a93226', form: 'hoodie' }),
    W('oberteil-hoodie-gruen', 'oberteil', 'Hoodie grün', 25, { farbe: '#2e7d32', form: 'hoodie' }),
    W('oberteil-hoodie-lila', 'oberteil', 'Hoodie lila', 25, { farbe: '#6c3483', form: 'hoodie' }),
    W('oberteil-kleid-rot', 'oberteil', 'Kleid rot', 20, { farbe: '#c0392b', form: 'kleid' }),
    W('oberteil-kleid-blau', 'oberteil', 'Kleid blau', 20, { farbe: '#2e86c1', form: 'kleid' }),
    W('oberteil-kleid-gruen', 'oberteil', 'Kleid grün', 20, { farbe: '#27ae60', form: 'kleid' }),
    W('oberteil-kleid-punkte', 'oberteil', 'Sommerkleid mit Punkten', 30, { farbe: '#f4d03f', form: 'kleid', muster: 'punkte' }),
    W('oberteil-stwendel', 'oberteil', 'St.-Wendel-Shirt', 40, { farbe: '#f4f4f0', logo: 'wappen-st-wendel.svg', nicht_spiegeln: true }),
    W('oberteil-cusanus', 'oberteil', 'Cusanus-Shirt', 70, { farbe: '#1a3f6b', logo: 'logo-cusanus.svg', nicht_spiegeln: true }),
    W('oberteil-alien', 'oberteil', 'Alien-Shirt', 35, { farbe: '#cfd8dc', logo: 'logo-alien.svg' }),
    W('oberteil-binaer', 'oberteil', 'Binär-Shirt', 35, { farbe: '#1c1c20', logo: 'logo-binaer.svg', nicht_spiegeln: true }),
    W('acc-ohne', 'accessoire', 'ohne', 0),
    W('acc-brille', 'accessoire', 'Brille', 12),
    W('acc-schal', 'accessoire', 'Schal', 18),
    W('beg-katze', 'begleiter', 'Katze', 50),
    W('beg-robo', 'begleiter', 'Roboter', 80),
    W('beg-drache', 'begleiter', 'Drache', 120),
    W('beg-schneemann', 'begleiter', 'Schneemann', 100),   // Saisonware: nur im Dezember kaufbar
    W('turtle-gruen', 'turtle', 'Klassisch grün', 0, { panzer: '#4e7d2a', haut: '#9ccc65' }),
    W('turtle-rot', 'turtle', 'Rennschildkröte', 20, { panzer: '#c0392b', haut: '#f5b041' }),
    W('spur-schwarz', 'spur', 'Schwarz', 0),
    W('spur-regenbogen', 'spur', 'Regenbogen', 30),
    W('calliope-standard', 'calliope', 'Standard', 0, { platine: '#2f3b4c' }),
    W('calliope-mint', 'calliope', 'Mint', 10, { platine: '#1f8a70' }),
    W('coin-gold', 'coin', 'Gold', 0),
    W('coin-stern', 'coin', 'Stern', 15),
    W('effekt-konfetti', 'effekt', 'Konfetti', 0, { text: 'Bunte Schnipsel aus zwei Kanonen.' }),
    W('effekt-pixel', 'effekt', 'Pixel', 25, { text: 'Grüne Pixel wie auf einer alten Spielkonsole.' }),
    W('effekt-sterne', 'effekt', 'Sternenregen', 35, { text: 'Goldene Sterne funkeln auf.' }),
    W('effekt-herzen', 'effekt', 'Herzen', 35, { text: 'Für alle, die ihren Code lieben.' }),
    W('effekt-blasen', 'effekt', 'Seifenblasen', 45, { text: 'Blasen steigen langsam nach oben.' }),
    W('effekt-feuerwerk', 'effekt', 'Feuerwerk', 60, { text: 'Vier Raketen platzen am Himmel.' }),
    W('effekt-weihnacht', 'effekt', 'Weihnachtszauber', 40, { text: 'Zuckerstangen, Schneeflocken und Sterne. Nur im Dezember kaufbar, dann das ganze Jahr nutzbar.' }),
    W('deko-blumen', 'deko', 'Blumenbeet', 12),
    W('deko-bank', 'deko', 'Parkbank', 15),
    W('deko-laterne', 'deko', 'Laterne', 18),
    W('deko-baum', 'deko', 'Laubbaum', 20),
    W('deko-tanne', 'deko', 'Tanne', 20),
    W('deko-teich', 'deko', 'Ententeich', 25),
    W('deko-brunnen', 'deko', 'Brunnen', 35),
    W('deko-haus', 'deko', 'Haus', 40),
    W('deko-fachwerk', 'deko', 'Fachwerkhaus', 50),
    W('deko-muehle', 'deko', 'Windmühle', 60),
    W('deko-burg', 'deko', 'Burgturm', 80),
  ];

  const NACH_ID = new Map(WAREN.map(w => [w.id, w]));
  const ware = id => NACH_ID.get(id) || null;

  // ------------------------------------------------------------------ Avatar
  const HAUT = 'style="fill:var(--cv-haut)"';
  const HAAR = 'style="fill:var(--cv-haar)"';
  const HAAR2 = 'style="fill:var(--cv-haar2)"';

  function basis() {
    return `<rect x="24" y="46" width="7" height="13" rx="2.5" fill="#3b4a6b"/>
      <rect x="33" y="46" width="7" height="13" rx="2.5" fill="#3b4a6b"/>
      <rect x="23" y="56" width="9" height="4.5" rx="2" fill="#2a2f3a"/>
      <rect x="32" y="56" width="10" height="4.5" rx="2" fill="#2a2f3a"/>
      <rect x="14.9" y="36" width="5" height="12" rx="2.5" ${HAUT}/>
      <rect x="44.1" y="36" width="5" height="12" rx="2.5" ${HAUT}/>
      <rect x="22" y="29" width="20" height="19" rx="5" ${HAUT}/>
      <rect x="29" y="25" width="6" height="6" ${HAUT}/>
      <circle cx="32" cy="18" r="11" ${HAUT}/>
      <circle cx="31" cy="18.5" r="1.6" fill="#1f2712"/>
      <circle cx="38" cy="18.5" r="1.6" fill="#1f2712"/>
      <path d="M31.5 23.5 q3.5 2.5 7 0" fill="none" stroke="#1f2712" stroke-width="1.4" stroke-linecap="round"/>`;
  }

  // Die Aermel haengen nach unten; die Arme (basis) kommen unten aus der Aermeloeffnung
  const SHIRT = 'M21 29 H43 L46.5 31.5 L49 38.5 L44.2 39.5 L42.5 35.5 V48 H21.5 V35.5 L19.8 39.5 L15 38.5 L17.5 31.5 Z';
  // Kleid: Oberteil wie das Shirt, darunter ein ausgestellter Rock bis knapp ueber die Schuhe
  const KLEID = 'M21 29 H43 L46.5 31.5 L49 38.5 L44.2 39.5 L42.5 35.5 V44 L47 54 H17 L21.5 44 V35.5 L19.8 39.5 L15 38.5 L17.5 31.5 Z';
  // Logos liegen als eigene Dateien neben diesem Skript (static/svg) und werden als Bild eingebunden
  const SVG_ORDNER = (root.document && root.document.currentScript
    && root.document.currentScript.src.replace(/js\/[^/]*$/, 'svg/')) || '/progventure/static/svg/';

  /** Dieselbe Farbe dunkler (fuer Kapuze, Taschen, Guertel). */
  function dunkler(farbe, faktor = 0.72) {
    const n = parseInt(farbe.slice(1), 16);
    const k = v => Math.round(v * faktor).toString(16).padStart(2, '0');
    return `#${k(n >> 16)}${k((n >> 8) & 255)}${k(n & 255)}`;
  }

  function oberteil(w) {
    if (!w) return '';
    const rand = dunkler(w.farbe, 0.8);
    let svg = `<path d="${w.form === 'kleid' ? KLEID : SHIRT}" fill="${w.farbe}" stroke="${rand}" stroke-width=".8"/>`;
    if (w.form === 'hoodie') {
      const dunkel = dunkler(w.farbe);
      svg += `<path d="M24 29 q8 7 16 0" fill="none" stroke="${dunkel}" stroke-width="2.2"/>`
        + `<rect x="26" y="40" width="12" height="5" rx="2" fill="${dunkel}"/>`;
    }
    if (w.form === 'kleid') {
      svg += `<rect x="22" y="42.5" width="20" height="2.2" fill="${dunkler(w.farbe)}"/>`;
      if (w.muster === 'punkte') {
        svg += [[25, 33], [33, 35], [39, 32], [28, 39], [37, 40], [23, 49], [30, 48], [37, 50], [42, 47], [27, 52]]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.1" fill="#fff"/>`).join('');
      }
    }
    if (w.logo) {
      svg += `<image href="${SVG_ORDNER}${w.logo}" x="26" y="31" width="12" height="12" preserveAspectRatio="xMidYMid meet"/>`;
    }
    if (w.id === 'oberteil-py') {
      svg += '<text x="32" y="43" text-anchor="middle" font-family="Consolas, monospace" font-weight="700" font-size="9" fill="#2b5b9c">Py</text>';
    }
    return svg;
  }

  // Frisur (Art haare) zeichnet die Form, die Farbe kommt aus der Haarfarbe; mit Straehne gibt es eine zweite Farbe
  function haare(w, farbe) {
    if (!w) return '';
    const straehne = Boolean(farbe && farbe.straehne);
    const kurz = `<path d="M20.5 18 q-1-12 11.5-12 q12 0 11.5 10 q-5-4-12-4 q-6 0-8 6 z" ${HAAR}/>`
      + (straehne ? `<path d="M26.5 7.4 Q36 5 43.2 13.4 L41.5 14.6 Q35.5 8.4 27.3 9.5 Z" ${HAAR2}/>` : '');
    if (w.form === 'zopf') {
      return kurz + `<path d="M21.5 15 q-8 4 -6 15 q4-3 6-9 z" ${HAAR}/>`
        + (straehne ? `<path d="M19.6 17.6 q-4.6 4.4 -3.9 11.2 l1.3 -1 q-.1 -5.6 3.6 -9 z" ${HAAR2}/>` : '')
        + '<circle cx="20" cy="17" r="1.8" fill="#d9412b"/>';
    }
    if (w.form === 'locken') {
      return [[22, 14, 5], [27, 9, 5], [33, 7, 5], [39, 9, 5], [43, 14, 4.2], [21, 20, 4]]
        .map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" ${straehne && (i === 2 || i === 4) ? HAAR2 : HAAR}/>`).join('');
    }
    return kurz;
  }

  function kopf(w) {
    if (!w || w.id === 'kopf-ohne') return '';
    if (w.id === 'kopf-kappe') {
      return '<path d="M20.5 15 q0-10 11.5-10 q11.5 0 11.5 10 z" fill="#d9412b"/>'
        + '<path d="M40 13 h10 q1.5 2.5 -1 3.5 h-9 z" fill="#b8321f"/>';
    }
    if (w.id === 'kopf-muetze') {
      // Weihnachtsmuetze: rote Zipfelmuetze mit weissem Rand und Bommel, die Spitze haengt zur Seite
      return '<path d="M21.5 13 Q21.5 3.5 32.5 3 Q41 3 46 9.5 Q49 13 50 18 Q43.5 12.5 42 13 Z" fill="#d9412b"/>'
        + '<path d="M21.5 13 Q21.5 3.5 32.5 3 Q38 3 42.5 6 Q33 5.5 28 8 Q24 10 23.5 13 Z" fill="#e8584a"/>'
        + '<rect x="19.5" y="11.8" width="25" height="5" rx="2.5" fill="#ffffff" stroke="#e3e8ef" stroke-width=".8"/>'
        + '<circle cx="50" cy="18.5" r="3" fill="#ffffff" stroke="#e3e8ef" stroke-width=".8"/>';
    }
    return '<path d="M22 12 L24 2 L28 7 L32 0 L36 7 L40 2 L42 12 Z" fill="#f2c230" stroke="#b8860b" stroke-width="1"/>'
      + '<circle cx="32" cy="8" r="1.8" fill="#d9412b"/>';
  }

  function accessoire(w) {
    if (!w || w.id === 'acc-ohne') return '';
    if (w.id === 'acc-brille') {
      return '<g fill="none" stroke="#1f2712" stroke-width="1.3"><circle cx="31" cy="18.5" r="3.1"/>'
        + '<circle cx="38" cy="18.5" r="3.1"/><path d="M34.1 18.5 h0.8 M27.9 18 l-6 -1.2"/></g>';
    }
    return '<path d="M24 26.5 h16 v4.5 h-16 z" fill="#c0392b"/><path d="M25.5 30 h4.5 v10 h-4.5 z" fill="#a93226"/>';
  }

  const ZEICHNER = { basis, oberteil, haare, kopf, accessoire };

  // ------------------------------------------------------------------ Lehrer-Avatar (nur Lehrkraefte, Art "figur")
  // Fest gestaltet, ohne Shop-Teile: Lehrer im Sakko mit Krawatte und Kaffeebecher, Lehrerin in Strickjacke mit
  // Dutt, Bleistift und Schluesselband; beide halten ein Buch. Blick nach rechts wie alle Avatare.
  const LEHRER_FIGUREN = ['figur-lehrer', 'figur-lehrerin'];

  function lehrerInnen(id) {
    const w = id === 'figur-lehrerin';
    const haut = w ? '#f1c7a3' : '#e8b48c';
    const hautD = w ? '#d9a882' : '#cf9a72';
    const jacke = w ? '#2f7f7a' : '#6b4f3a';
    const jackeD = w ? '#23625e' : '#523b2a';
    const jackeH = w ? '#4fa39d' : '#8a6a50';
    const haar = w ? '#7b3a22' : '#8b8178';
    const haarD = w ? '#5c2a17' : '#6b625a';
    let s = '<ellipse cx="32" cy="61.2" rx="12.5" ry="2" fill="rgba(0,0,0,.18)"/>';
    // Beine: Lehrer in Stoffhose, Lehrerin mit Rock und dunkler Strumpfhose
    if (w) {
      s += '<rect x="25" y="49" width="5.5" height="9" fill="#3b3f4a"/><rect x="33.5" y="49" width="5.5" height="9" fill="#3b3f4a"/>'
        + '<path d="M24 56.5 h7.5 q1.4 0 1.4 1.7 v1.5 h-10.3 v-1.3 q0-1.9 1.4-1.9 z" fill="#7a2e2e"/>'
        + '<path d="M33 56.5 h7.5 q2.6 0 2.6 2.1 v1.1 h-10.1 z" fill="#7a2e2e"/>';
    } else {
      s += '<path d="M24.5 45 h6.5 v12 h-6.5 z" fill="#4a4f5c"/><path d="M33 45 h6.5 v12 h-6.5 z" fill="#4a4f5c"/>'
        + '<path d="M24.5 45 h2 v12 h-2 z" fill="#3a3e49"/><path d="M33 45 h2 v12 h-2 z" fill="#3a3e49"/>'
        + '<path d="M23 56.5 h8.5 q1.5 0 1.5 1.8 v1.4 h-11.5 v-1.2 q0-2 1.5-2 z" fill="#5b3a22"/>'
        + '<path d="M32.5 56.5 h8.5 q2.8 0 2.8 2.2 v1 h-11.3 z" fill="#5b3a22"/>'
        + '<path d="M24 57.3 h6 M34 57.3 h6" stroke="#8a5d3b" stroke-width=".8" stroke-linecap="round"/>';
    }
    // Lange Aermel (hinten dunkler) und Haende
    s += `<path d="M20.5 31.5 Q17.6 37 17.2 44" stroke="${jackeD}" stroke-width="5.4" stroke-linecap="round" fill="none"/>`
      + `<path d="M43.5 31.5 Q46.4 37 46.8 43" stroke="${jacke}" stroke-width="5.4" stroke-linecap="round" fill="none"/>`;
    // Kaffeebecher in der hinteren Hand
    s += '<path d="M12.2 41.6 h5.6 v5.8 q0 1.4 -1.4 1.4 h-2.8 q-1.4 0 -1.4 -1.4 z" fill="#fff" stroke="#c9ccd2" stroke-width=".7"/>'
      + '<path d="M12.3 43 q-2.2 0 -2.2 1.9 q0 1.9 2.2 1.9" fill="none" stroke="#c9ccd2" stroke-width="1"/>'
      + '<path d="M12.2 43.2 h5.6" stroke="#7f9a0f" stroke-width="1.4"/>'
      + '<path d="M14 39.8 q-1 -1.3 0 -2.6 M16.2 39.8 q1 -1.3 0 -2.6" stroke="#b9bcc4" stroke-width=".7" fill="none" stroke-linecap="round"/>'
      + `<circle cx="17.2" cy="45.2" r="2.6" fill="${haut}"/>`;
    // Rumpf
    s += `<path d="M21.5 29.5 q10.5 -2.6 21 0 L43 48 q-11 1.6 -22 0 Z" fill="${jacke}"/>`
      + `<path d="M21.5 29.8 L21 48 q1.6 .25 3.2 .4 L25 30 z" fill="${jackeD}"/>`;
    if (w) {
      // Bluse, offene Strickjacke mit Knopfleiste, Rock
      s += '<path d="M27.5 28.8 Q32 33 36.5 28.8 L35.5 48.5 H28.5 Z" fill="#f6efe1"/>'
        + `<path d="M27.5 28.8 L28.6 48.6 M36.5 28.8 L35.4 48.6" stroke="${jackeD}" stroke-width="1.2"/>`
        + `<path d="M24 34 v12 M40 34 v12" stroke="${jackeH}" stroke-width=".7" opacity=".7"/>`
        + '<path d="M21.6 47 L19.8 53.5 H44.2 L42.4 47 Z" fill="#374a6d"/><path d="M22 49.5 h20" stroke="#2c3b58" stroke-width=".8"/>'
        + '<path d="M29 29.6 L31.2 39.5 M35 29.6 L32.8 39.5" stroke="#2e86c1" stroke-width="1"/>'
        + '<rect x="29.6" y="39.2" width="4.8" height="6" rx=".8" fill="#fff" stroke="#2e86c1" stroke-width=".8"/>'
        + '<rect x="30.5" y="40.3" width="3" height="2" fill="#a3c614"/><path d="M30.5 43.5 h3" stroke="#9aa3ad" stroke-width=".6"/>';
    } else {
      // Hemd, Krawatte, Revers, Knoepfe, Einstecktuch
      s += '<path d="M28 29 L32 38.5 L36 29 Z" fill="#dfe9f5"/>'
        + '<path d="M31.1 30.2 h1.8 l.9 6.6 l-1.8 2.1 l-1.8 -2.1 z" fill="#b03a2e"/><path d="M31.1 30.2 h1.8 l-.2 1.6 h-1.4 z" fill="#8e2c22"/>'
        + `<path d="M28 29 L32 38.5 L27.3 33.5 Z M36 29 L32 38.5 L36.7 33.5 Z" fill="${jackeD}"/>`
        + `<circle cx="33.4" cy="41.5" r=".9" fill="${jackeD}"/><circle cx="33.4" cy="45" r=".9" fill="${jackeD}"/>`
        + '<path d="M37.3 35.2 l2.6 -.6 l.4 1.6 h-3 z" fill="#f2c94c"/>'
        + `<path d="M39 31 q2.6 4 2.2 12" stroke="${jackeH}" stroke-width="1" fill="none" stroke-linecap="round" opacity=".7"/>`;
    }
    // Buch in der vorderen Hand
    s += '<g transform="rotate(-8 48 44)"><rect x="44.8" y="38.8" width="7.2" height="9.6" rx=".8" fill="#2e6db0"/>'
      + '<rect x="44.8" y="38.8" width="1.4" height="9.6" fill="#1f4f85"/><path d="M47.6 41.5 h3 M47.6 43 h2.2" stroke="#cfe0f5" stroke-width=".7"/>'
      + '<path d="M52 39.4 v8.6" stroke="#f4f1e8" stroke-width=".9"/></g>'
      + `<circle cx="46.8" cy="44.8" r="2.6" fill="${haut}"/>`;
    // Kopf
    s += `<path d="M29.5 25 h5 v5.5 h-5 z" fill="${hautD}"/>`
      + `<circle cx="24.6" cy="19.5" r="2.5" fill="${haut}"/><circle cx="24.6" cy="19.5" r="1.1" fill="${hautD}"/>`
      + `<circle cx="32.5" cy="17.5" r="11.6" fill="${haut}"/>`
      + `<path d="M21.3 21 q2.5 8.3 11.2 8.3 q-6.4 -2 -8.4 -9.3 z" fill="${hautD}"/>`
      + '<ellipse cx="36.5" cy="11.6" rx="3.8" ry="2" fill="#fff" opacity=".22"/>';
    if (!w) {
      // gepflegter grauer Bart, Schnurrbart
      s += `<path d="M22.6 20.5 q1.3 9 10 9 q8 0 10.2 -7 q-1.4 1.6 -3 1.7 q-2.8 3.4 -7.6 3.2 q-5.6 -.3 -7.6 -6.6 z" fill="${haar}"/>`
        + `<path d="M34.2 22.6 q2.9 -1.4 5.8 0 q-1.4 1.1 -2.9 .5 q-1.5 .6 -2.9 -.5 z" fill="${haarD}"/>`;
    }
    for (const x of [32.6, 39.6]) {
      s += `<ellipse cx="${x}" cy="18.6" rx="1.8" ry="2.2" fill="#fff"/><circle cx="${x + .5}" cy="18.9" r="1.4" fill="#2a1f14"/>`
        + `<circle cx="${x + 1}" cy="18.2" r=".5" fill="#fff"/>`;
    }
    s += `<path d="M30.8 14.6 q1.8 -1 3.6 -.2 M38 14.4 q1.8 -.8 3.4 .2" stroke="${haarD}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`
      + `<path d="M42.6 19.8 q1.6 1.2 .1 2" stroke="${hautD}" stroke-width="1" fill="none" stroke-linecap="round"/>`
      + `<path d="M34.5 ${w ? 24 : 24.6} q2.8 1.8 5.6 0" fill="none" stroke="#6b2b1f" stroke-width="1.2" stroke-linecap="round"/>`
      + '<ellipse cx="29.6" cy="22.2" rx="1.9" ry="1.1" fill="#ff7a7a" opacity=".3"/>';
    // Brille: eckig beim Lehrer, rund und rot bei der Lehrerin
    s += w
      ? '<g fill="rgba(200,230,255,.2)" stroke="#c0392b" stroke-width="1.1"><circle cx="32.9" cy="18.7" r="3.1"/><circle cx="40" cy="18.7" r="3.1"/></g>'
        + '<path d="M36 18.5 h.8 M29.8 18.2 l-4.7 -1" stroke="#c0392b" stroke-width="1.1" fill="none"/>'
      : '<g fill="rgba(200,230,255,.2)" stroke="#2b2b30" stroke-width="1.2"><rect x="29.7" y="16.4" width="6.2" height="4.6" rx="1.3"/>'
        + '<rect x="36.8" y="16.4" width="6" height="4.6" rx="1.3"/></g><path d="M35.9 18.4 h.9 M29.7 18 l-4.6 -.9" stroke="#2b2b30" stroke-width="1.2" fill="none"/>';
    // Haare
    if (w) {
      s += `<circle cx="22.5" cy="9.5" r="5.2" fill="${haar}"/>`
        + '<path d="M17.5 5.5 L27.5 13" stroke="#f2c230" stroke-width="1.6" stroke-linecap="round"/><path d="M17.3 5.3 l1.2 .9" stroke="#e98fa0" stroke-width="1.7" stroke-linecap="round"/>'
        + '<path d="M27.4 13 l1.3 1" stroke="#3b2b20" stroke-width="1" stroke-linecap="round"/>'
        + `<path d="M20.8 19.5 q-1.6 -14 11.7 -14 q11.5 0 12 10.5 q-5.5 -6.5 -13 -4.2 q-4.5 1.6 -6.2 8 q-1.6 0 -2.6 1 q-.9 -.6 -1.9 -1.3 z" fill="${haar}"/>`
        + `<path d="M21 20 q-.8 5 1.5 8.5 q1.5 -2.5 1 -7 z" fill="${haarD}"/>`
        + '<path d="M28 8.3 q4 -2 8.6 -.5" stroke="#a65a3b" stroke-width="1.2" fill="none" stroke-linecap="round"/>'
        + '<circle cx="24.6" cy="22.5" r=".9" fill="#f2c230"/>';
    } else {
      s += `<path d="M20.6 19 q-1.6 -13.8 11.9 -13.8 q12.3 0 12 10.6 q-3 -2.6 -7 -2.6 l-1 -2 q-1.6 2.4 -6.3 2.4 q-5.2 .2 -6.8 6.2 q-1 -.4 -2.8 -.8 z" fill="${haar}"/>`
        + `<path d="M21 19.5 q-.3 -4 1.2 -6.5 q.3 3.2 .9 6.4 z" fill="#b3aca5"/>`
        + '<path d="M27 8.4 q4 -2 8.5 -.6" stroke="#b9b2aa" stroke-width="1.2" fill="none" stroke-linecap="round"/>';
    }
    return s;
  }

  /** Innenteil eines Avatars (viewBox 0 0 64 64), z. B. zum Einbetten in eine Welt. */
  function avatarInnen(ausruestung, blick) {
    const links = blick === 'links';
    if (LEHRER_FIGUREN.includes(ausruestung.figur)) {
      const lehrer = lehrerInnen(ausruestung.figur);
      return links ? `<g transform="translate(64 0) scale(-1 1)">${lehrer}</g>` : `<g>${lehrer}</g>`;
    }
    const farbe = ware(ausruestung.haarfarbe) || {};
    const stil = `--cv-haut:${(ware(ausruestung.basis) || {}).haut || '#e0ac7e'};`
      + `--cv-haar:${farbe.haar || '#6b3f1f'};--cv-haar2:${farbe.straehne || farbe.haar || '#6b3f1f'}`;
    let inhalt = '';
    for (const ebene of EBENEN) {
      const w = ware(ausruestung[ebene]);
      const svg = ZEICHNER[ebene](w, farbe);
      // Jede Ebene einzeln spiegeln, damit die Reihenfolge bleibt; Schrift bleibt lesbar.
      inhalt += links && !(w && w.nicht_spiegeln) ? `<g transform="translate(64 0) scale(-1 1)">${svg}</g>` : svg;
    }
    return `<g style="${stil}">${inhalt}</g>`;
  }

  function avatarSvg(ausruestung, { groesse = 64, blick = 'rechts', klasse = '' } = {}) {
    return `<svg class="cv-avatar ${klasse}" viewBox="0 0 64 64" width="${groesse}" height="${groesse}" aria-hidden="true">`
      + avatarInnen(ausruestung, blick) + '</svg>';
  }

  // ------------------------------------------------------------------ Begleiter (32x32, Blick nach rechts)
  const BEGLEITER = {
    'beg-katze': `<path d="M6 21 q-5 -3 -3 -10" fill="none" stroke="#d9822b" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="14" cy="22" rx="9" ry="5.5" fill="#f0a04b"/>
      <rect x="8" y="25" width="3" height="5" rx="1.5" fill="#d9822b"/><rect x="17" y="25" width="3" height="5" rx="1.5" fill="#d9822b"/>
      <circle cx="23" cy="15" r="6" fill="#f0a04b"/>
      <path d="M18.5 11 l1 -6 l4 4 z M24 9 l4 -4 l1 6 z" fill="#d9822b"/>
      <circle cx="25.5" cy="14.5" r="1.1" fill="#1f2712"/><path d="M28 17 h2.5" stroke="#1f2712" stroke-width=".8"/>`,
    'beg-robo': `<line x1="20" y1="4" x2="20" y2="1" stroke="#5b6b7c" stroke-width="1.5"/><circle cx="20" cy="1.5" r="1.4" fill="#e74c3c"/>
      <rect x="13" y="4" width="13" height="10" rx="2.5" fill="#b0bccb"/>
      <circle cx="22.5" cy="9" r="2" fill="#2ee6d6"/>
      <rect x="9" y="15" width="15" height="11" rx="3" fill="#9aa7b5"/>
      <rect x="12" y="18" width="6" height="3" rx="1" fill="#5b6b7c"/>
      <circle cx="12" cy="28" r="3" fill="#3b4a5a"/><circle cx="21" cy="28" r="3" fill="#3b4a5a"/>`,
    // Saisonware (Dezember): kleiner Schneemann mit Zylinder und rotem Schal
    'beg-schneemann': `<path d="M7 21 l-4.5 -3 M21 21 l4.5 -3" stroke="#6b3f1f" stroke-width="1.2" stroke-linecap="round"/>
      <circle cx="14" cy="23" r="7.5" fill="#ffffff" stroke="#b6c7dd" stroke-width="1"/>
      <circle cx="16" cy="12.5" r="5.5" fill="#ffffff" stroke="#b6c7dd" stroke-width="1"/>
      <rect x="11" y="6" width="10" height="2" rx="1" fill="#2b2f3d"/><rect x="13" y="1" width="6" height="5.5" rx="1" fill="#2b2f3d"/>
      <circle cx="17" cy="11.5" r=".9" fill="#1f2712"/><circle cx="20.5" cy="11.5" r=".9" fill="#1f2712"/>
      <path d="M19 13.2 l6 1 l-6 1.2 z" fill="#f08a24"/>
      <rect x="10.5" y="16.8" width="11" height="2.6" rx="1.3" fill="#d9412b"/><rect x="10.5" y="18" width="2.6" height="5" rx="1" fill="#c0392b"/>
      <circle cx="15" cy="22" r=".9" fill="#1f2712"/><circle cx="15" cy="26" r=".9" fill="#1f2712"/>`,
    'beg-drache': `<path d="M4 22 q-3 -2 -1 -6 q2 3 5 3 z" fill="#2e7d32"/>
      <path d="M12 16 l3 -10 l5 9 z" fill="#1b5e20"/>
      <ellipse cx="14" cy="21" rx="9" ry="6" fill="#4caf50"/>
      <rect x="9" y="24" width="3" height="6" rx="1.5" fill="#2e7d32"/><rect x="17" y="24" width="3" height="6" rx="1.5" fill="#2e7d32"/>
      <ellipse cx="24" cy="14" rx="6" ry="5" fill="#4caf50"/>
      <path d="M21 9.5 l1 -4 l2 3.5 z" fill="#f2c230"/>
      <circle cx="26" cy="13" r="1.1" fill="#1f2712"/><path d="M29.5 15.5 q2 -.5 2.5 1" fill="none" stroke="#e67e22" stroke-width="1"/>`,
  };

  function begleiterInnen(id, blick) {
    const svg = BEGLEITER[id] || '';
    return blick === 'links' ? `<g transform="translate(32 0) scale(-1 1)">${svg}</g>` : svg;
  }

  function begleiterSvg(id, { groesse = 32, blick = 'rechts', klasse = '' } = {}) {
    if (!BEGLEITER[id]) return '';
    return `<svg class="cv-begleiter ${klasse}" viewBox="0 0 32 32" width="${groesse}" height="${groesse}" aria-hidden="true">`
      + begleiterInnen(id, blick) + '</svg>';
  }

  // ------------------------------------------------------------------ Turtle (Draufsicht, Mitte 0/0, Blick nach +x)
  function turtleGruppe(wareId) {
    const w = ware(wareId) || ware('turtle-gruen');
    return `<g class="cv-turtle">
      <ellipse cx="5" cy="-7.5" rx="3.2" ry="2.3" fill="${w.haut}"/><ellipse cx="5" cy="7.5" rx="3.2" ry="2.3" fill="${w.haut}"/>
      <ellipse cx="-6" cy="-7.5" rx="3.2" ry="2.3" fill="${w.haut}"/><ellipse cx="-6" cy="7.5" rx="3.2" ry="2.3" fill="${w.haut}"/>
      <path d="M-10 0 l-5 2 v-4 z" fill="${w.haut}"/>
      <circle cx="11.5" cy="0" r="4.2" fill="${w.haut}"/>
      <circle cx="13" cy="-1.8" r=".9" fill="#1f2712"/><circle cx="13" cy="1.8" r=".9" fill="#1f2712"/>
      <ellipse cx="0" cy="0" rx="10" ry="8" fill="${w.panzer}" stroke="#1f2712" stroke-width=".8"/>
      <path d="M-4 -3.5 h8 l2.5 3.5 -2.5 3.5 h-8 l-2.5 -3.5 z" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1"/>
    </g>`;
  }

  function turtleSvg(wareId, groesse = 48) {
    return `<svg viewBox="-17 -12 34 24" width="${groesse}" height="${groesse * 0.7}" aria-hidden="true">${turtleGruppe(wareId)}</svg>`;
  }

  /** Spurfarbe fuer Strecke Nummer i. */
  function spurFarbe(wareId, i) {
    if (wareId === 'spur-regenbogen') return `hsl(${(i * 47) % 360} 80% 45%)`;
    return '#1f2712';
  }

  // ------------------------------------------------------------------ Coins
  function coinInnen(wareId) {
    if (wareId === 'coin-stern') {
      return '<circle cx="8" cy="8" r="7.3" fill="#7e57c2" stroke="#4a2f8a" stroke-width="1"/>'
        + '<path d="M8 3 l1.5 3.2 3.5 .4 -2.6 2.3 .8 3.4 -3.2 -1.8 -3.2 1.8 .8 -3.4 -2.6 -2.3 3.5 -.4 z" fill="#fff3a8"/>';
    }
    return '<circle cx="8" cy="8" r="7.3" fill="#f2c230" stroke="#b8860b" stroke-width="1"/>'
      + '<circle cx="8" cy="8" r="4.6" fill="none" stroke="#b8860b" stroke-width="1"/>'
      + '<path d="M5.5 5 q1.5 -1.5 3.5 -1" fill="none" stroke="#fff6c8" stroke-width="1.1" stroke-linecap="round"/>';
  }

  function coinSvg(wareId, groesse = 20) {
    return `<svg viewBox="0 0 16 16" width="${groesse}" height="${groesse}" aria-hidden="true">${coinInnen(wareId)}</svg>`;
  }

  // ------------------------------------------------------------------ Calliope (nur Vorschaubild fuer den Shop)
  function calliopeIcon(wareId, groesse = 64) {
    const w = ware(wareId) || ware('calliope-standard');
    const herz = ['01010', '11111', '11111', '01110', '00100'];
    let leds = '';
    herz.forEach((zeile, y) => [...zeile].forEach((an, x) => {
      leds += `<rect x="${22 + x * 4.4}" y="${20 + y * 4.4}" width="2.6" height="2.6" rx=".6" fill="${an === '1' ? '#ff4d4d' : '#55606e'}"/>`;
    }));
    return `<svg viewBox="0 0 64 64" width="${groesse}" height="${groesse}" aria-hidden="true">
      <rect x="6" y="10" width="52" height="44" rx="12" fill="${w.platine}"/>
      <circle cx="13" cy="32" r="4" fill="#d6dbe1"/><circle cx="51" cy="32" r="4" fill="#d6dbe1"/>${leds}</svg>`;
  }

  // ------------------------------------------------------------------ Deko fuers Banner (64x64, Boden bei y = 63)
  const BLUMEN = [[12, 46, '#e74c3c'], [21, 42, '#f1c40f'], [30, 47, '#8e44ad'], [39, 41, '#e67e22'], [48, 45, '#ec7fb4'], [55, 49, '#f1c40f']];
  const DEKO = {
    'deko-blumen': '<ellipse cx="32" cy="60" rx="27" ry="4" fill="#6b4226"/>' + BLUMEN.map(([x, y, f]) =>
      `<path d="M${x} 59 V${y}" stroke="#3f8f3a" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="3.6" fill="${f}"/>`
      + `<circle cx="${x}" cy="${y}" r="1.3" fill="#fff6c8"/>`).join(''),
    'deko-bank': `<rect x="12" y="50" width="3" height="13" fill="#4a4f57"/><rect x="49" y="50" width="3" height="13" fill="#4a4f57"/>
      <rect x="8" y="48" width="48" height="4" rx="1" fill="#a0522d"/>
      <rect x="10" y="36" width="44" height="3.5" rx="1" fill="#a0522d"/><rect x="10" y="41.5" width="44" height="3.5" rx="1" fill="#a0522d"/>
      <rect x="13" y="34" width="2.5" height="16" fill="#4a4f57"/><rect x="48.5" y="34" width="2.5" height="16" fill="#4a4f57"/>`,
    'deko-laterne': `<rect x="30.5" y="18" width="3" height="45" fill="#2b2b30"/><rect x="26" y="60" width="12" height="3" rx="1" fill="#2b2b30"/>
      <circle cx="32" cy="12" r="9" fill="#fff3a8" opacity=".45"/>
      <path d="M26 8 h12 l-2 10 h-8 z" fill="#ffe680" stroke="#2b2b30" stroke-width="1.5"/>
      <path d="M24.5 8 h15 l-7.5 -5 z" fill="#2b2b30"/>`,
    'deko-baum': `<rect x="28.5" y="38" width="7" height="25" rx="2" fill="#7a4a2a"/>
      <circle cx="32" cy="22" r="15" fill="#3f8f3a"/><circle cx="21" cy="30" r="9" fill="#4caf50"/>
      <circle cx="43" cy="30" r="9" fill="#4caf50"/><circle cx="34" cy="15" r="8" fill="#5cbf60"/>
      <circle cx="24" cy="24" r="2" fill="#e74c3c"/><circle cx="40" cy="20" r="2" fill="#e74c3c"/>`,
    'deko-tanne': `<rect x="29.5" y="52" width="5" height="11" fill="#6b4226"/>
      <path d="M32 2 L46 22 H38 L50 38 H40 L54 54 H10 L24 38 H14 L26 22 H18 Z" fill="#2e6b3a"/>
      <path d="M32 2 L46 22 H38 L50 38 H40 L54 54 H32 Z" fill="#245a30"/>`,
    'deko-teich': `<ellipse cx="32" cy="57" rx="29" ry="6.5" fill="#5dade2"/><ellipse cx="32" cy="56" rx="24" ry="4" fill="#85c1e9"/>
      <circle cx="6" cy="58" r="3" fill="#95a5a6"/><circle cx="58" cy="57" r="3.5" fill="#7f8c8d"/>
      <ellipse cx="47" cy="58" rx="5" ry="1.8" fill="#27ae60"/>
      <ellipse cx="24" cy="52" rx="7" ry="4" fill="#f4d03f"/><circle cx="30" cy="47" r="3.6" fill="#f4d03f"/>
      <path d="M33 47 l3.5 1 l-3.5 1 z" fill="#e67e22"/><circle cx="31" cy="46" r=".8" fill="#1f2712"/>`,
    'deko-brunnen': `<path d="M20 34 q12 -22 24 0" fill="none" stroke="#85c1e9" stroke-width="2" class="cv-deko-wasser"/>
      <path d="M24 36 q8 -14 16 0" fill="none" stroke="#aed6f1" stroke-width="1.6" class="cv-deko-wasser"/>
      <rect x="29" y="26" width="6" height="22" fill="#aab3bd"/><rect x="25" y="24" width="14" height="4" rx="1.5" fill="#8c96a1"/>
      <path d="M8 46 H56 V61 Q32 65 8 61 Z" fill="#9aa3ad"/><ellipse cx="32" cy="46" rx="24" ry="4" fill="#5dade2"/>
      <path d="M8 52 H56 M8 57 H56" stroke="#7f8a96" stroke-width="1"/>`,
    'deko-haus': `<rect x="12" y="32" width="40" height="31" fill="#f4d03f"/>
      <path d="M7 34 L32 12 L57 34 Z" fill="#c0392b"/><rect x="41" y="14" width="6" height="12" fill="#7f3b2a"/>
      <rect x="28" y="46" width="9" height="17" rx="1" fill="#8e5a2b"/><circle cx="35" cy="55" r=".9" fill="#f4d03f"/>
      <rect x="16" y="39" width="8" height="8" fill="#aed6f1" stroke="#fff" stroke-width="1.2"/>
      <rect x="41" y="39" width="8" height="8" fill="#aed6f1" stroke="#fff" stroke-width="1.2"/>`,
    'deko-fachwerk': `<rect x="12" y="28" width="40" height="35" fill="#fbf6ea"/>
      <path d="M12 28 H52 M12 45 H52 M12 63 H52 M12 28 V63 M52 28 V63 M25 28 V63 M39 28 V63 M12 28 L25 45 M39 45 L52 28"
        stroke="#4e342e" stroke-width="2.2" fill="none"/>
      <path d="M8 30 L32 6 L56 30 Z" fill="#7b2d26"/>
      <rect x="28" y="49" width="8" height="14" fill="#6d4c41"/>
      <rect x="15" y="49" width="7" height="7" fill="#aed6f1"/><rect x="42" y="49" width="7" height="7" fill="#aed6f1"/>
      <rect x="28" y="32" width="8" height="8" fill="#aed6f1"/>`,
    'deko-muehle': '<path d="M24 63 L27 24 H37 L40 63 Z" fill="#e8dcc0"/><path d="M27 24 L32 16 L37 24 Z" fill="#8e5a2b"/>'
      + '<rect x="29" y="50" width="6" height="13" rx="3" fill="#8e5a2b"/><rect x="29.5" y="34" width="5" height="5" fill="#aed6f1"/>'
      + '<g class="cv-deko-fluegel">' + [0, 90, 180, 270].map(w => `<g transform="rotate(${w} 32 22)">`
        + '<rect x="31" y="2" width="2" height="20" fill="#6d4c41"/>'
        + '<rect x="33" y="4" width="6" height="15" fill="#f4f1e8" stroke="#6d4c41" stroke-width=".8"/></g>').join('')
      + '<circle cx="32" cy="22" r="2.2" fill="#4e342e"/></g>',
    'deko-burg': `<rect x="18" y="16" width="28" height="47" fill="#a6acaf"/>
      <path d="M16 10 h6 v6 h4 v-6 h6 v6 h4 v-6 h6 v6 h4 v-6 h2 v8 H16 Z" fill="#909497"/>
      <path d="M20 26 H44 M20 36 H44 M20 46 H44 M20 56 H44 M30 16 V26 M38 26 V36 M28 36 V46 M36 46 V56" stroke="#7b8285" stroke-width="1"/>
      <path d="M27 63 V53 a5 5 0 0 1 10 0 V63 Z" fill="#5d4037"/><rect x="29.5" y="30" width="5" height="8" rx="2.5" fill="#2b2b30"/>
      <rect x="31" y="0" width="1.5" height="11" fill="#4e342e"/><path d="M32.5 1 h10 l-3 3 l3 3 h-10 z" fill="#c0392b"/>`,
  };

  function dekoSvg(id, { groesse = 64, klasse = '' } = {}) {
    if (!DEKO[id]) return '';
    return `<svg class="cv-deko ${klasse}" viewBox="0 0 64 64" width="${groesse}" height="${groesse}" aria-hidden="true">${DEKO[id]}</svg>`;
  }

  // ------------------------------------------------------------------ Saison-Deko am Rand des Banners (Weihnachtszeit)
  // Gehoert nicht zum Shop: Lebkuchenhaus, verschneite Tannen, Weihnachtsbaum und Schneemann stehen links und rechts neben dem Dorf.
  const SCHNEE = '#ffffff';
  const SAISON = {
    'winter-gluehwein': `<ellipse cx="40" cy="62" rx="38" ry="3" fill="${SCHNEE}"/>
      <rect x="8" y="28" width="64" height="34" fill="#9a6236"/>
      <rect x="8" y="28" width="3" height="19" fill="#6b3f1f"/><rect x="69" y="28" width="3" height="19" fill="#6b3f1f"/>
      <rect x="4" y="44" width="72" height="8" rx="1.5" fill="#d29a5b"/>
      <rect x="6" y="52" width="68" height="10" fill="#7c4a22"/><path d="M6 57 H74 M24 52 V62 M42 52 V62 M60 52 V62" stroke="#5f3818" stroke-width="1"/>
      <path d="M2 28 L40 8 L78 28 Z" fill="#c0392b"/><path d="M11.5 28 L40 8 L21.0 28 Z" fill="#ffffff"/><path d="M30.5 28 L40 8 L40.0 28 Z" fill="#ffffff"/><path d="M49.5 28 L40 8 L59.0 28 Z" fill="#ffffff"/><path d="M68.5 28 L40 8 L78.0 28 Z" fill="#ffffff"/><path d="M2.0 28 q4.75 7 9.5 0 z" fill="#c0392b"/><path d="M11.5 28 q4.75 7 9.5 0 z" fill="#ffffff"/><path d="M21.0 28 q4.75 7 9.5 0 z" fill="#c0392b"/><path d="M30.5 28 q4.75 7 9.5 0 z" fill="#ffffff"/><path d="M40.0 28 q4.75 7 9.5 0 z" fill="#c0392b"/><path d="M49.5 28 q4.75 7 9.5 0 z" fill="#ffffff"/><path d="M59.0 28 q4.75 7 9.5 0 z" fill="#c0392b"/><path d="M68.5 28 q4.75 7 9.5 0 z" fill="#ffffff"/>
      <path d="M26 12 Q33 9.5 40 8 Q47 9.5 54 12 Q47 11 40 12.5 Q33 11 26 12 Z" fill="${SCHNEE}"/><circle cx="8" cy="31.5" r="1.5" fill="#ffd23f"/><circle cx="16" cy="31.5" r="1.5" fill="#ff6b5a"/><circle cx="24" cy="31.5" r="1.5" fill="#7be07b"/><circle cx="32" cy="31.5" r="1.5" fill="#6db8ff"/><circle cx="40" cy="31.5" r="1.5" fill="#ffd23f"/><circle cx="48" cy="31.5" r="1.5" fill="#ff6b5a"/><circle cx="56" cy="31.5" r="1.5" fill="#7be07b"/><circle cx="64" cy="31.5" r="1.5" fill="#6db8ff"/><circle cx="72" cy="31.5" r="1.5" fill="#ffd23f"/>
      <rect x="27" y="33" width="26" height="9" rx="2" fill="#fff3d6" stroke="#8a5126" stroke-width="1"/>
      <text x="40" y="39.7" text-anchor="middle" font-size="6.2" font-weight="700" fill="#8a1c1c" font-family="Segoe UI, Arial, sans-serif">Punsch</text>
      <rect x="14" y="37" width="7" height="8" rx="1.3" fill="#e74c3c"/><path d="M21 39 q3.5 .5 0 4" fill="none" stroke="#e74c3c" stroke-width="1.4"/>
      <path d="M17 35 q-1.6 -2 0 -4 M19.5 35 q-1.6 -2 0 -4" stroke="#ffffff" stroke-width="1" fill="none" opacity=".85"/>
      <rect x="55" y="38" width="14" height="7" rx="2" fill="#7f8c8d"/><ellipse cx="62" cy="38" rx="7" ry="2" fill="#b3241d"/>
      <path d="M59 36 q-1.6 -2 0 -4 M63 36 q-1.6 -2 0 -4 M66.5 36 q-1.6 -2 0 -4" stroke="#ffffff" stroke-width="1" fill="none" opacity=".85" class="cv-deko-wasser"/>`,
    'winter-tanne': `<rect x="29.5" y="52" width="5" height="11" fill="#6b4226"/>
      <path d="M32 2 L46 22 H38 L50 38 H40 L54 54 H10 L24 38 H14 L26 22 H18 Z" fill="#2e6b3a"/>
      <path d="M32 2 L46 22 H38 L50 38 H40 L54 54 H32 Z" fill="#245a30"/>
      <path d="M32 2 L38.5 11.5 Q35 9.5 32 11.5 Q29 9.5 25.5 11.5 Z" fill="${SCHNEE}"/>
      <path d="M25 22 H39 L42 27 Q37 25 32 27.5 Q27 25 22 27 Z" fill="${SCHNEE}"/>
      <path d="M22 38 H42 L46.5 44 Q39 41.5 32 44.5 Q25 41.5 17.5 44 Z" fill="${SCHNEE}"/>
      <ellipse cx="32" cy="62" rx="24" ry="3" fill="${SCHNEE}"/>`,
    'winter-lebkuchenhaus': `<ellipse cx="32" cy="62" rx="30" ry="3.2" fill="${SCHNEE}"/>
      <rect x="12" y="34" width="40" height="28" fill="#b0743f"/>
      <path d="M6 36 L32 12 L58 36 Z" fill="#8a5126"/>
      <path d="M6 36 L32 12 L58 36" fill="none" stroke="${SCHNEE}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M8 36 q3 5 6 0 q3 5 6 0 q3 5 6 0 q3 5 6 0 q3 5 6 0 q3 5 6 0 q3 5 6 0 q3 5 6 0" fill="none" stroke="${SCHNEE}" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="42" y="15" width="6" height="12" fill="#7a4620"/><rect x="41" y="13.5" width="8" height="3.4" rx="1.7" fill="${SCHNEE}"/>
      <circle cx="22" cy="30" r="2.3" fill="#e74c3c"/><circle cx="32" cy="23" r="2.3" fill="#2ecc71"/><circle cx="42" cy="30.5" r="2.3" fill="#3498db"/>
      <path d="M27 62 V51 a5 5 0 0 1 10 0 V62 Z" fill="#6b3a1a" stroke="${SCHNEE}" stroke-width="1.4"/>
      <rect x="16" y="41" width="8" height="8" rx="1" fill="#ffd966" stroke="${SCHNEE}" stroke-width="1.6"/>
      <rect x="40" y="41" width="8" height="8" rx="1" fill="#ffd966" stroke="${SCHNEE}" stroke-width="1.6"/>
      <path d="M14 50 h12 M38 50 h12" stroke="${SCHNEE}" stroke-width="1.4"/>
      <path d="M8 61 v-8 a2.2 2.2 0 1 1 4.4 0" fill="none" stroke="#e74c3c" stroke-width="2" stroke-linecap="round"/>
      <path d="M8 59 l4 -3" stroke="${SCHNEE}" stroke-width="1.2"/>`,
    'winter-baum': `<ellipse cx="32" cy="62" rx="28" ry="3" fill="${SCHNEE}"/>
      <rect x="29" y="53" width="6" height="9" fill="#6b4226"/>
      <path d="M32 8 L44 26 H38 L48 40 H40 L52 56 H12 L24 40 H16 L26 26 H20 Z" fill="#1f8a3f"/>
      <path d="M32 8 L44 26 H38 L48 40 H40 L52 56 H32 Z" fill="#17722f"/>
      <path d="M22 30 Q32 37 42 30" stroke="#ffd23f" fill="none" stroke-width="1.6" stroke-dasharray="2 2"/>
      <path d="M17 46 Q32 54 47 46" stroke="#ffd23f" fill="none" stroke-width="1.6" stroke-dasharray="2 2"/>
      <circle cx="28" cy="22" r="2.4" fill="#e74c3c"/><circle cx="36" cy="33" r="2.4" fill="#3498db"/><circle cx="25" cy="43" r="2.4" fill="#f1c40f"/>
      <circle cx="35" cy="48" r="2.4" fill="#e74c3c"/><circle cx="43" cy="51" r="2.2" fill="#3498db"/><circle cx="19" cy="52" r="2.2" fill="#f1c40f"/>
      <path transform="translate(32 7)" d="M0 -6.5 L1.9 -2 L6.4 -2 L2.8 1 L4 5.8 L0 3 L-4 5.8 L-2.8 1 L-6.4 -2 L-1.9 -2 Z" fill="#ffd23f" stroke="#e0a100" stroke-width=".8"/>
      <rect x="4" y="54" width="10" height="8" fill="#e74c3c"/><path d="M9 54 v8 M4 58 h10" stroke="#ffd23f" stroke-width="1.4"/>
      <rect x="50" y="56" width="10" height="6" fill="#3498db"/><path d="M55 56 v6 M50 59 h10" stroke="${SCHNEE}" stroke-width="1.3"/>`,
  };

  /** Dampfende Tasse Weihnachtspunsch (fuer den Avatar an der Gluehweinhuette), 20 x 20. */
  function punschTasse(groesse = 20) {
    return `<svg class="cv-tasse-svg" viewBox="0 0 20 20" width="${groesse}" height="${groesse}" aria-hidden="true">
      <path d="M7 5 q-1.6 -2 0 -4 M10.5 5 q-1.6 -2 0 -4" stroke="#ffffff" stroke-width="1.3" fill="none" stroke-linecap="round" class="cv-deko-wasser"/>
      <rect x="4" y="7" width="9" height="10" rx="2" fill="#e74c3c" stroke="#8a1c1c" stroke-width="1"/>
      <path d="M13 9 q4.5 .5 0 6" fill="none" stroke="#8a1c1c" stroke-width="1.6"/>
      <path d="M5 9.5 h7" stroke="#ff9f8f" stroke-width="1.2"/></svg>`;
  }

  function saisonSvg(id, { groesse = 64, klasse = '' } = {}) {
    if (id === 'winter-schneemann') {
      return `<svg class="cv-deko ${klasse}" viewBox="0 0 32 32" width="${groesse}" height="${groesse}" aria-hidden="true">${BEGLEITER['beg-schneemann']}</svg>`;
    }
    if (!SAISON[id]) return '';
    const breit = id === 'winter-gluehwein' ? 80 : 64;   // die Huette ist breiter als hoch
    return `<svg class="cv-deko ${klasse}" viewBox="0 0 ${breit} 64" width="${groesse * breit / 64}" height="${groesse}" aria-hidden="true">${SAISON[id]}</svg>`;
  }

  // ------------------------------------------------------------------ Jubel-Effekte (Vorschaubild, 64x64)
  const ZUFALL = [[10, 14], [26, 8], [44, 12], [54, 26], [16, 30], [34, 24], [48, 42], [8, 46], [28, 44], [40, 56], [20, 56], [56, 54]];
  const EFFEKT_FARBEN = {
    'effekt-konfetti': ['#a3c02a', '#fbbf24', '#f87171', '#60a5fa', '#f472b6'],
    'effekt-pixel': ['#0f380f', '#306230', '#8bac0f', '#9bbc0f'],
    'effekt-sterne': ['#fbbf24', '#f59e0b', '#fde68a'],
    'effekt-herzen': ['#ef4444', '#f472b6', '#be123c'],
    'effekt-blasen': ['#7dd3fc', '#a5b4fc', '#99f6e4'],
    'effekt-feuerwerk': ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#c084fc'],
    'effekt-weihnacht': ['#dc2626', '#7dd3fc', '#fbbf24'],
  };
  function effektTeil(id, x, y, f, i) {
    if (id === 'effekt-pixel') return `<rect x="${x - 3}" y="${y - 3}" width="6" height="6" fill="${f}"/>`;
    if (id === 'effekt-sterne') return `<path transform="translate(${x} ${y}) scale(.9)" d="M0 -6 L1.8 -1.8 L6 -1.8 L2.6 1 L3.8 5.6 L0 2.8 L-3.8 5.6 L-2.6 1 L-6 -1.8 L-1.8 -1.8 Z" fill="${f}"/>`;
    if (id === 'effekt-weihnacht') {
      if (i % 3 === 0) return `<g transform="translate(${x} ${y}) scale(.8)"><path d="M3 7 V-3 a3.5 3.5 0 0 0 -7 0" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/><path d="M3 7 V-3 a3.5 3.5 0 0 0 -7 0" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="1.5 2.5"/></g>`;
      if (i % 3 === 1) return `<path transform="translate(${x} ${y})" d="M0 -5 V5 M-4.3 -2.5 L4.3 2.5 M-4.3 2.5 L4.3 -2.5" stroke="${f}" stroke-width="1.6" stroke-linecap="round"/>`;
      return `<path transform="translate(${x} ${y}) scale(.9)" d="M0 -6 L1.8 -1.8 L6 -1.8 L2.6 1 L3.8 5.6 L0 2.8 L-3.8 5.6 L-2.6 1 L-6 -1.8 L-1.8 -1.8 Z" fill="${f}"/>`;
    }
    if (id === 'effekt-herzen') return `<path transform="translate(${x} ${y})" d="M0 4 C-6 -1 -4 -6 0 -3 C4 -6 6 -1 0 4 Z" fill="${f}"/>`;
    if (id === 'effekt-blasen') return `<circle cx="${x}" cy="${y}" r="${3 + (i % 3) * 1.5}" fill="${f}" fill-opacity=".35" stroke="${f}" stroke-width="1"/>`;
    return `<rect x="${x - 1.5}" y="${y - 4}" width="3" height="8" rx="1" fill="${f}" transform="rotate(${(i * 47) % 180} ${x} ${y})"/>`;
  }
  function effektSvg(id, groesse = 64) {
    const farben = EFFEKT_FARBEN[id];
    if (!farben) return '';
    let innen = '';
    if (id === 'effekt-feuerwerk') {
      [[20, 22], [44, 30]].forEach(([cx, cy], k) => {
        for (let i = 0; i < 10; i += 1) {
          const w = i * Math.PI / 5;
          innen += `<line x1="${cx + Math.cos(w) * 4}" y1="${cy + Math.sin(w) * 4}" x2="${cx + Math.cos(w) * 12}" y2="${cy + Math.sin(w) * 12}"`
            + ` stroke="${farben[(i + k) % farben.length]}" stroke-width="2" stroke-linecap="round"/>`;
        }
      });
      innen += '<path d="M32 62 V44" stroke="#c4a35a" stroke-width="2" stroke-dasharray="2 3"/>';
    } else {
      innen = ZUFALL.map(([x, y], i) => effektTeil(id, x, y, farben[i % farben.length], i)).join('');
    }
    return `<svg class="cv-effekt" viewBox="0 0 64 64" width="${groesse}" height="${groesse}" aria-hidden="true">${innen}</svg>`;
  }

  /** Vorschaubild einer Ware im Shop: Avatar-Teile am eigenen Avatar. */
  function wareVorschau(w, ausruestung) {
    if (w.art === 'figur') return avatarSvg({ ...ausruestung, figur: w.id }, { groesse: 72 });
    // Avatar-Teile immer am Schueler-Avatar zeigen - auch wenn eine Lehrkraft gerade den Lehrer-Avatar traegt
    if (AVATAR_ARTEN.includes(w.art)) return avatarSvg({ ...ausruestung, figur: null, [w.art]: w.id }, { groesse: 72 });
    if (w.art === 'begleiter') return begleiterSvg(w.id, { groesse: 64 });
    if (w.art === 'turtle') return turtleSvg(w.id, 72);
    if (w.art === 'coin') return coinSvg(w.id, 48);
    if (w.art === 'calliope') return calliopeIcon(w.id, 72);
    if (w.art === 'deko') return dekoSvg(w.id, { groesse: 72 });
    if (w.art === 'effekt') return effektSvg(w.id, 72);
    if (w.art === 'spur') {
      const pfad = [0, 1, 2, 3, 4].map(i =>
        `<line x1="${6 + i * 11}" y1="${i % 2 ? 40 : 20}" x2="${17 + i * 11}" y2="${i % 2 ? 20 : 40}" stroke="${spurFarbe(w.id, i)}" stroke-width="3" stroke-linecap="round"/>`).join('');
      return `<svg viewBox="0 0 64 60" width="72" height="68" aria-hidden="true">${pfad}</svg>`;
    }
    return '';
  }

  root.CvGrafik = {
    ARTEN, WAREN, EBENEN, AVATAR_ARTEN, ware,
    avatarInnen, avatarSvg, begleiterInnen, begleiterSvg,
    turtleGruppe, turtleSvg, spurFarbe, coinInnen, coinSvg, calliopeIcon, dekoSvg, saisonSvg, punschTasse, effektSvg, wareVorschau,
  };
}(typeof self !== 'undefined' ? self : this));

;
/* ===== Buch: app/codeventure/static/vendor/blockly/blockly_compressed.js ===== */
// Do not edit this file; automatically generated.

/* eslint-disable */
;(function(root, factory) {
  if (typeof define === 'function' && define.amd) { // AMD
    define([], factory);
  } else if (typeof exports === 'object') { // Node.js
    module.exports = factory();
  } else { // Script
    root.Blockly = factory();
  }
}(this, function() {
var $={};
var ca,aa,ea,fa,da,k,ka,la,ma,oa,pa,qa,ra,ta,wa,xa,ya,l,za,Aa,Ea,Ja,r,n,La,Ma,Na,Oa,Pa,Qa,Ta,Ua,Wa,Va,Za,ab,bb,db,fb,hb,ib,jb,kb,mb,nb,ob,pb,rb,sb,tb,ub,vb,xb,Bb,A,Eb,Fb,Gb,Hb,Ib,Jb,Lb,Nb,w,Rb,Sb,Pb,Tb,Vb,Wb,u,Xb,Zb,$b,ac,bc,dc,ec,hc,fc,lc,mc,nc,oc,pc,qc,yc,wc,Dc,Ec,Fc,Gc,Bc,Cc,Ac,Kc,Lc,Nc,Oc,Pc,Rc,Sc,Uc,Tc,Vc,bd,cd,dd,Wc,Yc,kd,id,jd,nd,od,pd,rd,td,vd,ld,xd,yd,zd,Ad,Fd,Gd,Ed,Jd,Kd,Dd,Ld,Pd,Md,Qd,Sd,Td,Ud,Xd,Hd,Zd,ce,be,ee,de,fe,ge,ne,re,oe,se,ue,ve,Ce,De,ye,xe,ze,Ge,Fe,Ee,He,Ae,Je,Ke,Me,Le,Be,Ne,
Oe,Te,We,Xe,Ye,bf,cf,af,$e,ef,mf,nf,lf,pf,Ve,of,kf,sf,tf,uf,vf,xf,wf,Bf,Af,Df,Hf,If,Ef,Ff,Gf,Tf,Lf,Uf,Vf,Sf,Zf,Yf,$f,ag,bg,eg,fg,gg,hg,ig,lg,ng,ug,kg,vg,wg,xg,yg,zg,Hg,Cg,Eg,Mg,Gg,Bg,Lg,Qg,Sg,Tg,Ug,Vg,Yg,Wg,$g,ae,ah,Ng,bh,hh,ih,gh,jh,mh,uh,wh,rh,qh,vh,xh,H,Bh,Ch,Dh,Eh,Fh,I,Gh,Hh,Ih,Kh,Jh,Lh,Ph,Oh,Mh,Th,Rh,Sh,Uh,Xh,Wh,bi,di,ci,ei,fi,gi,hi,ii,ki,li,ni,oi,pi,qi,ri,yi,zi,Ai,Ci,Di,Ei,Fi,Gi,Hi,Ji,Ki,Li,Mi,Ni,Oi,Qi,Si,Ti,Ui,Wi,Xi,Yi,Zi,$i,bj,ej,fj,jj,kj,lj,mj,pj,qj,rj,sj,tj,uj,vj,wj,xj,zj,yj,Aj,Fj,Gj,Ij,
Hj,Jj,Mj,Nj,Oj,Pj,Qj,Rj,Sj,Tj,Uj,Wj,Xj,bk,Yj,ak,ek,fk,gk,hk,jk,kk,lk,mk,nk,ok,pk,rk,tk,uk,vk,wk,xk,yk,zk,Ak,Bk,M;ca=function(a,b){aa();ba=setTimeout(function(){b&&b.handleRightClick(a)},750)};aa=function(){ba&&(clearTimeout(ba),ba=0)};ea=function(a){return!a.type.startsWith("pointer")||a instanceof PointerEvent&&da(a)};fa=function(a){return`${a.pointerId}`};da=function(a){var b=fa(a);return ha?ha===b:a.type==="pointerdown"?(ha=b,!0):!1};
k=function(a,b,c,d,e,f){function g(m){if(e||ea(m))c?d.call(c,m):d(m)}var h=[];if(b in ia)for(let m=0;m<ia[b].length;m++){let z=ia[b][m];a.addEventListener(z,g,Object.assign({},{capture:!1},f));h.push([a,z,g])}else a.addEventListener(b,g,Object.assign({},{capture:!1},f)),h.push([a,b,g]);return h};
ka=function(a,b,c,d,e){function f(h){c?d.call(c,h):d(h)}var g=[];if(b in ia)for(let h=0;h<ia[b].length;h++){let m=ia[b][h];a.addEventListener(m,f,Object.assign({},{capture:!1},e));g.push([a,m,f])}else a.addEventListener(b,f,Object.assign({},{capture:!1},e)),g.push([a,b,f]);return g};la=function(a){for(var b=a[a.length-1][2];a.length;){let [c,d,e]=a.pop();c.removeEventListener(d,e,!1)}return b};
ma=function(a){if(a.target instanceof HTMLElement){if(a.target.isContentEditable||a.target.getAttribute("data-is-text-input")==="true")return!0;if(a.target instanceof HTMLInputElement)return a=a.target,a.type==="text"||a.type==="number"||a.type==="email"||a.type==="password"||a.type==="search"||a.type==="tel"||a.type==="url";if(a.target instanceof HTMLTextAreaElement)return!0}return!1};oa=function(a){return a.ctrlKey&&na?!0:a.button===2};
pa=function(a,b,c){var d=b.createSVGPoint();d.x=a.clientX;d.y=a.clientY;c||(c=b.getScreenCTM().inverse());return d.matrixTransform(c)};qa=function(a){switch(a.deltaMode){default:return{x:a.deltaX,y:a.deltaY};case 1:return{x:a.deltaX*40,y:a.deltaY*40};case 2:return{x:a.deltaX*125,y:a.deltaY*125}}};ra=function(a,b){b=a.indexOf(b);if(b===-1)return!1;a.splice(b,1);return!0};ta=function(a){sa.push(a)};
wa=function(a,b,c){b&&typeof window!=="undefined"&&(a=a.getRootNode(),ua.has(a)||(ua.add(a),c=c.replace(/[\\/]$/,""),c=[va,...sa].join("\n").replace(/<<<PATH>>>/g,c),b=document.createElement("style"),b.id="blockly-common-style",b.textContent=c,(typeof globalThis.ShadowRoot!=="undefined"&&a instanceof ShadowRoot?a:document.head).prepend(b)))};xa=function(a){a.removeAttribute("role")};ya=function(a,b){b?a.setAttribute("role",b):xa(a)};
l=function(a,b,c){Array.isArray(c)&&(c=c.join(" "));a.setAttribute("aria-"+b,`${c}`)};za=function(a,b){a.removeAttribute("aria-"+b)};Aa=function(a,b){return(a=a.getAttribute("aria-"+b))?a:null};Ea=function(a){if(!Ba||!document.contains(Ba)){var b=document.createElement("div");b.textContent="";b.id="blocklyAriaAnnounce";n(b,"hiddenForAria");l(b,p.LIVE,Ca.POLITE);ya(b,Da);l(b,p.ATOMIC,!0);a.appendChild(b);Ba=b}};
Ja=function(a,b){if(!Ba)throw Error("ARIA live region not initialized.");var c=Ba,{assertiveness:d=Ca.POLITE,role:e=Da}=b||{};Fa.push(a);Ga=d===Ca.ASSERTIVE||Ga===Ca.ASSERTIVE?Ca.ASSERTIVE:d===Ca.POLITE||Ga===Ca.POLITE?Ca.POLITE:Ca.OFF;clearTimeout(Ha);Ha=setTimeout(()=>{c.replaceChildren();l(c,p.LIVE,Ga);ya(c,e);var f=document.createElement("span");f.textContent=Fa.join("\n")+(Ia?"\u00a0":"");Ia=!Ia;c.appendChild(f);Fa.length=0;Ga=Ca.OFF},10)};
r=function(a,b,c){var d=document.createElementNS("http://www.w3.org/2000/svg",`${a}`);a!==q.SVG.toString()&&a!==q.G.toString()&&d.tagName!==q.SVG.toString()&&d.tagName!==q.G.toString()||ya(d,Ka.NONE);for(let e in b)d.setAttribute(e,`${b[e]}`);c&&c.appendChild(d);return d};n=function(a,b){b=b.split(" ");if(b.every(c=>a.classList.contains(c)))return!1;a.classList.add(...b);return!0};La=function(a,b){a.classList.remove(...b.split(" "))};
Ma=function(a,b){b=b.split(" ");if(b.every(c=>!a.classList.contains(c)))return!1;a.classList.remove(...b);return!0};Na=function(a,b){return a.classList.contains(b)};Oa=function(a){return a&&a.parentNode?a.parentNode.removeChild(a):null};Pa=function(a,b){var c=b.nextSibling;b=b.parentNode;if(!b)throw Error("Reference node has no parent.");c?b.insertBefore(a,c):b.appendChild(a)};Qa=function(a,b){a.style.transform=b;a.style["-webkit-transform"]=b};Ta=function(){Ra++;Sa||(Sa=Object.create(null))};
Ua=function(){Ra--;Ra||(Sa=null)};Wa=function(a){var b=a.textContent+"\n"+a.className.baseVal,c;if(Sa&&(c=Sa[b]))return c;c=window.getComputedStyle(a);c=Va(a,c.fontSize,c.fontWeight,c.fontFamily);Sa&&(Sa[b]=c);return c};
Va=function(a,b,c,d){var e=a.textContent;a=e+"\n"+a.className.baseVal;var f;if(Sa&&(f=Sa[a]))return f;Ya||(f=document.createElement("canvas"),f.className="blocklyComputeCanvas",document.body.appendChild(f),Ya=f.getContext("2d"));e&&Ya?(Ya.font=c+" "+b+" "+d,f=Math.ceil(Ya.measureText(e).width)):f=0;Sa&&(Sa[a]=f);return f};
Za=function(a,b,c,d){var e=document.createElement("span");e.style.font=c+" "+b+" "+d;e.textContent=a;a=document.createElement("div");a.style.width="1px";a.style.height="0";b=document.createElement("div");b.style.display="flex";b.style.position="fixed";b.style.top="0";b.style.left="0";b.appendChild(e);b.appendChild(a);document.body.appendChild(b);c={height:0,baseline:0};try{b.style.alignItems="baseline",c.baseline=a.offsetTop-e.offsetTop,b.style.alignItems="flex-end",c.height=a.offsetTop-e.offsetTop}finally{document.body.removeChild(b)}return c};
$.t=function(){return $a.getFocusManager()};ab=function(a){return a&&typeof a.getFocusableElement==="function"&&typeof a.getFocusableTree==="function"&&typeof a.onNodeFocus==="function"&&typeof a.onNodeBlur==="function"&&typeof a.canBeFocused==="function"};bb=function(a){return ab(a)&&typeof a.id==="string"&&typeof a.workspace==="object"&&typeof a.select==="function"&&typeof a.unselect==="function"};
db=function(a,b){for(let c in b)b[c]!==null&&Array.isArray(b[c])?a[c]=db(a[c]||[],b[c]):a[c]=b[c]!==null&&typeof b[c]==="object"?db(a[c]||Object.create(null),b[c]):b[c];return a};fb=function(a,b,c,d){a=a+" was deprecated in "+b+" and will be deleted in "+c+".";d&&(a+="\nUse "+d+" instead.");eb.has(a)||(eb.add(a),console.warn(a))};hb=function(a){return gb[a]||null};ib=function(){var a=[];for(let b in gb)a.push(gb[b]);return a};jb=function(a){gb[a.id]=a};kb=function(a){delete gb[a.id]};mb=function(){return lb};
nb=function(a){lb=a;a.rendered&&$.t().setPopoverFocusRoot(a.getInjectionDiv())};ob=function(){var a=$.t().getFocusedNode();return a&&bb(a)?a:null};pb=function(a){var b=ob(),c,d,e,f,g=new (u(v.SELECTED))((c=b==null?void 0:b.id)!=null?c:null,(d=a==null?void 0:a.id)!=null?d:null,(f=(e=a==null?void 0:a.workspace.id)!=null?e:b==null?void 0:b.workspace.id)!=null?f:"");w(g)};rb=function(a=lb){return qb?qb:a&&a.rendered?a.getInjectionDiv():null};sb=function(a){qb=a};
tb=function(a){for(;a.options.parentWorkspace;)a=a.options.parentWorkspace;var b=a.getParentSvg(),c=a.getCachedParentSvgSize(),d=b.parentElement;if(d instanceof HTMLElement){var e=d.offsetWidth;d=d.offsetHeight;c.width!==e&&(b.setAttribute("width",e+"px"),a.setCachedParentSvgSize(e,null));c.height!==d&&(b.setAttribute("height",d+"px"),a.setCachedParentSvgSize(null,d));a.resize()}};
ub=function(a,b){var c=Object.create(null),d=a.getDescendants(!0);b&&(a=a.getNextBlock())&&(a=d.indexOf(a),d.splice(a,d.length-a));for(let e=0,f;f=d[e];e++)c[f.type]?c[f.type]++:c[f.type]=1;return c};vb=function(a){return function(){this.jsonInit(a)}};xb=function(a){wb.defineBlocksWithJsonArrayInternal(a)};$.yb=function(a){var b={};for(let c=0;c<a.length;c++){let d=a[c];if(!d){console.warn(`Block definition #${c} in JSON array is ${d}. Skipping`);continue}let e=d.type;e?b[e]={init:vb(d)}:console.warn(`Block definition #${c} in JSON array is missing a type attribute. Skipping.`)}return b};
$.Ab=function(a){for(let b of Object.keys(a)){let c=a[b];b in zb&&console.warn(`Block definition "${b}" overwrites previous definition.`);zb[b]=c}};Bb=function(a){var b=lb,c=$.t().getFocusedTree();for(let d of ib())if(c===d){b=d;break}if(!ma(a)&&b&&(!b.rendered||b.isFlyout||b.isVisible()))x.registry.onKeyDown(b,a)};
A=function(a,b,c,d){if(!(a instanceof y)&&typeof a!=="string"||`${a}`.trim()==="")throw Error('Invalid type "'+a+'". The type must be a non-empty string or a Blockly.registry.Type.');a=`${a}`.toLowerCase();if(typeof b!=="string"||b.trim()==="")throw Error('Invalid name "'+b+'". The name must be a non-empty string.');var e=b.toLowerCase();if(!c)throw Error("Can not register a null value");var f=Cb[a],g=Db[a];f||(f=Cb[a]=Object.create(null),g=Db[a]=Object.create(null));switch(a){case String(y.FIELD):if(typeof c.fromJson!==
"function")throw Error('Type "'+a+'" must have a fromJson function');}if(!d&&f[e]&&f[e]!==c)throw Error('Name "'+e+'" with type "'+a+'" already registered.');f[e]=c;g[e]=b};Eb=function(a,b){a=`${a}`.toLowerCase();b=b.toLowerCase();var c=Cb[a];c&&c[b]?(delete Cb[a][b],delete Db[a][b]):console.warn("Unable to unregister ["+b+"]["+a+"] from the registry.")};
Fb=function(a,b,c){a=`${a}`.toLowerCase();b=b.toLowerCase();var d=Cb[a];if(!d||!d[b]){b="Unable to find ["+b+"]["+a+"] in the registry.";if(c)throw Error(b+" You must require or register a "+a+" plugin.");console.warn(b);return null}return d[b]};Gb=function(a,b){a=`${a}`.toLowerCase();b=b.toLowerCase();return(a=Cb[a])?!!a[b]:!1};Hb=function(a,b,c){return Fb(a,b,c)};
Ib=function(a,b,c){a=`${a}`.toLowerCase();var d=Cb[a];if(!d){d=`Unable to find [${a}] in the registry.`;if(c)throw Error(`${d} You must require or register a ${a} plugin.`);console.warn(d);return null}if(!b)return d;a=Db[a];c=Object.create(null);for(let e of Object.keys(d))c[a[e]]=d[e];return c};Jb=function(a,b,c){b=b.plugins[String(a)]||"default";return typeof b==="function"?b:Fb(a,b,c)};Lb=function(){return"blockly-"+(Kb++).toString(36)};Nb=function(){return Mb.genUid()};w=function(a){Ob.fireInternal(a)};
Rb=function(){var a=Pb(Qb);Qb.length=0;for(let b of a){if(!b.workspaceId)continue;let c;(c=hb(b.workspaceId))==null||c.fireChangeListener(b)}};Sb=function(a){if(a.type===v.BLOCK_CHANGE&&a.element==="mutation"){let b;for(b=Qb.length;b>0;b--){let c=Qb[b-1];if(c.group!==a.group||c.workspaceId!==a.workspaceId||c.type!==v.BLOCK_MOVE||c.newParentId!==a.blockId)break}Qb.splice(b,0,a)}else Qb.push(a)};
Pb=function(a){var b=[];for(let c of a)if(a=b[b.length-1],!c.isNull())if(!a||a.workspaceId!==c.workspaceId||a.group!==c.group)b.push(c);else if(c.type===v.BLOCK_MOVE&&a.type===v.BLOCK_MOVE&&c.blockId===a.blockId){if(a.newParentId=c.newParentId,a.newInputName=c.newInputName,a.newCoordinate=c.newCoordinate,a.reason||c.reason){let d,e;a.reason=Array.from(new Set(((d=a.reason)!=null?d:[]).concat((e=c.reason)!=null?e:[])))}}else if(c.type===v.BLOCK_CHANGE&&a.type===v.BLOCK_CHANGE&&c.blockId===a.blockId&&
c.element===a.element&&c.name===a.name)a.newValue=c.newValue;else if(c.type===v.VIEWPORT_CHANGE&&a.type===v.VIEWPORT_CHANGE)a.viewTop=c.viewTop,a.viewLeft=c.viewLeft,a.scale=c.scale,a.oldScale=c.oldScale;else if(c.type!==v.CLICK||a.type!==v.BUBBLE_OPEN)c.type===v.SELECTED&&a.type===v.SELECTED&&a.newElementId===void 0?(a.newElementId=c.newElementId,a.oldElementId===a.newElementId&&b.pop()):b.push(c);return a=b.filter(c=>!c.isNull())};Tb=function(){for(let a=0,b;b=Qb[a];a++)b.recordUndo=!1};
Vb=function(){return $.Ub===0};$.B=function(a){Ob.setGroupInternal(a)};Wb=function(a){var b=[];a=a.getDescendants(!1);for(let c=0,d;d=a[c];c++)b[c]=d.id;return b};u=function(a){var b=Fb(y.EVENT,a,void 0);if(!b)throw Error(`Event type ${a} not found in registry.`);return b};Xb=function(a){Object.keys(a).forEach(function(b){$.C[b]=a[b]})};Zb=function(a){return Yb.getSizeInternal(a)};$b=function(a,b){a=window.getComputedStyle(a);return a[b]||a.getPropertyValue(b)};
ac=function(a){var b=new D(0,0);a=a.getBoundingClientRect();var c=document.documentElement;c=new D(window.pageXOffset||c.scrollLeft,window.pageYOffset||c.scrollTop);b.x=a.left+c.x;b.y=a.top+c.y;return b};bc=function(){var a=document.body,b=document.documentElement;return new D(a.scrollLeft||b.scrollLeft,a.scrollTop||b.scrollTop)};
dc=function(a){var b=parseFloat($b(a,"borderLeftWidth")),c=parseFloat($b(a,"borderRightWidth")),d=parseFloat($b(a,"borderTopWidth"));a=parseFloat($b(a,"borderBottomWidth"));return new cc(d,a,b,c)};ec=function(a,b,c){var d=c.getBoundingClientRect();c=dc(c);return new D(a-(d.left+window.scrollX+c.left),b-(d.top+window.scrollY+c.top))};hc=function(a,b,c){a=fc(a,b,c);b.scrollLeft=a.x;b.scrollTop=a.y};
fc=function(a,b,c){var d=ac(a),e=ac(b),f=dc(b),g=d.x-e.x-f.left;d=d.y-e.y-f.top;e=new ic(a.offsetWidth,a.offsetHeight);a=b.clientWidth-e.width;e=b.clientHeight-e.height;f=b.scrollLeft;b=b.scrollTop;c?(f+=g-a/2,b+=d-e/2):(f+=Math.min(g,Math.max(g-a,0)),b+=Math.min(d,Math.max(d-e,0)));return new D(f,b)};
lc=function(a){var b=new D(0,0),c=a.x&&a.getAttribute("x"),d=a.y&&a.getAttribute("y");c&&(b.x=parseInt(c));d&&(b.y=parseInt(d));if(c=(c=a.getAttribute("transform"))&&c.match(jc))b.x+=Number(c[1]),c[3]&&(b.y+=Number(c[3]));(a=a.getAttribute("style"))&&a.includes("translate")&&(a=a.match(kc))&&(b.x+=Number(a[1]),a[3]&&(b.y+=Number(a[3])));return b};
mc=function(a){for(var b=0,c=0;a;){let d=lc(a);b+=d.x;c+=d.y;if((" "+(a.getAttribute("class")||"")+" ").includes(" injectionDiv "))break;a=a.parentNode}return new D(b,c)};nc=function(){var a=bc();return new cc(a.y,document.documentElement.clientHeight+a.y,a.x,document.documentElement.clientWidth+a.x)};oc=function(){var a=document.documentElement,b=window;return new D(b.pageXOffset||a.scrollLeft,b.pageYOffset||a.scrollTop)};
pc=function(a,b){var c=b.x;b=b.y;var d=a.getInjectionDiv().getBoundingClientRect();c=new D(c-d.left,b-d.top);b=a.getOriginOffsetInPixels();return D.difference(c,b).scale(1/a.scale)};qc=function(a,b){var c=b.scale(a.scale);b=c.x;c=c.y;var d=a.getInjectionDiv().getBoundingClientRect();a=a.getOriginOffsetInPixels();return new D(b+d.left+a.x,c+d.top+a.y)};$.sc=function(a){return rc.createElementNS("https://developers.google.com/blockly/xml",a)};$.tc=function(a){return rc.createTextNode(a)};
$.vc=function(a){var b=uc.parseFromString(a,"text/xml");if(b&&b.documentElement&&!b.getElementsByTagName("parsererror").length)return b.documentElement;if((b=uc.parseFromString(a,"text/html"))&&b.body.firstChild&&b.body.firstChild.nodeName.toLowerCase()==="xml")return b.body.firstChild;throw Error(`DOMParser was unable to parse: ${a}`);};yc=function(a){return wc(xc.serializeToString(a))};wc=function(a){return a.replace(zc,b=>`&#${b.charCodeAt(0)};`)};
Dc=function(a){if(!a)return null;if(a instanceof Element||typeof a==="string"){a=Ac(a);var b={contents:Bc(a)};a instanceof Node&&Cc(a,b);a=b}b=a.kind;var c=a.contents;if(b&&b!=="flyoutToolbox"&&b!=="categoryToolbox")throw Error("Invalid toolbox kind "+b+". Please supply either flyoutToolbox or categoryToolbox");if(!c)throw Error("Toolbox must have a contents attribute.");return a};Ec=function(a){return a?a.contents?a.contents:Array.isArray(a)&&a.length>0&&!a[0].nodeType?a:Bc(a):[]};
Fc=function(a){if(!a)return!1;var b=a.kind;return b?b==="categoryToolbox":!!a.contents.filter(c=>c.kind.toUpperCase()==="CATEGORY").length};Gc=function(a){return a&&a.contents?!!a.contents.filter(function(b){return b.kind.toUpperCase()==="CATEGORY"}).length:!1};Bc=function(a){var b=[],c=a.childNodes;c||(c=a);for(let d=0,e;e=c[d];d++){if(!e.tagName)continue;a={};let f=e.tagName.toUpperCase();a.kind=f;f==="BLOCK"?a.blockxml=e:e.childNodes&&e.childNodes.length>0&&(a.contents=Bc(e));Cc(e,a);b.push(a)}return b};
Cc=function(a,b){for(let c=0;c<a.attributes.length;c++){let d=a.attributes[c];d.nodeName.includes("css-")?(b.cssconfig=b.cssconfig||{},b.cssconfig[d.nodeName.replace("css-","")]=d.value):b[d.nodeName]=d.value}};Ac=function(a){var b=null;if(a)if(typeof a==="string"){if(b=$.vc(a),b.nodeName.toLowerCase()!=="xml")throw TypeError("Toolbox should be an <xml> document.");}else a instanceof Element&&(b=a);return b};
Kc=function(a,b,c,d,e,f){var g=f.scrollbar&&f.scrollbar.canScrollVertically();a.horizontal===Hc.LEFT?(c=e.absoluteMetrics.left+c,g&&f.RTL&&(c+=Ic.scrollbarThickness)):(c=e.absoluteMetrics.left+e.viewMetrics.width-b.width-c,g&&!f.RTL&&(c-=Ic.scrollbarThickness));a.vertical===Jc.TOP?a=e.absoluteMetrics.top+d:(a=e.absoluteMetrics.top+e.viewMetrics.height-b.height-d,f.scrollbar&&f.scrollbar.canScrollHorizontally()&&(a-=Ic.scrollbarThickness));return new cc(a,a+b.height,c,c+b.width)};
Lc=function(a,b){return{horizontal:b.toolboxMetrics.position===E.LEFT||a.horizontalLayout&&!a.RTL?Hc.RIGHT:Hc.LEFT,vertical:b.toolboxMetrics.position===E.BOTTOM?Jc.TOP:Jc.BOTTOM}};Nc=function(a,b,c,d){var e=a.left,f=a.right-a.left,g=a.bottom-a.top;for(let h=0;h<d.length;h++){let m=d[h];a.intersects(m)&&(a=c===Mc.UP?m.top-g-b:m.bottom+b,a=new cc(a,a+g,e,e+f),h=-1)}return a};Oc=function(a,b){A(y.SERIALIZER,a,b)};
Pc=function(a,{addCoordinates:b=!1,saveIds:c=!0}={}){var d=a.workspace,e=Object.create(null);e.height=a.getSize().height;e.width=a.getSize().width;c&&(e.id=a.id);b&&(b=a.getRelativeToSurfaceXY(),e.x=d.RTL?d.getWidth()-b.x:b.x,e.y=b.y);a.getText()&&(e.text=a.getText());a.isCollapsed()&&(e.collapsed=!0);a.isOwnEditable()||(e.editable=!1);a.isOwnMovable()||(e.movable=!1);a.isOwnDeletable()||(e.deletable=!1);return e};
Rc=function(a,b,{recordUndo:c=!1}={}){var d=$.Qc;$.Qc=c;c=b.newComment(a.id);if(a.x!==void 0||a.y!==void 0){let f=c.getRelativeToSurfaceXY(),g,h=(g=a.x)!=null?g:f.x;h=b.RTL?b.getWidth()-h:h;var e;b=(e=a.y)!=null?e:f.y;c.moveTo(new D(h,b))}if(a.width!==void 0||a.height){e=c.getSize();let f,g;c.setSize(new ic((f=a.width)!=null?f:e.width,(g=a.height)!=null?g:e.height))}a.text!==void 0&&c.setText(a.text);a.collapsed!==void 0&&c.setCollapsed(a.collapsed);a.editable!==void 0&&c.setEditable(a.editable);
a.movable!==void 0&&c.setMovable(a.movable);a.deletable!==void 0&&c.setDeletable(a.deletable);$.Qc=d;return c};Sc=function(a,b){A(y.PASTER,a,b)};Uc=function(a){for(var b=a.workspace,c=a.getRelativeToSurfaceXY(),d=new D(0,0),e=b.getTopComments(!1).filter(f=>f.id!==a.id).map(f=>f.getRelativeToSurfaceXY());Tc(D.sum(c,d),e);)d.translate(b.RTL?-30:30,30);a.moveTo(D.sum(c,d))};Tc=function(a,b){return b.some(c=>Math.abs(c.x-a.x)<=1&&Math.abs(c.y-a.y)<=1)};
Vc=function(a){return a&&typeof a.saveState==="function"&&typeof a.loadState==="function"};bd=function(a){Wc(a);if(Xc)return Yc(),Promise.resolve();Zc||(Zc=new Promise(b=>{$c=b;ad=window.requestAnimationFrame(()=>{Yc();b()})}));return Zc};cd=function(){return Zc?Zc:Promise.resolve()};dd=function(a){a||window.cancelAnimationFrame(ad);Yc(a);!a&&$c&&$c()};Wc=function(a){ed.add(a);fd.set(a,{group:$.gd,recordUndo:$.Qc});var b=a.getParent();b?Wc(b):hd.add(a)};
Yc=function(a){var b=a?new Set([a]):new Set([...hd].map(g=>g.workspace)),c=[...hd].filter(id).filter(g=>b.has(g.workspace));for(var d of c)jd(d);for(let g of b)g.resizeContents(),g.connectionDBList.forEach(h=>h==null?void 0:h.beginBulkUpdates());for(var e of c)d=e.getRelativeToSurfaceXY(),e.updateComponentLocations(d);for(var f of b)f.connectionDBList.forEach(g=>g==null?void 0:g.endBulkUpdates());for(let g of c){e=$.gd;f=$.Qc;if(d=fd.get(g))d.group&&$.B(d.group),$.Qc=d.recordUndo;g.bumpNeighbours();
$.B(e);$.Qc=f}for(let g of c)kd(g);a||(Zc=null)};kd=function(a){hd.delete(a);ed.delete(a);fd.delete(a);for(let b of a.getChildren(!1))kd(b)};id=function(a){return!a.isDisposed()&&!a.getParent()};jd=function(a){if(ed.has(a)&&a.initialized){for(let b of a.getChildren(!1))jd(b);a.renderEfficiently()}};nd=function(a,b){ld(md.ALERT,a,b,void 0)};od=function(a,b){ld(md.CONFIRM,a,b,void 0)};pd=function(a,b,c){ld(md.PROMPT,a,c,b)};rd=function(a,b){qd(a,b)};td=function(a,b){sd(a,b)};
vd=function(a,b,c){ud(a,b,c)};
ld=function(...[a,b,c,d]){var e=document.createElement("dialog"),f=document.createElement("form"),g=document.createElement("label"),h=document.createElement("input"),m=document.createElement("div"),z=document.createElement("button");e.className="blocklyDialog";f.className="blocklyDialogForm";g.className="blocklyDialogPrompt";m.className="blocklyDialogButtonRow";z.className="blocklyDialogConfirmButton";f.setAttribute("method","dialog");g.textContent=b;g.setAttribute("for","blockly-form-input");z.textContent=
$.C.DIALOG_OK;z.value="ok";e.appendChild(f);f.appendChild(g);a===md.PROMPT&&(h.id="blockly-form-input",h.className="blocklyDialogInput",h.type="text",h.name="input",h.autofocus=!0,d&&(h.value=d),f.appendChild(h));m.appendChild(z);if(a===md.CONFIRM||a===md.PROMPT)b=document.createElement("button"),b.className="blocklyDialogCancelButton",b.textContent=$.C.DIALOG_CANCEL,b.value="cancel",m.appendChild(b);f.appendChild(m);var F;wd===0&&(F=$.t().ephemeralFocusTaken()?void 0:$.t().takeEphemeralFocus(e));
wd++;e.addEventListener("close",()=>{wd--;if(!wd){let J;(J=F)==null||J()}e.remove();switch(a){case md.CONFIRM:c(e.returnValue==="ok");break;case md.PROMPT:c(e.returnValue==="ok"?h.value:null);break;case md.ALERT:c==null||c()}});document.body.appendChild(e);e.showModal()};xd=function(a){return typeof a.bubbleIsVisible==="function"&&typeof a.setBubbleVisible==="function"&&typeof a.getBubble==="function"};yd=function(a,b){return b.map(c=>a.getBlockById(c)).filter(c=>c&&c.isShadow()).length===b.length};
zd=function(a){return a&&typeof a.getProcedureDef==="function"};Ad=function(a){return a.getVariableModel!==void 0};$.Bd=function(a){a=a.getAllBlocks(!1);var b=new Set;for(let c=0;c<a.length;c++){let d=a[c].getVarModels();if(d)for(let e=0;e<d.length;e++){let f=d[e];f.getId()&&b.add(f)}}return Array.from(b.values())};$.Cd=function(a){a=a.getAllBlocks(!1);var b=new Set;for(let d=0,e;e=a[d];d++){var c=e.getDeveloperVariables;if(c){c=c();for(let f=0;f<c.length;f++)b.add(c[f])}}return Array.from(b.values())};
Fd=function(a){zb.variables_set||zb.variables_get||console.warn("There are no variable blocks, but there is a variable category.");a.registerButtonCallback("CREATE_VARIABLE",function(b){Dd(b.getTargetWorkspace())});return[{kind:"button",text:"%{BKY_NEW_VARIABLE}",callbackkey:"CREATE_VARIABLE"},...Ed(a,a.getVariableMap().getVariablesOfType(""),!0)]};Gd=function(a){return{VAR:{name:a.getName(),type:a.getType()}}};
Ed=function(a,b,c,d="variables_get",e="variables_set"){c&&(c=zb.math_change);a=[];var f=b.slice(-1)[0];f&&(zb[e]&&a.push({kind:"block",type:e,gap:c?8:24,fields:Gd(f)}),c&&a.push({kind:"block",type:"math_change",gap:zb[d]?20:8,fields:Gd(f),inputs:{DELTA:{shadow:{type:"math_number",fields:{NUM:1}}}}}));zb[d]&&a.push(...b.sort(Hd).map(g=>({kind:"block",type:d,gap:8,fields:Gd(g)})));return a};Jd=function(a){return Id.generateUniqueNameInternal(a)};
Kd=function(a,b){if(!b.length)return a;for(var c="",d="ijkmnopqrstuvwxyzabcdefgh".indexOf(a);;){let e=!1;for(let f=0;f<b.length;f++)if(b[f].toLowerCase()===a){e=!0;break}if(!e)break;d++;d===25&&(d=0,c=`${Number(c)+1}`);a="ijkmnopqrstuvwxyzabcdefgh".charAt(d)+c}return a};
Dd=function(a,b,c){function d(f){Ld($.C.NEW_VARIABLE_TITLE,f,function(g){if(g){var h=Md(g,a);if(h){if(h.getType()===e)var m=$.C.VARIABLE_ALREADY_EXISTS.replace("%1",h.getName());else m=$.C.VARIABLE_ALREADY_EXISTS_FOR_ANOTHER_TYPE,m=m.replace("%1",h.getName()).replace("%2",h.getType());rd(m,function(){d(g)})}else{let F=a.getVariableMap().createVariable(g,e);b&&b(g);let J=(m=a.getFlyout())==null?void 0:m.getWorkspace();if(J&&Nd.getIsActive()){var z=V=>{V.type===$.Od&&(V=V.blockId)&&(V=J.getBlockById(V))&&
V.type==="variables_set"&&V.getFieldValue("VAR")===F.getId()&&($.t().focusNode(V),J.removeChangeListener(z))};J.addChangeListener(z)}}}else b&&b(null)})}var e=c||"";d("")};
$.Rd=function(a,b,c){function d(e){var f=$.C.RENAME_VARIABLE_TITLE.replace("%1",b.getName());Ld(f,e,function(g){if(g){var h=Pd(g,b.getType(),a),m=Qd(b.getName(),g,a);if(h||m){var z="";h?z=$.C.VARIABLE_ALREADY_EXISTS_FOR_ANOTHER_TYPE.replace("%1",h.getName()).replace("%2",h.getType()):m&&(z=$.C.VARIABLE_ALREADY_EXISTS_FOR_A_PARAMETER.replace("%1",g).replace("%2",m));rd(z,function(){d(g)})}else a.getVariableMap().renameVariable(b,g),c&&c(g)}else c&&c(null)})}d("")};
Ld=function(a,b,c){vd(a,b,function(d){d&&(d=d.replace(/[\s\xa0]+/g," ").trim(),d===$.C.RENAME_VARIABLE||d===$.C.NEW_VARIABLE)&&(d=null);c(d)})};Pd=function(a,b,c){c=c.getVariableMap().getAllVariables();a=a.toLowerCase();for(let d=0,e;e=c[d];d++)if(e.getName().toLowerCase()===a&&e.getType()!==b)return e;return null};Md=function(a,b){b=b.getVariableMap().getAllVariables();a=a.toLowerCase();for(let c=0,d;d=b[c];c++)if(d.getName().toLowerCase()===a)return d;return null};
Qd=function(a,b,c){return c.getProcedureMap().getProcedures().length?Sd(a,b,c):Td(a,b,c)};Sd=function(a,b,c){a=a.toLowerCase();b=b.toLowerCase();c=c.getProcedureMap().getProcedures();for(let e of c){var d=e.getParameters().filter(Ad).map(f=>f.getVariableModel().getName());if(!d)continue;c=d.some(f=>f.toLowerCase()===a);d=d.some(f=>f.toLowerCase()===b);if(c&&d)return e.getName()}return null};
Td=function(a,b,c){a=a.toLowerCase();b=b.toLowerCase();c=c.getAllBlocks(!1);for(let e of c){if(!zd(e))continue;c=e.getProcedureDef();var d=c[1];let f=d.some(g=>g.toLowerCase()===a);d=d.some(g=>g.toLowerCase()===b);if(f&&d)return c[0]}return null};Ud=function(a){var b=$.sc("field");b.setAttribute("name","VAR");b.setAttribute("id",a.getId());b.setAttribute("variabletype",a.getType());a=$.tc(a.getName());b.appendChild(a);return b};
$.Wd=function(a,b,c,d){var e=$.Vd(a,b,c,d);if(!e){e=a.getVariableMap();let f=a.getPotentialVariableMap();c||(c=Jd(a.isFlyout?a.targetWorkspace:a));e=f?f.createVariable(c,d,b!=null?b:void 0):e.createVariable(c,d,b)}return e};
$.Vd=function(a,b,c,d){var e=a.getPotentialVariableMap(),f=null;if(b&&(f=a.getVariableMap().getVariableById(b),!f&&e&&(f=e.getVariableById(b)),f))return f;if(c){if(d===void 0)throw Error("Tried to look up a variable by name without a type");f=a.getVariableMap().getVariable(c,d);!f&&e&&(f=e.getVariable(c,d))}return f};Xd=function(a,b){a=a.getVariableMap().getAllVariables();var c=[];if(b.length!==a.length)for(let d=0;d<a.length;d++){let e=a[d];b.includes(e)||c.push(e)}return c};
Hd=function(a,b){return Yd.compare(a.getName(),b.getName())};Zd=function(a,b){var c=[];a=a.getAllBlocks(!1);for(let d=0;d<a.length;d++){let e=a[d].getVarModels();if(e)for(let f=0;f<e.length;f++)e[f].getId()===b&&c.push(a[d])}return c};
$.$d=function(a,b,c){var d=b.getName(),e=Zd(a,b.getId());for(let f=e.length-1;f>=0;f--){let g=e[f];if(g.type==="procedures_defnoreturn"||g.type==="procedures_defreturn"){c=String(g.getFieldValue("NAME"));d=$.C.CANNOT_DELETE_VARIABLE_PROCEDURE.replace("%1",d).replace("%2",c);qd(d,void 0);return}g===c&&e.splice(f,1)}c&&e.length||e.length>1?(d=$.C.DELETE_VARIABLE_CONFIRMATION.replace("%1",String(e.length+(c&&!c.workspace.isFlyout?1:0))).replace("%2",d),td(d,f=>{f&&b&&a.getVariableMap().deleteVariable(b)})):
a.getVariableMap().deleteVariable(b)};
ce=function(a,{addCoordinates:b=!1,addInputBlocks:c=!0,addNextBlocks:d=!0,doFullSerialization:e=!0,saveIds:f=!0}={}){if(a.isInsertionMarker())return null;var g={type:a.type,id:f?a.id:void 0};if(b){b=a.workspace;var h=a.getRelativeToSurfaceXY();g.x=Math.round(b.RTL?b.getWidth()-h.x:h.x);g.y=Math.round(h.y)}a.isCollapsed()&&(g.collapsed=!0);a.isEnabled()||(g.disabledReasons=Array.from(a.getDisabledReasons()));a.isOwnDeletable()||(g.deletable=!1);a.isOwnMovable()||(g.movable=!1);a.isOwnEditable()||(g.editable=
!1);a.inputsInline!==void 0&&a.inputsInline!==a.inputsInlineDefault&&(g.inline=a.inputsInline);a.data&&(g.data=a.data);a.saveExtraState?(b=a.saveExtraState(e),b!==null&&(g.extraState=b)):a.mutationToDom&&(b=a.mutationToDom(),b!==null&&(g.extraState=ae(b).replace(' xmlns="https://developers.google.com/blockly/xml"',"")));b=Object.create(null);for(var m of a.getIcons())Vc(m)&&(h=m.saveState(e))&&(b[m.getType().toString()]=h);Object.keys(b).length&&(g.icons=b);m=Object.create(null);for(var z of a.getFields())z.isSerializable()&&
(m[z.name]=z.saveState(e));Object.keys(m).length&&(g.fields=m);if(c){c=Object.create(null);for(z=0;z<a.inputList.length;z++){m=a.inputList[z];if(!m.connection)continue;(b=be(m.connection,e,f))&&(c[m.name]=b)}Object.keys(c).length&&(g.inputs=c)}d&&a.nextConnection&&(a=be(a.nextConnection,e,f))&&(g.next=a);return g};
be=function(a,b,c){var d=a.getShadowState(!0);a=a.targetBlock();if(!d&&!a)return null;var e=Object.create(null);d&&(e.shadow=d);a&&!a.isShadow()&&(e.block=ce(a,{doFullSerialization:b,saveIds:c}));return e};ee=function(a,b,{recordUndo:c=!1}={}){a=de(a,b,{recordUndo:c});b.rendered&&dd();return a};
de=function(a,b,{parentConnection:c,isShadow:d=!1,recordUndo:e=!1}={}){var f=$.Qc;$.Qc=e;(e=$.gd)||$.B(!0);$.Ub++;var g=b.getVariableMap().getAllVariables();try{var h=fe(a,b,{parentConnection:c,isShadow:d})}finally{$.Ub--}ge(b,g);Vb()&&w(new (u(v.BLOCK_CREATE))(h));$.B(e);$.Qc=f;if(b.rendered){let m=h;setTimeout(()=>{m.disposed||m.setConnectionTracking(!0)},1)}return h};
fe=function(a,b,{parentConnection:c,isShadow:d=!1}={}){if(!a.type)throw new he(a);var e=b.newBlock(a.type,a.id);e.setShadow(d);d=a.x===void 0?0:a.x;var f=a.y===void 0?0:a.y,g=e.workspace;d=g.RTL?g.getWidth()-d:d;e.moveBy(d,f);a.collapsed&&e.setCollapsed(!0);a.deletable===!1&&e.setDeletable(!1);a.movable===!1&&e.setMovable(!1);a.editable===!1&&e.setEditable(!1);a.enabled===!1&&e.setDisabledReason(!0,"MANUALLY_DISABLED");if(Array.isArray(a.disabledReasons))for(var h of a.disabledReasons)e.setDisabledReason(!0,
h);a.inline!==void 0&&e.setInputsInline(a.inline);a.data!==void 0&&(e.data=a.data);a.extraState&&(e.loadExtraState?e.loadExtraState(a.extraState):e.domToMutation&&e.domToMutation($.vc(a.extraState)));if(c){if(c.getSourceBlock().isShadow()&&!e.isShadow())throw new ie(a);if(c.type===$.je.VALUE){if(h=e.outputConnection,!h)throw new ke("output",e,a);}else if(h=e.previousConnection,!h)throw new ke("previous",e,a);if(!c.connect(h))throw b=e.workspace.connectionChecker,new le(b.getErrorMessage(b.canConnectWithReason(h,
c,!1),h,c),c.type===$.je.VALUE?"output connection":"previous connection",e,a);}if(a.icons){c=Object.keys(a.icons);for(var m of c){c=a.icons[m];h=e.getIcon(m);if(!h){h=Fb(y.ICON,m,!1);if(!h)throw new me(m,e,a);h=new h(e);e.addIcon(h)}Vc(h)&&h.loadState(c)}}if(a.fields)for(m=Object.keys(a.fields),c=0;c<m.length;c++)h=m[c],d=a.fields[h],(f=e.getField(h))?f.loadState(d):console.warn(`Ignoring non-existant field ${h} in block ${e.type}`);if(a.inputs)for(m=Object.keys(a.inputs),c=0;c<m.length;c++){h=m[c];
d=e.getInput(h);if(!d||!d.connection)throw new ke(h,e,a);ne(d.connection,a.inputs[h])}if(a.next){if(!e.nextConnection)throw new ke("next",e,a);ne(e.nextConnection,a.next)}if(b.rendered){e.setConnectionTracking(!1);e.initSvg();e.queueRender();for(let z of e.getIcons())z.onLocationChange(e.getRelativeToSurfaceXY())}else e.initModel();return e};ge=function(a,b){if(Vb())for(a=Xd(a,b),b=0;b<a.length;b++){let c=a[b];w(new (u(v.VAR_CREATE))(c))}};
ne=function(a,b){b.shadow&&a.setShadowState(b.shadow);b.block&&fe(b.block,a.getSourceBlock().workspace,{parentConnection:a})};re=function(a){a=oe(a,pe);return a.length?a[0].join(qe?" ":" + "):""};
oe=function(a,b){a=x.registry.getKeyCodesByShortcutName(a);if(a.length===0)return[];a=a.map(d=>d.split("+"));a.forEach(d=>d.sort((e,f)=>{e=se(e);f=se(f);return e-f}));a.sort((d,e)=>{d=d.includes("Meta")?1:0;return(e.includes("Meta")?1:0)-d});var c=a.filter(d=>d.includes("Meta")===qe);c=c.length===0?a:c;c.sort((d,e)=>d.length-e.length);return(c.some(d=>d.some(e=>"Meta"===e||"Alt"===e||"Control"===e))?[c[0]]:c).map(d=>d.map(e=>{if(Number.isFinite(+e))if(e=+e,e>=65&&e<=90)e=String.fromCharCode(e);else{var f=
{8:$.C.BACKSPACE_KEY,9:$.C.TAB_KEY,13:$.C.ENTER_KEY,16:$.C.SHIFT_KEY,17:$.C.CONTROL_KEY,18:$.C.ALT_KEY,19:$.C.PAUSE_KEY,20:$.C.CAPS_LOCK_KEY,27:$.C.ESCAPE,32:$.C.SPACE_KEY,33:$.C.PAGE_UP_KEY,34:$.C.PAGE_DOWN_KEY,35:$.C.END_KEY,36:$.C.HOME_KEY,37:"\u2190",38:"\u2191",39:"\u2192",40:"\u2193",45:$.C.INSERT_KEY,46:$.C.DELETE_KEY,48:"0",49:"1",50:"2",51:"3",52:"4",53:"5",54:"6",55:"7",56:"8",57:"9",59:";",61:"=",93:$.C.CONTEXT_MENU_KEY,96:"0",97:"1",98:"2",99:"3",100:"4",101:"5",102:"6",103:"7",104:"8",
105:"9",106:"\u00d7",107:"+",109:"\u2212",110:".",111:"\u00f7",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",186:";",187:"=",189:"-",188:",",190:".",191:"/",192:"`",219:"[",220:"\\",221:"]",222:"'",224:"\u2318"}[e];f?e=f:(console.warn("Unknown key code: "+e),e=String.fromCharCode(e))}return e}).map(e=>{var f,g=(f=b[e])!=null?f:e;return g.charAt(0).toUpperCase()+g.substring(1)}))};
se=function(a){a=te.indexOf(a);return a===-1?Number.MAX_VALUE:a};ue=function(a){return a&&typeof a.init==="function"&&typeof a.getDiv==="function"&&typeof a.getId==="function"&&typeof a.getParent==="function"&&typeof a.getLevel==="function"&&typeof a.isSelectable==="function"&&typeof a.isCollapsible==="function"&&typeof a.dispose==="function"&&typeof a.getClickTarget==="function"&&typeof a.setVisible_==="function"&&typeof a.getParentToolbox==="function"};
ve=function(a){return typeof a.getName==="function"&&typeof a.getContents==="function"&&typeof a.setSelected==="function"&&typeof a.onClick==="function"&&ue(a)&&a.isSelectable()};
Ce=function(a,b=we.STANDARD,c){return[b>=we.STANDARD&&xe(a),ye(a),...ze(a,b,c),b===we.LOQUACIOUS&&Ae(a),b>=we.STANDARD&&(a.isEnabled()?void 0:$.C.BLOCK_LABEL_DISABLED),b>=we.STANDARD&&(a.isCollapsed()?$.C.BLOCK_LABEL_COLLAPSED:void 0),b>=we.LOQUACIOUS&&(a.isShadow()?$.C.BLOCK_LABEL_REPLACEABLE:void 0),b>=we.STANDARD&&Be(a),b>=we.LOQUACIOUS&&a.getAriaRoleDescription()].filter(d=>!!d).join(", ")};
De=function(a,b,c=we.STANDARD){var d=c>=we.LOQUACIOUS,e=[],f=a.fieldRow.filter(h=>h.isVisible()).flatMap((h,m,z)=>{if(h.isLabelField()){if(m<z.length-1&&z[m+1].isLabelField())return e.push(h.computeAriaLabel(d)),[];if(e.length>=1)return e.push(h.computeAriaLabel(d)),h=e.join(" "),e=[],h}return h.computeAriaLabel(d)});if(!f.length&&b){let h=a.getSourceBlock().inputList,m=h.indexOf(a);if(m>0)return De(h[m-1],b,c)}var g;a.type===$.je.VALUE&&((g=a.connection)==null?void 0:g.targetConnection)===null&&
c>=we.STANDARD&&f.push($.C.INPUT_LABEL_EMPTY);return f.filter(h=>!!h)};
ye=function(a){var b,c,d,e=(b=(d=a.outputConnection)!=null?d:a.previousConnection)==null?void 0:(c=b.targetConnection)==null?void 0:c.getParentInput();if(e&&(a=e.getSourceBlock(),!a.isInsertionMarker())){if(b=e.getAriaLabelText())a=b;else{if(!a.statementInputCount)return;b=a.inputList.find(f=>f.type===$.je.STATEMENT);if(e===b)return;a=Ee(a,e,!1);if(!a.length)return;a=a.join(", ")}return e.type===$.je.STATEMENT?(e=Array.isArray(a)?a.join(" "):a,$.C.BLOCK_LABEL_BEGIN_PREFIX.replace("%1",e)):a}};
xe=function(a){if(!a.isInFlyout&&!a.isDragging())return a.getRootBlock()===a?$.C.BLOCK_LABEL_BEGIN_STACK:void 0};
ze=function(a,b=we.STANDARD,c){if(c)return[c];c=a=a.inputList.filter(e=>e.isVisible());if(b<=we.STANDARD){let e=a.filter(f=>f.type===$.je.STATEMENT);e.length>1&&(c=a.slice(0,a.indexOf(e[0])+1))}var d=[];return c.flatMap((e,f,g)=>{var h=e.getLabel(b),m;if(m=f<g.length-1&&Fe(e)&&Ge(g[f+1])){m=g[f+1];let z;f=((z=e.connection)==null?void 0:z.type)===G.NEXT_STATEMENT||e.type===$.je.END_ROW;let F;m=!(!e.getSourceBlock().getInputsInline()||((F=m.connection)==null?void 0:F.type)===G.NEXT_STATEMENT||f)}return m?
(d.push(h),[]):Ge(e)&&d.length>0?(d.push(h),e=d.join(" "),d=[],e):h})};Ge=function(a){a=a.fieldRow.filter(b=>b.isVisible());return a.length>0&&a[0].isLabelField()};Fe=function(a){if(a.type===$.je.VALUE||a.type===$.je.STATEMENT)return!1;a=a.fieldRow.filter(b=>b.isVisible());return a.length>0&&a[a.length-1].isLabelField()};
Ee=function(a,b,c){var d=a.inputList.indexOf(b);if(d===-1)throw Error(`Input with name "${b.name}" not found on block with id "${a.id}".`);var e=b.type===$.je.STATEMENT,f=e?He(a.inputList,d):d,g=a.inputList.slice(f,d+1).filter(z=>z.isVisible()),h=g.map(z=>z.getLabel(we.TERSE,z!==b||c)),m=e&&h.slice(0,-1).some(z=>!!z);return h.map((z,F)=>{if(z)return z;z=g[F];if(!(z.type===$.je.DUMMY||z.type===$.je.END_ROW||e&&F===h.length-1&&m))return $.C.INPUT_LABEL_INDEX.replace("%1",(z.getIndex()+1).toString())}).filter(z=>
z!==void 0)};He=function(a,b){for(--b;b>=0;b--)if(a[b].type===$.je.STATEMENT)return b+1;return 0};Ae=function(a){var b=a.workspace.getToolbox();if(b){var c=void 0;for(let d of b.getToolboxItems()){if(!ve(d))continue;b=d.getContents();if(Array.isArray(b)&&b.some(e=>e.kind.toLowerCase()==="block"&&"type"in e&&e.type===a.type)){c=d;break}"getColour"in d&&typeof d.getColour==="function"&&d.getColour()===a.getColour()&&(c=d)}if(c)return $.C.BLOCK_LABEL_TOOLBOX_CATEGORY.replace("%1",c.getName())}};
Je=function(a){switch(a){case Ie.BEFORE:return $.C.ANNOUNCE_MOVE_BEFORE;case Ie.AFTER:return $.C.ANNOUNCE_MOVE_AFTER;case Ie.INSIDE:return $.C.ANNOUNCE_MOVE_INSIDE;case Ie.AROUND:return $.C.ANNOUNCE_MOVE_AROUND;default:return $.C.ANNOUNCE_MOVE_TO}};Ke=function(a,b){var c=a.getParentInput();if(!c)return b;var d=c.getAriaLabelText();if(!d){a=Ee(a.getSourceBlock(),c,!0);if(!a.length)return b;d=a.join(", ")}return b?$.C.ANNOUNCE_MOVE_OF.replace("%1",d).replace("%2",b):d};
Me=function(a,b,c,d=!1){var e=Le(a,b),f=Je(e),g=![Ie.BEFORE,Ie.AFTER].includes(e);e=g&&c(!0);c=g&&c(!1);d=d?a.getSourceBlock().getStackBlocksCountLabel():"";g=b.getSourceBlock().getAriaLabel(we.TERSE);e&&(d=Ke(a,d));c&&(g=Ke(b,g));return f.replace("%1",d).replace("%2",g)};
Le=function(a,b){switch(a.type){case G.INPUT_VALUE:case G.OUTPUT_VALUE:return Ie.TO;case G.NEXT_STATEMENT:return a===a.getSourceBlock().nextConnection?Ie.BEFORE:Ie.AROUND;case G.PREVIOUS_STATEMENT:return b===b.getSourceBlock().nextConnection?Ie.AFTER:Ie.INSIDE}return Ie.UNKNOWN};
Be=function(a){var b=a.inputList.filter(c=>c.type===$.je.STATEMENT).length;if(b>1)return $.C.BLOCK_LABEL_HAS_BRANCHES.replace("%1",b.toString());switch(a.inputList.reduce((c,d)=>{var e;return d.fieldRow.reduce((f,g)=>g.EDITABLE&&!g.isFullBlockField()?++f:f,c)+(((e=d.connection)==null?void 0:e.type)===G.INPUT_VALUE?1:0)},0)){case 0:break;case 1:return $.C.BLOCK_LABEL_HAS_INPUT;default:return $.C.BLOCK_LABEL_HAS_INPUTS}};Ne=function(a){return a*Math.PI/180};
Oe=function(a,b,c){if(c<a){let d=c;c=a;a=d}return Math.max(a,Math.min(b,c))};
Te=function(){document.querySelector(".blocklyDropDownDiv")||(Pe=document.createElement("div"),Pe.className="blocklyDropDownDiv",Pe.tabIndex=-1,Pe.id=Lb(),(rb()||document.body).appendChild(Pe),Qe=document.createElement("div"),Qe.className="blocklyDropDownContent",Pe.appendChild(Qe),Re=k(Qe,"keydown",null,a=>{Bb(a);a.stopPropagation()}),Se=document.createElement("div"),Se.className="blocklyDropDownArrow",Pe.appendChild(Se),Pe.style.opacity="0",Pe.style.transition="transform 0.25s, opacity 0.25s")};
We=function(){Ue&&(Ue(!1),Ue=null);Ve()};Xe=function(){Re&&(la(Re),Re=null);Pe.remove();Te()};Ye=function(a,b){Pe.style.backgroundColor=a;Pe.style.borderColor=b};bf=function(a,b,c,d=!0){Ze=!0;return $e(af(a),a,d,b,c)};cf=function(a){var b=a.getSvgRoot(),c=a.workspace.scale,d=a.height*c;a=a.width*c;b=ac(b);return new cc(b.y,b.y+d,b.x,b.x+a)};af=function(a){a=a.getScaledBBox();return new cc(a.top,a.bottom,a.left,a.right)};
$e=function(a,b,c,d,e){var f=a.left+(a.right-a.left)/2,g=a.bottom;a=a.top;e&&(a+=e);e=b.getSourceBlock();for(var h=e.workspace;h.options.parentWorkspace;)h=h.options.parentWorkspace;df=h.getParentSvg().parentNode;return ef(b,e.RTL,f,g,f,a,c,d)};
ef=function(a,b,c,d,e,f,g,h){$.t().registerPopoverFocusLossHandler(We);var m;(m=rb())==null||m.appendChild(Pe);ff=a;gf=h||null;Pe.style.direction=b?"rtl":"ltr";a=lb;hf=a.getRenderer().getClassName();jf=a.getTheme().getClassName();n(Pe,hf);n(Pe,jf);b=Aa(a.getFocusableElement(),p.OWNS);l(a.getFocusableElement(),p.OWNS,b?[b,Pe.id]:Pe.id);a.getFocusableElement().classList.add("blocklyShowingDropDownDiv");c=kf(c,d,e,f);g&&(Ue=$.t().takeEphemeralFocus(Pe));return c};
mf=function(a,b,c,d){a=lf(a,c.left,c.right,d.width);return{initialX:a.divX,initialY:b,finalX:a.divX,finalY:b+16,arrowX:a.arrowX,arrowY:-9,arrowAtTop:!0,arrowVisible:!0}};nf=function(a,b,c,d){a=lf(a,c.left,c.right,d.width);return{initialX:a.divX,initialY:b-d.height,finalX:a.divX,finalY:b-d.height-16,arrowX:a.arrowX,arrowY:d.height-2-8,arrowAtTop:!1,arrowVisible:!0}};lf=function(a,b,c,d){b=Oe(b,a-d/2,c-d);a=a-8-b;a=Oe(12,a,d-12-16);return{arrowX:a,divX:b}};
pf=function(a,b){return ff===a?(b?of():Ve(),!0):!1};Ve=function(){ff&&($.t().unregisterPopoverFocusLossHandler(We),Pe.style.transform="translate(0, 0)",Pe.style.opacity="0",qf=setTimeout(function(){of()},250),gf&&(gf(),gf=null))};
of=function(){if(ff){qf&&clearTimeout(qf);gf&&(gf(),gf=null);ff=null;var a=lb,b,c=(b=Aa(a.getFocusableElement(),p.OWNS))!=null?b:"";l(a.getFocusableElement(),p.OWNS,c.replace(Pe.id,""));a.getFocusableElement().classList.remove("blocklyShowingDropDownDiv");a.markFocused();Ue&&(Ue(),Ue=null);Xe()}};
kf=function(a,b,c,d){a=rf.getPositionMetrics(a,b,c,d);a.arrowVisible?(b=a.arrowX,c=a.arrowY,d=a.arrowAtTop?45:225,Se.style.display="",Se.style.transform=`translate(${b}px, ${c}px) rotate(${d}deg)`,Se.setAttribute("class","blocklyDropDownArrow")):Se.style.display="none";b=Math.floor(a.initialX);c=Math.floor(a.initialY);d=Math.floor(a.finalX);var e=Math.floor(a.finalY),f=Pe.parentElement;f&&({x:b,y:c}=ec(b,c,f),{x:d,y:e}=ec(d,e,f));Pe.style.left=b+"px";Pe.style.top=c+"px";Pe.style.visibility="visible";
Pe.style.opacity="1";Pe.style.transform="translate("+(d-b)+"px,"+(e-c)+"px)";return!!a.arrowAtTop};sf=function(){if(ff){var a=ff.getSourceBlock();a=Ze?af(ff):cf(a);let b=a.left+(a.right-a.left)/2;kf(b,a.bottom,b,a.top)}else Ve()};tf=function(a){return a.length?a.reduce(function(b,c){return b.length<c.length?b:c}).length:0};
uf=function(a,b){if(!a.length)return 0;if(a.length===1)return a[0].length;var c=0;b=b||tf(a);var d;for(d=0;d<b;d++){var e=a[0][d];for(var f=1;f<a.length;f++)if(e!==a[f][d])return c;e===" "&&(c=d+1)}for(e=1;e<a.length;e++)if((f=a[e][d])&&f!==" ")return c;return b};
vf=function(a,b){if(!a.length)return 0;if(a.length===1)return a[0].length;var c=0;b=b||tf(a);var d;for(d=0;d<b;d++){var e=a[0].substr(-d-1,1);for(var f=1;f<a.length;f++)if(e!==a[f].substr(-d-1,1))return c;e===" "&&(c=d+1)}for(e=1;e<a.length;e++)if((f=a[e].charAt(a[e].length-d-1))&&f!==" ")return c;return b};
$.yf=function(a,b){a=a.split("\n");for(let z=0;z<a.length;z++){var c=z;a:{var d=void 0;let F;var e=a[z];var f=b;if(e.length<=f){f=e;break a}let J=e.trim().split(/\s+/);for(d=0;d<J.length;d++)J[d].length>f&&(f=J[d].length);var g=-Infinity;let V=1;do{F=g;d=e;var h=[];g=J.length/V;e=1;for(var m=0;m<J.length-1;m++)e<(m+1.5)/g?(e++,h[m]=!0):h[m]=!1;h=wf(J,h,f);g=xf(J,h,f);e=J;m=[];for(let ja=0;ja<e.length;ja++)m.push(e[ja]),h[ja]!==void 0&&m.push(h[ja]?"\n":" ");e=m.join("");V++}while(g>F);f=d}a[c]=f}return a.join("\n")};
xf=function(a,b,c){var d=[0],e=[];for(var f=0;f<a.length;f++)d[d.length-1]+=a[f].length,b[f]===!0?(d.push(0),e.push(a[f].charAt(a[f].length-1))):b[f]===!1&&d[d.length-1]++;a=Math.max(...d);b=0;for(f=0;f<d.length;f++)b-=Math.pow(Math.abs(c-d[f]),1.5)*2,b-=Math.pow(a-d[f],1.5),".?!".includes(e[f])?b+=c/3:",;)]}".includes(e[f])&&(b+=c/4);d.length>1&&d[d.length-1]<=d[d.length-2]&&(b+=.5);return b};
wf=function(a,b,c){var d=xf(a,b,c);for(let f=0;f<b.length-1;f++){if(b[f]===b[f+1])continue;let g=[].concat(b);g[f]=!g[f];g[f+1]=!g[f+1];let h=xf(a,g,c);if(h>d){d=h;var e=g}}return e?wf(a,e,c):b};$.zf=function(a){return/^\s*-?\d+(\.\d+)?\s*$/.test(a)};Bf=function(a){if(a=Af(a)){for(a=a.tooltip;typeof a==="function";)a=a();if(typeof a!=="string")throw Error("Tooltip function must return a string.");return a}return""};
Af=function(a){for(;a&&a.tooltip;){if(typeof a.tooltip==="string"||typeof a.tooltip==="function")return a;a=a.tooltip}return null};Df=function(){document.querySelector(".blocklyTooltipDiv")||(Cf=document.createElement("div"),Cf.className="blocklyTooltipDiv",(rb()||document.body).appendChild(Cf))};Hf=function(a){a.mouseOverWrapper_=ka(a,"pointerover",null,Ef);a.mouseOutWrapper_=ka(a,"pointerout",null,Ff);a.addEventListener("pointermove",Gf,!1)};
If=function(a){a&&(la(a.mouseOverWrapper_),la(a.mouseOutWrapper_),a.removeEventListener("pointermove",Gf))};Ef=function(a){Jf||(a=Af(a.currentTarget),Kf!==a&&(Lf(),Mf=null,Kf=a),clearTimeout(Nf))};Ff=function(){Jf||(Nf=setTimeout(function(){Mf=Kf=null;Lf()},1),clearTimeout(Of),Of=0)};
Gf=function(a){if(Kf&&Kf.tooltip&&!Jf)if(Pf){let b=Qf-a.pageX;a=Rf-a.pageY;Math.sqrt(b*b+a*a)>10&&Lf()}else Mf!==Kf&&(clearTimeout(Of),Qf=a.pageX,Rf=a.pageY,Of=setTimeout(()=>{if(this instanceof Element)for(let c of ib()){if(!c.rendered)continue;let d;if((d=c.getInjectionDiv())==null?0:d.contains(this)){var b=c;break}}Sf(b)},750))};Tf=function(){Mf=Kf=null;Lf()};Lf=function(){Pf&&(Pf=!1,Cf&&(Cf.style.display="none"));Of&&(clearTimeout(Of),Of=0)};
Uf=function(a,b){Kf!==a&&(Lf(),Mf=null,Kf=a);Kf&&Kf.tooltip&&!Jf&&(a=a.getFocusableElement().getBoundingClientRect(),Qf=Kf.RTL?a.x+a.width:a.x,Rf=a.y+a.height,Sf(b))};Vf=function(){Lf();Jf=!0};
Sf=function(a){if(!Jf&&(Mf=Kf,Cf)){var b;(b=rb(a))==null||b.appendChild(Cf);Cf.textContent="";if(Cf&&Kf)if(typeof Wf==="function")Wf(Cf,Kf);else for(a=Bf(Kf),a=$.yf(a,50),a=a.split("\n"),b=0;b<a.length;b++){var c=document.createElement("div");c.appendChild(document.createTextNode(a[b]));Cf.appendChild(c)}a=Kf.RTL;Cf.style.direction=a?"rtl":"ltr";Cf.style.display="block";Pf=!0;b=document.documentElement.clientWidth;c=document.documentElement.clientHeight;var d=Qf;d=a?d-(0+Cf.offsetWidth):d+0;var e=
Rf+10,f,g=(f=Cf)==null?void 0:f.parentElement;g&&(f=g.getBoundingClientRect(),d-=f.left+window.scrollX,e-=f.top+window.scrollY);e+Cf.offsetHeight>c+window.scrollY&&(e-=Cf.offsetHeight+20);a?d=Math.max(5-window.scrollX,d):d+Cf.offsetWidth>b+window.scrollX-10&&(d=b-Cf.offsetWidth-10);var {x:h,y:m}={x:d,y:e};Cf.style.left=h+"px";Cf.style.top=m+"px"}};
Zf=function(a){a=`${a}`.toLowerCase().trim();var b=Xf[a];if(b)return b;b=a.substring(0,2)==="0x"?"#"+a.substring(2):a;b=b[0]==="#"?b:"#"+b;if(/^#[0-9a-f]{6}$/.test(b))return b;if(/^#[0-9a-f]{3}$/.test(b))return["#",b[1],b[1],b[2],b[2],b[3],b[3]].join("");var c=a.match(/^(?:rgb)?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/);return c&&(a=Number(c[1]),b=Number(c[2]),c=Number(c[3]),a>=0&&a<256&&b>=0&&b<256&&c>=0&&c<256)?Yf(a,b,c):null};
Yf=function(a,b,c){b=a<<16|b<<8|c;return a<16?"#"+(16777216|b).toString(16).substr(1):"#"+b.toString(16)};$f=function(a){a=Zf(a);if(!a)return[0,0,0];a=parseInt(a.substr(1),16);return[a>>16,a>>8&255,a&255]};
ag=function(a,b,c){var d=0,e=0,f=0;if(b===0)f=e=d=c;else{let g=Math.floor(a/60),h=a/60-g;a=c*(1-b);let m=c*(1-b*h);b=c*(1-b*(1-h));switch(g){case 1:d=m;e=c;f=a;break;case 2:d=a;e=c;f=b;break;case 3:d=a;e=m;f=c;break;case 4:d=b;e=a;f=c;break;case 5:d=c;e=a;f=m;break;case 6:case 0:d=c,e=b,f=a}}return Yf(Math.floor(d),Math.floor(e),Math.floor(f))};
bg=function(a,b,c){a=Zf(a);if(!a)return null;b=Zf(b);if(!b)return null;a=$f(a);b=$f(b);return Yf(Math.round(b[0]+c*(a[0]-b[0])),Math.round(b[1]+c*(a[1]-b[1])),Math.round(b[2]+c*(a[2]-b[2])))};eg=function(a){return ag(a,cg,dg*255)};
fg=function(a,b,c){var d=[],e=a.split("");e.push("");var f=0;a=[];var g=null;for(let z=0;z<e.length;z++){var h=e[z];if(f===0)if(h==="%")(f=a.join(""))&&d.push(f),a.length=0,f=1;else if(c&&h==="\n"){let F=a.join("");F&&d.push(F);a.length=0;d.push(h)}else a.push(h);else if(f===1)h==="%"?(a.push(h),f=0):b&&"0"<=h&&h<="9"?(f=2,g=h,(h=a.join(""))&&d.push(h),a.length=0):h==="{"?f=3:(a.push("%",h),f=0);else if(f===2)if("0"<=h&&h<="9")g+=h;else{var m=void 0;d.push(parseInt((m=g)!=null?m:"",10));z--;f=0}else f===
3&&(h===""?(a.splice(0,0,"%{"),z--,f=0):h!=="}"?a.push(h):(f=a.join(""),/[A-Z]\w*/i.test(f)?(h=f.toUpperCase(),(h=h.startsWith("BKY_")?h.substring(4):null)&&h in $.C?(f=$.C[h],typeof f==="string"?Array.prototype.push.apply(d,fg(f,b,c)):b?d.push(`${f}`):d.push(f)):d.push("%{"+f+"}")):d.push("%{"+f+"}"),f=a.length=0))}(b=a.join(""))&&d.push(b);m=[];a.length=0;for(e=0;e<d.length;e++)typeof d[e]!=="string"||c&&d[e]==="\n"?((b=a.join(""))&&m.push(b),a.length=0,m.push(d[e])):a.push(d[e]);(b=a.join(""))&&
m.push(b);a.length=0;return m};gg=function(a){return fg(a,!0,!0)};hg=function(a){if(typeof a!=="string")return a;a=fg(a,!1,!1);return a.length?String(a[0]):""};ig=function(a){var b=typeof a==="string"?hg(a):a,c=Number(b);if(!isNaN(c)&&0<=c&&c<=360)return{hue:c,hex:ag(c,cg,dg*255)};if(c=Zf(b))return{hue:null,hex:c};c='Invalid colour: "'+b+'"';a!==b&&(c+=' (from "'+a+'")');throw Error(c);};lg=function(){jg&&(jg(!1),jg=null);kg()};
ng=function(){var a=rb()||document.body,b=document.querySelector("div.blocklyWidgetDiv");b?mg=b:(mg=document.createElement("div"),mg.id=Lb(),mg.className="blocklyWidgetDiv",mg.tabIndex=-1);k(mg,"keydown",null,c=>{Bb(c);c.stopPropagation()});a.appendChild(mg)};
ug=function(a,b,c,d,e=!0){kg();og=a;pg=c;if(c=mg){qg=d!=null?d:lb;var f=Aa(qg.getFocusableElement(),p.OWNS);l(qg.getFocusableElement(),p.OWNS,f?[f,c.id]:c.id);qg.getFocusableElement().classList.add("blocklyShowingWidgetDiv");var g;(g=rb())==null||g.appendChild(c);c.style.direction=b?"rtl":"ltr";c.style.display="block";!d&&a instanceof rg&&a.getSourceBlock();sg=qg.getRenderer().getClassName();tg=qg.getTheme().getClassName();sg&&n(c,sg);tg&&n(c,tg);e&&(jg=$.t().takeEphemeralFocus(c));$.t().registerPopoverFocusLossHandler(lg)}};
kg=function(){if(og){og=null;var a=mg;if(a){$.t().unregisterPopoverFocusLossHandler(lg);a.style.display="none";a.style.left="";a.style.top="";pg&&(pg(),pg=null);a.textContent="";sg&&(Ma(a,sg),sg="");tg&&(Ma(a,tg),tg="");var b;(b=qg)==null||b.markFocused();jg&&(jg(),jg=null);if(qg&&mg){var c;a=(c=Aa(qg.getFocusableElement(),p.OWNS))!=null?c:"";l(qg.getFocusableElement(),p.OWNS,a.replace(mg.id,""));qg.getFocusableElement().classList.remove("blocklyShowingWidgetDiv")}}}};vg=function(a){og===a&&kg()};
wg=function(a){for(var b=qg===null,c=a;!b&&c;){if(c===a){b=!0;break}c=a.options.parentWorkspace}b&&kg()};xg=function(a,b,c){if(mg){var d=mg.parentElement;d&&({x:a,y:b}=ec(a,b,d));mg.style.left=a+"px";mg.style.top=b+"px";mg.style.height=c+"px"}};yg=function(a,b,c,d){var e=b.bottom+c.height>=a.bottom?b.top-c.height:b.bottom;a=d?Math.min(Math.max(b.right-c.width,a.left),a.right-c.width):Math.max(Math.min(b.left,a.right-c.width),a.left);e<0?xg(a,0,c.height+e):xg(a,e,c.height)};
zg=function(){var a;(a=og)!=null&&a.repositionForWindowResize&&og.repositionForWindowResize()||kg()};Hg=function(a,b,c,d,e){ug(Ag,c,Bg,d);if(b.length){e||(a instanceof PointerEvent?e=new D(a.clientX,a.clientY):(console.warn("Context menu opened with keyboard but no location given"),e=new D(0,0)));var f=Cg(b,c,a,e);Dg=f;Eg(f,c,e);setTimeout(function(){f.focus()},1);Fg=null}else Gg()};
Cg=function(a,b,c,d){var e=new Ig;e.setRole(Ka.MENU);for(let f=0;f<a.length;f++){let g=a[f];if(g.separator){e.addChild(new Jg);continue}let h=new Kg(Lg(g));h.setRightToLeft(b);h.setRole(Ka.MENUITEM);e.addChild(h);h.setEnabled(g.enabled);if(g.enabled)h.onAction(function(m,z){Gg();requestAnimationFrame(()=>{setTimeout(()=>{g.callback(g.scope,c,z,d)},0)})},{})}return e};
Eg=function(a,b,c){var d=nc();c=new cc(c.y+d.top,c.y+d.top,c.x+d.left,c.x+d.left);var e=mg;if(!e)throw Error("Attempting to create a context menu when widget div is null");e=a.render(e);n(e,"blocklyContextMenu");k(e,"contextmenu",null,Mg);a.focus();e=a.getSize();b&&(c.left+=e.width,c.right+=e.width,d.left+=e.width,d.right+=e.width);yg(d,c,e,b);a.focus()};Mg=function(a){a.preventDefault();a.stopPropagation()};Gg=function(){vg(Ag);Fg=null;var a;(a=Dg)==null||a.dispose();Dg=null};
Bg=function(){Dg&&(Dg.dispose(),Dg=null)};$.Pg=function(a,b){return()=>{$.Ub++;try{var c=b instanceof Element?Ng(b,a.workspace):de(b,a.workspace);let d=a.getRelativeToSurfaceXY();d.x=a.RTL?d.x-$.Og.snapRadius:d.x+$.Og.snapRadius;d.y+=$.Og.snapRadius*2;c.moveBy(d.x,d.y)}finally{$.Ub--}Vb()&&!c.isShadow()&&w(new (u(v.BLOCK_CREATE))(c));$.t().focusNode(c);return c}};
Lg=function(a){var b=a.text;if(b&&!(b instanceof HTMLElement)){let c=document.createElement("div");c.className="blocklyShortcutContainer";let d=document.createElement("span");d.textContent=b;b=document.createElement("span");b.className="blocklyShortcut";a="id"in a&&a.associatedKeyboardShortcut?re(a.associatedKeyboardShortcut):"";b.textContent=` ${a}`;c.appendChild(d);c.appendChild(b);return c}return a.text};
Qg=function(a,b){b=pa(b,a.getParentSvg(),a.getInverseScreenCTM());b.x/=a.scale;b.y/=a.scale;return b};Sg=function(a,b,c){b=Qg(a,b);Rg.set(a,D.difference(c,b))};Tg=function(a,b){b=Qg(a,b);a=Rg.get(a);if(!a)throw Error("Drag not initialized");return D.sum(a,b)};
Ug=function(a,b=!1){var c=$.sc("comment");b||c.setAttribute("id",a.id);b=a.workspace;var d=a.getRelativeToSurfaceXY().clone();d.x=b.RTL?b.getWidth()-d.x:d.x;c.setAttribute("x",`${d.x}`);c.setAttribute("y",`${d.y}`);c.setAttribute("w",`${a.getSize().width}`);c.setAttribute("h",`${a.getSize().height}`);a.getText()&&(c.textContent=a.getText());a.isCollapsed()&&c.setAttribute("collapsed","true");a.isOwnEditable()||c.setAttribute("editable","false");a.isOwnMovable()||c.setAttribute("movable","false");
a.isOwnDeletable()||c.setAttribute("deletable","false");return c};Vg=function(a){var b=$.sc("variables");for(let c=0;c<a.length;c++){let d=a[c],e=$.sc("variable");e.appendChild($.tc(d.getName()));d.getType()&&e.setAttribute("type",d.getType());e.id=d.getId();b.appendChild(e)}return b};
Yg=function(a,b){if(a.isInsertionMarker()&&(a=a.getChildren(!1)[0],!a))return new DocumentFragment;var c=0;a.workspace.RTL&&(c=a.workspace.getWidth());b=Wg(a,b);if(b.nodeType===Xg.ELEMENT_NODE){let d=a.getRelativeToSurfaceXY();b.setAttribute("x",String(Math.round(a.workspace.RTL?c-d.x:d.x)));b.setAttribute("y",String(Math.round(d.y)))}return b};
Wg=function(a,b){if(a.isInsertionMarker())return(b=a.getChildren(!1)[0])?Wg(b):new DocumentFragment;var c=$.sc(a.isShadow()?"shadow":"block");c.setAttribute("type",a.type);b||(c.id=a.id);if(a.mutationToDom){var d=a.mutationToDom();d&&(d.hasChildNodes()||d.hasAttributes())&&c.appendChild(d)}for(var e of a.getFields())e.isSerializable()?(d=$.sc("field"),d.setAttribute("name",e.name||""),d=e.toXml(d)):d=null,d&&c.appendChild(d);if(e=a.getCommentText()){var f=a.getIcon(Zg.COMMENT);d=f.getBubbleSize();
var g=f.bubbleIsVisible();f=f.getBubbleLocation();var h=$.sc("comment");h.appendChild($.tc(e));h.setAttribute("pinned",`${g}`);h.setAttribute("h",`${d.height}`);h.setAttribute("w",`${d.width}`);f&&(h.setAttribute("x",`${a.workspace.RTL?a.workspace.getWidth()-(f.x+d.width):f.x}`),h.setAttribute("y",`${f.y}`));c.appendChild(h)}a.data&&(e=$.sc("data"),e.appendChild($.tc(a.data)),c.appendChild(e));for(e=0;e<a.inputList.length;e++){d=a.inputList[e];var m=void 0;g=!0;d.type!==$.je.DUMMY&&d.type!==$.je.END_ROW&&
(f=d.connection.targetBlock(),d.type===$.je.VALUE?m=$.sc("value"):d.type===$.je.STATEMENT&&(m=$.sc("statement")),h=d.connection.getShadowDom(),!h||f&&f.isShadow()||m.appendChild($g(h,b)),f&&(f=Wg(f,b),f.nodeType===Xg.ELEMENT_NODE&&(m.appendChild(f),g=!1)),m.setAttribute("name",d.name),g||c.appendChild(m))}a.inputsInline!==void 0&&a.inputsInline!==a.inputsInlineDefault&&c.setAttribute("inline",String(a.inputsInline));a.isCollapsed()&&c.setAttribute("collapsed","true");a.isEnabled()||c.setAttribute("disabled-reasons",
Array.from(a.getDisabledReasons()).map(encodeURIComponent).join(","));a.isOwnDeletable()||c.setAttribute("deletable","false");a.isOwnMovable()||c.setAttribute("movable","false");a.isOwnEditable()||c.setAttribute("editable","false");m=a.getNextBlock();if(m&&(e=Wg(m,b),e.nodeType===Xg.ELEMENT_NODE)){var z=$.sc("next");z.appendChild(e);c.appendChild(z)}a=a.nextConnection&&a.nextConnection.getShadowDom();!a||m&&m.isShadow()||z.appendChild($g(a,b));return c};
$g=function(a,b){for(var c=a=a.cloneNode(!0),d;c;)if(b&&c.nodeName==="shadow"&&c.removeAttribute("id"),c.firstChild)c=c.firstChild;else{for(;c&&!c.nextSibling;){d=c;c=c.parentNode;let e;d.nodeType===Xg.TEXT_NODE&&d.data.trim()===""&&((e=c)==null?void 0:e.firstChild)!==d&&Oa(d)}c&&(d=c,c=c.nextSibling,d.nodeType===Xg.TEXT_NODE&&d.data.trim()===""&&Oa(d))}return a};ae=function(a){return yc(a).replace(/<(\w+)([^<]*)\/>/g,"<$1$2></$1>")};
$.ch=function(a,b){var c=0;b.RTL&&(c=b.getWidth());var d=[];Ta();var e=$.gd;e||$.B(!0);b.setResizesEnabled&&b.setResizesEnabled(!1);var f=!0;try{for(let g=0,h;h=a.childNodes[g];g++){let m=h.nodeName.toLowerCase(),z=h;if(m==="block"||m==="shadow"&&!$.Qc){let F=Ng(z,b);d.push(F.id);let J,V=parseInt((J=z.getAttribute("x"))!=null?J:"10",10),ja,Xa=parseInt((ja=z.getAttribute("y"))!=null?ja:"10",10);isNaN(V)||isNaN(Xa)||F.moveBy(b.RTL?c-V:V,Xa,["create"]);f=!1}else{if(m==="shadow")throw TypeError("Shadow block cannot be a top-level block.");
if(m==="comment")ah(z,b);else if(m==="variables"){if(f)bh(z,b);else throw Error("'variables' tag must exist once before block and shadow tag elements in the workspace XML, but it was found in another location.");f=!1}}}}finally{$.B(e),b.setResizesEnabled&&b.setResizesEnabled(!0),b.rendered&&dd(),Ua()}w(new (u(v.FINISHED_LOADING))(b));return d};
ah=function(a,b){var c,d=(c=a.getAttribute("id"))!=null?c:void 0;c=b.rendered?new dh(b,d):new eh(b,d);var e;c.setText((e=a.textContent)!=null?e:"");var f;e=parseInt((f=a.getAttribute("x"))!=null?f:"",10);var g;f=parseInt((g=a.getAttribute("y"))!=null?g:"",10);isNaN(e)||isNaN(f)||(e=b.RTL?b.getWidth()-e:e,c.moveTo(new D(e,f)));var h;b=parseInt((h=a.getAttribute("w"))!=null?h:"",10);var m;h=parseInt((m=a.getAttribute("h"))!=null?m:"",10);isNaN(b)||isNaN(h)||c.setSize(new ic(b,h));a.getAttribute("collapsed")===
"true"&&c.setCollapsed(!0);a.getAttribute("editable")==="false"&&c.setEditable(!1);a.getAttribute("movable")==="false"&&c.setMovable(!1);a.getAttribute("deletable")==="false"&&c.setDeletable(!1);return c};$.fh=function(a,b){a=Ng(a,b);b.rendered&&dd();return a};
Ng=function(a,b){$.Ub++;var c=b.getVariableMap().getAllVariables();try{var d=gh(a,b);if(b.rendered){let e=d,f=d.getDescendants(!1);e.setConnectionTracking(!1);for(let g=f.length-1;g>=0;g--)f[g].initSvg();for(let g=f.length-1;g>=0;g--)f[g].queueRender();setTimeout(function(){e.disposed||e.setConnectionTracking(!0)},1);b.resizeContents()}else{let e=d.getDescendants(!1);for(let f=e.length-1;f>=0;f--)e[f].initModel()}}finally{$.Ub--}if(Vb()){a=Xd(b,c);for(b=0;b<a.length;b++)c=a[b],w(new (u(v.VAR_CREATE))(c));
w(new (u(v.BLOCK_CREATE))(d))}return d};bh=function(a,b){for(let d=0;d<a.children.length;d++){var c=a.children[d];let e=c.getAttribute("type"),f=c.getAttribute("id");c=c.textContent;if(!c)break;b.getVariableMap().createVariable(c,e!=null?e:void 0,f)}};
hh=function(a,b){for(let c=0;c<a.length;c++){let d=a[c],e=d.textContent,f=d.getAttribute("pinned")==="true",g,h=parseInt((g=d.getAttribute("w"))!=null?g:"50",10),m,z=parseInt((m=d.getAttribute("h"))!=null?m:"50",10),F,J=parseInt((F=d.getAttribute("x"))!=null?F:"",10),V,ja=parseInt((V=d.getAttribute("y"))!=null?V:"",10);b.setCommentText(e);let Xa=b.getIcon(Zg.COMMENT);isNaN(h)||isNaN(z)||Xa.setBubbleSize(new ic(h,z));Xa.setBubbleVisible(f);setTimeout(()=>{isNaN(J)||isNaN(ja)||(J=b.workspace.RTL?b.workspace.getWidth()-
(J+h):J,Xa.setBubbleLocation(new D(J,ja)));Xa.setBubbleVisible(f)},1)}};ih=function(a){var b=null,c=null;for(let d=0;d<a.childNodes.length;d++){let e=a.childNodes[d];e.nodeType===Xg.ELEMENT_NODE&&(e.nodeName.toLowerCase()==="block"?b=e:e.nodeName.toLowerCase()==="shadow"&&(c=e))}return{childBlockElement:b,childShadowElement:c}};
gh=function(a,b,c,d){var e,f=a.getAttribute("type");if(!f)throw TypeError("Block type unspecified: "+a.outerHTML);var g=(e=a.getAttribute("id"))!=null?e:void 0;e=b.newBlock(f,g);var h=[],m=[],z=[],F=[],J=[];g=[];for(var V=0;V<a.children.length;V++){var ja=a.children[V];if(ja.nodeType!==Xg.TEXT_NODE)switch(ja.nodeName.toLowerCase()){case "mutation":h.push(ja);break;case "comment":m.push(ja);break;case "data":z.push(ja);break;case "title":case "field":F.push(ja);break;case "value":case "statement":J.push(ja);
break;case "next":g.push(ja);break;default:console.warn("Ignoring unknown tag: "+ja.nodeName)}}V=!1;for(ja=0;ja<h.length;ja++){let dj=h[ja];e.domToMutation&&(e.domToMutation(dj),e.initSvg&&(V=!0))}h=V;hh(m,e);m=z;for(z=0;z<m.length;z++)e.data=m[z].textContent;if(c){if(d)if(e.previousConnection)d=e.previousConnection;else throw TypeError("Next block does not have previous statement.");else if(e.outputConnection)d=e.outputConnection;else if(e.previousConnection)d=e.previousConnection;else throw TypeError("Child block does not have output or previous statement.");
if(!c.connect(d))throw a=e.workspace.connectionChecker,TypeError(a.getErrorMessage(a.canConnectWithReason(d,c,!1),d,c));}c=F;for(F=0;F<c.length;F++)m=c[F],(z=m.getAttribute("name"))?(d=e,(V=d.getField(z))?V.fromXml(m):console.warn("Ignoring non-existent field "+z+" in block "+d.type)):console.warn(`Ignoring unnamed field in block ${e.type}`);for(c=0;c<J.length;c++){F=J[c];d=(m=F.getAttribute("name"))?e.getInput(m):null;if(!d){console.warn("Ignoring non-existent input "+m+" in block "+f);break}F=ih(F);
if(F.childBlockElement){if(!d.connection)throw TypeError("Input connection does not exist.");gh(F.childBlockElement,b,d.connection,!1)}if(F.childShadowElement){var Xa=void 0;(Xa=d.connection)==null||Xa.setShadowDom(F.childShadowElement)}}f=g;for(Xa=0;Xa<f.length;Xa++){g=ih(f[Xa]);if(g.childBlockElement){if(!e.nextConnection)throw TypeError("Next statement does not exist.");if(e.nextConnection.isConnected())throw TypeError("Next statement is already connected.");gh(g.childBlockElement,b,e.nextConnection,
!0)}g.childShadowElement&&e.nextConnection&&e.nextConnection.setShadowDom(g.childShadowElement)}h&&e.initSvg();(b=a.getAttribute("inline"))&&e.setInputsInline(b==="true");(b=a.getAttribute("disabled"))&&e.setDisabledReason(b==="true"||b==="disabled","MANUALLY_DISABLED");b=a.getAttribute("disabled-reasons");if(b!==null)for(var cb of b.split(","))e.setDisabledReason(!0,decodeURIComponent(cb));(cb=a.getAttribute("deletable"))&&e.setDeletable(cb==="true");(cb=a.getAttribute("movable"))&&e.setMovable(cb===
"true");(cb=a.getAttribute("editable"))&&e.setEditable(cb==="true");(cb=a.getAttribute("collapsed"))&&e.setCollapsed(cb==="true");if(a.nodeName.toLowerCase()==="shadow"){a=e.getChildren(!1);for(cb=0;cb<a.length;cb++)if(!a[cb].isShadow())throw TypeError("Shadow block not allowed non-shadow child.");e.setShadow(!0)}return e};jh=function(a,b){A(y.FIELD,a,b,!0)};$.lh=function(a){return kh.fromJsonInternal(a)};
mh=function(a){return a&&typeof a==="object"&&"src"in a&&typeof a.src==="string"&&"alt"in a&&typeof a.alt==="string"&&"width"in a&&typeof a.width==="number"&&"height"in a&&typeof a.height==="number"};$.oh=function(a,b){if(typeof a!=="string"||a.trim()==="")throw Error('Error: Invalid extension name "'+a+'"');if(nh[a])throw Error('Error: Extension "'+a+'" is already registered.');if(typeof b!=="function")throw Error('Error: Extension "'+a+'" must be a function');nh[a]=b};
$.ph=function(a,b){if(!b||typeof b!=="object")throw Error('Error: Mixin "'+a+'" must be a object');$.oh(a,function(){this.mixin(b)})};$.th=function(a,b,c,d){var e='Error when registering mutator "'+a+'": ';qh(e,b);var f=rh(b.compose,b.decompose,e+" compose/decompose");if(c&&typeof c!=="function")throw Error(e+'Extension "'+a+'" is not a function');$.oh(a,function(){f&&this.setMutator(new $.sh(d||[],this));this.mixin(b);c&&c.apply(this)})};uh=function(a){return!!nh[a]};
wh=function(a,b,c){var d=nh[a];if(typeof d!=="function")throw Error('Error: Extension "'+a+'" not found.');if(c){if(vh(b).length)throw Error('Error: tried to apply mutation "'+a+'" to a block that already has mutator functions.  Block id: '+b.id);}else var e=vh(b);d.apply(b);if(c)qh('Error after applying mutator "'+a+'": ',b);else{a:if(c=e,b=vh(b),b.length!==c.length)b=!1;else{for(d=0;d<b.length;d++)if(c[d]!==b[d]){b=!1;break a}b=!0}if(!b)throw Error('Error when applying extension "'+a+'": mutation properties changed when applying a non-mutator extension.');
}};rh=function(a,b,c){if(a&&b){if(typeof a!=="function"||typeof b!=="function")throw Error(c+" must be a function");return!0}if(!a&&!b)return!1;throw Error(c+"Must have both or neither functions");};qh=function(a,b){var c=rh(b.mutationToDom,b.domToMutation,a+" mutationToDom/domToMutation"),d=rh(b.saveExtraState,b.loadExtraState,a+" saveExtraState/loadExtraState");if(!c&&!d)throw Error(a+"Mutations must contain either XML hooks, or JSON hooks, or both");rh(b.compose,b.decompose,a+" compose/decompose")};
vh=function(a){var b=[];a.domToMutation!==void 0&&b.push(a.domToMutation);a.mutationToDom!==void 0&&b.push(a.mutationToDom);a.saveExtraState!==void 0&&b.push(a.saveExtraState);a.loadExtraState!==void 0&&b.push(a.loadExtraState);a.compose!==void 0&&b.push(a.compose);a.decompose!==void 0&&b.push(a.decompose);return b};$.yh=function(a,b){var c=[];return function(){c.includes(this.type)||(xh(this,a,b),c.push(this.type));this.setTooltip(function(){var d=String(this.getFieldValue(a));return hg(b[d])}.bind(this))}};
xh=function(a,b,c){var d=a.getField(b);if(d instanceof zh&&!d.isOptionListDynamic()){d=d.getOptions();for(let e of d){if(e===zh.SEPARATOR)continue;[,d]=e;c[d]===void 0&&console.warn(`No tooltip mapping for value ${d} of field ${b} of block type ${a.type}.`)}}};$.Ah=function(a,b){return function(){this.setTooltip(function(){var c=this.getField(b);return hg(a).replace("%1",c?c.getText():"")}.bind(this))}};H=function(a,b){return" "+a+","+b+" "};Bh=function(a,b){return" "+a+b.join("")};
Ch=function(a,b){return" M "+a+","+b+" "};Dh=function(a,b){return" m "+a+","+b+" "};Eh=function(a,b){return" l "+a+","+b+" "};Fh=function(a){return" l"+a.join("")};I=function(a,b){return" "+a+" "+b+" "};Gh=function(a,b,c,d){return a+" "+c+" "+c+" "+b+d};Hh=function(a,b){var c=null;b=b.outputConnection;var d=b==null?void 0:b.getConnectionChecker();for(let e=0,f;f=a.inputList[e];e++){let g=f.connection;if(g&&(d==null?0:d.canConnect(b,g,!1))){if(c)return null;c=g}}return c};
Ih=function(a){return ab(a)&&typeof a.getType==="function"&&typeof a.initView==="function"&&typeof a.dispose==="function"&&typeof a.getWeight==="function"&&typeof a.getSize==="function"&&typeof a.applyColour==="function"&&typeof a.hideForInsertionMarker==="function"&&typeof a.updateEditable==="function"&&typeof a.updateCollapsed==="function"&&typeof a.isShownWhenCollapsed==="function"&&typeof a.setOffsetInBlock==="function"&&typeof a.onLocationChange==="function"&&typeof a.onClick==="function"};
Kh=function(a){if(!(a.getDescendants(!1).length>100)){var b=a.workspace,c=a.getSvgRoot();b.getAudioManager().play("delete");var d=a.getRelativeToSurfaceXY(),e=c.cloneNode(!0);e.setAttribute("transform","translate("+d.x+","+d.y+")");var f;(f=b.getLayerManager())==null||f.appendToAnimationLayer({getSvgRoot:()=>e});Jh(e,{x:d.x,y:d.y,width:a.width,height:a.height},b.RTL,new Date)}};
Jh=function(a,b,c,d){var e=((new Date).getTime()-d.getTime())/150;e>1?Oa(a):(a.setAttribute("transform","translate("+(b.x+(c?-1:1)*b.width/2*e)+","+(b.y+b.height/2*e)+") scale("+(1-e)+")"),setTimeout(Jh,10,a,b,c,d))};
Lh=function(a){var b=a.workspace,c=b.scale;b.getAudioManager().play("click");if(!(c<1)){var d=b.getSvgXY(a.getSvgRoot());a.outputConnection?(d.x+=(a.RTL?3:-3)*c,d.y+=13*c):a.previousConnection&&(d.x+=(a.RTL?-23:23)*c,d.y+=3*c);var e=r(q.CIRCLE,{cx:d.x,cy:d.y,r:0,fill:"none",stroke:"#888","stroke-width":10},b.getParentSvg());a=r(q.ANIMATE,{id:"animationCircle",begin:"indefinite",attributeName:"r",dur:"150ms",from:0,to:25*c},e);b=r(q.ANIMATE,{id:"animationOpacity",begin:"indefinite",attributeName:"opacity",
dur:"150ms",from:1,to:0},e);a.beginElement();b.beginElement();setTimeout(()=>void Oa(e),150)}};Ph=function(a){Mh();a.workspace.getAudioManager().play("disconnect");if(!(a.workspace.scale<1)){var b=a.getHeightWidth().height;b=Math.atan(10/b)/Math.PI*180;a.RTL||(b*=-1);Nh=a;Oh(a,b,new Date,0)}};
Oh=function(a,b,c,d){var e=[.66,1,.66,0,-.66,-1,-.66,0],f="";c.getTime()+200>(new Date).getTime()&&(f=`skewX(${Math.round(e[d%e.length]*b)})`,Qh=setTimeout(Oh,15,a,b,c,d+1));a.getSvgRoot().setAttribute("transform",`${a.getTranslation()} ${f}`)};Mh=function(){Nh&&(Qh&&(clearTimeout(Qh),Qh=null),Nh.getSvgRoot().setAttribute("transform",Nh.getTranslation()),Nh=null)};
Th=function(a,b){a.workspace.RTL&&(b.x=a.workspace.getWidth()-b.x);for(var c=a.workspace,d=$.Og.snapRadius,e=D.difference(b,a.getRelativeToSurfaceXY()),f=new D(0,0),g=c.getAllBlocks(!1).filter(h=>h.id!=a.id).map(h=>h.getRelativeToSurfaceXY());Rh(D.sum(b,f),g)||Sh(a,D.sum(e,f),d);)c.RTL?f.translate(-d,d*2):f.translate(d,d*2);a.moveTo(D.sum(b,f))};Rh=function(a,b){return b.some(c=>Math.abs(c.x-a.x)<=1&&Math.abs(c.y-a.y)<=1)};Sh=function(a,b,c){return a.getConnections_(!1).some(d=>!!d.closest(c,b).connection)};
Uh=function(a,b,c){var d=c.getBoundingRectangle(),e=d.right-d.left,f=Oe(b.top,d.top,b.top+b.height-(d.bottom-d.top))-d.top,g=b.left;b=b.left+b.width-e;a.RTL?g=Math.min(b,g):b=Math.max(g,b);return(a=Oe(g,d.left,b)-d.left)||f?(c.moveBy(a,f,["inbounds"]),!0):!1};
Xh=function(a){return b=>{var c=a.getMetricsManager();if(c.hasFixedEdges()&&!a.isDragging()){var d;if(Vh.includes((d=b.type)!=null?d:"")){c=c.getScrollMetrics(!0);d=null;switch(b.type){case v.BLOCK_CREATE:case v.BLOCK_MOVE:(d=a.getBlockById(b.blockId))&&(d=d.getRootBlock());break;case v.COMMENT_CREATE:case v.COMMENT_MOVE:case v.COMMENT_RESIZE:d=a.getCommentById(b.commentId)}if(d){var e=$.gd||!1;$.B(b.group);Uh(a,c,d)&&!b.group&&console.warn("Moved object in bounds but there was no event group. This may break undo.");
$.B(e)}}else b.type===v.VIEWPORT_CHANGE&&b.scale&&b.oldScale&&b.scale>b.oldScale&&Wh(a)}}};Wh=function(a){var b=a.getMetricsManager();if(b.hasFixedEdges()&&!a.isDragging()){b=b.getScrollMetrics(!0);var c=a.getTopBoundedElements();for(let d=0,e;e=c[d];d++)Uh(a,b,e)}};bi=function(a,b){var c=a.toCopyData();Yh=c;Zh=bb(a)&&a.workspace instanceof $h?a.workspace:null;ai=b;return c};di=function(a,b,c){return a&&b?ci(a,b,c):Yh&&Zh?ci(Yh,Zh,ai):null};
ci=function(a,b,c){var d;b=b.isMutator?b:(d=b.options.parentWorkspace)!=null?d:b;var e,f;return(f=(e=Fb(y.PASTER,a.paster,!1))==null?void 0:e.paste(a,b,c))!=null?f:null};ei=function(a){return typeof a.getBoundingRectangle==="function"&&typeof a.moveBy==="function"};fi=function(a){return a&&typeof a.toCopyData==="function"};gi=function(a){return a&&typeof a.isDeletable==="function"&&typeof a.dispose==="function"&&typeof a.setDeleteStyle==="function"};
hi=function(a){return a&&typeof a.getRelativeToSurfaceXY==="function"&&typeof a.isMovable==="function"&&typeof a.startDrag==="function"&&typeof a.drag==="function"&&typeof a.endDrag==="function"&&typeof a.revertDrag==="function"};ii=function(){x.registry.register({name:K.ESCAPE,preconditionFn(a){return!a.isReadOnly()},callback(a){a.hideChaff();return!0},keyCodes:[L.ESC],displayText:()=>$.C.SHORTCUTS_ESCAPE})};
ki=function(){x.registry.register({name:K.DELETE,preconditionFn(a,b){b=b.focusedNode;(b=!a.isReadOnly()&&b!=null&&gi(b)&&b.isDeletable()&&!a.isDragging()&&!$.t().ephemeralFocusTaken())||a.getAudioManager().playErrorBeep();return b},callback(a,b,c,d){b.preventDefault();b=d.focusedNode;b instanceof ji?b.checkAndDelete():gi(b)&&b.isDeletable()&&($.B(!0),b.dispose(),$.B(!1),a.getAudioManager().play("delete"));return!0},keyCodes:[L.DELETE,L.BACKSPACE],displayText:()=>$.C.SHORTCUTS_DELETE})};
li=function(a){return fi(a)&&gi(a)&&hi(a)?a.isCopyable?a.isCopyable():a instanceof ji||a instanceof dh?a.isOwnDeletable()&&a.isOwnMovable():a.isDeletable()&&a.isMovable():!1};
ni=function(){var a=x.registry.createSerializedKey(L.C,[L.CTRL_CMD]);x.registry.register({name:K.COPY,preconditionFn(b,c){c=c.focusedNode;var d=b.isFlyout?b.targetWorkspace:b;(c=!!c&&!!d&&!d.isDragging()&&!$.t().ephemeralFocusTaken()&&li(c))||b.getAudioManager().playErrorBeep();return c},callback(b,c,d,e){c.preventDefault();d=e.focusedNode;if(!d||!fi(d)||!li(d))return!1;e=b.isFlyout?b.targetWorkspace:b;if(!e)return!1;d.workspace.isFlyout||e.hideChaff();e=hi(d)&&d.workspace==e?d.getRelativeToSurfaceXY():
void 0;(d=!!bi(d,e))&&c instanceof KeyboardEvent&&mi.show(b,{message:$.C.KEYBOARD_NAV_COPIED_HINT.replace("%1",re(K.PASTE)),duration:7,id:"copiedHint"});return d},keyCodes:[a],displayText:()=>$.C.COPY_SHORTCUT})};
oi=function(){var a=x.registry.createSerializedKey(L.X,[L.CTRL_CMD]);x.registry.register({name:K.CUT,preconditionFn(b,c){c=c.focusedNode;(c=!!c&&!b.isReadOnly()&&!b.isDragging()&&!$.t().ephemeralFocusTaken()&&li(c)&&gi(c)&&c.isDeletable())||b.getAudioManager().playErrorBeep();return c},callback(b,c,d,e){d=e.focusedNode;if(!(d&&li(d)&&gi(d)&&d.isDeletable()&&fi(d)))return!1;e=hi(d)?d.getRelativeToSurfaceXY():void 0;e=bi(d,e);d instanceof ji?(d.checkAndDelete(),c.preventDefault()):gi(d)&&($.B(!0),d.dispose(),
$.B(!1),b.getAudioManager().play("delete"),c.preventDefault());e&&c instanceof KeyboardEvent&&mi.show(b,{message:$.C.KEYBOARD_NAV_CUT_HINT.replace("%1",re(K.PASTE)),duration:7,id:"cutHint"});return!!e},keyCodes:[a],displayText:()=>$.C.CUT_SHORTCUT})};
pi=function(){var a=x.registry.createSerializedKey(L.V,[L.CTRL_CMD]);x.registry.register({name:K.PASTE,preconditionFn(){var b=Zh;if(!b||!b.rendered)return!1;var c=b.isFlyout?b.targetWorkspace:b;(c=!!Yh&&!!c&&!c.isReadOnly()&&!c.isDragging()&&!$.t().ephemeralFocusTaken())||b.getAudioManager().playErrorBeep();return c},callback(b,c){var d=Yh,e=$.t().getFocusedNode();if(!d)return!1;var f=Zh;if(!f)return!1;mi.hide(b,"cutHint");mi.hide(b,"copiedHint");b=f.isFlyout?f.targetWorkspace:f;if(!b||b.isReadOnly())return!1;
if(c instanceof PointerEvent){var g=pc(b,new D(c.clientX,c.clientY));return!!di(d,b,g)}if(c=(g=b.getNavigator().getSourceBlockFromNode(e))==null?void 0:g.getRelativeToSurfaceXY())return!!di(d,b,c);g=ai;if(!g)return!!di(d,b);var {left:h,top:m,width:z,height:F}=b.getMetricsManager().getViewMetrics(!0);if((new cc(m,m+F,h,h+z)).contains(g.x,g.y))return!!di(d,b);g=new D(h+z/2,m+F/2);return!!di(d,b,g)},keyCodes:[a],displayText:()=>$.C.PASTE_SHORTCUT})};
qi=function(){var a=x.registry.createSerializedKey(L.Z,[L.CTRL_CMD]);x.registry.register({name:K.UNDO,preconditionFn(b){return!b.isReadOnly()&&!b.isDragging()&&!$.t().ephemeralFocusTaken()},callback(b,c){b.hideChaff();b.undo();c.preventDefault();return!0},keyCodes:[a],displayText:()=>$.C.UNDO})};
ri=function(){var a=x.registry.createSerializedKey(L.Z,[L.CTRL_CMD,L.SHIFT]),b=x.registry.createSerializedKey(L.Y,[L.CTRL]);x.registry.register({name:K.REDO,preconditionFn(c){return!c.isDragging()&&!c.isReadOnly()&&!$.t().ephemeralFocusTaken()},callback(c,d){c.hideChaff();c.redo();d.preventDefault();return!0},keyCodes:[a,b],displayText:()=>$.C.REDO})};
yi=function(){var a=d=>{var e=$.t().getFocusedNode();if(hi(e))return e;var f;return(f=d.getNavigator().getSourceBlockFromNode($.t().getFocusedNode()))!=null?f:void 0},b=x.registry.createSerializedKey(L.M,[L.SHIFT]),c={name:K.START_MOVE,preconditionFn:d=>{d=a(d);return!!d&&si.mover.canMove(d)},callback:(d,e)=>{Nd.setIsActive(!0);(d=a(d))&&$.t().focusNode(d);return!!d&&si.mover.startMove(d,e)},keyCodes:[L.M],displayText:()=>$.C.SHORTCUTS_START_MOVE};b=[c,Object.assign({},c,{name:K.START_MOVE_STACK,
keyCodes:[b],displayText:()=>$.C.SHORTCUTS_START_MOVE_STACK}),{name:K.FINISH_MOVE,preconditionFn:()=>si.mover.isMoving(),callback:(d,e)=>si.mover.finishMove(e),keyCodes:[L.ENTER,L.SPACE],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_FINISH_MOVE},{name:K.ABORT_MOVE,preconditionFn:()=>si.mover.isMoving(),callback:(d,e)=>si.mover.abortMove(e),keyCodes:[L.ESC],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_ABORT_MOVE},{name:K.MOVE_LEFT,preconditionFn:()=>si.mover.isMoving(),callback:(d,e)=>{e.preventDefault();
return si.mover.move(ti.LEFT,e)},keyCodes:[L.LEFT,ui],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_MOVE_LEFT},{name:K.MOVE_RIGHT,preconditionFn:()=>si.mover.isMoving(),callback:(d,e)=>{e.preventDefault();return si.mover.move(ti.RIGHT,e)},keyCodes:[L.RIGHT,vi],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_MOVE_RIGHT},{name:K.MOVE_UP,preconditionFn:()=>si.mover.isMoving(),callback:(d,e)=>{e.preventDefault();return si.mover.move(ti.UP,e)},keyCodes:[L.UP,wi],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_MOVE_UP},
{name:K.MOVE_DOWN,preconditionFn:()=>si.mover.isMoving(),callback:(d,e)=>{e.preventDefault();return si.mover.move(ti.DOWN,e)},keyCodes:[L.DOWN,xi],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_MOVE_DOWN}];for(let d of b)x.registry.register(d)};
zi=function(){var a=x.registry.createSerializedKey(L.ENTER,[L.CTRL_CMD]),b=x.registry.createSerializedKey(L.F10,[L.SHIFT]);x.registry.register({name:K.MENU,preconditionFn:c=>!c.isDragging(),callback:(c,d)=>{Nd.setIsActive(!0);if((c=$.t().getFocusedNode())&&typeof c.showContextMenu==="function"){c.showContextMenu(d);let e;(e=Dg)==null||e.highlightNext();return!0}return!1},keyCodes:[a,b,L.CONTEXT_MENU],displayText:()=>$.C.SHORTCUTS_SHOW_CONTEXT_MENU})};
Ai=function(){var a={right:{name:K.NAVIGATE_RIGHT,preconditionFn:b=>!b.isDragging()&&!ff&&!og,callback:(b,c)=>{c.preventDefault();Nd.setIsActive(!0);var d,e;c=b.RTL?(d=$.t().getFocusedTree())==null?void 0:d.getNavigator().getOutNode():(e=$.t().getFocusedTree())==null?void 0:e.getNavigator().getInNode();if(!c)return b.getAudioManager().playErrorBeep(),!1;$.t().focusNode(c);return!0},keyCodes:[L.RIGHT],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_NAVIGATE_RIGHT},left:{name:K.NAVIGATE_LEFT,preconditionFn:b=>
!b.isDragging()&&!ff&&!og,callback:(b,c)=>{c.preventDefault();Nd.setIsActive(!0);var d,e;c=b.RTL?(d=$.t().getFocusedTree())==null?void 0:d.getNavigator().getInNode():(e=$.t().getFocusedTree())==null?void 0:e.getNavigator().getOutNode();if(!c)return b.getAudioManager().playErrorBeep(),!1;$.t().focusNode(c);return!0},keyCodes:[L.LEFT],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_NAVIGATE_LEFT},down:{name:K.NAVIGATE_DOWN,preconditionFn:b=>!b.isDragging()&&!ff&&!og,callback:(b,c)=>{c.preventDefault();
Nd.setIsActive(!0);var d;c=(d=$.t().getFocusedTree())==null?void 0:d.getNavigator().getNextNode();if(!c)return b.getAudioManager().playErrorBeep(),!1;b.getAudioManager().maybePlayScopeChangeAudioCue(c);$.t().focusNode(c);return!0},keyCodes:[L.DOWN],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_NAVIGATE_DOWN},up:{name:K.NAVIGATE_UP,preconditionFn:b=>!b.isDragging()&&!ff&&!og,callback:(b,c)=>{c.preventDefault();Nd.setIsActive(!0);var d;c=(d=$.t().getFocusedTree())==null?void 0:d.getNavigator().getPreviousNode();
if(!c)return b.getAudioManager().playErrorBeep(),!1;b.getAudioManager().maybePlayScopeChangeAudioCue(c);$.t().focusNode(c);return!0},keyCodes:[L.UP],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_NAVIGATE_UP}};for(let b of Object.values(a))x.registry.register(b)};
Ci=function(){x.registry.register({name:K.FOCUS_WORKSPACE,preconditionFn:a=>!a.isDragging(),callback:a=>{Nd.setIsActive(!0);a=Bi(a);var b;$.t().focusNode((b=a.getWorkspaceFocusTarget())!=null?b:a);return!0},keyCodes:[L.W],displayText:()=>$.C.SHORTCUTS_FOCUS_WORKSPACE})};
Di=function(){x.registry.register({name:K.FOCUS_TOOLBOX,preconditionFn:a=>!a.isDragging(),callback:(a,b)=>{var c=a.getToolbox();if(c)Nd.setIsActive(!0),$.t().focusTree(c);else{a=a.getFlyout();if(!a)return!1;Nd.setIsActive(!0);$.t().focusTree(a.getWorkspace())}b.preventDefault();return!0},keyCodes:[L.T],displayText:()=>$.C.SHORTCUTS_FOCUS_TOOLBOX})};
Ei=function(){x.registry.register({name:K.INFORMATION,preconditionFn:()=>!0,callback:a=>{var b=$.t().getFocusedNode(),c=a.getNavigator().getSourceBlockFromNode(b);if(c)return a=Ce(c,we.LOQUACIOUS),Ja(a),!0;if(b===a){b=Bi(a);a=b.getTopBlocks().length;b=b.getTopComments().length;c=a===0?"WORKSPACE_CONTENTS_BLOCKS_ZERO":a===1?"WORKSPACE_CONTENTS_BLOCKS_ONE":"WORKSPACE_CONTENTS_BLOCKS_MANY";let d="";b>0&&(d=$.C[b===1?"WORKSPACE_CONTENTS_COMMENTS_ONE":"WORKSPACE_CONTENTS_COMMENTS_MANY"].replace("%1",String(b)));
a=$.C[c].replace("%1",String(a)).replace("%2",d);Ja(a);return!0}return!1},keyCodes:[L.I],displayText:()=>$.C.SHORTCUTS_INFORMATION})};
Fi=function(){var a=x.registry.createSerializedKey(L.I,[L.SHIFT]);x.registry.register({name:K.EXTENDED_INFORMATION,preconditionFn:()=>!0,callback:b=>{b=b.getNavigator().getSourceBlockFromNode($.t().getFocusedNode());if(!b)return!1;for(var c=[],d=b,e;(e=d.outputConnection)==null?0:e.isConnected();)d=d.getParent();d!==b&&c.push(Ce(d,we.TERSE));for(e=d.getParent();e;)c.push(Ce(e,we.TERSE)),e=e.getParent();if(c.length){c.reverse();let f;((f=b.outputConnection)==null?0:f.isConnected())||c.push($.C.CURRENT_BLOCK_ANNOUNCEMENT.replace("%1",
Ce(b,we.TERSE)));Ja($.C.PARENT_BLOCKS_ANNOUNCEMENT.replace("%1",c.join(",")))}else Ja($.C.NO_PARENT_ANNOUNCEMENT);return!0},keyCodes:[a],displayText:()=>$.C.SHORTCUTS_EXTENDED_INFORMATION})};
Gi=function(){var a=x.registry.createSerializedKey(L.X,[L.SHIFT]);x.registry.register({name:K.DISCONNECT,preconditionFn:(b,c)=>{c=c.focusedNode;(c=!b.isDragging()&&!b.isReadOnly()&&c instanceof ji&&!c.isShadow())||b.getAudioManager().playErrorBeep();return c},callback:(b,c)=>{Nd.setIsActive(!0);b=$.t().getFocusedNode();if(!(b instanceof ji))return!1;c=!(c instanceof KeyboardEvent&&c.shiftKey);$.B(!0);b.unplug(c);$.B(!1);return!0},keyCodes:[L.X,a],displayText:()=>$.C.SHORTCUTS_DISCONNECT})};
Hi=function(){var a=(c,d=$.t().getFocusedNode())=>{var e=c.getNavigator();for(let f=d;f&&f!==c;f=e.getParent(f))d=f;return bb(d)?d:null},b={name:K.PREVIOUS_STACK,preconditionFn:c=>!c.isDragging()&&!!a(c)&&!ff&&!og,callback:c=>{Nd.setIsActive(!0);var d=a(c);if(!d)return!1;c=a(c,c.getNavigator().navigateStacks(d,-1));if(!c)return!1;$.t().focusNode(c);return!0},keyCodes:[L.B],displayText:()=>$.C.SHORTCUTS_PREVIOUS_STACK};x.registry.register({name:K.NEXT_STACK,preconditionFn:c=>!c.isDragging()&&!!a(c)&&
!ff&&!og,callback:c=>{Nd.setIsActive(!0);var d=a(c);if(!d)return!1;c=c.getNavigator().navigateStacks(d,1);if(!c)return!1;$.t().focusNode(c);return!0},keyCodes:[L.N],displayText:()=>$.C.SHORTCUTS_NEXT_STACK});x.registry.register(b)};
Ji=function(){var a=()=>{var e=$.t().getFocusedTree();if(e instanceof $h&&e.isFlyout&&e.targetWorkspace){let f;return(f=e.targetWorkspace.getFlyout())!=null?f:null}return null},b=e=>{var f=e.getWorkspace().getNavigator();e=e.getContents().map(m=>m.getElement());for(var g,h=(g=$.t().getFocusedNode())!=null?g:null;h&&!e.includes(h);)h=f.getParent(h);return h},c=(e,f)=>{var g=e.getContents().map(m=>m.getElement());e=(e=b(e))?g.indexOf(e):f===1?-1:g.length;for(let m=1;m<=g.length;m++){var h=e+f*m;if(h<
0||h>=g.length)break;h=g[h];if(h instanceof Ii&&h.isLabel())return h}return null},d=x.registry.createSerializedKey(L.H,[L.SHIFT]);d={name:K.PREVIOUS_HEADING,preconditionFn:e=>!e.isDragging()&&!ff&&!og&&!!a(),callback:()=>{var e=a();if(!e)return!1;e=c(e,-1);if(!e)return!1;Nd.setIsActive(!0);$.t().focusNode(e);return!0},keyCodes:[d],displayText:()=>$.C.SHORTCUTS_PREVIOUS_HEADING};x.registry.register({name:K.NEXT_HEADING,preconditionFn:e=>!e.isDragging()&&!ff&&!og&&!!a(),callback:()=>{var e=a();if(!e)return!1;
e=c(e,1);if(!e)return!1;Nd.setIsActive(!0);$.t().focusNode(e);return!0},keyCodes:[L.H],displayText:()=>$.C.SHORTCUTS_NEXT_HEADING});x.registry.register(d)};
Ki=function(){x.registry.register({name:K.PERFORM_ACTION,preconditionFn:a=>!a.isDragging()&&!ff&&!og&&!$.t().ephemeralFocusTaken(),callback:(a,b)=>{Nd.setIsActive(!0);if((a=$.t().getFocusedNode())&&"performAction"in a){b.preventDefault();let c;(c=a.performAction)==null||c.call(a,b);return!0}return!1},keyCodes:[L.ENTER,L.SPACE],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_PERFORM_ACTION})};
Li=function(){x.registry.register({name:K.DUPLICATE,preconditionFn:(a,b)=>{({focusedNode:b}=b);(b=!a.isDragging()&&!a.isReadOnly()&&!a.isFlyout&&(b instanceof ji?b.isDuplicatable():!0))||a.getAudioManager().playErrorBeep();return b},callback:(a,b,c,d)=>{Nd.setIsActive(!0);b=fi(d.focusedNode)&&d.focusedNode;return b?(b=b.toCopyData())?!!di(b,a):!1:!1},keyCodes:[L.D],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_DUPLICATE})};
Mi=function(){x.registry.register({name:K.CLEANUP,preconditionFn:a=>!a.isDragging()&&!a.isReadOnly()&&!a.isFlyout,callback:a=>{Nd.setIsActive(!0);a.cleanUp();return!0},keyCodes:[L.C],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_CLEANUP})};
Ni=function(){var a=x.registry.createSerializedKey(L.J,[L.CTRL_CMD]);x.registry.register({name:K.SHOW_TOOLTIP,preconditionFn:b=>!b.isDragging(),callback:b=>{var c=$.t().getFocusedNode();c!==null&&(Nd.setIsActive(!0),Uf(c,b));return!0},keyCodes:[a],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_SHOW_TOOLTIP})};
Oi=function(){var a=x.registry.createSerializedKey(L.A,[L.ALT,L.SHIFT]),b=!1;x.registry.register({name:K.TOGGLE_SCREENREADER,preconditionFn:()=>!0,callback:(c,d)=>{b=!b;Nd.setScopeChangeAudioCuesEnabled(b);c.getNavigator().setNavigationLoops(!b);var e;(e=c.getToolbox())==null||e.getNavigator().setNavigationLoops(!b);var f;(f=c.getFlyout())==null||f.getWorkspace().getNavigator().setNavigationLoops(!b);mi.show(c,{message:(b?$.C.SCREENREADER_MODE_ENABLED:$.C.SCREENREADER_MODE_DISABLED).replace("%1",
re(K.TOGGLE_SCREENREADER)),duration:7,id:"screenreaderHint"});d.preventDefault();return!0},keyCodes:[a],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_TOGGLE_SCREENREADER_MODE})};
Qi=function(){x.registry.register({name:K.JUMP_BLOCK_START,preconditionFn:Pi,callback(a,b,c,d){if(!d.focusedNode)return!1;a=a.getNavigator().getSourceBlockFromNode(d.focusedNode);var e;((e=a)==null?0:e.getFullBlockField())&&a.getParent()&&(a=a.getParent());if(!a)return!1;$.t().focusNode(a);return!0},keyCodes:[L.HOME],displayText:()=>$.C.SHORTCUTS_JUMP_BLOCK_START})};
Si=function(){x.registry.register({name:K.JUMP_BLOCK_END,preconditionFn:Pi,callback(a,b,c,d){if(!d.focusedNode)return!1;a=a.getNavigator().getSourceBlockFromNode(d.focusedNode);var e;((e=a)==null?0:e.getFullBlockField())&&a.getParent()&&(a=a.getParent());if(!a)return!1;e=a.inputList;if(!e.length)return!1;e=e[e.length-1].connection;if(!(e&&e instanceof Ri))return!1;$.t().focusNode(e);return!0},keyCodes:[L.END],displayText:()=>$.C.SHORTCUTS_JUMP_BLOCK_END})};
Ti=function(){x.registry.register({name:K.JUMP_TOP_STACK,preconditionFn:Pi,callback(a,b,c,d){if(!d.focusedNode)return!1;a=a.getNavigator().getSourceBlockFromNode(d.focusedNode);if(!a)return!1;a=a.getRootBlock();$.t().focusNode(a);return!0},keyCodes:[L.PAGE_UP],displayText:()=>$.C.SHORTCUTS_JUMP_TOP_STACK})};
Ui=function(){x.registry.register({name:K.JUMP_BOTTOM_STACK,preconditionFn:Pi,callback(a,b,c,d){if(!d.focusedNode)return!1;a=a.getNavigator().getSourceBlockFromNode(d.focusedNode);if(!a)return!1;var e;a=(e=a.getRootBlock().lastConnectionInStack(!1))==null?void 0:e.getSourceBlock();if(!a)return!1;e=a.getDescendants(!0);e=e[e.length-1];$.t().focusNode(e);return!0},keyCodes:[L.PAGE_DOWN],displayText:()=>$.C.SHORTCUTS_JUMP_BOTTOM_STACK})};
Wi=function(){var a=x.registry.createSerializedKey(L.HOME,[L.CTRL_CMD]);x.registry.register({name:K.JUMP_FIRST_BLOCK,preconditionFn:b=>!b.isDragging()&&!$.t().ephemeralFocusTaken(),callback(b){var c=Vi(b);if(c){if(!c.length)return!1;$.t().focusNode(c[0]);return!0}b=b.getTopBlocks(!0);if(!b.length)return!1;$.t().focusNode(b[0]);return!0},keyCodes:[a],displayText:()=>$.C.SHORTCUTS_JUMP_FIRST_BLOCK})};
Xi=function(){var a=x.registry.createSerializedKey(L.END,[L.CTRL_CMD]);x.registry.register({name:K.JUMP_LAST_BLOCK,preconditionFn:b=>!b.isDragging()&&!$.t().ephemeralFocusTaken(),callback(b){var c=Vi(b);if(c){if(!c.length)return!1;$.t().focusNode(c[c.length-1]);return!0}b=b.getAllBlocks(!0);if(!b.length)return!1;$.t().focusNode(b[b.length-1]);return!0},keyCodes:[a],displayText:()=>$.C.SHORTCUTS_JUMP_LAST_BLOCK})};
Yi=function(a,b,c){var d=b[b.length-1].start>=b[0].start;return{items:a,leadingEdge:e=>d?b[e].start:-b[e].end,trailingEdge:e=>d?b[e].end:-b[e].start,viewLeadingEdge:d?c.start:-c.end,viewTrailingEdge:d?c.end:-c.start}};
Zi=function(a){var b=a.getNavigator().getNavigableItems(a.getRootFocusableNode());if(!b.length)return null;var c=a.isHorizontal(),d=f=>{f=f.getBoundingClientRect();return c?{start:f.left,end:f.right}:{start:f.top,end:f.bottom}};a=a.getRootFocusableNode().getFocusableElement();var e=b.map(f=>d(f.getFocusableElement()));return Yi(b,e,d(a))};
$i=function(a){var b=a.getNavigator().getNavigableItems(a.getRootFocusableNode()).filter(f=>ei(f));if(!b.length)return null;var c,d,e=!!((c=a.targetWorkspace)==null?0:(d=c.getFlyout())==null?0:d.horizontalLayout);a=a.getMetricsManager().getViewMetrics(!0);a=e?{start:a.left,end:a.left+a.width}:{start:a.top,end:a.top+a.height};c=b.map(f=>{f=f.getBoundingRectangle();return e?{start:f.left,end:f.right}:{start:f.top,end:f.bottom}});return Yi(b,c,a)};
bj=function(a,b){var c=aj(a);a=c?Zi(c):$i(a);if(!a)return!1;c=a.items;var d=$.t().getFocusedNode();d=d?c.indexOf(d):-1;var e=a.viewTrailingEdge-a.viewLeadingEdge,f=-1;if(b){var g=d>=0?Math.max(a.viewLeadingEdge,a.leadingEdge(d)):a.viewLeadingEdge;for(var h=0;h<c.length&&!(a.leadingEdge(h)>=g+e);h++)f=h}else for(g=d>=0?Math.min(a.viewTrailingEdge,a.trailingEdge(d)):a.viewTrailingEdge,h=c.length-1;h>=0&&!(a.trailingEdge(h)<=g-e);h--)f=h;if(f<0||f===d&&(f+=b?1:-1,f<0||f>=c.length))return!1;$.t().focusNode(c[f]);
return!0};ej=function(){x.registry.register({name:K.JUMP_PREVIOUS_PAGE,preconditionFn:cj,callback(a,b){if(!bj(a,!1))return!1;b.preventDefault();return!0},keyCodes:[L.PAGE_UP],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_JUMP_PREVIOUS_PAGE})};fj=function(){x.registry.register({name:K.JUMP_NEXT_PAGE,preconditionFn:cj,callback(a,b){if(!bj(a,!0))return!1;b.preventDefault();return!0},keyCodes:[L.PAGE_DOWN],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_JUMP_NEXT_PAGE})};
jj=function(){var a=[{name:K.SCROLL_LEFT,preconditionFn:gj,callback:(b,c)=>hj(b,c,ij.LEFT),keyCodes:[ui],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_SCROLL_LEFT},{name:K.SCROLL_RIGHT,preconditionFn:gj,callback:(b,c)=>hj(b,c,ij.RIGHT),keyCodes:[vi],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_SCROLL_RIGHT},{name:K.SCROLL_UP,preconditionFn:gj,callback:(b,c)=>hj(b,c,ij.UP),keyCodes:[wi],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_SCROLL_UP},{name:K.SCROLL_DOWN,preconditionFn:gj,callback:(b,
c)=>hj(b,c,ij.DOWN),keyCodes:[xi],allowCollision:!0,displayText:()=>$.C.SHORTCUTS_SCROLL_DOWN}];for(let b of a)x.registry.register(b)};kj=function(){ii();ki();ni();oi();pi();qi();ri()};lj=function(){zi();yi();Ci();Di();Ai();Gi();Hi();Ji();Ki();Li();Mi();Ni()};mj=function(){Ei();Fi();Oi()};pj=function(a,b=!1){var c=$.C.KEYBOARD_NAV_UNCONSTRAINED_MOVE_HINT.replace("%1",na||nj||oj?$.C.COMMAND_KEY:$.C.CONTROL_KEY).replace("%2",$.C.ENTER_KEY);mi.show(a,{message:c,id:"unconstrainedMoveHint",oncePerSession:!b})};
qj=function(a){var b=$.C.KEYBOARD_NAV_CONSTRAINED_MOVE_HINT.replace("%1",$.C.ENTER_KEY);mi.show(a,{message:b,id:"constrainedMoveHint",oncePerSession:!0})};
rj=function(a){var b=[];for(var c of a.getIcons()){if(a.isCollapsed()&&!c.isShownWhenCollapsed())continue;b.push(c);let d;xd(c)&&c.bubbleIsVisible()&&(d=c.getBubble())&&b.push(d)}for(let d of a.inputList){if(!d.isVisible())continue;b.push(...d.fieldRow);c=d.connection;if(!c)continue;b.push(c);c=c.targetBlock();if(!c)continue;b.push(c);(c=c.lastConnectionInStack(!1))&&b.push(c)}a.nextConnection&&!a.isCollapsed()&&b.push(a.nextConnection);return b};
sj=function(a,b,c){a=rj(a);b=a.indexOf(b);if(b===-1)return null;c=b+c;return c>=0&&c<a.length?a[c]:null};tj=function(a){return a&&typeof a.getChildToolboxItems==="function"&&typeof a.isExpanded==="function"&&typeof a.toggleExpanded==="function"&&ve(a)&&a.isCollapsible()};uj=function(a){var b=a.options.toolboxPosition;return a.options.RTL&&b!==E.TOP&&b!==E.BOTTOM?b===E.LEFT?E.RIGHT:E.LEFT:b};vj=function(a,b){A(y.ICON,a.toString(),b)};
wj=function(a){return typeof a.getProcedureModel==="function"&&typeof a.doProcedureUpdate==="function"&&typeof a.isProcedureDef==="function"};xj=function(a){return a&&typeof a.startPublishing==="function"&&typeof a.stopPublishing==="function"};
zj=function(a){var b=a.getProcedureMap().getProcedures().filter(d=>!d.getReturnTypes()).map(d=>[d.getName(),d.getParameters().map(e=>e.getName()),!1]);a.getBlocksByType("procedures_defnoreturn",!1).forEach(d=>{!wj(d)&&zd(d)&&b.push(d.getProcedureDef())});var c=a.getProcedureMap().getProcedures().filter(d=>!!d.getReturnTypes()).map(d=>[d.getName(),d.getParameters().map(e=>e.getName()),!0]);a.getBlocksByType("procedures_defreturn",!1).forEach(d=>{!wj(d)&&zd(d)&&c.push(d.getProcedureDef())});b.sort(yj);
c.sort(yj);return[b,c]};yj=function(a,b){return a[0].localeCompare(b[0],void 0,{sensitivity:"base"})};$.Bj=function(a,b){if(b.isInFlyout)return a;for(a=a||$.C.UNNAMED_KEY||"unnamed";Aj(a,b.workspace,b);){let c=a.match(/^(.*?)(\d+)$/);a=c?c[1]+(parseInt(c[2])+1):a+"2"}return a};
Aj=function(a,b,c){for(let d of b.getAllBlocks(!1))if(d!==c&&zd(d)&&$.Cj.equals(d.getProcedureDef()[0],a))return!0;c=c&&wj(c)?c==null?void 0:c.getProcedureModel():void 0;for(let d of b.getProcedureMap().getProcedures())if(d!==c&&$.Cj.equals(d.getName(),a))return!0;return!1};
$.Ej=function(a){var b=this.getSourceBlock();if(!b)throw new Dj;a=a.trim();var c=$.Bj(a,b);wj(b)&&!b.isInsertionMarker()&&b.getProcedureModel().setName(c);var d=this.getValue();if(d!==a&&d!==c)for(a=b.workspace.getAllBlocks(!1),b=0;b<a.length;b++){let e=a[b];e.renameProcedure&&e.renameProcedure(d,c)}return c};
Fj=function(a){function b(d,e){for(let [f,g]of d)c.push({kind:"block",type:e,gap:16,extraState:{name:f,params:g}})}var c=[];zb.procedures_defnoreturn&&c.push({kind:"block",type:"procedures_defnoreturn",gap:16,fields:{NAME:$.C.PROCEDURES_DEFNORETURN_PROCEDURE}});zb.procedures_defreturn&&c.push({kind:"block",type:"procedures_defreturn",gap:16,fields:{NAME:$.C.PROCEDURES_DEFRETURN_PROCEDURE}});zb.procedures_ifreturn&&c.push({kind:"block",type:"procedures_ifreturn",gap:16});c.length&&(c[c.length-1].gap=
24);a=zj(a);b(a[0],"procedures_callnoreturn");b(a[1],"procedures_callreturn");return c};Gj=function(a){var b=[],c=a.getBlocksByType("procedures_mutatorarg",!1);for(let f=0,g;g=c[f];f++)b.push(g.getFieldValue("NAME"));c=$.sc("xml");var d=$.sc("block");d.setAttribute("type","procedures_mutatorarg");var e=$.sc("field");e.setAttribute("name","NAME");b=Kd("x",b);b=$.tc(b);e.appendChild(b);d.appendChild(e);c.appendChild(d);a.updateToolbox(c)};
Ij=function(a){if(a.type===v.BUBBLE_OPEN&&a.bubbleType==="mutator"&&a.isOpen&&a.blockId){a=hb(a.workspaceId).getBlockById(a.blockId);var b=a.type;if(b==="procedures_defnoreturn"||b==="procedures_defreturn")a=a.getIcon($.sh.TYPE).getWorkspace(),Gj(a),a.addChangeListener(Hj)}};Hj=function(a){if(a.type===v.BLOCK_CREATE||a.type===v.BLOCK_DELETE||a.type===v.BLOCK_CHANGE||a.type===v.BLOCK_FIELD_INTERMEDIATE_CHANGE)a=hb(a.workspaceId),Gj(a)};
Jj=function(a,b){return b.getAllBlocks(!1).filter(c=>wj(c)&&!c.isProcedureDef()&&c.getProcedureModel()&&$.Cj.equals(c.getProcedureModel().getName(),a)||c&&typeof c.getProcedureCall==="function"&&typeof c.renameProcedure==="function"&&$.Cj.equals(c.getProcedureCall(),a))};
$.Kj=function(a){var b=$.Qc,c=a.getProcedureDef()[0],d=a.mutationToDom(!0);a=Jj(c,a.workspace);for(let f=0,g;g=a[f];f++){c=(c=g.mutationToDom())&&yc(c);g.domToMutation&&g.domToMutation(d);var e=g.mutationToDom();e=e&&yc(e);c!==e&&($.Qc=!1,w(new (u(v.BLOCK_CHANGE))(g,"mutation",null,c,e)),$.Qc=b)}};$.Lj=function(a,b){for(let c of b.getAllBlocks(!1))if(wj(c)&&c.isProcedureDef()&&$.Cj.equals(c.getProcedureModel().getName(),a)||zd(c)&&$.Cj.equals(c.getProcedureDef()[0],a))return c;return null};
Mj=function(a,b){A(y.RENDERER,a,b)};Nj=function(a,b,c){a=new (Fb(y.RENDERER,a,void 0))(a);a.init(b,c);return a};Oj=function(a){Dd(a.getTargetWorkspace(),void 0,"String")};Pj=function(a){Dd(a.getTargetWorkspace(),void 0,"Number")};Qj=function(a){Dd(a.getTargetWorkspace(),void 0,"Colour")};
Rj=function(a){zb.variables_set_dynamic||zb.variables_get_dynamic||console.warn("There are no dynamic variable blocks, but there is a dynamic variable category.");a.registerButtonCallback("CREATE_VARIABLE_STRING",Oj);a.registerButtonCallback("CREATE_VARIABLE_NUMBER",Pj);a.registerButtonCallback("CREATE_VARIABLE_COLOUR",Qj);return[{kind:"button",text:$.C.NEW_STRING_VARIABLE,callbackkey:"CREATE_VARIABLE_STRING"},{kind:"button",text:$.C.NEW_NUMBER_VARIABLE,callbackkey:"CREATE_VARIABLE_NUMBER"},{kind:"button",
text:$.C.NEW_COLOUR_VARIABLE,callbackkey:"CREATE_VARIABLE_COLOUR"},...Ed(a,a.getVariableMap().getAllVariables(),!1,"variables_get_dynamic","variables_set_dynamic")]};Sj=function(a){var b=a.saveState();if(!a.getParameters().length)return b;b.parameters=a.getParameters().map(c=>c.saveState());return b};Tj=function(a,b,c,d){a=a.loadState(c,d);if(!c.parameters)return a;for(let [e,f]of c.parameters.entries())a.insertParameter(b.loadState(f,d),e);return a};
Uj=function(a,b){if(a<=0)return 0;b=Math.min(Math.abs(b),a);return a-Math.sqrt(a*a-b*b)};Wj=function(a,b){a.setAttribute("dir","LTR");wa(a,b.hasCss,b.pathToMedia);var c=r(q.SVG,{xmlns:"http://www.w3.org/2000/svg","xmlns:html":"http://www.w3.org/1999/xhtml","xmlns:xlink":"http://www.w3.org/1999/xlink",version:"1.1","class":"blocklySvg"},a),d=r(q.DEFS,{},c),e=String(Math.random()).substring(2);b.gridPattern=Vj.createDom(e,b.gridOptions,d,a);return c};
Xj=function(a,b,c){c.parentWorkspace=null;c=new $h(c);var d=c.options;c.scale=d.zoomOptions.startScale;b.appendChild(c.createDom("blocklyMainBackground",a));var e=c.getRenderer().getClassName();e&&n(a,e);(e=c.getTheme().getClassName())&&n(a,e);!d.hasCategories&&d.languageTree&&(e=c.addFlyout(q.SVG),a.insertBefore(e,b));d.hasTrashcan&&c.addTrashcan();d.zoomOptions&&d.zoomOptions.controls&&c.addZoomControls();c.getThemeManager().subscribe(b,"workspaceBackgroundColour","background-color");c.translate(0,
0);c.addChangeListener(Xh(c));tb(c);ng();Te();Df();return c};
bk=function(a){var b=a.options,c=a.getParentSvg();k(c.parentNode,"contextmenu",null,function(d){ma(d)||d.preventDefault()});c=k(window,"resize",null,function(){Lf();a.hideComponents(!0);tb(a);sf();zg();Wh(a)});a.setResizeHandlerWrapper(c);Yj();if(b.languageTree){c=a.getToolbox();let d=a.getFlyout(!0);c?c.init():d&&(d.init(a),d.show(b.languageTree),typeof d.scrollToStart==="function"&&d.scrollToStart())}b.hasTrashcan&&a.trashcan.init();b.zoomOptions&&b.zoomOptions.controls&&a.zoomControls_.init();
b.moveOptions&&b.moveOptions.scrollbars?(a.scrollbar=new Zj(a,b.moveOptions.scrollbars===!0||!!b.moveOptions.scrollbars.horizontal,b.moveOptions.scrollbars===!0||!!b.moveOptions.scrollbars.vertical,"blocklyMainWorkspaceScrollbar"),a.scrollbar.resize()):a.setMetrics({x:.5,y:.5});b.hasSounds&&ak(b.pathToMedia,a)};
Yj=function(){ck||(k(document,"scroll",null,function(){var a=ib();for(let b=0,c;c=a[b];b++)c instanceof $h&&c.updateInverseScreenCTM()}),ka(document,"touchend",null,aa),ka(document,"touchcancel",null,aa),ka(document,"keydown",null,function(a){a.key==="Tab"&&Nd.setIsActive(!0)}));ck=!0};ak=function(a,b){b=b.getAudioManager();b.load([`${a}click.mp3`],"click");b.load([`${a}disconnect.mp3`],"disconnect");b.load([`${a}delete.mp3`],"delete");b.load([`${a}drop.mp3`],"drop")};
ek=function(){dk.registry.register({displayText(){return $.C.UNDO},preconditionFn(a){return a.workspace.getUndoStack().length>0?"enabled":"disabled"},callback(a){a.workspace.undo()},scopeType:dk.ScopeType.WORKSPACE,id:"undoWorkspace",weight:1,associatedKeyboardShortcut:"undo"})};
fk=function(){dk.registry.register({displayText(){return $.C.REDO},preconditionFn(a){return a.workspace.getRedoStack().length>0?"enabled":"disabled"},callback(a){a.workspace.redo()},scopeType:dk.ScopeType.WORKSPACE,id:"redoWorkspace",weight:2,associatedKeyboardShortcut:"redo"})};
gk=function(){dk.registry.register({displayText(){return $.C.CLEAN_UP},preconditionFn(a){return a.workspace.isMovable()?a.workspace.getTopBlocks(!1).length>1?"enabled":"disabled":"hidden"},callback(a){a.workspace.cleanUp()},scopeType:dk.ScopeType.WORKSPACE,id:"cleanWorkspace",weight:3,associatedKeyboardShortcut:"cleanup"})};
hk=function(a,b){function c(f){e--;f.setCollapsed(a);e===0&&$.B(!1)}var d=0,e=0;$.B(!0);for(let f=0;f<b.length;f++){let g=b[f];for(;g;)e++,setTimeout(c.bind(null,g),d),g=g.getNextBlock(),d+=10}};
jk=function(){dk.registry.register({displayText(){return $.C.COLLAPSE_ALL},preconditionFn(a){if(a.workspace.options.collapse){a=a.workspace.getTopBlocks(!1);for(let b=0;b<a.length;b++){let c=a[b];for(;c;){if(!c.isCollapsed())return"enabled";c=c.getNextBlock()}}return"disabled"}return"hidden"},callback(a){hk(!0,a.workspace.getTopBlocks(!0))},scopeType:dk.ScopeType.WORKSPACE,id:"collapseWorkspace",weight:4})};
kk=function(){dk.registry.register({displayText(){return $.C.EXPAND_ALL},preconditionFn(a){if(a.workspace.options.collapse){a=a.workspace.getTopBlocks(!1);for(let b=0;b<a.length;b++){let c=a[b];for(;c;){if(c.isCollapsed())return"enabled";c=c.getNextBlock()}}return"disabled"}return"hidden"},callback(a){hk(!1,a.workspace.getTopBlocks(!0))},scopeType:dk.ScopeType.WORKSPACE,id:"expandWorkspace",weight:5})};
lk=function(a,b){if(a.isDeletable())Array.prototype.push.apply(b,a.getDescendants(!1));else{a=a.getChildren(!1);for(let c=0;c<a.length;c++)lk(a[c],b)}};mk=function(a){var b=[];a=a.getTopBlocks(!0);for(let c=0;c<a.length;c++)lk(a[c],b);return b};nk=function(a,b){b?$.B(b):($.B(!0),b=$.gd);var c=a.shift();c&&(c.isDeadOrDying()?nk(a,b):(c.dispose(!1,!0),setTimeout(nk,10,a,b)));$.B(!1)};
ok=function(){dk.registry.register({displayText(a){if(!a.workspace)return"";a=mk(a.workspace).length;return a===1?$.C.DELETE_BLOCK:$.C.DELETE_X_BLOCKS.replace("%1",`${a}`)},preconditionFn(a){return a.workspace?mk(a.workspace).length>0?"enabled":"disabled":"disabled"},callback(a){if(a.workspace){a.workspace.cancelCurrentGesture();var b=mk(a.workspace);b.length<2?nk(b):td($.C.DELETE_ALL_BLOCKS.replace("%1",String(b.length)),function(c){c&&nk(b)})}},scopeType:dk.ScopeType.WORKSPACE,id:"workspaceDelete",
weight:6})};pk=function(){dk.registry.register({displayText(){return $.C.DUPLICATE_BLOCK},preconditionFn(a){a=a.block;return!a.isInFlyout&&a.isDeletable()&&a.isMovable()?a.isDuplicatable()?"enabled":"disabled":"hidden"},callback(a){if(a.block){var b=a.block.toCopyData();b&&di(b,a.block.workspace)}},scopeType:dk.ScopeType.BLOCK,id:"blockDuplicate",weight:1,associatedKeyboardShortcut:"duplicate"})};
rk=function(){dk.registry.register({displayText(a){return a.block.hasIcon(qk.TYPE)?$.C.REMOVE_COMMENT:$.C.ADD_COMMENT},preconditionFn(a){a=a.block;var b;if((b=a&&!a.isInFlyout&&a.workspace.options.comments&&!a.isCollapsed()&&a.isEditable())&&!(b=a.hasIcon(qk.TYPE))){if(a&&a.isSimpleReporter()){var c;a=(c=a.getFields().next().value)==null?void 0:c.isFullBlockField()}else a=!1;b=!a}return b?"enabled":"hidden"},callback(a){(a=a.block)&&a.hasIcon(qk.TYPE)?a.setCommentText(null):a.setCommentText("")},
scopeType:dk.ScopeType.BLOCK,id:"blockComment",weight:2})};
tk=function(){dk.registry.register({displayText(a){return a.block.getInputsInline()?$.C.EXTERNAL_INPUTS:$.C.INLINE_INPUTS},preconditionFn(a){a=a.block;if(!a.isInFlyout&&a.isMovable()&&!a.isCollapsed())for(let b=1;b<a.inputList.length;b++)if(!(a.inputList[b-1]instanceof sk||a.inputList[b]instanceof sk))return"enabled";return"hidden"},callback(a){a.block.setInputsInline(!a.block.getInputsInline())},scopeType:dk.ScopeType.BLOCK,id:"blockInline",weight:3})};
uk=function(){dk.registry.register({displayText(a){return a.block.isCollapsed()?$.C.EXPAND_BLOCK:$.C.COLLAPSE_BLOCK},preconditionFn(a){a=a.block;return!a.isInFlyout&&a.isMovable()&&a.workspace.options.collapse?"enabled":"hidden"},callback(a){a.block.setCollapsed(!a.block.isCollapsed())},scopeType:dk.ScopeType.BLOCK,id:"blockCollapseExpand",weight:4})};
vk=function(){dk.registry.register({displayText(a){return a.block.hasDisabledReason("MANUALLY_DISABLED")?$.C.ENABLE_BLOCK:$.C.DISABLE_BLOCK},preconditionFn(a){a=a.block;if(!a.isInFlyout&&a.workspace.options.disable&&a.isEditable()){var b=a.getDisabledReasons();b=b.size>(b.has("MANUALLY_DISABLED")?1:0);return a.getInheritedDisabled()||b?"disabled":"enabled"}return"hidden"},callback(a){a=a.block;var b=$.gd;b||$.B(!0);a.setDisabledReason(!a.hasDisabledReason("MANUALLY_DISABLED"),"MANUALLY_DISABLED");
$.B(b)},scopeType:dk.ScopeType.BLOCK,id:"blockDisable",weight:5})};
wk=function(){dk.registry.register({displayText(a){var b=a.block;a=b.getDescendants(!1).length;(b=b.getNextBlock())&&(a-=b.getDescendants(!1).length);return a===1?$.C.DELETE_BLOCK:$.C.DELETE_X_BLOCKS.replace("%1",`${a}`)},preconditionFn(a){return!a.block.isInFlyout&&a.block.isDeletable()?"enabled":"hidden"},callback(a){a.block&&($.t().focusNode(a.block),a.block.checkAndDelete())},scopeType:dk.ScopeType.BLOCK,id:"blockDelete",weight:6,associatedKeyboardShortcut:"delete"})};
xk=function(){dk.registry.register({displayText(){return $.C.HELP},preconditionFn(a){a=a.block;return(typeof a.helpUrl==="function"?a.helpUrl():a.helpUrl)?"enabled":"hidden"},callback(a){a.block.showHelp()},scopeType:dk.ScopeType.BLOCK,id:"blockHelp",weight:7})};
yk=function(){dk.registry.register({displayText:()=>$.C.REMOVE_COMMENT,preconditionFn(a){var b;return((b=a.comment)==null?0:b.isDeletable())?"enabled":"hidden"},callback(a){$.B(!0);var b;(b=a.comment)==null||b.dispose();$.B(!1);var c;(c=a.comment)==null||c.workspace.getAudioManager().play("delete")},scopeType:dk.ScopeType.COMMENT,id:"commentDelete",weight:6,associatedKeyboardShortcut:"delete"})};
zk=function(){dk.registry.register({displayText:()=>$.C.DUPLICATE_COMMENT,preconditionFn(a){var b;return((b=a.comment)==null?0:b.isMovable())?"enabled":"hidden"},callback(a){if(a.comment){var b=a.comment.toCopyData();b&&di(b,a.comment.workspace)}},scopeType:dk.ScopeType.COMMENT,id:"commentDuplicate",weight:1,associatedKeyboardShortcut:"duplicate"})};
Ak=function(){dk.registry.register({displayText:()=>$.C.ADD_COMMENT,preconditionFn:a=>{var b;return((b=a.workspace)==null?0:b.isMutator)?"hidden":"enabled"},callback:(a,b,c,d)=>{if(a=a.workspace)$.B(!0),b=new dh(a),b.moveTo(pc(a,new D(d.x,d.y))),$.t().focusNode(b),$.B(!1)},scopeType:dk.ScopeType.WORKSPACE,id:"commentCreate",weight:8})};Bk=function(){ek();fk();gk();jk();kk();ok();pk();rk();tk();uk();vk();wk();xk()};M=M||{};M.scope={};M.ASSUME_ES2020=!1;M.ASSUME_ES6=M.ASSUME_ES2020;M.ASSUME_ES5=M.ASSUME_ES6;
M.ASSUME_NO_NATIVE_MAP=!1;M.ASSUME_NO_NATIVE_SET=!1;M.ISOLATE_POLYFILLS=!1;M.FORCE_POLYFILL_PROMISE=!1;M.FORCE_POLYFILL_PROMISE_WHEN_NO_UNHANDLED_REJECTION=!1;M.INSTRUMENT_ASYNC_CONTEXT=!0;M.objectCreate=M.ASSUME_ES5||typeof Object.create=="function"?Object.create:function(a){function b(){}b.prototype=a;return new b};M.defineProperty=M.ASSUME_ES5||typeof Object.defineProperties=="function"?Object.defineProperty:function(a,b,c){if(a==Array.prototype||a==Object.prototype)return a;a[b]=c.value;return a};
M.getGlobal=function(a){a=["object"==typeof globalThis&&globalThis,a,"object"==typeof window&&window,"object"==typeof self&&self,"object"==typeof global&&global];for(var b=0;b<a.length;++b){var c=a[b];if(c&&c.Math==Math)return c}throw Error("Cannot find global object");};M.global=M.ASSUME_ES2020?globalThis:M.getGlobal(this);M.IS_SYMBOL_NATIVE=typeof Symbol==="function"&&typeof Symbol("x")==="symbol";M.TRUST_ES6_POLYFILLS=!M.ISOLATE_POLYFILLS||M.IS_SYMBOL_NATIVE;M.polyfills={};
M.propertyToPolyfillSymbol={};M.POLYFILL_PREFIX="$jscp$";var Ck="Int8 Uint8 Uint8Clamped Int16 Uint16 Int32 Uint32 Float32 Float64".split(" ");M.global.BigInt64Array&&(Ck.push("BigInt64"),Ck.push("BigUint64"));M.TYPED_ARRAY_CLASSES=Ck;M.polyfillTypedArrayMethod=function(a,b,c,d){if(b)for(var e=0;e<M.TYPED_ARRAY_CLASSES.length;e++){var f=M.TYPED_ARRAY_CLASSES[e]+"Array.prototype."+a;M.ISOLATE_POLYFILLS?M.polyfillIsolated(f,b,c,d):M.polyfillUnisolated(f,b,c,d)}};
M.polyfill=function(a,b,c,d){b&&(M.ISOLATE_POLYFILLS?M.polyfillIsolated(a,b,c,d):M.polyfillUnisolated(a,b,c,d))};M.polyfillUnisolated=function(a,b){var c=M.global;a=a.split(".");for(var d=0;d<a.length-1;d++){var e=a[d];if(!(e in c))return;c=c[e]}a=a[a.length-1];d=c[a];b=b(d);b!=d&&b!=null&&M.defineProperty(c,a,{configurable:!0,writable:!0,value:b})};
M.polyfillIsolated=function(a,b,c){var d=a.split(".");a=d.length===1;var e=d[0];e=!a&&e in M.polyfills?M.polyfills:M.global;for(var f=0;f<d.length-1;f++){var g=d[f];if(!(g in e))return;e=e[g]}d=d[d.length-1];c=M.IS_SYMBOL_NATIVE&&c==="es6"?e[d]:null;b=b(c);b!=null&&(a?M.defineProperty(M.polyfills,d,{configurable:!0,writable:!0,value:b}):b!==c&&(M.propertyToPolyfillSymbol[d]===void 0&&(a=Math.random()*1E9>>>0,M.propertyToPolyfillSymbol[d]=M.IS_SYMBOL_NATIVE?M.global.Symbol(d):M.POLYFILL_PREFIX+a+"$"+
d),M.defineProperty(e,M.propertyToPolyfillSymbol[d],{configurable:!0,writable:!0,value:b})))};
M.getConstructImplementation=function(){function a(){function c(){}new c;Reflect.construct(c,[],function(){});return new c instanceof c}if(M.TRUST_ES6_POLYFILLS&&typeof Reflect!="undefined"&&Reflect.construct){if(a())return Reflect.construct;var b=Reflect.construct;return function(c,d,e){c=b(c,d);e&&Reflect.setPrototypeOf(c,e.prototype);return c}}return function(c,d,e){e===void 0&&(e=c);e=M.objectCreate(e.prototype||Object.prototype);return Function.prototype.apply.call(c,e,d)||e}};M.construct={valueOf:M.getConstructImplementation}.valueOf();
M.underscoreProtoCanBeSet=function(){var a={a:!0},b={};try{return b.__proto__=a,b.a}catch(c){}return!1};M.setPrototypeOf=M.ASSUME_ES6||M.TRUST_ES6_POLYFILLS&&typeof Object.setPrototypeOf=="function"?Object.setPrototypeOf:M.underscoreProtoCanBeSet()?function(a,b){a.__proto__=b;if(a.__proto__!==b)throw new TypeError(a+" is not extensible");return a}:null;
M.inherits=function(a,b){a.prototype=M.objectCreate(b.prototype);a.prototype.constructor=a;if(M.ASSUME_ES6||M.setPrototypeOf){var c=M.setPrototypeOf;c(a,b)}else for(c in b)if(c!="prototype")if(Object.defineProperties){var d=Object.getOwnPropertyDescriptor(b,c);d&&Object.defineProperty(a,c,d)}else a[c]=b[c];a.superClass_=b.prototype};M.arrayIteratorImpl=function(a){var b=0;return function(){return b<a.length?{done:!1,value:a[b++]}:{done:!0}}};M.arrayIterator=function(a){return{next:M.arrayIteratorImpl(a)}};
M.makeIterator=function(a){var b=typeof Symbol!="undefined"&&Symbol.iterator&&a[Symbol.iterator];if(b)return b.call(a);if(typeof a.length=="number")return M.arrayIterator(a);throw Error(String(a)+" is not an iterable or ArrayLike");};M.arrayFromIterator=function(a){for(var b,c=[];!(b=a.next()).done;)c.push(b.value);return c};M.arrayFromIterable=function(a){return a instanceof Array?a:M.arrayFromIterator(M.makeIterator(a))};M.generator={};
M.generator.ensureIteratorResultIsObject_=function(a){if(!(a instanceof Object))throw new TypeError("Iterator result "+a+" is not an object");};M.generator.Context=function(){this.isRunning_=!1;this.yieldAllIterator_=null;this.yieldResult=void 0;this.nextAddress=1;this.finallyAddress_=this.catchAddress_=0;this.finallyContexts_=this.abruptCompletion_=null};M.generator.Context.prototype.start_=function(){if(this.isRunning_)throw new TypeError("Generator is already running");this.isRunning_=!0};
M.generator.Context.prototype.stop_=function(){this.isRunning_=!1};M.generator.Context.prototype.jumpToErrorHandler_=function(){this.nextAddress=this.catchAddress_||this.finallyAddress_};M.generator.Context.prototype.next_=function(a){this.yieldResult=a};M.generator.Context.prototype.throw_=function(a){this.abruptCompletion_={exception:a,isException:!0};this.jumpToErrorHandler_()};M.generator.Context.prototype.getNextAddressJsc=function(){return this.nextAddress};
M.generator.Context.prototype.getNextAddressJsc=function(){return this.nextAddress};M.generator.Context.prototype.getYieldResultJsc=function(){return this.yieldResult};M.generator.Context.prototype.getYieldResultJsc=function(){return this.yieldResult};M.generator.Context.prototype.return=function(a){this.abruptCompletion_={return:a};this.nextAddress=this.finallyAddress_};M.generator.Context.prototype["return"]=M.generator.Context.prototype.return;
M.generator.Context.prototype.jumpThroughFinallyBlocks=function(a){this.abruptCompletion_={jumpTo:a};this.finallyAddress_<a?(this.nextAddress=a,this.abruptCompletion_=null):this.nextAddress=this.finallyAddress_};M.generator.Context.prototype.jumpThroughFinallyBlocks=M.generator.Context.prototype.jumpThroughFinallyBlocks;M.generator.Context.prototype.yield=function(a,b){this.nextAddress=b;return{value:a}};M.generator.Context.prototype.yield=M.generator.Context.prototype.yield;
M.generator.Context.prototype.yieldAll=function(a,b){a=M.makeIterator(a);var c=a.next();M.generator.ensureIteratorResultIsObject_(c);if(c.done)this.yieldResult=c.value,this.nextAddress=b;else return this.yieldAllIterator_=a,this.yield(c.value,b)};M.generator.Context.prototype.yieldAll=M.generator.Context.prototype.yieldAll;M.generator.Context.prototype.jumpTo=function(a){this.nextAddress=a};M.generator.Context.prototype.jumpTo=M.generator.Context.prototype.jumpTo;
M.generator.Context.prototype.jumpToEnd=function(){this.nextAddress=0};M.generator.Context.prototype.jumpToEnd=M.generator.Context.prototype.jumpToEnd;M.generator.Context.prototype.setCatchFinallyBlocks=function(a,b){this.catchAddress_=a;b!=void 0&&(this.finallyAddress_=b)};M.generator.Context.prototype.setCatchFinallyBlocks=M.generator.Context.prototype.setCatchFinallyBlocks;M.generator.Context.prototype.setFinallyBlock=function(a){this.catchAddress_=0;this.finallyAddress_=a||0};
M.generator.Context.prototype.setFinallyBlock=M.generator.Context.prototype.setFinallyBlock;M.generator.Context.prototype.leaveTryBlock=function(a,b){this.nextAddress=a;this.catchAddress_=b||0};M.generator.Context.prototype.leaveTryBlock=M.generator.Context.prototype.leaveTryBlock;M.generator.Context.prototype.enterCatchBlock=function(a){this.catchAddress_=a||0;a=this.abruptCompletion_.exception;this.abruptCompletion_=null;return a};M.generator.Context.prototype.enterCatchBlock=M.generator.Context.prototype.enterCatchBlock;
M.generator.Context.prototype.enterFinallyBlock=function(a,b,c){c?this.finallyContexts_[c]=this.abruptCompletion_:this.finallyContexts_=[this.abruptCompletion_];this.catchAddress_=a||0;this.finallyAddress_=b||0;this.abruptCompletion_=null};M.generator.Context.prototype.enterFinallyBlock=M.generator.Context.prototype.enterFinallyBlock;
M.generator.Context.prototype.leaveFinallyBlock=function(a,b){b=this.finallyContexts_.splice(b||0)[0];if(b=this.abruptCompletion_=this.abruptCompletion_||b){if(b.isException)return this.jumpToErrorHandler_();b.jumpTo!=void 0&&this.finallyAddress_<b.jumpTo?(this.nextAddress=b.jumpTo,this.abruptCompletion_=null):this.nextAddress=this.finallyAddress_}else this.nextAddress=a};M.generator.Context.prototype.leaveFinallyBlock=M.generator.Context.prototype.leaveFinallyBlock;
M.generator.Context.prototype.forIn=function(a){return new M.generator.Context.PropertyIterator(a)};M.generator.Context.prototype.forIn=M.generator.Context.prototype.forIn;M.generator.Context.PropertyIterator=function(a){this.object_=a;this.properties_=[];for(var b in a)this.properties_.push(b);this.properties_.reverse()};M.generator.Context.PropertyIterator.prototype.getNext=function(){for(;this.properties_.length>0;){var a=this.properties_.pop();if(a in this.object_)return a}return null};
M.generator.Context.PropertyIterator.prototype.getNext=M.generator.Context.PropertyIterator.prototype.getNext;M.generator.Engine_=function(a){this.context_=new M.generator.Context;this.program_=a};M.generator.Engine_.prototype.next_=function(a){this.context_.start_();if(this.context_.yieldAllIterator_)return this.yieldAllStep_(this.context_.yieldAllIterator_.next,a,this.context_.next_);this.context_.next_(a);return this.nextStep_()};
M.generator.Engine_.prototype.return_=function(a){this.context_.start_();var b=this.context_.yieldAllIterator_;if(b)return this.yieldAllStep_("return"in b?b["return"]:function(c){return{value:c,done:!0}},a,this.context_.return);this.context_.return(a);return this.nextStep_()};
M.generator.Engine_.prototype.throw_=function(a){this.context_.start_();if(this.context_.yieldAllIterator_){var b=this.context_.yieldAllIterator_["throw"];if(b)return this.yieldAllStep_(b,a,this.context_.next_);a=this.context_.yieldAllIterator_;this.context_.yieldAllIterator_=null;try{if(a["return"]){var c=a["return"]();M.generator.ensureIteratorResultIsObject_(c)}this.context_.throw_(new TypeError("The iterator does not provide a 'throw' method."))}catch(d){this.context_.throw_(d)}return this.nextStep_()}this.context_.throw_(a);
return this.nextStep_()};M.generator.Engine_.prototype.yieldAllStep_=function(a,b,c){try{var d=a.call(this.context_.yieldAllIterator_,b);M.generator.ensureIteratorResultIsObject_(d);if(!d.done)return this.context_.stop_(),d;var e=d.value}catch(f){return this.context_.yieldAllIterator_=null,this.context_.throw_(f),this.nextStep_()}this.context_.yieldAllIterator_=null;c.call(this.context_,e);return this.nextStep_()};
M.generator.Engine_.prototype.nextStep_=function(){for(;this.context_.nextAddress;)try{var a=this.program_(this.context_);if(a)return this.context_.stop_(),{value:a.value,done:!1}}catch(b){this.context_.yieldResult=void 0,this.context_.throw_(b)}this.context_.stop_();if(this.context_.abruptCompletion_){a=this.context_.abruptCompletion_;this.context_.abruptCompletion_=null;if(a.isException)throw a.exception;return{value:a.return,done:!0}}return{value:void 0,done:!0}};
M.generator.Generator_=function(a){this.next=function(b){return a.next_(b)};this.throw=function(b){return a.throw_(b)};this.return=function(b){return a.return_(b)};this[Symbol.iterator]=function(){return this}};M.generator.createGenerator=function(a,b){b=new M.generator.Generator_(new M.generator.Engine_(b));M.setPrototypeOf&&a.prototype&&M.setPrototypeOf(b,a.prototype);return b};
M.asyncExecutePromiseGenerator=function(a){function b(d){return a.next(d)}function c(d){return a.throw(d)}return new Promise(function(d,e){function f(g){g.done?d(g.value):Promise.resolve(g.value).then(b,c).then(f,e)}f(a.next())})};M.asyncExecutePromiseGeneratorFunction=function(a){return M.asyncExecutePromiseGenerator(a())};M.asyncExecutePromiseGeneratorProgram=function(a){return M.asyncExecutePromiseGenerator(new M.generator.Generator_(new M.generator.Engine_(a)))};
M.polyfill("globalThis",function(a){return a||M.global},"es_2020","es3");M.polyfill("Array.prototype.includes",function(a){return a?a:function(b,c){var d=this;d instanceof String&&(d=String(d));var e=d.length;c=c||0;for(c<0&&(c=Math.max(c+e,0));c<e;c++){var f=d[c];if(f===b||Object.is(f,b))return!0}return!1}},"es7","es3");M.owns=function(a,b){return Object.prototype.hasOwnProperty.call(a,b)};
M.polyfill("Object.values",function(a){return a?a:function(b){var c=[],d;for(d in b)M.owns(b,d)&&c.push(b[d]);return c}},"es8","es3");M.checkEs6ConformanceViaProxy=function(){try{var a={},b=Object.create(new M.global.Proxy(a,{get:function(c,d,e){return c==a&&d=="q"&&e==b}}));return b.q===!0}catch(c){return!1}};M.USE_PROXY_FOR_ES6_CONFORMANCE_CHECKS=!1;M.ES6_CONFORMANCE=M.USE_PROXY_FOR_ES6_CONFORMANCE_CHECKS&&M.checkEs6ConformanceViaProxy();M.initSymbol=function(){};
M.iteratorPrototype=function(a){a={next:a};a[Symbol.iterator]=function(){return this};return a};M.MapEntry=function(){};M.polyfill("Set.prototype.difference",function(a){return a?a:function(b){M.checkIsSetInstance(this);M.checkIsSetLike(b);var c=M.getSmallerAndLargerSets(this,b);b=new Set(this);var d=c.smallerSetIterator;c=c.largerSet;for(var e=d.next();!e.done;)c.has(e.value)&&b.delete(e.value),e=d.next();return b}},"es_next","es6");
M.checkIsSetLike=function(a){if(typeof a!=="object"||a===null||typeof a.size!=="number"||a.size<0||typeof a.keys!=="function"||typeof a.has!=="function")throw new TypeError("Argument must be set-like");};M.checkIsValidIterator=function(a){if(typeof a!=="object"||a===null||typeof a.next!=="function")throw new TypeError("Invalid iterator.");return a};
M.getSmallerAndLargerSets=function(a,b){return a.size<=b.size?{smallerSetIterator:a.keys(),largerSet:b}:{smallerSetIterator:M.checkIsValidIterator(b.keys()),largerSet:a}};M.checkIsSetInstance=function(a){if(!(a instanceof Set))throw new TypeError("Method must be called on an instance of Set.");};
M.iteratorFromArray=function(a,b){if(M.ASSUME_ES6)return a[Symbol.iterator]();a instanceof String&&(a+="");var c=0,d=!1,e={next:function(){if(!d&&c<a.length){var f=c++;return{value:b(f,a[f]),done:!1}}d=!0;return{done:!0,value:void 0}}};e[Symbol.iterator]=function(){return e};return e};M.polyfill("Array.prototype.values",function(a){return a?a:function(){return M.iteratorFromArray(this,function(b,c){return c})}},"es8","es3");
M.polyfill("Array.prototype.flatMap",function(a){return a?a:function(b,c){var d=[];Array.prototype.forEach.call(this,function(e,f,g){e=b.call(c,e,f,g);Array.isArray(e)?d.push.apply(d,e):d.push(e)});return d}},"es9","es5");M.polyfill("Array.prototype.flat",function(a){return a?a:function(b){b=b===void 0?1:b;var c=[];Array.prototype.forEach.call(this,function(d){Array.isArray(d)&&b>0?(d=Array.prototype.flat.call(d,b-1),c.push.apply(c,d)):c.push(d)});return c}},"es9","es5");
M.polyfill("Object.entries",function(a){return a?a:function(b){var c=[],d;for(d in b)M.owns(b,d)&&c.push([d,b[d]]);return c}},"es8","es3");
var Dk="ontouchstart"in globalThis||!!(globalThis.document&&document.documentElement&&"ontouchstart"in document.documentElement)||!(!globalThis.navigator||!globalThis.navigator.maxTouchPoints&&!globalThis.navigator.msMaxTouchPoints),ha=null,ia={mousedown:["pointerdown"],mouseenter:["pointerenter"],mouseleave:["pointerleave"],mousemove:["pointermove"],mouseout:["pointerout"],mouseover:["pointerover"],mouseup:["pointerup","pointercancel"],touchend:["pointerup"],touchcancel:["pointercancel"]},ba=0,Ek=
{TOUCH_ENABLED:Dk,TOUCH_MAP:ia};Ek.checkTouchIdentifier=da;Ek.clearTouchIdentifier=function(){ha=null};Ek.getTouchIdentifierFromEvent=fa;Ek.longStart=ca;Ek.longStop=aa;Ek.shouldHandleEvent=ea;var Fk,Gk,Hk,Ik,Jk,Kk,Lk,Mk,Nk,Ok;(function(a){function b(d){return c.includes(d.toUpperCase())}Fk=a;var c=Fk.toUpperCase();Gk=b("JavaFX");Hk=b("WebKit");Ik=b("Gecko")&&!Hk;Jk=b("Android");a=globalThis.navigator&&globalThis.navigator.maxTouchPoints;Kk=b("iPad")||b("Macintosh")&&a>0;Lk=b("iPhone")&&!Kk;Mk=b("Macintosh");Nk=Kk||Jk&&!b("Mobile")||b("Silk");Ok=!Nk&&(Lk||Jk)})(globalThis.navigator&&globalThis.navigator.userAgent||"");
var Xc=Gk,Pk=Ik,Qk=Jk,nj=Kk,oj=Lk,na=Mk,Rk=Ok,qe=na||nj||oj,Sk={ANDROID:Qk,APPLE:qe,GECKO:Pk,IPAD:nj,IPHONE:oj,JavaFx:Xc,MAC:na,MOBILE:Rk,raw:Fk};var Tk={};Tk.bind=ka;Tk.conditionalBind=k;Tk.getScrollDeltaPixels=qa;Tk.isRightButton=oa;Tk.isTargetInput=ma;Tk.mouseToSvg=pa;Tk.unbind=la;var Uk={};Uk.removeElem=ra;var Vk=class{constructor(a){this.name=a}toString(){return this.name}};Vk.POSITIONABLE=new Vk("positionable");Vk.DRAG_TARGET=new Vk("drag_target");Vk.DELETE_AREA=new Vk("delete_area");Vk.AUTOHIDEABLE=new Vk("autohideable");Vk.FOCUSABLE=new Vk("focusable");
var Wk=class{constructor(){this.componentData=new Map;this.capabilityToComponentIds=new Map}addComponent(a,b){var c=a.component.id;if(!b&&this.componentData.has(c)){var d;throw Error('Plugin "'+c+'" with capabilities "'+((d=this.componentData.get(c))==null?void 0:d.capabilities)+'" already added.');}this.componentData.set(c,a);b=[];for(d=0;d<a.capabilities.length;d++){let e=String(a.capabilities[d]).toLowerCase();b.push(e);if(this.capabilityToComponentIds.has(e)){let f;(f=this.capabilityToComponentIds.get(e))==
null||f.push(c)}else this.capabilityToComponentIds.set(e,[c])}this.componentData.get(c).capabilities=b}removeComponent(a){var b=this.componentData.get(a);if(b){for(let c=0;c<b.capabilities.length;c++){let d=String(b.capabilities[c]).toLowerCase();ra(this.capabilityToComponentIds.get(d),a)}this.componentData.delete(a)}}addCapability(a,b){if(!this.getComponent(a))throw Error('Cannot add capability, "'+b+'". Plugin "'+a+'" has not been added to the ComponentManager');if(this.hasCapability(a,b))console.warn('Plugin "'+
a+'already has capability "'+b+'"');else{b=`${b}`.toLowerCase();var c;(c=this.componentData.get(a))==null||c.capabilities.push(b);var d;(d=this.capabilityToComponentIds.get(b))==null||d.push(a)}}removeCapability(a,b){if(!this.getComponent(a))throw Error('Cannot remove capability, "'+b+'". Plugin "'+a+'" has not been added to the ComponentManager');this.hasCapability(a,b)?(b=`${b}`.toLowerCase(),ra(this.componentData.get(a).capabilities,b),ra(this.capabilityToComponentIds.get(b),a)):console.warn('Plugin "'+
a+"doesn't have capability \""+b+'" to remove')}hasCapability(a,b){b=`${b}`.toLowerCase();return this.componentData.has(a)&&this.componentData.get(a).capabilities.includes(b)}getComponent(a){var b;return(b=this.componentData.get(a))==null?void 0:b.component}getComponents(a,b){a=`${a}`.toLowerCase();a=this.capabilityToComponentIds.get(a);if(!a)return[];var c=[];if(b){let d=[];a.forEach(e=>{d.push(this.componentData.get(e))});d.sort(function(e,f){return e.weight-f.weight});d.forEach(function(e){c.push(e.component)})}else a.forEach(d=>
{c.push(this.componentData.get(d).component)});return c}};Wk.Capability=Vk;var Xk=Wk||(Wk={}),Yk=Xk.ComponentWeight||(Xk.ComponentWeight={});Yk[Yk.TOOLBOX_WEIGHT=0]="TOOLBOX_WEIGHT";Yk[Yk.FLYOUT_WEIGHT=1]="FLYOUT_WEIGHT";Yk[Yk.TRASHCAN_WEIGHT=2]="TRASHCAN_WEIGHT";Yk[Yk.ZOOM_CONTROLS_WEIGHT=3]="ZOOM_CONTROLS_WEIGHT";var ua=new WeakSet,sa=[],va=`
:is(
  .injectionDiv,
  .blocklyWidgetDiv,
  .blocklyDropdownDiv,
  .blocklyTooltipDiv,
) * {
  box-sizing: border-box;
}

.blocklySvg {
  background-color: #fff;
  outline: none;
  overflow: hidden;  /* IE overflows by default. */
  position: absolute;
  display: block;
}

.blocklyWidgetDiv {
  display: none;
  position: absolute;
  z-index: 99999;  /* big value for bootstrap3 compatibility */
}

.injectionDiv {
  height: 100%;
  position: relative;
  overflow: hidden;  /* So blocks in drag surface disappear at edges */
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}

.blocklyBlockCanvas.blocklyCanvasTransitioning,
.blocklyBubbleCanvas.blocklyCanvasTransitioning {
  transition: transform .5s;
}

.blocklyEmboss {
  filter: var(--blocklyEmbossFilter);
}

.blocklyTooltipDiv {
  background-color: #ffffc7;
  border: 1px solid #ddc;
  box-shadow: 4px 4px 20px 1px rgba(0,0,0,.15);
  color: #000;
  display: none;
  font: 9pt sans-serif;
  opacity: .9;
  padding: 2px;
  position: absolute;
  z-index: 100000;  /* big value for bootstrap3 compatibility */
}

.blocklyDropDownDiv {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 1000;
  visibility: hidden;
  border: 1px solid;
  border-color: #dadce0;
  background-color: #fff;
  border-radius: 2px;
  padding: 4px;
  box-shadow: 0 0 3px 1px rgba(0,0,0,.3);
}

.blocklyDropDownDiv:focus {
  box-shadow: 0 0 6px 1px rgba(0,0,0,.3);
}

.blocklyDropDownContent {
  max-height: 300px;  /* @todo: spec for maximum height. */
}

.blocklyDropDownArrow {
  position: absolute;
  left: 0;
  top: 0;
  width: 16px;
  height: 16px;
  z-index: -1;
  background-color: inherit;
  border-color: inherit;
  border-top: 1px solid;
  border-left: 1px solid;
  border-top-left-radius: 4px;
  border-color: inherit;
}

.blocklyHighlighted>.blocklyPath {
  filter: var(--blocklyEmbossFilter);
}

.blocklyHighlightedConnectionPath {
  fill: none;
}

.blocklyHighlightedConnectionPathVisible {
  stroke: #fc3;
  stroke-width: 4px;
}

.blocklyPathLight {
  fill: none;
  stroke-linecap: round;
  stroke-width: 1;
}

.blocklySelected>.blocklyPathLight {
  display: none;
}

.blocklyDraggable {
  cursor: grab;
  cursor: -webkit-grab;
}

.blocklyDragging {
  cursor: grabbing;
  cursor: -webkit-grabbing;
  /* Drag surface disables events to not block the toolbox, so we have to
   * reenable them here for the cursor values to work. */
  pointer-events: auto;
}

  /* Changes cursor on mouse down. Not effective in Firefox because of
     https://bugzilla.mozilla.org/show_bug.cgi?id=771241 */
.blocklyDraggable:active {
  cursor: grabbing;
  cursor: -webkit-grabbing;
}

.blocklyDragging.blocklyDraggingDelete,
.blocklyDragging.blocklyDraggingDelete .blocklyField {
  cursor: url("<<<PATH>>>/handdelete.cur"), auto;
}

.blocklyDragging>.blocklyPath,
.blocklyDragging>.blocklyPathLight {
  fill-opacity: .8;
  stroke-opacity: .8;
}

.blocklyDragging>.blocklyPathDark {
  display: none;
}

.blocklyDisabledPattern>.blocklyPath {
  fill: var(--blocklyDisabledPattern);
  fill-opacity: .5;
  stroke-opacity: .5;
}

.blocklyDisabled>.blocklyPathLight,
.blocklyDisabled>.blocklyPathDark {
  display: none;
}

.blocklyInsertionMarker>.blocklyPath,
.blocklyInsertionMarker>.blocklyPathLight,
.blocklyInsertionMarker>.blocklyPathDark {
  fill-opacity: .2;
  stroke: none;
}

.blocklyNonEditableField>text {
  pointer-events: none;
}

.blocklyFlyout {
  position: absolute;
  z-index: 20;
}

.blocklyText text {
  cursor: default;
}

/*
  Don't allow users to select text.  It gets annoying when trying to
  drag a block and selected text moves instead.
*/
.blocklySvg text {
  user-select: none;
  -ms-user-select: none;
  -webkit-user-select: none;
  cursor: inherit;
}

.blocklyIconGroup {
  cursor: default;
}

.blocklyIconGroup:not(:hover):not(:focus),
.blocklyIconGroupReadonly {
  opacity: .6;
}

.blocklyIconShape {
  fill: #00f;
  stroke: #fff;
  stroke-width: 1px;
}

.blocklyIconSymbol {
  fill: #fff;
}

.blocklyMinimalBody {
  margin: 0;
  padding: 0;
  height: 100%;
}

.blocklyHtmlInput {
  border: none;
  border-radius: 4px;
  height: 100%;
  margin: 0;
  outline: none;
  padding: 0;
  width: 100%;
  text-align: center;
  display: block;
  box-sizing: border-box;
}

/* Remove the increase and decrease arrows on the field number editor */
input.blocklyHtmlInput[type=number]::-webkit-inner-spin-button,
input.blocklyHtmlInput[type=number]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type=number] {
  -moz-appearance: textfield;
}

.blocklyMainBackground {
  stroke-width: 1;
  stroke: #c6c6c6;  /* Equates to #ddd due to border being off-pixel. */
}

.blocklyMutatorBackground {
  fill: #fff;
  stroke: #ddd;
  stroke-width: 1;
}

.blocklyFlyoutBackground {
  fill: #ddd;
  fill-opacity: .8;
}

.blocklyMainWorkspaceScrollbar {
  z-index: 20;
}

.blocklyFlyoutScrollbar {
  z-index: 30;
}

.blocklyScrollbarHorizontal,
.blocklyScrollbarVertical {
  position: absolute;
  outline: none;
}

.blocklyScrollbarBackground {
  opacity: 0;
  pointer-events: none;
}

.blocklyScrollbarHandle {
  fill: #ccc;
}

.blocklyScrollbarBackground:hover+.blocklyScrollbarHandle,
.blocklyScrollbarHandle:hover {
  fill: #bbb;
}

/* Darken flyout scrollbars due to being on a grey background. */
/* By contrast, workspace scrollbars are on a white background. */
.blocklyFlyout .blocklyScrollbarHandle {
  fill: #bbb;
}

.blocklyFlyout .blocklyScrollbarBackground:hover+.blocklyScrollbarHandle,
.blocklyFlyout .blocklyScrollbarHandle:hover {
  fill: #aaa;
}

.blocklyInvalidInput {
  background: #faa;
}

.blocklyVerticalMarker {
  stroke-width: 3px;
  fill: rgba(255,255,255,.5);
  pointer-events: none;
}

.blocklyComputeCanvas {
  position: absolute;
  width: 0;
  height: 0;
}

.blocklyNoPointerEvents {
  pointer-events: none;
}

.blocklyContextMenu {
  border-radius: 4px;
  max-height: 100%;
  box-sizing: content-box;
}

.blocklyDropdownMenu {
  border-radius: 2px;
  padding: 0 !important;
}

.blocklyDropdownMenu .blocklyMenuItem {
  /* 28px on the left for icon or checkbox. */
  padding-left: 28px;
}

/* BiDi override for the resting state. */
.blocklyDropdownMenu .blocklyMenuItemRtl {
  /* Flip left/right padding for BiDi. */
  padding-left: 5px;
  padding-right: 28px;
}

.blocklyWidgetDiv .blocklyMenu {
  user-select: none;
  -ms-user-select: none;
  -webkit-user-select: none;
  background: #fff;
  border: 1px solid transparent;
  box-shadow: 0 0 3px 1px rgba(0,0,0,.3);
  font: normal 13px Arial, sans-serif;
  margin: 0;
  outline: none;
  padding: 4px 0;
  position: absolute;
  overflow-y: auto;
  overflow-x: hidden;
  max-height: 100%;
  z-index: 20000;  /* Arbitrary, but some apps depend on it... */
}

.blocklyWidgetDiv .blocklyMenu:focus {
  box-shadow: 0 0 6px 1px rgba(0,0,0,.3);
}

.blocklyDropDownDiv .blocklyMenu {
  user-select: none;
  -ms-user-select: none;
  -webkit-user-select: none;
  background: inherit;  /* Compatibility with gapi, reset from goog-menu */
  border: inherit;  /* Compatibility with gapi, reset from goog-menu */
  font: normal 13px "Helvetica Neue", Helvetica, sans-serif;
  outline: none;
  overflow-y: auto;
  overflow-x: hidden;
  max-height: 100%;
  z-index: 20000;  /* Arbitrary, but some apps depend on it... */
}

/* State: resting. */
.blocklyMenuItem {
  border: none;
  color: #000;
  cursor: pointer;
  list-style: none;
  margin: 0;
  /* 7em on the right for shortcut. */
  min-width: 7em;
  padding: 6px 15px;
  white-space: nowrap;
}

/* State: disabled. */
.blocklyMenuItemDisabled {
  color: #ccc;
  cursor: inherit;
}

/* State: hover. */
.blocklyMenuItemHighlight {
  background-color: rgba(0,0,0,.1);
}

/* State: selected/checked. */
.blocklyMenuItemSelected .blocklyMenuItemCheckbox {
  background: url(<<<PATH>>>/sprites.svg) no-repeat -48px -16px;
  float: left;
  margin-left: -24px;
  width: 16px;
  height: 16px;
  position: static;  /* Scroll with the menu. */
  display: block;
}

.blocklyMenuItemRtl .blocklyMenuItemCheckbox {
  float: right;
  margin-right: -24px;
}

.blocklyMenuSeparator {
  background-color: #ccc;
  height: 1px;
  border: 0;
  margin-left: 4px;
  margin-right: 4px;
}

.blocklyRTL .blocklyMenuItemContent .blocklyShortcutContainer {
  flex-direction: row-reverse;
}
.blocklyMenuItemContent .blocklyShortcutContainer {
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 16px;
}
.blocklyMenuItemContent .blocklyShortcutContainer .blocklyShortcut {
  color: #ccc;
}

.blocklyBlockDragSurface, .blocklyAnimationLayer {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: visible !important;
  z-index: 80;
  pointer-events: none;
}

.blocklyField {
  cursor: default;
}

.blocklyInputField {
  cursor: text;
}

.blocklyDragging .blocklyField,
.blocklyDragging .blocklyIconGroup {
  cursor: grabbing;
}

.blocklyActiveFocus:is(
  .blocklyFlyout,
  .blocklyWorkspace,
  .blocklyWorkspaceSelectionRing,
  .blocklyField,
  .blocklyPath,
  .blocklyHighlightedConnectionPath,
  .blocklyComment,
  .blocklyBubble,
  .blocklyIconGroup,
  .blocklyTextarea,
),
.blocklyZoom:focus,
.blocklyTrash:focus {
  outline: none;
}
.hiddenForAria {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.injectionDiv {
  --blockly-active-node-color: #fff200;
  --blockly-active-tree-color: #1379f6;
  --blockly-selection-width: 3px;
}

/* Active focus cases: */
/* Blocks with active focus. */
.blocklyKeyboardNavigation
  .blocklyActiveFocus:is(.blocklyPath, .blocklyHighlightedConnectionPath),
/* Fields with active focus, */
.blocklyKeyboardNavigation
  .blocklyActiveFocus.blocklyField
  > .blocklyFieldRect,
/* Icons with active focus. */
.blocklyKeyboardNavigation
  .blocklyActiveFocus.blocklyIconGroup
  > .blocklyIconShape:first-child,
.blocklyKeyboardNavigation
  .blocklyActiveFocus
  > .blocklyFocusRing,
.blocklyTrash:focus-visible > .blocklyFocusRing,
.blocklyZoom:focus-visible > .blocklyFocusRing {
  stroke: var(--blockly-active-node-color);
  stroke-width: var(--blockly-selection-width);
}

/* Passive focus cases: */
/* Blocks with passive focus except when widget/dropdown div in use. */
.blocklyKeyboardNavigation:not(
        :has(
            .blocklyDropDownDiv:focus-within,
            .blocklyWidgetDiv:focus-within
          )
      )
  .blocklyPassiveFocus:is(
    .blocklyPath:not(.blocklyFlyout .blocklyPath),
    .blocklyHighlightedConnectionPath
  ),
/* Fields with passive focus except when widget/dropdown div in use. */
.blocklyKeyboardNavigation:not(
        :has(
            .blocklyDropDownDiv:focus-within,
            .blocklyWidgetDiv:focus-within
          )
      )
  .blocklyPassiveFocus.blocklyField
  > .blocklyFieldRect,
/* Icons with passive focus except when widget/dropdown div in use. */
.blocklyKeyboardNavigation:not(
        :has(
            .blocklyDropDownDiv:focus-within,
            .blocklyWidgetDiv:focus-within
          )
      )
  .blocklyPassiveFocus.blocklyIconGroup
  > .blocklyIconShape:first-child {
  stroke: var(--blockly-active-node-color);
  stroke-dasharray: 5px 3px;
  stroke-width: var(--blockly-selection-width);
}

/* Different ways for toolbox/flyout to be the active tree: */
/* Active focus in the flyout. */
.blocklyKeyboardNavigation .blocklyFlyout:has(.blocklyActiveFocus),
/* Active focus in the toolbox. */
.blocklyKeyboardNavigation .blocklyToolbox:has(.blocklyActiveFocus),
/* Active focus on the toolbox/flyout. */
.blocklyKeyboardNavigation
  .blocklyActiveFocus:is(.blocklyFlyout, .blocklyToolbox) {
  outline-offset: calc(var(--blockly-selection-width) * -1);
  outline: var(--blockly-selection-width) solid
    var(--blockly-active-tree-color);
}

/* Suppress default outline. */
.blocklyKeyboardNavigation
  .blocklyToolboxCategoryContainer:focus-visible {
  outline: none;
}

 /* Different ways for the workspace to be the active tree: */
/* Active focus within workspace. */
.blocklyKeyboardNavigation
  .blocklyWorkspace:has(.blocklyActiveFocus)
  .blocklyWorkspaceFocusRing,
/* Active focus within drag layer. */
.blocklyKeyboardNavigation
  .blocklySvg:has(~ .blocklyBlockDragSurface .blocklyActiveFocus)
  .blocklyWorkspaceFocusRing,
/* Active focus on workspace. */
.blocklyKeyboardNavigation
  .blocklyWorkspace.blocklyActiveFocus
  .blocklyWorkspaceFocusRing,
/* Focus in widget/dropdown div considered to be in workspace. */
  .blocklyKeyboardNavigation
  .blocklyWorkspace.blocklyShowingDropDownDiv
  .blocklyWorkspaceFocusRing,
.blocklyKeyboardNavigation
  .blocklyWorkspace.blocklyShowingWidgetDiv
  .blocklyWorkspaceFocusRing {
  stroke: var(--blockly-active-tree-color);
  stroke-width: calc(var(--blockly-selection-width) * 2);
}

/* The region itself is the active node (e.g. focused by clicking the
   background). */
.blocklyKeyboardNavigation
  .blocklyWorkspace.blocklyActiveFocus
  .blocklyWorkspaceSelectionRing,
/* The selection ring itself is the active node (it doubles as the workspace's
   keyboard focus target). */
.blocklyKeyboardNavigation
  .blocklyWorkspaceSelectionRing.blocklyActiveFocus {
  stroke: var(--blockly-active-node-color);
  stroke-width: var(--blockly-selection-width);
}

/* The selection ring is a decorative highlight that can also be the workspace's
   focus target; either way it should never intercept pointer events. */
.blocklyWorkspaceSelectionRing {
  pointer-events: none;
}

/* The workspace itself is the active node. */
.blocklyKeyboardNavigation
  .blocklyBubble.blocklyActiveFocus
  .blocklyEmboss .blocklyDraggable {
  stroke: var(--blockly-active-node-color);
  stroke-width: var(--blockly-selection-width);
}
/* Flyout buttons and labels */
.blocklyKeyboardNavigation .blocklyFlyout .blocklyFlyoutLabel.blocklyActiveFocus,
.blocklyKeyboardNavigation .blocklyFlyout .blocklyFlyoutButton.blocklyActiveFocus {
  outline: none;
}
.blocklyKeyboardNavigation .blocklyFlyout .blocklyFlyoutLabel.blocklyActiveFocus > .blocklyFlyoutLabelText,
.blocklyKeyboardNavigation .blocklyFlyout .blocklyFlyoutButton.blocklyActiveFocus > .blocklyFlyoutButtonBackground {
  outline-offset: 2px;
  outline: var(--blockly-selection-width) solid var(--blockly-active-node-color);
  border-radius: 2px;
}
.blocklyDialog {
  min-width: 300px;
  border-radius: 16px;
  box-shadow: 0 8px 8px rgba(0, 0, 0, 0.2);
  border: 1px solid #999;
}
.blocklyDialogForm {
  display: flex;
  flex-direction: column;
  row-gap: 8px;
}
.blocklyDialogButtonRow {
  display: flex;
  flex-direction: ${Rk||qe?"row-reverse":"row"};
  column-gap: 8px;
}
`,Zk={};Zk.inject=wa;Zk.register=ta;var v,$k=v||(v={});$k.BLOCK_CREATE="create";$k.BLOCK_DELETE="delete";$k.BLOCK_CHANGE="change";$k.BLOCK_FIELD_INTERMEDIATE_CHANGE="block_field_intermediate_change";$k.BLOCK_MOVE="move";$k.VAR_CREATE="var_create";$k.VAR_DELETE="var_delete";$k.VAR_RENAME="var_rename";$k.VAR_TYPE_CHANGE="var_type_change";$k.UI="ui";$k.BLOCK_DRAG="drag";$k.SELECTED="selected";$k.CLICK="click";$k.MARKER_MOVE="marker_move";$k.BUBBLE_OPEN="bubble_open";$k.TRASHCAN_OPEN="trashcan_open";$k.TOOLBOX_ITEM_SELECT="toolbox_item_select";
$k.THEME_CHANGE="theme_change";$k.VIEWPORT_CHANGE="viewport_change";$k.COMMENT_CREATE="comment_create";$k.COMMENT_DELETE="comment_delete";$k.COMMENT_CHANGE="comment_change";$k.COMMENT_MOVE="comment_move";$k.COMMENT_RESIZE="comment_resize";$k.COMMENT_DRAG="comment_drag";$k.COMMENT_COLLAPSE="comment_collapse";$k.FINISHED_LOADING="finished_loading";var Vh=[v.BLOCK_CREATE,v.BLOCK_MOVE,v.COMMENT_CREATE,v.COMMENT_MOVE];var zb=Object.create(null);var Ca,al=Ca||(Ca={});al.ASSERTIVE="assertive";al.OFF="off";al.POLITE="polite";var Ga=Ca.OFF,Fa=[],Ka,bl=Ka||(Ka={});bl.APPLICATION="application";bl.BUTTON="button";bl.CHECKBOX="checkbox";bl.DIALOG="dialog";bl.FIGURE="figure";bl.GENERIC="generic";bl.GRID="grid";bl.GRIDCELL="gridcell";bl.GROUP="group";bl.LIST="list";bl.LISTBOX="listbox";bl.LISTITEM="listitem";bl.MENU="menu";bl.MENUITEM="menuitem";bl.NONE="none";bl.OPTION="option";bl.REGION="region";bl.ROW="row";bl.SEARCH="search";bl.SEPARATOR="separator";
bl.STATUS="status";bl.TEXTBOX="textbox";bl.TREE="tree";bl.TREEITEM="treeitem";var Da=Ka.STATUS,p,cl=p||(p={});cl.ACTIVEDESCENDANT="activedescendant";cl.ATOMIC="atomic";cl.CHECKED="checked";cl.CONTROLS="controls";cl.DISABLED="disabled";cl.EXPANDED="expanded";cl.HASPOPUP="haspopup";cl.HIDDEN="hidden";cl.INVALID="invalid";cl.LABEL="label";cl.LABELLEDBY="labelledby";cl.LEVEL="level";cl.LIVE="live";cl.PRESSED="pressed";cl.ROLEDESCRIPTION="roledescription";cl.SELECTED="selected";cl.VALUEMAX="valuemax";
cl.VALUEMIN="valuemin";cl.OWNS="owns";var we,dl=we||(we={});dl[dl.TERSE=0]="TERSE";dl[dl.STANDARD=1]="STANDARD";dl[dl.LOQUACIOUS=2]="LOQUACIOUS";var Ba=null,Ha,Ia=!1,el={};el.LiveRegionAssertiveness=Ca;el.Role=Ka;el.State=p;el.Verbosity=we;el.announceDynamicAriaState=Ja;el.clearState=za;el.getRole=function(a){return(a=a.getAttribute("role"))&&Object.values(Ka).includes(a)?a:null};el.getState=Aa;el.initializeGlobalAriaLiveRegion=Ea;el.removeRole=xa;el.setRole=ya;el.setState=l;var q=class{constructor(a){this.tagName=a}toString(){return this.tagName}};q.ANIMATE=new q("animate");q.CIRCLE=new q("circle");q.CLIPPATH=new q("clipPath");q.DEFS=new q("defs");q.FECOMPOSITE=new q("feComposite");q.FECOMPONENTTRANSFER=new q("feComponentTransfer");q.FEFLOOD=new q("feFlood");q.FEFUNCA=new q("feFuncA");q.FEGAUSSIANBLUR=new q("feGaussianBlur");q.FEPOINTLIGHT=new q("fePointLight");q.FESPECULARLIGHTING=new q("feSpecularLighting");q.FILTER=new q("filter");q.FOREIGNOBJECT=new q("foreignObject");
q.G=new q("g");q.IMAGE=new q("image");q.LINE=new q("line");q.PATH=new q("path");q.PATTERN=new q("pattern");q.POLYGON=new q("polygon");q.RECT=new q("rect");q.SVG=new q("svg");q.TEXT=new q("text");q.TSPAN=new q("tspan");var Xg,fl=Xg||(Xg={});fl[fl.ELEMENT_NODE=1]="ELEMENT_NODE";fl[fl.TEXT_NODE=3]="TEXT_NODE";fl[fl.COMMENT_NODE=8]="COMMENT_NODE";var Sa=null,Ra=0,Ya=null,gl={HTML_NS:"http://www.w3.org/1999/xhtml"};gl.NodeType=Xg;gl.SVG_NS="http://www.w3.org/2000/svg";gl.XLINK_NS="http://www.w3.org/1999/xlink";gl.addClass=n;gl.createSvgElement=r;gl.getFastTextWidth=function(a,b,c,d){return Va(a,b+"pt",c,d)};gl.getFastTextWidthWithSizeString=Va;gl.getTextWidth=Wa;gl.hasClass=Na;gl.insertAfter=Pa;
gl.measureFontMetrics=Za;gl.removeClass=Ma;gl.removeClasses=La;gl.removeNode=Oa;gl.setCssTransform=Qa;gl.startTextWidthCache=Ta;gl.stopTextWidthCache=Ua;var hl=class{static findFocusedNode(a){var b=a.getRootFocusableNode();if(!b.canBeFocused())return null;var c=b.getFocusableElement();if(Na(c,hl.ACTIVE_CLASS_NAME)||Na(c,hl.PASSIVE_CSS_CLASS_NAME))return b;b=c.querySelector(this.ACTIVE_FOCUS_NODE_CSS_SELECTOR);if(b instanceof HTMLElement||b instanceof SVGElement)if(b=hl.findFocusableNodeFor(b,a))return b;c=c.querySelector(this.PASSIVE_FOCUS_NODE_CSS_SELECTOR);if(c instanceof HTMLElement||c instanceof SVGElement)if(a=hl.findFocusableNodeFor(c,a))return a;
return null}static findFocusableNodeFor(a,b){if(!a.id||a.id==="null"||b.getNestedTrees().map(e=>hl.findFocusableNodeFor(a,e)).findIndex(e=>!!e)!==-1)return null;var c=b.getRootFocusableNode();if(c.canBeFocused()&&a===c.getFocusableElement())return c;var d;if(c=(d=b.lookUpFocusableNode(a.id))!=null?d:null)return c;d=a.getAttribute("tabindex");return d!==null&&Number(d)>=0?null:(d=a.parentElement)?hl.findFocusableNodeFor(d,b):null}};hl.ACTIVE_CLASS_NAME="blocklyActiveFocus";
hl.PASSIVE_CSS_CLASS_NAME="blocklyPassiveFocus";hl.ACTIVE_FOCUS_NODE_CSS_SELECTOR=`.${hl.ACTIVE_CLASS_NAME}`;hl.PASSIVE_FOCUS_NODE_CSS_SELECTOR=`.${hl.PASSIVE_CSS_CLASS_NAME}`;var il=class{constructor(a,b){this.tree=a;this.rootShouldBeAutoTabbable=b}},$a=class{constructor(a){this.previouslyFocusedNode=this.focusedNode=null;this.registeredTrees=[];this.isUpdatingFocusedNode=this.recentlyLostAllFocus=this.lockFocusStateChanges=this.currentlyHoldsEphemeralFocus=!1;this.popoverFocusLossHandlers=new Set;this.popoverFocusOutHandler=c=>{c=c.relatedTarget;var d;if(c===null||c instanceof Node&&((d=this.popoverFocusRoot)==null||!d.contains(c)))for(let e of this.popoverFocusLossHandlers)e()};
var b=c=>{if(!this.isUpdatingFocusedNode){this.recentlyLostAllFocus=!c;var d=null;if(c instanceof HTMLElement||c instanceof SVGElement)for(var e of this.registeredTrees)if(d=hl.findFocusableNodeFor(c,e.tree))break;if(d&&d.canBeFocused()){c=d.getFocusableTree();let f;e=(f=this.focusedNode)==null?void 0:f.getFocusableTree();d===c.getRootFocusableNode()&&c!==e?this.focusTree(c):this.focusNode(d)}else this.defocusCurrentFocusedNode()}};a("focusin",c=>{c instanceof FocusEvent&&b(document.activeElement)});
a("focusout",c=>{c instanceof FocusEvent&&b(c.relatedTarget)})}registerTree(a,b=!1){this.ensureManagerIsUnlocked();if(this.isRegistered(a))throw Error(`Attempted to re-register already registered tree: ${a}.`);this.registeredTrees.push(new il(a,b));var c=a.getRootFocusableNode().getFocusableElement();if(!c.id||c.id==="null")throw Error(`Attempting to register a tree with a root element that has an invalid ID: ${a}.`);b&&(c.tabIndex=0)}isRegistered(a){return!!this.lookUpRegistration(a)}lookUpRegistration(a){var b;
return(b=this.registeredTrees.find(c=>c.tree===a))!=null?b:null}unregisterTree(a){this.ensureManagerIsUnlocked();if(!this.isRegistered(a))throw Error(`Attempted to unregister not registered tree: ${a}.`);var b=this.registeredTrees.findIndex(e=>e.tree===a),c=this.registeredTrees[b];this.registeredTrees.splice(b,1);b=hl.findFocusedNode(a);var d=a.getRootFocusableNode();b&&this.removeHighlight(b);this.focusedNode!==b&&this.focusedNode!==d||this.updateFocusedNode(null);this.removeHighlight(d);c.rootShouldBeAutoTabbable&&
a.getRootFocusableNode().getFocusableElement().removeAttribute("tabindex")}getFocusedTree(){var a,b;return(b=(a=this.focusedNode)==null?void 0:a.getFocusableTree())!=null?b:null}getFocusedNode(){return this.focusedNode}getPreviouslyFocusedNode(){return this.previouslyFocusedNode}focusTree(a){this.ensureManagerIsUnlocked();if(!this.isRegistered(a))throw Error(`Attempted to focus unregistered tree: ${a}.`);var b=hl.findFocusedNode(a),c=a.getRestoredFocusableNode(b);a=a.getRootFocusableNode();var d;
this.focusNode((d=c!=null?c:b)!=null?d:a)}focusNode(a){this.ensureManagerIsUnlocked();var b=!this.currentlyHoldsEphemeralFocus;b&&(this.isUpdatingFocusedNode=!0);var c,d=((c=this.focusedNode)==null?void 0:c.getFocusableElement())!==document.activeElement;if(this.focusedNode!==a||d)if(a.canBeFocused()){c=a.getFocusableTree();if(!this.isRegistered(c))throw Error(`Attempted to focus unregistered node: ${a}.`);d=a.getFocusableElement();d.id&&d.id!=="null"||console.warn("Trying to focus a node that has an invalid ID.");
var e=hl.findFocusableNodeFor(d,c);d=hl.findFocusedNode(c);var f=a;if(e!==a){f=c.getRestoredFocusableNode(d);a=c.getRootFocusableNode();var g;f=(g=f!=null?f:d)!=null?g:a}a=this.focusedNode;g=a==null?void 0:a.getFocusableTree();a&&this.passivelyFocusNode(a,c);c=c.getRootFocusableNode();d&&this.removeHighlight(d);c!==f&&this.removeHighlight(c);this.currentlyHoldsEphemeralFocus||this.activelyFocusNode(f,g!=null?g:null);this.updateFocusedNode(f)}else console.warn("Trying to focus a node that can't be focused.");
b&&(this.isUpdatingFocusedNode=!1)}takeEphemeralFocus(a){this.ensureManagerIsUnlocked();if(this.currentlyHoldsEphemeralFocus)throw Error(`Attempted to take ephemeral focus when it's already held, with new element: ${a}.`);this.currentlyHoldsEphemeralFocus=!0;this.focusedNode&&this.passivelyFocusNode(this.focusedNode,null);a.focus({preventScroll:!0});var b=!1;return(c=!0)=>{if(b)throw Error(`Attempted to finish ephemeral focus twice for element: ${a}.`);b=!0;this.currentlyHoldsEphemeralFocus=!1;if(this.focusedNode&&
c){this.activelyFocusNode(this.focusedNode,null);let d=this.focusedNode;setTimeout(()=>{!this.focusedNode&&this.previouslyFocusedNode===d&&this.recentlyLostAllFocus&&this.focusNode(d)},0)}}}ephemeralFocusTaken(){return this.currentlyHoldsEphemeralFocus}ensureManagerIsUnlocked(){if(this.lockFocusStateChanges)throw Error("FocusManager state changes cannot happen in a tree/node focus/blur callback.");}updateFocusedNode(a){this.previouslyFocusedNode=this.focusedNode;this.focusedNode=a}defocusCurrentFocusedNode(){this.focusedNode&&
!this.currentlyHoldsEphemeralFocus&&(this.passivelyFocusNode(this.focusedNode,null),this.updateFocusedNode(null))}activelyFocusNode(a,b){this.lockFocusStateChanges=!0;var c=a.getFocusableTree(),d=a.getFocusableElement(),e,f=(e=this.lookUpRegistration(c))==null?void 0:e.rootShouldBeAutoTabbable;c!==b&&(c.onTreeFocus(a,b),f&&(c.getRootFocusableNode().getFocusableElement().tabIndex=-1));a.onNodeFocus();this.lockFocusStateChanges=!1;f&&a===c.getRootFocusableNode()||d.hasAttribute("tabindex")||(d.tabIndex=
-1);this.setNodeToVisualActiveFocus(a);d.focus({preventScroll:!0})}passivelyFocusNode(a,b){this.lockFocusStateChanges=!0;var c=a.getFocusableTree();if(c!==b){c.onTreeBlur(b);let d;if((d=this.lookUpRegistration(c))==null?0:d.rootShouldBeAutoTabbable)c.getRootFocusableNode().getFocusableElement().tabIndex=0}a.onNodeBlur();this.lockFocusStateChanges=!1;c!==b&&this.setNodeToVisualPassiveFocus(a)}setNodeToVisualActiveFocus(a){a=a.getFocusableElement();n(a,$a.ACTIVE_FOCUS_NODE_CSS_CLASS_NAME);Ma(a,$a.PASSIVE_FOCUS_NODE_CSS_CLASS_NAME)}setNodeToVisualPassiveFocus(a){a=
a.getFocusableElement();Ma(a,$a.ACTIVE_FOCUS_NODE_CSS_CLASS_NAME);n(a,$a.PASSIVE_FOCUS_NODE_CSS_CLASS_NAME)}removeHighlight(a){a=a.getFocusableElement();Ma(a,$a.ACTIVE_FOCUS_NODE_CSS_CLASS_NAME);Ma(a,$a.PASSIVE_FOCUS_NODE_CSS_CLASS_NAME)}static getFocusManager(){$a.focusManager||($a.focusManager=new $a(document.addEventListener));return $a.focusManager}setPopoverFocusRoot(a){var b;(b=this.popoverFocusRoot)==null||b.removeEventListener("focusout",this.popoverFocusOutHandler);this.popoverFocusRoot=
a;this.popoverFocusRoot.addEventListener("focusout",this.popoverFocusOutHandler)}registerPopoverFocusLossHandler(a){this.popoverFocusLossHandlers.add(a)}unregisterPopoverFocusLossHandler(a){this.popoverFocusLossHandlers.delete(a)}};$a.ACTIVE_FOCUS_NODE_CSS_CLASS_NAME="blocklyActiveFocus";$a.PASSIVE_FOCUS_NODE_CSS_CLASS_NAME="blocklyPassiveFocus";$a.focusManager=null;var jl={};jl.deepMerge=db;var x=class{constructor(){this.shortcuts=new Map;this.keyMap=new Map;this.reset()}reset(){this.shortcuts.clear();this.keyMap.clear()}register(a,b){if(this.shortcuts.get(a.name)&&!b)throw Error(`Shortcut named "${a.name}" already exists.`);this.shortcuts.set(a.name,a);b=a.keyCodes;if(b==null?0:b.length)for(let c of b)this.addKeyMapping(c,a.name,!!a.allowCollision)}unregister(a){if(!this.shortcuts.get(a))return console.warn(`Keyboard shortcut named "${a}" not found.`),!1;this.removeAllKeyMappings(a);
this.shortcuts.delete(a);return!0}addKeyMapping(a,b,c){a=`${a}`;var d=this.keyMap.get(a);if(d&&!c)throw Error(`Shortcut named "${b}" collides with shortcuts "${[...d]}"`);d&&c?this.keyMap.set(a,new Set([b,...d])):this.keyMap.set(a,new Set([b]))}removeKeyMapping(a,b,c){var d=this.keyMap.get(a);if(!d)return c||console.warn(`No keyboard shortcut named "${b}" registered with key code "${a}"`),!1;if(d.delete(b))return d.size===0&&this.keyMap.delete(a),!0;c||console.warn(`No keyboard shortcut named "${b}" registered with key code "${a}"`);
return!1}removeAllKeyMappings(a){for(let b of this.keyMap.keys())this.removeKeyMapping(b,a,!0)}setKeyMap(a){this.keyMap.clear();for(let b in a)this.keyMap.set(b,new Set(a[b]))}getKeyMap(){var a=Object.create(null);for(let [b,c]of this.keyMap)a[b]=[...c];return a}getRegistry(){var a=Object.create(null);for(let [b,c]of this.shortcuts)a[b]=c;return db(Object.create(null),a)}onKeyDown(a,b){var c=this.serializeKeyEvent(b);c=this.getShortcutNamesByKeyCode(c);if(!c)return!1;for(let d of c){c=this.shortcuts.get(d);
let e;if(!c||c.preconditionFn&&!c.preconditionFn(a,{focusedNode:(e=$.t().getFocusedNode())!=null?e:void 0}))continue;let f,g;if((f=c.callback)==null?0:f.call(c,a,b,c,{focusedNode:(g=$.t().getFocusedNode())!=null?g:void 0}))return!0}return!1}getShortcutNamesByKeyCode(a){return(a=this.keyMap.get(a))?[...a]:[]}getKeyCodesByShortcutName(a){var b=[];for(let [c,d]of this.keyMap)d.has(a)&&b.push(c);return b}serializeKeyEvent(a){var b="";for(let c in x.modifierKeys)a.getModifierState(c)&&(b!==""&&(b+="+"),
b+=c);b!==""&&a.keyCode?b+="+"+a.keyCode:a.keyCode&&(b=String(a.keyCode));return b}checkModifiers(a){for(let b of a)if(!(b in x.modifierKeys))throw Error(b+" is not a valid modifier key.");}createSerializedKey(a,b){var c="";if(b){this.checkModifiers(b);for(let d in x.modifierKeys)b.includes(x.modifierKeys[d])&&(c!==""&&(c+="+"),c+=d)}c!==""&&a?c+="+"+a:a&&(c=`${a}`);return c}};x.registry=new x;var kl=x||(x={}),ll=kl.modifierKeys||(kl.modifierKeys={});ll[ll.Shift=16]="Shift";ll[ll.Control=17]="Control";
ll[ll.Alt=18]="Alt";ll[ll.Meta=91]="Meta";var eb=new Set,ml={};ml.warn=fb;var gb=Object.create(null),lb,qb,nl=[],wb={defineBlocksWithJsonArrayInternal:function(a){$.Ab($.yb(a))}},ol={TEST_ONLY:wb};ol.createBlockDefinitionsFromJsonArray=$.yb;ol.defineBlocks=$.Ab;ol.defineBlocksWithJsonArray=xb;ol.draggingConnections=nl;ol.fireSelectedEvent=pb;ol.getAllWorkspaces=ib;ol.getBlockTypeCounts=ub;ol.getMainWorkspace=mb;ol.getParentContainer=rb;ol.getSelected=ob;ol.getWorkspaceById=hb;ol.globalShortcutHandler=Bb;ol.registerWorkspace=jb;ol.setMainWorkspace=nb;
ol.setParentContainer=sb;ol.setSelected=function(a){$.t().focusNode(a)};ol.svgResize=tb;ol.unregisterWorkpace=function(a){fb("Blockly.common.unregisterWorkpace","v13","v14","Blockly.common.unregisterWorkspace");kb(a)};ol.unregisterWorkspace=kb;var Cb=Object.create(null),pl={typeMap:Cb},Db=Object.create(null),y=class{constructor(a){this.name=a}toString(){return this.name}};y.CONNECTION_CHECKER=new y("connectionChecker");y.CONNECTION_PREVIEWER=new y("connectionPreviewer");y.EVENT=new y("event");y.FIELD=new y("field");y.INPUT=new y("input");y.RENDERER=new y("renderer");y.TOOLBOX=new y("toolbox");y.THEME=new y("theme");y.TOOLBOX_ITEM=new y("toolboxItem");y.FLYOUTS_VERTICAL_TOOLBOX=new y("flyoutsVerticalToolbox");
y.FLYOUTS_HORIZONTAL_TOOLBOX=new y("flyoutsHorizontalToolbox");y.FLYOUT_INFLATER=new y("flyoutInflater");y.METRICS_MANAGER=new y("metricsManager");y.BLOCK_DRAGGER=new y("blockDragger");y.SERIALIZER=new y("serializer");y.ICON=new y("icon");y.PASTER=new y("paster");y.VARIABLE_MODEL=new y("variableModel");y.VARIABLE_MAP=new y("variableMap");var ql={DEFAULT:"default",TEST_ONLY:pl};ql.Type=y;ql.getAllItems=Ib;ql.getClass=Hb;ql.getClassFromOptions=Jb;ql.getObject=function(a,b,c){return Fb(a,b,c)};
ql.hasItem=Gb;ql.register=A;ql.unregister=Eb;var Mb={genUid:()=>{var a=[];for(let b=0;b<20;b++)a[b]="!#$%()*+,-./:;=?@[]^_`{|}~ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".charAt(Math.random()*88);return a.join("")}},Kb=0,rl={TEST_ONLY:Mb};rl.genUid=Nb;rl.getNextUniqueId=Lb;var Qb,Ob;$.gd="";$.Qc=!0;$.Ub=0;Qb=[];Ob={FIRE_QUEUE:Qb,enqueueEvent:Sb,fireNow:Rb,fireInternal:function(a){if(Vb()){if(!Qb.length)try{requestAnimationFrame(()=>{setTimeout(Rb,0)})}catch(b){setTimeout(Rb,0)}Sb(a)}},setGroupInternal:function(a){$.gd=typeof a==="boolean"?a?Nb():"":a}};var sl;$.C=Object.create(null);sl={Msg:$.C,setLocale:Xb};var D=class{constructor(a,b){this.x=a;this.y=b}clone(){return new D(this.x,this.y)}scale(a){this.x*=a;this.y*=a;return this}translate(a,b){this.x+=a;this.y+=b;return this}static equals(a,b){return a===b?!0:a&&b?a.x===b.x&&a.y===b.y:!1}static distance(a,b){var c=a.x-b.x;a=a.y-b.y;return Math.sqrt(c*c+a*a)}static magnitude(a){return Math.sqrt(a.x*a.x+a.y*a.y)}static difference(a,b){return new D(a.x-b.x,a.y-b.y)}static sum(a,b){return new D(a.x+b.x,a.y+b.y)}};var cc=class{constructor(a,b,c,d){this.top=a;this.bottom=b;this.left=c;this.right=d}static from(a){return new cc(a.y,a.y+a.height,a.x,a.x+a.width)}clone(){return new cc(this.top,this.bottom,this.left,this.right)}getHeight(){return this.bottom-this.top}getWidth(){return this.right-this.left}getOrigin(){return new D(this.left,this.top)}contains(a,b){return a>=this.left&&a<=this.right&&b>=this.top&&b<=this.bottom}intersects(a){return this.left<=a.right&&this.right>=a.left&&this.bottom>=a.top&&this.top<=
a.bottom}static equals(a,b){return a===b?!0:a&&b?a.top===b.top&&a.bottom===b.bottom&&a.left===b.left&&a.right===b.right:!1}static createFromPoint(a,b,c){var d=a.x;a=a.y;return new cc(a,a+c,d,d+b)}};var ic=class{constructor(a,b){this.width=a;this.height=b}static equals(a,b){return a===b?!0:a&&b?a.width===b.width&&a.height===b.height:!1}static max(a,b){return new ic(Math.max(a.width,b.width),Math.max(a.height,b.height))}static min(a,b){return new ic(Math.min(a.width,b.width),Math.min(a.height,b.height))}};var Yb={getSizeInternal:function(a){if($b(a,"display")!=="none")return new ic(a.offsetWidth,a.offsetHeight);var b=a.style,c=b.display,d=b.visibility,e=b.position;b.visibility="hidden";b.position="absolute";b.display="inline";var f=a.offsetWidth;a=a.offsetHeight;b.display=c;b.position=e;b.visibility=d;return new ic(f,a)}},tl={TEST_ONLY:Yb};tl.getBorderBox=dc;tl.getComputedStyle=$b;tl.getContainerOffsetToScrollInto=fc;tl.getPageOffset=ac;tl.getSize=Zb;tl.getViewportPageOffset=bc;
tl.pageToContainerOffset=ec;tl.scrollIntoContainerView=hc;var jc=/translate\(\s*([-+\d.e]+)([ ,]\s*([-+\d.e]+)\s*)?/,kc=/transform:\s*translate(?:3d)?\(\s*([-+\d.e]+)\s*px([ ,]\s*([-+\d.e]+)\s*px)?/,ul={TEST_ONLY:{XY_REGEX:jc,XY_STYLE_REGEX:kc}};ul.getDocumentScroll=oc;ul.getInjectionDivXY=mc;ul.getRelativeXY=lc;ul.getViewportBBox=nc;ul.screenToWsCoordinates=pc;ul.wsToScreenCoordinates=qc;var Ic=class{constructor(a,b,c,d,e){this.workspace=a;this.horizontal=b;this.oldHostMetrics=null;this.ratio=1;this.origin=new D(0,0);this.startDragHandle=this.handlePosition=this.handleLength=this.scrollbarLength=this.startDragMouse=0;this.containerVisible=this.isHandleVisible=!0;this.position=new D(0,0);this.onMouseMoveWrapper_=this.onMouseUpWrapper_=null;this.pair=c||!1;this.margin=e!==void 0?e:Ic.DEFAULT_SCROLLBAR_MARGIN;a="blocklyScrollbar"+(this.horizontal?"Horizontal":"Vertical");d&&(a+=" "+
d);this.outerSvg=r(q.SVG,{"class":a});d=r(q.G,{},this.outerSvg);this.svgBackground=r(q.RECT,{"class":"blocklyScrollbarBackground"},d);a=Math.floor((Ic.scrollbarThickness-5)/2);this.svgHandle=r(q.RECT,{"class":"blocklyScrollbarHandle",rx:a,ry:a},d);this.workspace.getThemeManager().subscribe(this.svgHandle,"scrollbarColour","fill");this.workspace.getThemeManager().subscribe(this.svgHandle,"scrollbarOpacity","fill-opacity");Pa(this.outerSvg,this.workspace.getParentSvg());this.setInitialThickness();b?
(this.lengthAttribute_="width",this.positionAttribute_="x"):(this.lengthAttribute_="height",this.positionAttribute_="y");this.onMouseDownBarWrapper_=k(this.svgBackground,"pointerdown",this,this.onMouseDownBar);this.onMouseDownHandleWrapper_=k(this.svgHandle,"pointerdown",this,this.onMouseDownHandle)}setInitialThickness(){var a=Ic.scrollbarThickness;this.horizontal?(this.svgBackground.setAttribute("height",String(a)),this.outerSvg.setAttribute("height",String(a)),this.svgHandle.setAttribute("height",
String(a-5)),this.svgHandle.setAttribute("y","2.5")):(this.svgBackground.setAttribute("width",String(a)),this.outerSvg.setAttribute("width",String(a)),this.svgHandle.setAttribute("width",String(a-5)),this.svgHandle.setAttribute("x","2.5"))}dispose(){this.cleanUp();la(this.onMouseDownBarWrapper_);la(this.onMouseDownHandleWrapper_);Oa(this.outerSvg);this.workspace.getThemeManager().unsubscribe(this.svgHandle)}constrainHandleLength(a){return a=a<=0||isNaN(a)?0:Math.min(a,this.scrollbarLength)}setHandleLength(a){this.handleLength=
a;this.svgHandle.setAttribute(this.lengthAttribute_,String(this.handleLength))}constrainHandlePosition(a){return a=a<=0||isNaN(a)?0:Math.min(a,this.scrollbarLength-this.handleLength)}setHandlePosition(a){this.handlePosition=a;this.svgHandle.setAttribute(this.positionAttribute_,String(this.handlePosition))}setScrollbarLength(a){this.scrollbarLength=a;this.outerSvg.setAttribute(this.lengthAttribute_,String(this.scrollbarLength));this.svgBackground.setAttribute(this.lengthAttribute_,String(this.scrollbarLength))}setPosition(a,
b){this.position.x=a;this.position.y=b;Qa(this.outerSvg,"translate("+(this.position.x+this.origin.x)+"px,"+(this.position.y+this.origin.y)+"px)")}resize(a){if(!a&&(a=this.workspace.getMetrics(),!a))return;this.oldHostMetrics&&Ic.metricsAreEquivalent(a,this.oldHostMetrics)||(this.horizontal?this.resizeHorizontal(a):this.resizeVertical(a),this.oldHostMetrics=a,this.updateMetrics())}requiresViewResize(a){return this.oldHostMetrics?this.oldHostMetrics.viewWidth!==a.viewWidth||this.oldHostMetrics.viewHeight!==
a.viewHeight||this.oldHostMetrics.absoluteLeft!==a.absoluteLeft||this.oldHostMetrics.absoluteTop!==a.absoluteTop:!0}resizeHorizontal(a){this.requiresViewResize(a)?this.resizeViewHorizontal(a):this.resizeContentHorizontal(a)}resizeViewHorizontal(a){var b=a.viewWidth-this.margin*2;this.pair&&(b-=Ic.scrollbarThickness);this.setScrollbarLength(Math.max(0,b));b=a.absoluteLeft+this.margin;this.pair&&this.workspace.RTL&&(b+=Ic.scrollbarThickness);this.setPosition(b,a.absoluteTop+a.viewHeight-Ic.scrollbarThickness-
this.margin);this.resizeContentHorizontal(a)}resizeContentHorizontal(a){if(a.viewWidth>=a.scrollWidth)this.setHandleLength(this.scrollbarLength),this.setHandlePosition(0),this.pair||this.setVisible(!1);else{this.pair||this.setVisible(!0);var b=this.scrollbarLength*a.viewWidth/a.scrollWidth;b=this.constrainHandleLength(b);this.setHandleLength(b);b=a.scrollWidth-a.viewWidth;var c=this.scrollbarLength-this.handleLength;a=(a.viewLeft-a.scrollLeft)/b*c;a=this.constrainHandlePosition(a);this.setHandlePosition(a);
this.ratio=c/b}}resizeVertical(a){this.requiresViewResize(a)?this.resizeViewVertical(a):this.resizeContentVertical(a)}resizeViewVertical(a){var b=a.viewHeight-this.margin*2;this.pair&&(b-=Ic.scrollbarThickness);this.setScrollbarLength(Math.max(0,b));this.setPosition(this.workspace.RTL?a.absoluteLeft+this.margin:a.absoluteLeft+a.viewWidth-Ic.scrollbarThickness-this.margin,a.absoluteTop+this.margin);this.resizeContentVertical(a)}resizeContentVertical(a){if(a.viewHeight>=a.scrollHeight)this.setHandleLength(this.scrollbarLength),
this.setHandlePosition(0),this.pair||this.setVisible(!1);else{this.pair||this.setVisible(!0);var b=this.scrollbarLength*a.viewHeight/a.scrollHeight;b=this.constrainHandleLength(b);this.setHandleLength(b);b=a.scrollHeight-a.viewHeight;var c=this.scrollbarLength-this.handleLength;a=(a.viewTop-a.scrollTop)/b*c;a=this.constrainHandlePosition(a);this.setHandlePosition(a);this.ratio=c/b}}isVisible(){return this.isHandleVisible}setContainerVisible(a){var b=a!==this.containerVisible;this.containerVisible=
a;b&&this.updateDisplay_()}setVisible(a){if(this.pair)throw Error("Unable to toggle visibility of paired scrollbars.");this.setVisibleInternal(a)}setVisibleInternal(a){var b=a!==this.isVisible();this.isHandleVisible=a;b&&this.updateDisplay_()}updateDisplay_(){this.containerVisible&&this.isVisible()?this.outerSvg.setAttribute("display","block"):this.outerSvg.setAttribute("display","none")}onMouseDownBar(a){this.workspace.markFocused();ha=null;this.cleanUp();if(oa(a))a.stopPropagation();else{var b=
pa(a,this.workspace.getParentSvg(),this.workspace.getInverseScreenCTM());b=this.horizontal?b.x:b.y;var c=mc(this.svgHandle);c=this.horizontal?c.x:c.y;var d=this.handlePosition,e=this.handleLength*.95;b<=c?d-=e:b>=c+this.handleLength&&(d+=e);this.setHandlePosition(this.constrainHandlePosition(d));this.updateMetrics();a.stopPropagation();a.preventDefault()}}onMouseDownHandle(a){this.workspace.markFocused();this.cleanUp();oa(a)?a.stopPropagation():(this.startDragHandle=this.handlePosition,this.startDragMouse=
this.horizontal?a.clientX:a.clientY,this.onMouseUpWrapper_=k(document,"pointerup",this,this.onMouseUpHandle),this.onMouseMoveWrapper_=k(document,"pointermove",this,this.onMouseMoveHandle),a.stopPropagation(),a.preventDefault())}onMouseMoveHandle(a){this.setHandlePosition(this.constrainHandlePosition(this.startDragHandle+((this.horizontal?a.clientX:a.clientY)-this.startDragMouse)));this.updateMetrics()}onMouseUpHandle(){ha=null;this.cleanUp()}cleanUp(){this.workspace.hideChaff(!0);this.onMouseUpWrapper_&&
(la(this.onMouseUpWrapper_),this.onMouseUpWrapper_=null);this.onMouseMoveWrapper_&&(la(this.onMouseMoveWrapper_),this.onMouseMoveWrapper_=null)}getRatio_(){var a=this.handlePosition/(this.scrollbarLength-this.handleLength);isNaN(a)&&(a=0);return a}updateMetrics(){var a=this.getRatio_();this.horizontal?this.workspace.setMetrics({x:a}):this.workspace.setMetrics({y:a})}set(a,b){this.setHandlePosition(this.constrainHandlePosition(a*this.ratio));(b||b===void 0)&&this.updateMetrics()}setOrigin(a,b){this.origin=
new D(a,b)}static metricsAreEquivalent(a,b){return a.viewWidth===b.viewWidth&&a.viewHeight===b.viewHeight&&a.viewLeft===b.viewLeft&&a.viewTop===b.viewTop&&a.absoluteTop===b.absoluteTop&&a.absoluteLeft===b.absoluteLeft&&a.scrollWidth===b.scrollWidth&&a.scrollHeight===b.scrollHeight&&a.scrollLeft===b.scrollLeft&&a.scrollTop===b.scrollTop}};Ic.scrollbarThickness=Dk?25:15;Ic.DEFAULT_SCROLLBAR_MARGIN=.5;var uc={parseFromString:function(){throw Error("DOMParser was not found in the global scope and was not properly injected using injectDependencies");}},xc={serializeToString:function(){throw Error("XMLSerializer was not foundin the global scope and was not properly injected using injectDependencies");}},{document:rc,DOMParser:vl,XMLSerializer:wl}=globalThis;vl&&(uc=new vl);wl&&(xc=new wl);var zc=/[\x00-\x09\x0B\x0C\x0E-\x1F]/g,xl={NAME_SPACE:"https://developers.google.com/blockly/xml"};
xl.createElement=$.sc;xl.createTextNode=$.tc;xl.domToText=yc;xl.injectDependencies=function(a){({document:rc=rc,DOMParser:vl=vl,XMLSerializer:wl=wl}=a);uc=new vl;xc=new wl};xl.textToDom=$.vc;var E,yl=E||(E={});yl[yl.TOP=0]="TOP";yl[yl.BOTTOM=1]="BOTTOM";yl[yl.LEFT=2]="LEFT";yl[yl.RIGHT=3]="RIGHT";var zl={};zl.Position=E;zl.convertFlyoutDefToJsonArray=Ec;zl.convertToolboxDefToJson=Dc;zl.hasCategories=Fc;zl.isCategoryCollapsible=Gc;zl.parseToolboxTree=Ac;var Jc,Al=Jc||(Jc={});Al[Al.TOP=0]="TOP";Al[Al.BOTTOM=1]="BOTTOM";var Hc,Bl=Hc||(Hc={});Bl[Bl.LEFT=0]="LEFT";Bl[Bl.RIGHT=1]="RIGHT";var Mc,Cl=Mc||(Mc={});Cl[Cl.UP=0]="UP";Cl[Cl.DOWN=1]="DOWN";var Dl={};Dl.bumpDirection=Mc;Dl.bumpPositionRect=Nc;Dl.getCornerOppositeToolbox=Lc;Dl.getStartPositionRect=Kc;Dl.horizontalPosition=Hc;Dl.verticalPosition=Jc;var El={width:96,height:124,url:"sprites.svg"};var Fl=class{constructor(a,b){this.workspace=a;this.group=b;this.pointerDownHandler=k(b,"pointerdown",null,this.performAction.bind(this));this.keyDownHandler=ka(b,"keydown",this,this.onKeyDown);ya(b,Ka.BUTTON);this.id=Lb();this.group.id=this.id}zoom(a,b){this.workspace.markFocused();this.workspace.zoomCenter(a);this.fireZoomEvent();ha=null;b.stopPropagation();b.preventDefault()}fireZoomEvent(){var a=new (u(v.CLICK))(null,this.workspace.id,"zoom_controls");w(a)}getGroup(){return this.group}onKeyDown(a){if(a.key===
"Enter"||a.key===" ")a.preventDefault(),this.performAction(a)}dispose(){la(this.pointerDownHandler);la(this.keyDownHandler)}},Gl=class extends Fl{constructor(a,b){var c=String(Math.random()).substring(2);b=r(q.G,{"class":"blocklyZoom blocklyZoomIn",tabindex:"0"},b);l(b,p.LABEL,$.C.ZOOM_IN);r(q.RECT,{width:40,height:40,x:-4,y:-4,rx:2,ry:2,fill:"none","class":"blocklyFocusRing"},b);var d=r(q.CLIPPATH,{id:"blocklyZoominClipPath"+c},b);r(q.RECT,{width:32,height:32},d);r(q.IMAGE,{width:El.width,height:El.height,
x:-32,y:-92,"clip-path":"url(#blocklyZoominClipPath"+c+")"},b).setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a.options.pathToMedia+El.url);super(a,b)}performAction(a){this.zoom(1,a)}},Hl=class extends Fl{constructor(a,b){var c=String(Math.random()).substring(2);b=r(q.G,{"class":"blocklyZoom blocklyZoomOut",tabindex:"0"},b);l(b,p.LABEL,$.C.ZOOM_OUT);r(q.RECT,{width:40,height:40,x:-4,y:-4,rx:2,ry:2,fill:"none","class":"blocklyFocusRing"},b);var d=r(q.CLIPPATH,{id:"blocklyZoomoutClipPath"+
c},b);r(q.RECT,{width:32,height:32},d);r(q.IMAGE,{width:El.width,height:El.height,x:-64,y:-92,"clip-path":"url(#blocklyZoomoutClipPath"+c+")"},b).setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a.options.pathToMedia+El.url);super(a,b)}performAction(a){this.zoom(-1,a)}},Il=class extends Fl{constructor(a,b){var c=String(Math.random()).substring(2);b=r(q.G,{"class":"blocklyZoom blocklyZoomReset",tabindex:"0"},b);l(b,p.LABEL,$.C.RESET_ZOOM);r(q.RECT,{width:40,height:40,x:-4,y:-4,rx:2,ry:2,
fill:"none","class":"blocklyFocusRing"},b);var d=r(q.CLIPPATH,{id:"blocklyZoomresetClipPath"+c},b);r(q.RECT,{width:32,height:32},d);r(q.IMAGE,{width:El.width,height:El.height,y:-92,"clip-path":"url(#blocklyZoomresetClipPath"+c+")"},b).setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a.options.pathToMedia+El.url);super(a,b)}performAction(a){this.workspace.markFocused();var b=Math.log(this.workspace.options.zoomOptions.startScale/this.workspace.scale)/Math.log(this.workspace.options.zoomOptions.scaleSpeed);
this.workspace.beginCanvasTransition();this.workspace.zoomCenter(b);this.workspace.scrollCenter();setTimeout(this.workspace.endCanvasTransition.bind(this.workspace),500);this.fireZoomEvent();ha=null;a.stopPropagation();a.preventDefault()}},Jl=class{constructor(a){this.workspace=a;this.id="zoomControls";this.zoomResetControl=this.zoomOutControl=this.zoomInControl=null;this.HEIGHT=this.WIDTH=32;this.SMALL_SPACING=2;this.LARGE_SPACING=11;this.MARGIN_HORIZONTAL=this.MARGIN_VERTICAL=20;this.svgGroup=null;
this.top=this.left=0;this.initialized=!1}createDom(){this.svgGroup=r(q.G,{});this.zoomOutControl=new Hl(this.workspace,this.svgGroup);this.zoomInControl=new Gl(this.workspace,this.svgGroup);this.workspace.isMovable()&&(this.zoomResetControl=new Il(this.workspace,this.svgGroup));return this.svgGroup}init(){this.workspace.getComponentManager().addComponent({component:this,weight:Wk.ComponentWeight.ZOOM_CONTROLS_WEIGHT,capabilities:[Wk.Capability.POSITIONABLE]});this.initialized=!0}dispose(){this.workspace.getComponentManager().removeComponent("zoomControls");
this.svgGroup&&Oa(this.svgGroup);var a;(a=this.zoomInControl)==null||a.dispose();var b;(b=this.zoomOutControl)==null||b.dispose();var c;(c=this.zoomResetControl)==null||c.dispose()}getBoundingRectangle(){var a=this.SMALL_SPACING+2*this.HEIGHT;this.zoomResetControl&&(a+=this.LARGE_SPACING+this.HEIGHT);return new cc(this.top,this.top+a,this.left,this.left+this.WIDTH)}position(a,b){if(this.initialized){var c=Lc(this.workspace,a),d=this.SMALL_SPACING+2*this.HEIGHT;this.zoomResetControl&&(d+=this.LARGE_SPACING+
this.HEIGHT);a=Kc(c,new ic(this.WIDTH,d),this.MARGIN_HORIZONTAL,this.MARGIN_VERTICAL,a,this.workspace);c=c.vertical;b=Nc(a,this.MARGIN_VERTICAL,c===Jc.TOP?Mc.DOWN:Mc.UP,b);if(c===Jc.TOP){var e=this.SMALL_SPACING+this.HEIGHT,f;(f=this.zoomInControl)==null||f.getGroup().setAttribute("transform","translate(0, "+e+")");this.zoomResetControl&&(e=e+this.LARGE_SPACING+this.HEIGHT,this.zoomResetControl.getGroup().setAttribute("transform","translate(0, "+e+")"))}else{f=this.zoomResetControl?this.LARGE_SPACING+
this.HEIGHT:0;let h;(h=this.zoomInControl)==null||h.getGroup().setAttribute("transform","translate(0, "+f+")");f=f+this.SMALL_SPACING+this.HEIGHT;(e=this.zoomOutControl)==null||e.getGroup().setAttribute("transform","translate(0, "+f+")")}this.top=b.top;this.left=b.left;var g;(g=this.svgGroup)==null||g.setAttribute("transform","translate("+this.left+","+this.top+")")}}};ta("\n.blocklyZoom>image, .blocklyZoom>svg>image {\n  opacity: .4;\n}\n\n.blocklyZoom>image:hover, .blocklyZoom>svg>image:hover, .blocklyZoom:focus>image {\n  opacity: .8;\n}\n\n.blocklyZoom>image:active, .blocklyZoom>svg>image:active {\n  opacity: 1;\n}\n");var Kl={};Kl.register=Oc;Kl.unregister=function(a){Eb(y.SERIALIZER,a)};var Ll=class{constructor(){this.priority=25}save(a){var b=[];for(let c of a.getTopComments())(a=Pc(c,{addCoordinates:!0,saveIds:!0}))&&b.push(a);return b.length?b:null}load(a,b){for(let c of a)Rc(c,b,{recordUndo:$.Qc})}clear(a){for(let b of a.getTopComments())b.dispose()}};Oc("workspaceComments",new Ll);var Ml={};Ml.WorkspaceCommentSerializer=Ll;Ml.append=Rc;Ml.save=Pc;var Nl={};Nl.register=Sc;Nl.unregister=function(a){Eb(y.PASTER,a)};var Ol=class{paste(a,b,c){a=a.commentState;c&&(a.x=c.x,a.y=c.y);$.Ub++;try{var d=Rc(a,b);Uc(d)}finally{$.Ub--}if(!d)return null;Vb()&&w(new (u(v.COMMENT_CREATE))(d));$.t().focusNode(d);return d}};Ol.TYPE="workspace-comment";Sc(Ol.TYPE,new Ol);$.Og={dragRadius:5,flyoutDragRadius:10,snapRadius:28,connectingSnapRadius:28,currentConnectionPreference:8,bumpDelay:250};var Kg=class{constructor(a,b,c){this.content=a;this.opt_value=b;this.ariaLabel=c;this.enabled=!0;this.element=null;this.rightToLeft=!1;this.roleName=null;this.highlight=this.checked=this.checkable=!1;this.actionHandler=null;this.id=Lb()}createDom(){var a=document.createElement("div");a.id=this.getId();this.element=a;a.className="blocklyMenuItem "+(this.enabled?"":"blocklyMenuItemDisabled ")+(this.checked?"blocklyMenuItemSelected ":"")+(this.highlight?"blocklyMenuItemHighlight ":"")+(this.rightToLeft?
"blocklyMenuItemRtl ":"");var b=document.createElement("div");l(a,p.LABEL,this.getAriaLabel());ya(b,Ka.NONE);b.className="blocklyMenuItemContent";var c=this.content;typeof this.content==="string"&&(c=document.createTextNode(this.content));b.appendChild(c);a.appendChild(b);this.checkable&&this.toggleHasCheckbox(!0);this.roleName&&ya(a,this.roleName);l(a,p.SELECTED,this.checkable&&this.checked||!1);l(a,p.DISABLED,!this.enabled);return a}getAriaLabel(){return this.ariaLabel||(typeof this.content==="string"?
this.content:this.content.textContent)}dispose(){this.element=null}getElement(){return this.element}getId(){return this.id}getValue(){var a;return(a=this.opt_value)!=null?a:null}setRightToLeft(a){this.rightToLeft=a;var b;(b=this.getElement())==null||b.classList.toggle("blocklyMenuItemRtl",this.rightToLeft)}setRole(a){this.roleName=a}setCheckable(a){(this.checkable=a)||this.setChecked(!1);this.toggleHasCheckbox(a)}setChecked(a){if(!a||this.checkable)if(this.checked=a,a=this.getElement())a.classList.toggle("blocklyMenuItemSelected",
this.checked),l(a,p.SELECTED,this.checked)}setHighlighted(a){this.highlight=a;if(this.isEnabled()){let b;(b=this.getElement())==null||b.classList.toggle("blocklyMenuItemHighlight",this.highlight)}}isEnabled(){return this.enabled}setEnabled(a){this.enabled=a;if(a=this.getElement())a.classList.toggle("blocklyMenuItemDisabled",!this.enabled),l(a,p.DISABLED,!this.enabled)}performAction(a){this.isEnabled()&&this.actionHandler&&this.actionHandler(this,a)}onAction(a,b){this.actionHandler=a.bind(b)}toggleHasCheckbox(a){if(a){let d;
if((d=this.getElement())==null||!d.querySelector(".blocklyMenuItemContent .blocklyMenuItemCheckbox")){a=document.createElement("div");l(a,p.HIDDEN,!0);a.className="blocklyMenuItemCheckbox ";var b,c;(b=this.getElement())==null||(c=b.querySelector(".blocklyMenuItemContent"))==null||c.prepend(a)}}else{let d,e;(d=this.getElement())==null||(e=d.querySelector(".blocklyMenuItemContent .blocklyMenuItemCheckbox"))==null||e.remove()}}};var Ig=class{constructor(){this.menuItems=[];this.roleName=this.element=this.onKeyDownHandler=this.pointerLeaveHandler=this.pointerEnterHandler=this.clickHandler=this.pointerMoveHandler=this.highlightedItem=this.openingCoords=null;this.id=Lb()}addChild(a){this.menuItems.push(a)}render(a){var b=document.createElement("div");b.className="blocklyMenu";b.tabIndex=0;b.id=this.getId();this.roleName&&ya(b,this.roleName);this.element=b;for(let c=0,d;d=this.menuItems[c];c++)b.appendChild(d.createDom());this.pointerMoveHandler=
k(b,"pointermove",this,this.handlePointerMove,!0);this.clickHandler=k(b,"pointerup",this,this.handleClick,!0);this.pointerEnterHandler=k(b,"pointerenter",this,this.handlePointerEnter,!0);this.pointerLeaveHandler=k(b,"pointerleave",this,this.handlePointerLeave,!0);this.onKeyDownHandler=k(b,"keydown",this,this.handleKeyEvent);a.appendChild(b);return b}getElement(){return this.element}focus(){var a=this.getElement();a&&a.focus({preventScroll:!0})}blur(){var a=this.getElement();a&&a.blur()}setRole(a){this.roleName=
a}dispose(){this.pointerMoveHandler&&(la(this.pointerMoveHandler),this.pointerMoveHandler=null);this.clickHandler&&(la(this.clickHandler),this.clickHandler=null);this.pointerEnterHandler&&(la(this.pointerEnterHandler),this.pointerEnterHandler=null);this.pointerLeaveHandler&&(la(this.pointerLeaveHandler),this.pointerLeaveHandler=null);this.onKeyDownHandler&&(la(this.onKeyDownHandler),this.onKeyDownHandler=null);for(let a=0,b;b=this.menuItems[a];a++)b.dispose();this.element=null}getMenuItem(a){for(var b=
this.getElement();a&&a!==b;){if(a.classList.contains("blocklyMenuItem")){let c=this.getMenuItems();for(let d=0,e;e=c[d];d++)if(e.getElement()===a)return e}a=a.parentElement}return null}setHighlighted(a){var b=this.highlightedItem;b&&(b.setHighlighted(!1),this.highlightedItem=null);if(a){a.setHighlighted(!0);this.highlightedItem=a;b=this.getElement();let c=a.getElement();b&&c&&(hc(c,b),l(b,p.ACTIVEDESCENDANT,a.getId()))}}highlightNext(){var a=this.highlightedItem?this.getMenuItems().indexOf(this.highlightedItem):
-1;this.highlightHelper(a,1)}highlightPrevious(){var a=this.highlightedItem?this.getMenuItems().indexOf(this.highlightedItem):-1;this.highlightHelper(a<0?this.menuItems.length:a,-1)}highlightFirst(){this.highlightHelper(-1,1)}highlightLast(){this.highlightHelper(this.menuItems.length,-1)}highlightHelper(a,b){a+=b;for(var c,d=this.getMenuItems();c=d[a];){if(c.isEnabled()){this.setHighlighted(c);break}a+=b}}handlePointerMove(a){Math.max(Math.abs(a.movementX),Math.abs(a.movementY))!==0&&(a=this.getMenuItem(a.target))&&
(a.isEnabled()?this.highlightedItem!==a&&this.setHighlighted(a):this.setHighlighted(null))}handleClick(a){var b=this.openingCoords;this.openingCoords=null;if(b&&typeof a.clientX==="number"){let c=new D(a.clientX,a.clientY);if(D.distance(b,c)<1)return}(b=this.getMenuItem(a.target))&&b.performAction(a)}handlePointerEnter(){this.focus()}handlePointerLeave(){this.getElement()&&this.setHighlighted(null)}handleKeyEvent(a){if(this.menuItems.length&&!(a.shiftKey||a.ctrlKey||a.metaKey||a.altKey)){var b=this.highlightedItem;
switch(a.key){case "Enter":case " ":b&&b.performAction(a);break;case "ArrowUp":this.highlightPrevious();break;case "ArrowDown":this.highlightNext();break;case "PageUp":case "Home":this.highlightFirst();break;case "PageDown":case "End":this.highlightLast();break;default:return}a.preventDefault();a.stopPropagation()}}getSize(){var a=this.getElement(),b=Zb(a);b.height=a.scrollHeight;return b}getMenuItems(){return this.menuItems.filter(a=>a instanceof Kg)}getId(){return this.id}};var Jg=class{constructor(){this.element=null}createDom(){this.element=document.createElement("hr");this.element.className="blocklyMenuSeparator";ya(this.element,Ka.SEPARATOR);return this.element}dispose(){var a;(a=this.element)==null||a.remove();this.element=null}};var Pl;Pl=$.je||($.je={});Pl[Pl.VALUE=1]="VALUE";Pl[Pl.STATEMENT=3]="STATEMENT";Pl[Pl.DUMMY=5]="DUMMY";Pl[Pl.CUSTOM=6]="CUSTOM";Pl[Pl.END_ROW=7]="END_ROW";var hd=new Set,ed=new WeakSet,fd=new WeakMap,Zc=null,$c=null,ad=0,Ql={};Ql.finishQueuedRenders=cd;Ql.queueRender=bd;Ql.triggerQueuedRenders=dd;var mi=class{static show(a,b){if(b.oncePerSession&&b.id){if(this.shownIds.has(b.id))return;this.shownIds.add(b.id)}this.hide(a);var c=this.createDom(a,b);requestAnimationFrame(()=>{c.style.bottom="2rem"})}static createDom(a,b){var {message:c,duration:d=5,assertiveness:e=Ca.POLITE}=b,f=document.createElement("div");a.getInjectionDiv().appendChild(f);f.dataset.toastId=b.id;f.className="blocklyToast";b=f.appendChild(document.createElement("div"));b.className="blocklyToastMessage";b.innerText=c;b=f.appendChild(document.createElement("button"));
b.className="blocklyToastCloseButton";l(b,p.LABEL,$.C.CLOSE);var g=r(q.SVG,{width:24,height:24,viewBox:"0 0 24 24",fill:"none"},b);l(g,p.HIDDEN,!0);r(q.RECT,{x:19.7782,y:2.80762,width:2,height:24,transform:"rotate(45, 19.7782, 2.80762)",fill:"black"},g);r(q.RECT,{x:2.80762,y:4.22183,width:2,height:24,transform:"rotate(-45, 2.80762, 4.22183)",fill:"black"},g);b.addEventListener("click",()=>{var m=$.t(),z=m.getPreviouslyFocusedNode();f.remove();(z==null?0:z.canBeFocused())?m.focusNode(z):m.focusTree(a)});
var h;b=()=>{h=setTimeout(()=>f.remove(),d*1E3)};g=()=>clearTimeout(h);f.addEventListener("focusin",g);f.addEventListener("focusout",b);f.addEventListener("mouseenter",g);f.addEventListener("mousemove",g);f.addEventListener("mouseleave",b);b();Ja(c,{assertiveness:e,role:Ka.STATUS});return f}static hide(a,b){a=a.getInjectionDiv().querySelector(".blocklyToast");a instanceof HTMLElement&&(!b||b===a.dataset.toastId)&&a.remove()}};mi.shownIds=new Set;ta("\n.blocklyToast {\n  font-size: 1.2rem;\n  position: absolute;\n  bottom: -10rem;\n  right: 2rem;\n  padding: 1rem;\n  color: black;\n  background-color: white;\n  border: 2px solid black;\n  border-radius: 0.4rem;\n  z-index: 999;\n  display: flex;\n  align-items: center;\n  gap: 0.8rem;\n  line-height: 1.5;\n  transition: bottom 0.3s ease-out;\n}\n\n.blocklyToast .blocklyToastMessage {\n  max-width: 18rem;\n}\n\n.blocklyToast .blocklyToastCloseButton {\n  margin: 0;\n  padding: 0.2rem;\n  background-color: transparent;\n  color: black;\n  border: none;\n  cursor: pointer;\n}\n");var md,Rl=md||(md={});Rl[Rl.ALERT=1]="ALERT";Rl[Rl.CONFIRM=2]="CONFIRM";Rl[Rl.PROMPT=3]="PROMPT";var wd=0,qd=nd,sd=od,ud=pd,Sl=mi.show.bind(mi),Tl=Sl,Ul={};Ul.alert=rd;Ul.confirm=td;Ul.prompt=vd;Ul.setAlert=function(a=nd){qd=a};Ul.setConfirm=function(a=od){sd=a};Ul.setPrompt=function(a=pd){ud=a};Ul.setToast=function(a=Sl){Tl=a};Ul.toast=function(a,b){Tl(a,b)};var Vl=class{constructor(){this.workspaceId=void 0;this.isUiEvent=!1;this.type="";this.group=$.gd;this.recordUndo=$.Qc}toJson(){return{type:this.type,group:this.group}}static fromJson(a,b,c){c.isBlank=!1;c.group=a.group||"";c.workspaceId=b.id;return c}isNull(){return!1}run(){}getEventWorkspace_(){var a;this.workspaceId&&(a=hb(this.workspaceId));if(!a)throw Error("Workspace is null. Event must have been generated from real Blockly events.");return a}};var Wl=class extends Vl{constructor(a){super();this.isBlank=!0;this.isBlank=!a;a&&(this.blockId=a.id,this.workspaceId=a.workspace.id)}toJson(){var a=super.toJson();if(!this.blockId)throw Error("The block ID is undefined. Either pass a block to the constructor, or call fromJson");a.blockId=this.blockId;return a}static fromJson(a,b,c){b=Vl.fromJson(a,b,c!=null?c:new Wl);b.blockId=a.blockId;return b}};var Zg=class{constructor(a){this.name=a}toString(){return this.name}equals(a){return this.name===a.toString()}};Zg.MUTATOR=new Zg("mutator");Zg.WARNING=new Zg("warning");Zg.COMMENT=new Zg("comment");var Xl=class extends Wl{constructor(a,b,c,d,e){super(a);this.type=v.BLOCK_CHANGE;a&&(this.element=b,this.name=c||void 0,this.oldValue=d,this.newValue=e)}toJson(){var a=super.toJson();if(!this.element)throw Error("The changed element is undefined. Either pass an element to the constructor, or call fromJson");a.element=this.element;a.name=this.name;a.oldValue=this.oldValue;a.newValue=this.newValue;this.disabledReason&&(a.disabledReason=this.disabledReason);return a}static fromJson(a,b,c){b=Wl.fromJson(a,
b,c!=null?c:new Xl);b.element=a.element;b.name=a.name;b.oldValue=a.oldValue;b.newValue=a.newValue;a.disabledReason!==void 0&&(b.disabledReason=a.disabledReason);return b}setDisabledReason(a){if(this.element!=="disabled")throw Error('Cannot set the disabled reason for a BlockChange event if the element is not "disabled".');this.disabledReason=a}isNull(){return this.oldValue===this.newValue}run(a){var b=this.getEventWorkspace_();if(!this.blockId)throw Error("The block ID is undefined. Either pass a block to the constructor, or call fromJson");
b=b.getBlockById(this.blockId);if(!b)throw Error("The associated block is undefined. Either pass a block to the constructor, or call fromJson");var c=b.getIcon(Zg.MUTATOR);c&&xd(c)&&c.bubbleIsVisible()&&c.setBubbleVisible(!1);a=a?this.newValue:this.oldValue;switch(this.element){case "field":(b=b.getField(this.name))?b.setValue(a):console.warn("Can't set non-existent field: "+this.name);break;case "comment":b.setCommentText(a!=null?a:null);break;case "collapsed":b.setCollapsed(!!a);break;case "disabled":var d;
b.setDisabledReason(!!a,(d=this.disabledReason)!=null?d:"MANUALLY_DISABLED");break;case "inline":b.setInputsInline(!!a);break;case "mutation":d=Xl.getExtraBlockState_(b);b.loadExtraState?b.loadExtraState(JSON.parse(a||"{}")):b.domToMutation&&b.domToMutation($.vc(a||"<mutation/>"));w(new Xl(b,"mutation",null,d,a));break;default:console.warn("Unknown change type: "+this.element)}}static getExtraBlockState_(a){return a.saveExtraState?(a=a.saveExtraState(!0))?JSON.stringify(a):"":a.mutationToDom?(a=a.mutationToDom())?
ae(a):"":""}};A(y.EVENT,v.BLOCK_CHANGE,Xl);var Yl=class extends Wl{constructor(a){super(a);this.type=v.BLOCK_CREATE;a&&(a.isShadow()&&(this.recordUndo=!1),this.ids=Wb(a),this.json=ce(a,{addCoordinates:!0}))}toJson(){var a=super.toJson();if(!this.ids)throw Error("The block IDs are undefined. Either pass a block to the constructor, or call fromJson");if(!this.json)throw Error("The block JSON is undefined. Either pass a block to the constructor, or call fromJson");a.ids=this.ids;a.json=this.json;this.recordUndo||(a.recordUndo=this.recordUndo);
return a}static fromJson(a,b,c){b=Wl.fromJson(a,b,c!=null?c:new Yl);b.ids=a.ids;b.json=a.json;a.recordUndo!==void 0&&(b.recordUndo=a.recordUndo);return b}run(a){var b=this.getEventWorkspace_();if(!this.json)throw Error("The block JSON is undefined. Either pass a block to the constructor, or call fromJson");if(!this.ids)throw Error("The block IDs are undefined. Either pass a block to the constructor, or call fromJson");if(!yd(b,this.ids))if(a)ee(this.json,b);else for(a=0;a<this.ids.length;a++){let c=
this.ids[a],d=b.getBlockById(c);d?d.dispose(!1):c===this.blockId&&console.warn("Can't uncreate non-existent block: "+c)}}};A(y.EVENT,v.BLOCK_CREATE,Yl);var Zl=class extends Wl{constructor(a){super(a);this.type=v.BLOCK_DELETE;if(a){if(a.getParent())throw Error("Connected blocks cannot be deleted.");a.isShadow()&&(this.recordUndo=!1);this.ids=Wb(a);this.wasShadow=a.isShadow();this.oldJson=ce(a,{addCoordinates:!0})}}toJson(){var a=super.toJson();if(!this.ids)throw Error("The block IDs are undefined. Either pass a block to the constructor, or call fromJson");if(this.wasShadow===void 0)throw Error("Whether the block was a shadow is undefined. Either pass a block to the constructor, or call fromJson");
if(!this.oldJson)throw Error("The old block JSON is undefined. Either pass a block to the constructor, or call fromJson");a.ids=this.ids;a.wasShadow=this.wasShadow;a.oldJson=this.oldJson;this.recordUndo||(a.recordUndo=this.recordUndo);return a}static fromJson(a,b,c){b=Wl.fromJson(a,b,c!=null?c:new Zl);b.ids=a.ids;b.wasShadow=a.wasShadow;b.oldJson=a.oldJson;a.recordUndo!==void 0&&(b.recordUndo=a.recordUndo);return b}run(a){var b=this.getEventWorkspace_();if(!this.ids)throw Error("The block IDs are undefined. Either pass a block to the constructor, or call fromJson");
if(!this.oldJson)throw Error("The old block JSON is undefined. Either pass a block to the constructor, or call fromJson");if(a)for(a=0;a<this.ids.length;a++){let c=this.ids[a],d=b.getBlockById(c);d?d.dispose(!1):c===this.blockId&&console.warn("Can't delete non-existent block: "+c)}else ee(this.oldJson,b)}};A(y.EVENT,v.BLOCK_DELETE,Zl);var $l=class extends Vl{constructor(a){super();this.isBlank=!0;this.recordUndo=!1;this.isUiEvent=!0;this.isBlank=typeof a==="undefined";this.workspaceId=a?a:""}};var am=class extends $l{constructor(a,b,c){super(a?a.workspace.id:void 0);this.type=v.BLOCK_DRAG;a&&(this.blockId=a.id,this.isStart=b,this.blocks=c)}toJson(){var a=super.toJson();if(this.isStart===void 0)throw Error("Whether this event is the start of a drag is undefined. Either pass the value to the constructor, or call fromJson");if(this.blockId===void 0)throw Error("The block ID is undefined. Either pass a block to the constructor, or call fromJson");a.isStart=this.isStart;a.blockId=this.blockId;
a.blocks=this.blocks;return a}static fromJson(a,b,c){b=$l.fromJson(a,b,c!=null?c:new am);b.isStart=a.isStart;b.blockId=a.blockId;b.blocks=a.blocks;return b}};A(y.EVENT,v.BLOCK_DRAG,am);var bm=class extends Wl{constructor(a,b,c,d){super(a);this.type=v.BLOCK_FIELD_INTERMEDIATE_CHANGE;this.recordUndo=!1;a&&(this.name=b,this.oldValue=c,this.newValue=d)}toJson(){var a=super.toJson();if(!this.name)throw Error("The changed field name is undefined. Either pass a name to the constructor, or call fromJson.");a.name=this.name;a.oldValue=this.oldValue;a.newValue=this.newValue;return a}static fromJson(a,b,c){b=Wl.fromJson(a,b,c!=null?c:new bm);b.name=a.name;b.oldValue=a.oldValue;b.newValue=
a.newValue;return b}isNull(){return this.oldValue===this.newValue}run(a){var b=this.getEventWorkspace_();if(!this.blockId)throw Error("The block ID is undefined. Either pass a block to the constructor, or call fromJson");b=b.getBlockById(this.blockId);if(!b)throw Error("The associated block is undefined. Either pass a block to the constructor, or call fromJson");a=a?this.newValue:this.oldValue;(b=b.getField(this.name))?b.setValue(a):console.warn("Can't set non-existent field: "+this.name)}};
A(y.EVENT,v.BLOCK_FIELD_INTERMEDIATE_CHANGE,bm);var G,cm=G||(G={});cm[cm.INPUT_VALUE=1]="INPUT_VALUE";cm[cm.OUTPUT_VALUE=2]="OUTPUT_VALUE";cm[cm.NEXT_STATEMENT=3]="NEXT_STATEMENT";cm[cm.PREVIOUS_STATEMENT=4]="PREVIOUS_STATEMENT";var dm=class extends Wl{constructor(a){super(a);this.type=v.BLOCK_MOVE;a&&(a.isShadow()&&(this.recordUndo=!1),a=this.currentLocation(),this.oldParentId=a.parentId,this.oldInputName=a.inputName,this.oldCoordinate=a.coordinate)}toJson(){var a=super.toJson();a.oldParentId=this.oldParentId;a.oldInputName=this.oldInputName;this.oldCoordinate&&(a.oldCoordinate=`${Math.round(this.oldCoordinate.x)}, ${Math.round(this.oldCoordinate.y)}`);a.newParentId=this.newParentId;a.newInputName=this.newInputName;this.newCoordinate&&
(a.newCoordinate=`${Math.round(this.newCoordinate.x)}, ${Math.round(this.newCoordinate.y)}`);this.reason&&(a.reason=this.reason);this.recordUndo||(a.recordUndo=this.recordUndo);return a}static fromJson(a,b,c){b=Wl.fromJson(a,b,c!=null?c:new dm);b.oldParentId=a.oldParentId;b.oldInputName=a.oldInputName;a.oldCoordinate&&(c=a.oldCoordinate.split(","),b.oldCoordinate=new D(Number(c[0]),Number(c[1])));b.newParentId=a.newParentId;b.newInputName=a.newInputName;a.newCoordinate&&(c=a.newCoordinate.split(","),
b.newCoordinate=new D(Number(c[0]),Number(c[1])));a.reason!==void 0&&(b.reason=a.reason);a.recordUndo!==void 0&&(b.recordUndo=a.recordUndo);return b}recordNew(){var a=this.currentLocation();this.newParentId=a.parentId;this.newInputName=a.inputName;this.newCoordinate=a.coordinate}setReason(a){this.reason=a}currentLocation(){var a=this.getEventWorkspace_();if(!this.blockId)throw Error("The block ID is undefined. Either pass a block to the constructor, or call fromJson");var b=a.getBlockById(this.blockId);
if(!b)throw Error("The block associated with the block move event could not be found");a={};var c=b.getParent();if(c){if(a.parentId=c.id,b=c.getInputWithBlock(b))a.inputName=b.name}else a.coordinate=b.getRelativeToSurfaceXY();return a}isNull(){return this.oldParentId===this.newParentId&&this.oldInputName===this.newInputName&&D.equals(this.oldCoordinate,this.newCoordinate)}run(a){var b=this.getEventWorkspace_();if(!this.blockId)throw Error("The block ID is undefined. Either pass a block to the constructor, or call fromJson");
var c=b.getBlockById(this.blockId);if(c){var d=a?this.newParentId:this.oldParentId,e=a?this.newInputName:this.oldInputName;a=a?this.newCoordinate:this.oldCoordinate;if(d){var f=b.getBlockById(d);if(!f){console.warn("Can't connect to non-existent block: "+d);return}}c.getParent()&&c.unplug();if(a)e=c.getRelativeToSurfaceXY(),c.moveBy(a.x-e.x,a.y-e.y,this.reason);else{b=c.outputConnection;if(!b||c.previousConnection&&c.previousConnection.isConnected())b=c.previousConnection;let g,h;c=(h=b)==null?void 0:
h.type;if(e){if(c=f.getInput(e))g=c.connection}else c===G.PREVIOUS_STATEMENT&&(g=f.nextConnection);g&&b?b.connect(g):console.warn("Can't connect to non-existent input: "+e)}}else console.warn("Can't move non-existent block: "+this.blockId)}};A(y.EVENT,v.BLOCK_MOVE,dm);var em=class extends $l{constructor(a,b,c){super(a?a.workspace.id:void 0);this.type=v.BUBBLE_OPEN;a&&(this.blockId=a.id,this.isOpen=b,this.bubbleType=c)}toJson(){var a=super.toJson();if(this.isOpen===void 0)throw Error("Whether this event is for opening the bubble is undefined. Either pass the value to the constructor, or call fromJson");if(!this.bubbleType)throw Error("The type of bubble is undefined. Either pass the value to the constructor, or call fromJson");a.isOpen=this.isOpen;a.bubbleType=
this.bubbleType;a.blockId=this.blockId||"";return a}static fromJson(a,b,c){b=$l.fromJson(a,b,c!=null?c:new em);b.isOpen=a.isOpen;b.bubbleType=a.bubbleType;b.blockId=a.blockId;return b}},fm,gm=fm||(fm={});gm.MUTATOR="mutator";gm.COMMENT="comment";gm.WARNING="warning";A(y.EVENT,v.BUBBLE_OPEN,em);var hm=class extends $l{constructor(a,b,c){b=a?a.workspace.id:b;b===null&&(b=void 0);super(b);this.type=v.CLICK;this.blockId=a?a.id:void 0;this.targetType=c}toJson(){var a=super.toJson();if(!this.targetType)throw Error("The click target type is undefined. Either pass a block to the constructor, or call fromJson");a.targetType=this.targetType;a.blockId=this.blockId;return a}static fromJson(a,b,c){b=$l.fromJson(a,b,c!=null?c:new hm);b.targetType=a.targetType;b.blockId=a.blockId;return b}},im,jm=im||
(im={});jm.BLOCK="block";jm.WORKSPACE="workspace";jm.ZOOM_CONTROLS="zoom_controls";A(y.EVENT,v.CLICK,hm);var km=class extends Vl{constructor(a){super();this.isBlank=!0;this.isBlank=!a;a&&(this.commentId=a.id,this.workspaceId=a.workspace.id,this.group=$.gd,this.recordUndo=$.Qc)}toJson(){var a=super.toJson();if(!this.commentId)throw Error("The comment ID is undefined. Either pass a comment to the constructor, or call fromJson");a.commentId=this.commentId;return a}static fromJson(a,b,c){b=Vl.fromJson(a,b,c!=null?c:new km);b.commentId=a.commentId;return b}static CommentCreateDeleteHelper(a,b){var c=a.getEventWorkspace_();
if(b){if(!a.json)throw Error("Encountered a comment event without proper json");Rc(a.json,c)}else{if(!a.commentId)throw Error("The comment ID is undefined. Either pass a comment to the constructor, or call fromJson");(b=c.getCommentById(a.commentId))?b.dispose():console.warn("Can't delete non-existent comment: "+a.commentId)}}};var lm=class extends km{constructor(a,b,c){super(a);this.type=v.COMMENT_CHANGE;a&&(this.oldContents_=typeof b==="undefined"?"":b,this.newContents_=typeof c==="undefined"?"":c)}toJson(){var a=super.toJson();if(!this.oldContents_)throw Error("The old contents is undefined. Either pass a value to the constructor, or call fromJson");if(!this.newContents_)throw Error("The new contents is undefined. Either pass a value to the constructor, or call fromJson");a.oldContents=this.oldContents_;a.newContents=
this.newContents_;return a}static fromJson(a,b,c){b=km.fromJson(a,b,c!=null?c:new lm);b.oldContents_=a.oldContents;b.newContents_=a.newContents;return b}isNull(){return this.oldContents_===this.newContents_}run(a){var b=this.getEventWorkspace_();if(!this.commentId)throw Error("The comment ID is undefined. Either pass a comment to the constructor, or call fromJson");if(b=b.getCommentById(this.commentId)){var c=a?this.newContents_:this.oldContents_;if(c===void 0){if(a)throw Error("The new contents is undefined. Either pass a value to the constructor, or call fromJson");
throw Error("The old contents is undefined. Either pass a value to the constructor, or call fromJson");}b.setText(c)}else console.warn("Can't change non-existent comment: "+this.commentId)}};A(y.EVENT,v.COMMENT_CHANGE,lm);var mm=class extends km{constructor(a,b){super(a);this.newCollapsed=b;this.type=v.COMMENT_COLLAPSE}toJson(){var a=super.toJson();if(this.newCollapsed===void 0)throw Error("The new collapse value undefined. Either call recordNew, or call fromJson");a.newCollapsed=this.newCollapsed;return a}static fromJson(a,b,c){b=km.fromJson(a,b,c!=null?c:new mm);b.newCollapsed=a.newCollapsed;return b}run(a){var b=this.getEventWorkspace_();if(!this.commentId)throw Error("The comment ID is undefined. Either pass a comment to the constructor, or call fromJson");
(b=b.getCommentById(this.commentId))?b.setCollapsed(a?!!this.newCollapsed:!this.newCollapsed):console.warn("Can't collapse or uncollapse non-existent comment: "+this.commentId)}};A(y.EVENT,v.COMMENT_COLLAPSE,mm);var nm=class extends km{constructor(a){super(a);this.type=v.COMMENT_CREATE;a&&(this.json=Pc(a,{addCoordinates:!0}))}toJson(){var a=super.toJson();if(!this.json)throw Error("The comment JSON is undefined. Either pass a block to the constructor, or call fromJson");a.json=this.json;return a}static fromJson(a,b,c){b=km.fromJson(a,b,c!=null?c:new nm);b.json=a.json;return b}run(a){km.CommentCreateDeleteHelper(this,a)}};A(y.EVENT,v.COMMENT_CREATE,nm);var om=class extends km{constructor(a){super(a);this.type=v.COMMENT_DELETE;a&&(this.json=Pc(a,{addCoordinates:!0}))}run(a){km.CommentCreateDeleteHelper(this,!a)}toJson(){var a=super.toJson();if(!this.json)throw Error("The comment JSON is undefined. Either pass a block to the constructor, or call fromJson");a.json=this.json;return a}static fromJson(a,b,c){b=km.fromJson(a,b,c!=null?c:new om);b.json=a.json;return b}};A(y.EVENT,v.COMMENT_DELETE,om);var pm=class extends $l{constructor(a,b){super(a?a.workspace.id:void 0);this.type=v.COMMENT_DRAG;a&&(this.commentId=a.id,this.isStart=b)}toJson(){var a=super.toJson();if(this.isStart===void 0)throw Error("Whether this event is the start of a drag is undefined. Either pass the value to the constructor, or call fromJson");if(this.commentId===void 0)throw Error("The comment ID is undefined. Either pass a comment to the constructor, or call fromJson");a.isStart=this.isStart;a.commentId=this.commentId;
return a}static fromJson(a,b,c){b=$l.fromJson(a,b,c!=null?c:new pm);b.isStart=a.isStart;b.commentId=a.commentId;return b}};A(y.EVENT,v.COMMENT_DRAG,pm);var qm=class extends km{constructor(a){super(a);this.type=v.COMMENT_MOVE;a&&(this.comment_=a,this.oldCoordinate_=a.getRelativeToSurfaceXY())}recordNew(){if(this.newCoordinate_)throw Error("Tried to record the new position of a comment on the same event twice.");if(!this.comment_)throw Error("The comment is undefined. Pass a comment to the constructor if you want to use the record functionality");this.newCoordinate_=this.comment_.getRelativeToSurfaceXY()}setReason(a){this.reason=a}setOldCoordinate(a){this.oldCoordinate_=
a}toJson(){var a=super.toJson();if(!this.oldCoordinate_)throw Error("The old comment position is undefined. Either pass a comment to the constructor, or call fromJson");if(!this.newCoordinate_)throw Error("The new comment position is undefined. Either call recordNew, or call fromJson");a.oldCoordinate=`${Math.round(this.oldCoordinate_.x)}, ${Math.round(this.oldCoordinate_.y)}`;a.newCoordinate=Math.round(this.newCoordinate_.x)+","+Math.round(this.newCoordinate_.y);return a}static fromJson(a,b,c){b=
km.fromJson(a,b,c!=null?c:new qm);c=a.oldCoordinate.split(",");b.oldCoordinate_=new D(Number(c[0]),Number(c[1]));c=a.newCoordinate.split(",");b.newCoordinate_=new D(Number(c[0]),Number(c[1]));return b}isNull(){return D.equals(this.oldCoordinate_,this.newCoordinate_)}run(a){var b=this.getEventWorkspace_();if(!this.commentId)throw Error("The comment ID is undefined. Either pass a comment to the constructor, or call fromJson");if(b=b.getCommentById(this.commentId)){a=a?this.newCoordinate_:this.oldCoordinate_;
if(!a)throw Error("Either oldCoordinate_ or newCoordinate_ is undefined. Either pass a comment to the constructor and call recordNew, or call fromJson");b.moveTo(a)}else console.warn("Can't move non-existent comment: "+this.commentId)}};A(y.EVENT,v.COMMENT_MOVE,qm);var rm=class extends km{constructor(a){super(a);this.type=v.COMMENT_RESIZE;a&&(this.oldSize=a.getSize())}recordCurrentSizeAsNewSize(){if(this.newSize)throw Error("Tried to record the new size of a comment on the same event twice.");var a=this.getEventWorkspace_();if(!this.commentId)throw Error("The comment ID is undefined. Either pass a comment to the constructor, or call fromJson");a=a.getCommentById(this.commentId);if(!a)throw Error("The comment associated with the comment resize event could not be found");
this.newSize=a.getSize()}toJson(){var a=super.toJson();if(!this.oldSize)throw Error("The old comment size is undefined. Either pass a comment to the constructor, or call fromJson");if(!this.newSize)throw Error("The new comment size is undefined. Either call recordCurrentSizeAsNewSize, or call fromJson");a.oldWidth=Math.round(this.oldSize.width);a.oldHeight=Math.round(this.oldSize.height);a.newWidth=Math.round(this.newSize.width);a.newHeight=Math.round(this.newSize.height);return a}static fromJson(a,
b,c){b=km.fromJson(a,b,c!=null?c:new rm);b.oldSize=new ic(a.oldWidth,a.oldHeight);b.newSize=new ic(a.newWidth,a.newHeight);return b}isNull(){return ic.equals(this.oldSize,this.newSize)}run(a){var b=this.getEventWorkspace_();if(!this.commentId)throw Error("The comment ID is undefined. Either pass a comment to the constructor, or call fromJson");if(b=b.getCommentById(this.commentId)){a=a?this.newSize:this.oldSize;if(!a)throw Error("Either oldSize or newSize is undefined. Either pass a comment to the constructor and call recordCurrentSizeAsNewSize, or call fromJson");
b.setSize(a)}else console.warn("Can't resize non-existent comment: "+this.commentId)}};A(y.EVENT,v.COMMENT_RESIZE,rm);var sm=class extends $l{constructor(a,b,c){super(c);this.type=v.SELECTED;this.oldElementId=a!=null?a:void 0;this.newElementId=b!=null?b:void 0}toJson(){var a=super.toJson();a.oldElementId=this.oldElementId;a.newElementId=this.newElementId;return a}static fromJson(a,b,c){b=$l.fromJson(a,b,c!=null?c:new sm);b.oldElementId=a.oldElementId;b.newElementId=a.newElementId;return b}};A(y.EVENT,v.SELECTED,sm);var tm=class extends $l{constructor(a,b){super(b);this.type=v.THEME_CHANGE;this.themeName=a}toJson(){var a=super.toJson();if(!this.themeName)throw Error("The theme name is undefined. Either pass a theme name to the constructor, or call fromJson");a.themeName=this.themeName;return a}static fromJson(a,b,c){b=$l.fromJson(a,b,c!=null?c:new tm);b.themeName=a.themeName;return b}};A(y.EVENT,v.THEME_CHANGE,tm);var um=class extends $l{constructor(a,b,c){super(c);this.type=v.TOOLBOX_ITEM_SELECT;this.oldItem=a!=null?a:void 0;this.newItem=b!=null?b:void 0}toJson(){var a=super.toJson();a.oldItem=this.oldItem;a.newItem=this.newItem;return a}static fromJson(a,b,c){b=$l.fromJson(a,b,c!=null?c:new um);b.oldItem=a.oldItem;b.newItem=a.newItem;return b}};A(y.EVENT,v.TOOLBOX_ITEM_SELECT,um);var vm=class extends $l{constructor(a,b){super(b);this.type=v.TRASHCAN_OPEN;this.isOpen=a}toJson(){var a=super.toJson();if(this.isOpen===void 0)throw Error("Whether this is already open or not is undefined. Either pass a value to the constructor, or call fromJson");a.isOpen=this.isOpen;return a}static fromJson(a,b,c){b=$l.fromJson(a,b,c!=null?c:new vm);b.isOpen=a.isOpen;return b}};A(y.EVENT,v.TRASHCAN_OPEN,vm);var wm=class extends Vl{constructor(a){super();this.isBlank=!0;this.isBlank=typeof a==="undefined";a&&(this.varId=a.getId(),this.workspaceId=a.getWorkspace().id)}toJson(){var a=super.toJson();if(!this.varId)throw Error("The var ID is undefined. Either pass a variable to the constructor, or call fromJson");a.varId=this.varId;return a}static fromJson(a,b,c){b=Vl.fromJson(a,b,c!=null?c:new wm);b.varId=a.varId;return b}};var xm=class extends wm{constructor(a){super(a);this.type=v.VAR_CREATE;a&&(this.varType=a.getType(),this.varName=a.getName())}toJson(){var a=super.toJson();if(this.varType===void 0)throw Error("The var type is undefined. Either pass a variable to the constructor, or call fromJson");if(!this.varName)throw Error("The var name is undefined. Either pass a variable to the constructor, or call fromJson");a.varType=this.varType;a.varName=this.varName;return a}static fromJson(a,b,c){b=wm.fromJson(a,b,c!=
null?c:new xm);b.varType=a.varType;b.varName=a.varName;return b}run(a){var b=this.getEventWorkspace_();if(!this.varId)throw Error("The var ID is undefined. Either pass a variable to the constructor, or call fromJson");if(!this.varName)throw Error("The var name is undefined. Either pass a variable to the constructor, or call fromJson");b=b.getVariableMap();a?b.createVariable(this.varName,this.varType,this.varId):(a=b.getVariableById(this.varId))&&b.deleteVariable(a)}};A(y.EVENT,v.VAR_CREATE,xm);var ym=class extends wm{constructor(a){super(a);this.type=v.VAR_DELETE;a&&(this.varType=a.getType(),this.varName=a.getName())}toJson(){var a=super.toJson();if(this.varType===void 0)throw Error("The var type is undefined. Either pass a variable to the constructor, or call fromJson");if(!this.varName)throw Error("The var name is undefined. Either pass a variable to the constructor, or call fromJson");a.varType=this.varType;a.varName=this.varName;return a}static fromJson(a,b,c){b=wm.fromJson(a,b,c!=
null?c:new ym);b.varType=a.varType;b.varName=a.varName;return b}run(a){var b=this.getEventWorkspace_();if(!this.varId)throw Error("The var ID is undefined. Either pass a variable to the constructor, or call fromJson");if(!this.varName)throw Error("The var name is undefined. Either pass a variable to the constructor, or call fromJson");b=b.getVariableMap();a?(a=b.getVariableById(this.varId))&&b.deleteVariable(a):b.createVariable(this.varName,this.varType,this.varId)}};A(y.EVENT,v.VAR_DELETE,ym);var zm=class extends wm{constructor(a,b){super(a);this.type=v.VAR_RENAME;a&&(this.oldName=a.getName(),this.newName=typeof b==="undefined"?"":b)}toJson(){var a=super.toJson();if(!this.oldName)throw Error("The old var name is undefined. Either pass a variable to the constructor, or call fromJson");if(!this.newName)throw Error("The new var name is undefined. Either pass a value to the constructor, or call fromJson");a.oldName=this.oldName;a.newName=this.newName;return a}static fromJson(a,b,c){b=wm.fromJson(a,
b,c!=null?c:new zm);b.oldName=a.oldName;b.newName=a.newName;return b}run(a){var b=this.getEventWorkspace_();if(!this.varId)throw Error("The var ID is undefined. Either pass a variable to the constructor, or call fromJson");if(!this.oldName)throw Error("The old var name is undefined. Either pass a variable to the constructor, or call fromJson");if(!this.newName)throw Error("The new var name is undefined. Either pass a value to the constructor, or call fromJson");b=b.getVariableMap();var c=b.getVariableById(this.varId);
a?c&&b.renameVariable(c,this.newName):c&&b.renameVariable(c,this.oldName)}};A(y.EVENT,v.VAR_RENAME,zm);var Am=class extends wm{constructor(a,b,c){super(a);this.oldType=b;this.newType=c;this.type=v.VAR_TYPE_CHANGE}toJson(){var a=super.toJson();if(!this.oldType||!this.newType)throw Error("The variable's types are undefined. Either pass them to the constructor, or call fromJson");a.oldType=this.oldType;a.newType=this.newType;return a}static fromJson(a,b,c){b=wm.fromJson(a,b,c!=null?c:new Am);b.oldType=a.oldType;b.newType=a.newType;return b}run(a){var b=this.getEventWorkspace_();if(!this.varId)throw Error("The var ID is undefined. Either pass a variable to the constructor, or call fromJson");
if(!this.oldType||!this.newType)throw Error("The variable's types are undefined. Either pass them to the constructor, or call fromJson");var c=b.getVariableMap().getVariableById(this.varId);c&&(a?b.getVariableMap().changeVariableType(c,this.newType):b.getVariableMap().changeVariableType(c,this.oldType))}};A(y.EVENT,v.VAR_TYPE_CHANGE,Am);var Bm=class extends $l{constructor(a,b,c,d,e){super(d);this.type=v.VIEWPORT_CHANGE;this.viewTop=a;this.viewLeft=b;this.scale=c;this.oldScale=e}toJson(){var a=super.toJson();if(this.viewTop===void 0)throw Error("The view top is undefined. Either pass a value to the constructor, or call fromJson");if(this.viewLeft===void 0)throw Error("The view left is undefined. Either pass a value to the constructor, or call fromJson");if(this.scale===void 0)throw Error("The scale is undefined. Either pass a value to the constructor, or call fromJson");
if(this.oldScale===void 0)throw Error("The old scale is undefined. Either pass a value to the constructor, or call fromJson");a.viewTop=this.viewTop;a.viewLeft=this.viewLeft;a.scale=this.scale;a.oldScale=this.oldScale;return a}static fromJson(a,b,c){b=$l.fromJson(a,b,c!=null?c:new Bm);b.viewTop=a.viewTop;b.viewLeft=a.viewLeft;b.scale=a.scale;b.oldScale=a.oldScale;return b}};A(y.EVENT,v.VIEWPORT_CHANGE,Bm);var Cm=class extends Vl{constructor(a){super();this.isBlank=!0;this.recordUndo=!1;this.type=v.FINISHED_LOADING;this.isBlank=!!a;a&&(this.workspaceId=a.id)}};A(y.EVENT,v.FINISHED_LOADING,Cm);var Fm,Hm,Im,Jm,Km,Lm,Mm,Nm,Om,Pm,Qm,Rm,Sm,Tm,Um,Vm,Wm,Xm,Ym,Zm,$m,an,bn,cn,N;$.Dm=v.BLOCK_CHANGE;$.Od=v.BLOCK_CREATE;$.Em=v.BLOCK_DELETE;Fm=v.BLOCK_DRAG;$.Gm=v.BLOCK_MOVE;Hm=v.BLOCK_FIELD_INTERMEDIATE_CHANGE;Im=v.BUBBLE_OPEN;Jm=v.BLOCK_CHANGE;Km=v.CLICK;Lm=v.COMMENT_CHANGE;Mm=v.COMMENT_CREATE;Nm=v.COMMENT_DELETE;Om=v.COMMENT_MOVE;Pm=v.COMMENT_RESIZE;Qm=v.COMMENT_DRAG;Rm=v.BLOCK_CREATE;Sm=v.BLOCK_DELETE;Tm=v.FINISHED_LOADING;Um=v.BLOCK_MOVE;Vm=v.SELECTED;Wm=v.THEME_CHANGE;Xm=v.TOOLBOX_ITEM_SELECT;
Ym=v.TRASHCAN_OPEN;Zm=v.UI;$m=v.VAR_CREATE;an=v.VAR_DELETE;bn=v.VAR_RENAME;cn=v.VIEWPORT_CHANGE;N={};N.Abstract=Vl;N.BLOCK_CHANGE=$.Dm;N.BLOCK_CREATE=$.Od;N.BLOCK_DELETE=$.Em;N.BLOCK_DRAG=Fm;N.BLOCK_FIELD_INTERMEDIATE_CHANGE=Hm;N.BLOCK_MOVE=$.Gm;N.BUBBLE_OPEN=Im;N.BUMP_EVENTS=Vh;N.BlockBase=Wl;N.BlockChange=Xl;N.BlockCreate=Yl;N.BlockDelete=Zl;N.BlockDrag=am;N.BlockFieldIntermediateChange=bm;N.BlockMove=dm;N.BubbleOpen=em;N.BubbleType=fm;N.CHANGE=Jm;N.CLICK=Km;N.COMMENT_CHANGE=Lm;
N.COMMENT_CREATE=Mm;N.COMMENT_DELETE=Nm;N.COMMENT_DRAG=Qm;N.COMMENT_MOVE=Om;N.COMMENT_RESIZE=Pm;N.CREATE=Rm;N.Click=hm;N.ClickTarget=im;N.CommentBase=km;N.CommentChange=lm;N.CommentCollapse=mm;N.CommentCreate=nm;N.CommentDelete=om;N.CommentDrag=pm;N.CommentMove=qm;N.CommentResize=rm;N.DELETE=Sm;N.FINISHED_LOADING=Tm;N.FinishedLoading=Cm;N.MOVE=Um;N.SELECTED=Vm;N.Selected=sm;N.THEME_CHANGE=Wm;N.TOOLBOX_ITEM_SELECT=Xm;N.TRASHCAN_OPEN=Ym;N.ThemeChange=tm;N.ToolboxItemSelect=um;N.TrashcanOpen=vm;
N.UI=Zm;N.UiBase=$l;N.VAR_CREATE=$m;N.VAR_DELETE=an;N.VAR_RENAME=bn;N.VIEWPORT_CHANGE=cn;N.VarBase=wm;N.VarCreate=xm;N.VarDelete=ym;N.VarRename=zm;N.VarTypeChange=Am;N.ViewportChange=Bm;N.clearPendingUndo=Tb;N.disable=function(){$.Ub++};
N.disableOrphans=function(a){if((a.type===v.BLOCK_MOVE||a.type===v.BLOCK_CREATE||a.type===v.BLOCK_DRAG&&!a.isStart)&&a.workspaceId){var b=hb(a.workspaceId);if(!a.blockId)throw Error("Encountered a blockEvent without a proper blockId");if(a=b.getBlockById(a.blockId)){let c=$.Qc;try{$.Qc=!1;let d=a.getParent();if(d&&!d.hasDisabledReason("ORPHANED_BLOCK")){let e=a.getDescendants(!1);for(let f=0,g;g=e[f];f++)g.setDisabledReason(!1,"ORPHANED_BLOCK")}else if((a.outputConnection||a.previousConnection)&&
!b.isDragging()){do a.setDisabledReason(!0,"ORPHANED_BLOCK"),a=a.getNextBlock();while(a)}}finally{$.Qc=c}}}};N.enable=function(){$.Ub--};N.filter=Pb;N.fire=w;N.fromJson=function(a,b){var c=u(a.type);if(!c)throw Error("Unknown event type.");return c.fromJson(a,b)};N.get=u;N.getDescendantIds=Wb;N.getGroup=function(){return $.gd};N.getRecordUndo=function(){return $.Qc};N.isEnabled=Vb;N.setGroup=$.B;N.setRecordUndo=function(a){$.Qc=a};var dn=class{constructor(){this.scopeChangeAudioCuesEnabled=this.isActive=!1;this.activeClassName="blocklyKeyboardNavigation"}setIsActive(a=!0){this.isActive=a;this.updateActiveVisualization()}getIsActive(){return this.isActive}setScopeChangeAudioCuesEnabled(a){this.scopeChangeAudioCuesEnabled=a}getScopeChangeAudioCuesEnabled(){return this.scopeChangeAudioCuesEnabled}updateActiveVisualization(){var a=lb.getInjectionDiv().parentElement;this.isActive?a==null||a.classList.add(this.activeClassName):a==
null||a.classList.remove(this.activeClassName)}},Nd=new dn;var Yd=new Intl.Collator(void 0,{sensitivity:"base"}),Id={generateUniqueNameInternal:function(a){return Kd("i",a.getVariableMap().getAllVariables().map(b=>b.getName()))}},en={CATEGORY_NAME:"VARIABLE",TEST_ONLY:Id,VAR_LETTER_OPTIONS:"ijkmnopqrstuvwxyzabcdefgh"};en.allDeveloperVariables=$.Cd;en.allUsedVarModels=$.Bd;en.compareByName=Hd;en.createVariableButtonHandler=Dd;en.deleteVariable=$.$d;en.flyoutCategory=Fd;
en.flyoutCategoryBlocks=function(a){a=a.getVariableMap().getVariablesOfType("");var b=[];if(a.length>0){var c=a[a.length-1];if(zb.variables_set){var d=$.sc("block");d.setAttribute("type","variables_set");d.setAttribute("gap",zb.math_change?"8":"24");d.appendChild(Ud(c));b.push(d)}zb.math_change&&(d=$.sc("block"),d.setAttribute("type","math_change"),d.setAttribute("gap",zb.variables_get?"20":"8"),d.appendChild(Ud(c)),c=$.vc('<value name="DELTA"><shadow type="math_number"><field name="NUM">1</field></shadow></value>'),
d.appendChild(c),b.push(d));if(zb.variables_get){a.sort(Hd);for(let e=0,f;f=a[e];e++)c=$.sc("block"),c.setAttribute("type","variables_get"),c.setAttribute("gap","8"),c.appendChild(Ud(f)),b.push(c)}}return b};en.generateUniqueName=Jd;en.generateUniqueNameFromOptions=Kd;en.generateVariableFieldDom=Ud;en.getAddedVariables=Xd;en.getOrCreateVariablePackage=$.Wd;en.getVariable=$.Vd;en.getVariableUsesById=Zd;en.jsonFlyoutCategoryBlocks=Ed;en.nameUsedWithAnyType=Md;en.nameUsedWithConflictingParam=Qd;
en.promptName=Ld;en.renameVariable=$.Rd;var fn=class extends Error{},he=class extends fn{constructor(a){super("Expected to find a 'type' property, defining the block type");this.state=a}},ke=class extends fn{constructor(a,b,c){super(`The block ${b.toDevString()} is missing a(n) ${a}
connection`);this.block=b;this.state=c}},le=class extends fn{constructor(a,b,c,d){super(`The block ${c.toDevString()} could not connect its
${b} to its parent, because: ${a}`);this.childBlock=c;this.childState=d}},ie=class extends fn{constructor(a){super("Encountered a real block which is defined as a child of a shadow\nblock. It is an invariant of Blockly that shadow blocks only have shadow\nchildren");this.state=a}},me=class extends fn{constructor(a,b,c){super(`Cannot add an icon of type '${a}' to the block ${b.toDevString()}, because there is no icon registered with type '${a}'. Make sure that all of your icons have been registered.`);
this.block=b;this.state=c}},gn={};gn.BadConnectionCheck=le;gn.DeserializationError=fn;gn.MissingBlockType=he;gn.MissingConnection=ke;gn.RealChildOfShadow=ie;gn.UnregisteredIcon=me;var hn=class{constructor(){this.priority=50}save(a){var b=[];for(let c of a.getTopBlocks(!1))(a=ce(c,{addCoordinates:!0,doFullSerialization:!1}))&&b.push(a);return b.length?{languageVersion:0,blocks:b}:null}load(a,b){a=a.blocks;for(let c of a)ee(c,b,{recordUndo:$.Qc})}clear(a){for(let b of a.getTopBlocks(!1))b.dispose(!1)}};Oc("blocks",new hn);var jn={};jn.BlockSerializer=hn;jn.append=ee;jn.appendInternal=de;jn.save=ce;var pe={Control:$.C.CONTROL_KEY,Meta:"\u2318",Alt:qe?"\u2325":$.C.ALT_KEY},te=["Meta","Control","Alt","Shift"];var Ie,kn=Ie||(Ie={});kn[kn.UNKNOWN=0]="UNKNOWN";kn[kn.BEFORE=1]="BEFORE";kn[kn.AFTER=2]="AFTER";kn[kn.AROUND=3]="AROUND";kn[kn.INSIDE=4]="INSIDE";kn[kn.TO=5]="TO";var ln={};ln.clamp=Oe;ln.toDegrees=function(a){return a*180/Math.PI};ln.toRadians=Ne;var qf=null,gf=null,hf="",jf="",Pe,Qe,Se,df=null,ff=null,Ze=null,Ue=null,Re=null,rf={getBoundsInfo:function(){var a=ac(df),b=Zb(df);return{left:a.x,right:a.x+b.width,top:a.y,bottom:a.y+b.height,width:b.width,height:b.height}},getPositionMetrics:function(a,b,c,d){var e=rf.getBoundsInfo(),f=Zb(Pe);if(b+f.height<e.bottom)return mf(a,b,e,f);if(d-f.height>e.top)return nf(c,d,e,f);if(b+f.height<document.documentElement.clientHeight)return mf(a,b,e,f);if(d-f.height>document.documentElement.clientTop)return nf(c,
d,e,f);a=lf(a,e.left,e.right,f.width);return{initialX:a.divX,initialY:0,finalX:a.divX,finalY:0,arrowAtTop:null,arrowX:null,arrowY:null,arrowVisible:!1}}},mn={ANIMATION_TIME:.25,ARROW_HORIZONTAL_PADDING:12,ARROW_SIZE:16,BORDER_SIZE:1,PADDING_Y:16,TEST_ONLY:rf};mn.clearContent=Xe;mn.createDom=Te;mn.getContentDiv=function(){return Qe};mn.getOwner=function(){return ff};mn.getPositionX=lf;mn.hide=Ve;mn.hideIfOwner=pf;mn.hideWithoutAnimation=of;mn.isVisible=function(){return!!ff};
mn.repositionForWindowResize=sf;mn.setBoundsElement=function(a){df=a};mn.setColour=Ye;mn.show=ef;mn.showPositionedByBlock=function(a,b,c,d,e=!0){return $e(cf(b),a,e,c,d)};mn.showPositionedByField=bf;var nn={};nn.commonWordPrefix=uf;nn.commonWordSuffix=vf;nn.isNumber=$.zf;nn.shortestStringLength=tf;nn.wrap=$.yf;var Wf=void 0,Pf=!1,Jf=!1,Nf=0,Of=0,Qf=0,Rf=0,Kf=null,Mf=null,Cf=null,on={HOVER_MS:750,LIMIT:50,MARGINS:5,OFFSET_X:0,OFFSET_Y:10,RADIUS_OK:10};on.bindMouseEvents=Hf;on.block=Vf;on.createDom=Df;on.display=Uf;on.dispose=Tf;on.getCustomTooltip=function(){return Wf};on.getDiv=function(){return Cf};on.getTooltipOfObject=Bf;on.hide=Lf;on.isVisible=function(){return Pf};on.setCustomTooltip=function(a){Wf=a};on.unbindMouseEvents=If;on.unblock=function(){Jf=!1};var cg=.45,dg=.65,Xf={aqua:"#00ffff",black:"#000000",blue:"#0000ff",fuchsia:"#ff00ff",gray:"#808080",green:"#008000",lime:"#00ff00",maroon:"#800000",navy:"#000080",olive:"#808000",purple:"#800080",red:"#ff0000",silver:"#c0c0c0",teal:"#008080",white:"#ffffff",yellow:"#ffff00"},pn={};pn.blend=bg;pn.getHsvSaturation=function(){return cg};pn.getHsvValue=function(){return dg};pn.hexToRgb=$f;pn.hsvToHex=ag;pn.hueToHex=eg;pn.names=Xf;pn.parse=Zf;pn.rgbToHex=Yf;pn.setHsvSaturation=function(a){cg=a};
pn.setHsvValue=function(a){dg=a};var qn={checkMessageReferences:function(a){var b=!0,c=a.match(/%{BKY_[A-Z]\w*}/gi);if(c)for(let d=0;d<c.length;d++){let e=c[d].toUpperCase();$.C[e.slice(6,-1)]===void 0&&(console.warn("No message string for "+c[d]+" in "+a),b=!1)}return b}};qn.parseBlockColour=ig;qn.replaceMessageReferences=hg;qn.tokenizeInterpolation=gg;var rg=class{get size_(){return this.size}set size_(a){this.size=a}constructor(a,b,c){this.DEFAULT_VALUE=null;this.name=void 0;this.tooltip=this.ariaTypeName=this.validator_=null;this.size=new ic(0,0);this.constants_=this.mouseDownWrapper=this.textContent_=this.textElement_=this.borderRect_=this.fieldGroup_=null;this.disposed=!1;this.maxDisplayLength=50;this.sourceBlock_=null;this.enabled_=this.visible_=this.isDirty_=!0;this.suffixField=this.prefixField=this.clickTarget_=null;this.EDITABLE=!0;this.SERIALIZABLE=
!1;this.id_=null;this.value_="DEFAULT_VALUE"in new.target.prototype?new.target.prototype.DEFAULT_VALUE:this.DEFAULT_VALUE;this.size_=new ic(0,0);a!==rg.SKIP_SETUP&&(c&&this.configure_(c),this.setValue(a),b&&this.setValidator(b))}configure_(a){a.tooltip&&this.setTooltip(hg(a.tooltip));a.ariaTypeName&&this.setAriaTypeName(a.ariaTypeName)}setSourceBlock(a){if(this.sourceBlock_)throw Error("Field already bound to a block");this.sourceBlock_=a;if(a.id.includes("_field"))throw Error(`Field ID indicator is contained in block ID. This may cause problems with focus: ${a.id}.`);
}getConstants(){!this.constants_&&this.sourceBlock_&&!this.sourceBlock_.isDeadOrDying()&&this.sourceBlock_.workspace.rendered&&(this.constants_=this.sourceBlock_.workspace.getRenderer().getConstants());return this.constants_}getSourceBlock(){return this.sourceBlock_}getAriaTypeName(){return this.ariaTypeName||null}setAriaTypeName(a){this.ariaTypeName=hg(a)}getAriaValue(){return this.getValue()==null?null:this.getText()}computeAriaLabel(a=!0){a=a?this.getAriaTypeName():null;var b=this.getAriaValue();
if(b===null||b==="")b=$.C.FIELD_LABEL_EMPTY;return a?`${a}: ${b}`:b}init(){if(!this.fieldGroup_){this.fieldGroup_=r(q.G,{});this.isVisible()||(this.fieldGroup_.style.display="none");var a=this.sourceBlock_;a.getSvgRoot().appendChild(this.fieldGroup_);this.initView();this.updateEditable();this.setTooltip(this.tooltip);this.bindEvents_();this.initModel();this.applyColour();this.isFullBlockField()?this.id_=Lb():this.id_=`${a.id}_field_${Lb()}`;this.fieldGroup_.setAttribute("id",this.id_)}}initView(){this.createBorderRect_();
this.createTextElement_();this.fieldGroup_&&n(this.fieldGroup_,"blocklyField")}initModel(){}isFullBlockField(){return!1}isLabelField(){return!1}createBorderRect_(){this.borderRect_=r(q.RECT,{rx:this.getConstants().FIELD_BORDER_RECT_RADIUS,ry:this.getConstants().FIELD_BORDER_RECT_RADIUS,x:0,y:0,height:this.size_.height,width:this.size_.width,"class":"blocklyFieldRect"},this.fieldGroup_)}createTextElement_(){this.textElement_=r(q.TEXT,{"class":"blocklyText blocklyFieldText","aria-hidden":"true"},this.fieldGroup_);
this.getConstants().FIELD_TEXT_BASELINE_CENTER&&this.textElement_.setAttribute("dominant-baseline","central");this.textContent_=document.createTextNode("");this.textElement_.appendChild(this.textContent_)}bindEvents_(){var a=this.getClickTarget_();if(!a)throw Error("A click target has not been set.");Hf(a);this.mouseDownWrapper=k(a,"pointerdown",this,this.onMouseDown_)}fromXml(a){this.setValue(a.textContent)}toXml(a){a.textContent=this.getValue();return a}saveState(){var a=this.saveLegacyState(rg);
return a!==null?a:this.getValue()}loadState(a){this.loadLegacyState(rg,a)||this.setValue(a)}saveLegacyState(a){return a.prototype.saveState===this.saveState&&a.prototype.toXml!==this.toXml?(a=$.sc("field"),a.setAttribute("name",this.name||""),yc(this.toXml(a)).replace(' xmlns="https://developers.google.com/blockly/xml"',"")):null}loadLegacyState(a,b){return a.prototype.loadState===this.loadState&&a.prototype.fromXml!==this.fromXml?(this.fromXml($.vc(b)),!0):!1}dispose(){pf(this);vg(this);var a;((a=
this.getSourceBlock())==null?0:a.isDeadOrDying())||Oa(this.fieldGroup_);if(a=this.getClickTarget_())If(a),delete a.tooltip;this.tooltip=null;this.disposed=!0}updateEditable(){var a=this.fieldGroup_,b=this.getSourceBlock();this.EDITABLE&&a&&b&&(this.enabled_&&b.isEditable()?(n(a,"blocklyEditableField"),Ma(a,"blocklyNonEditableField")):(n(a,"blocklyNonEditableField"),Ma(a,"blocklyEditableField")))}setEnabled(a){this.enabled_=a;this.updateEditable()}isEnabled(){return this.enabled_}isClickable(){return this.enabled_&&
!!this.sourceBlock_&&this.sourceBlock_.isEditable()&&this.showEditor_!==rg.prototype.showEditor_}isClickableInFlyout(a){return!a}isCurrentlyEditable(){return this.enabled_&&this.EDITABLE&&!!this.sourceBlock_&&this.sourceBlock_.isEditable()}isSerializable(){var a=!1;this.name&&(this.SERIALIZABLE?a=!0:this.EDITABLE&&(console.warn("Detected an editable field that was not serializable. Please define SERIALIZABLE property as true on all editable custom fields. Proceeding with serialization."),a=!0));return a}isVisible(){return this.visible_}setVisible(a){if(this.visible_!==
a){this.visible_=a;var b=this.fieldGroup_;b&&(b.style.display=a?"block":"none")}}setValidator(a){this.validator_=a}getValidator(){return this.validator_}getSvgRoot(){return this.fieldGroup_}getBorderRect(){if(!this.borderRect_)throw Error(`The border rectangle is ${this.borderRect_}.`);return this.borderRect_}getTextElement(){if(!this.textElement_)throw Error(`The text element is ${this.textElement_}.`);return this.textElement_}getTextContent(){if(!this.textContent_)throw Error(`The text content is ${this.textContent_}.`);
return this.textContent_}applyColour(){}render_(){this.textContent_&&(this.textContent_.nodeValue=this.getDisplayText_());this.updateSize_()}showEditor(a){this.isClickable()&&this.showEditor_(a)}showEditor_(){}repositionForWindowResize(){return!1}updateSize_(a){var b=this.getConstants();a=a!==void 0?a:this.borderRect_?this.getConstants().FIELD_BORDER_RECT_X_PADDING:0;var c=a*2,d=b.FIELD_TEXT_HEIGHT,e=0;this.textElement_&&(e=Wa(this.textElement_),c+=e);this.borderRect_&&(d=Math.max(d,b.FIELD_BORDER_RECT_HEIGHT));
this.size_=new ic(c,d);this.positionTextElement_(a,e);this.positionBorderRect_()}positionTextElement_(a,b){if(this.textElement_){var c=this.getConstants(),d=this.size_.height/2,e;this.textElement_.setAttribute("x",String(((e=this.getSourceBlock())==null?0:e.RTL)?this.size_.width-b-a:a));this.textElement_.setAttribute("y",String(c.FIELD_TEXT_BASELINE_CENTER?d:d-c.FIELD_TEXT_HEIGHT/2+c.FIELD_TEXT_BASELINE))}}positionBorderRect_(){this.borderRect_&&(this.borderRect_.setAttribute("width",String(this.size_.width)),
this.borderRect_.setAttribute("height",String(this.size_.height)),this.borderRect_.setAttribute("rx",String(this.getConstants().FIELD_BORDER_RECT_RADIUS)),this.borderRect_.setAttribute("ry",String(this.getConstants().FIELD_BORDER_RECT_RADIUS)))}getSize(){if(!this.isVisible())return new ic(0,0);this.isDirty_&&(this.render_(),this.isDirty_=!1);return this.size_}getScaledBBox(){var a=this.getSourceBlock();if(!a)throw new Dj;if(this.borderRect_){var b=this.borderRect_.getBoundingClientRect();var c=ac(this.borderRect_);
a=b.width;b=b.height}else{b=this.sourceBlock_.getHeightWidth();let d=a.workspace.scale;c=this.getAbsoluteXY_();a=(b.width+1)*d;b=(b.height+1)*d;Pk?(c.x+=1.5*d,c.y+=1.5*d):(c.x-=.5*d,c.y-=.5*d)}return new cc(c.y,c.y+b,c.x,c.x+a)}onLocationChange(){}getDisplayText_(){var a=this.getText();a.length>this.maxDisplayLength&&(a=a.substring(0,this.maxDisplayLength-2)+"\u2026");a=a.replace(/\s/g,rg.NBSP);this.sourceBlock_&&this.sourceBlock_.RTL&&(a+="\u200f");return a}getText(){var a=this.getText_();return a!==
null?String(a):String(this.getValue())}getText_(){return null}markDirty(){this.isDirty_=!0;this.constants_=null}forceRerender(){this.isDirty_=!0;this.sourceBlock_&&this.sourceBlock_.rendered&&this.sourceBlock_.queueRender()}setValue(a,b=!0){if(a!==null){var c=$.gd;c||$.B(!0);try{let m=this.doClassValidation_(a),z=this.processValidation(a,m,b);if(!(z instanceof Error)){var d,e=(d=this.getValidator())==null?void 0:d.call(this,z),f=this.processValidation(z,e,b);if(!(f instanceof Error)){var g=this.sourceBlock_;
if(!g||!g.disposed){var h=this.getValue();h===f?this.doValueUpdate_(f):(this.doValueUpdate_(f),b&&g&&Vb()&&w(new (u(v.BLOCK_CHANGE))(g,"field",this.name||null,h,f)),this.isDirty_&&this.forceRerender())}}}}finally{$.B(c)}}}processValidation(a,b,c){return b===null?(this.doValueInvalid_(a,c),this.isDirty_&&this.forceRerender(),Error()):b===void 0?a:b}getValue(){return this.value_}doClassValidation_(a){return a===null||a===void 0?null:a}doValueUpdate_(a){this.value_=a;this.isDirty_=!0}doValueInvalid_(){}onMouseDown_(a){this.sourceBlock_&&
!this.sourceBlock_.isDeadOrDying()&&(a=this.sourceBlock_.workspace.getGesture(a))&&a.setStartField(this)}setTooltip(a){a||a===""||(a=this.sourceBlock_);var b=this.getClickTarget_();b?b.tooltip=a:this.tooltip=a}getTooltip(){var a=this.getClickTarget_();return a?Bf(a):Bf({tooltip:this.tooltip})}getClickTarget_(){return this.clickTarget_||this.getSvgRoot()}getAbsoluteXY_(){return ac(this.getClickTarget_())}referencesVariables(){return!1}refreshVariableName(){}getParentInput(){var a=null,b=this.getSourceBlock();
if(!b)throw new Dj;var c=b.inputList;for(let d=0;d<b.inputList.length;d++){let e=c[d],f=e.fieldRow;for(let g=0;g<f.length;g++)if(f[g]===this){a=e;break}}return a}getFlipRtl(){return!1}onShortcut(){return!1}getFocusableElement(){if(!this.fieldGroup_)throw Error("This field currently has no representative DOM element.");return this.fieldGroup_}getFocusableTree(){var a=this.getSourceBlock();if(!a)throw new Dj;return a.workspace}onNodeFocus(){var a=this.getSourceBlock();a.workspace.scrollBoundsIntoView(a.getBoundingRectangleWithoutChildren())}onNodeBlur(){}canBeFocused(){return!0}performAction(){this.showEditor()}recomputeAriaContext(){try{var a=
this.getFocusableElement()}catch(d){return!1}if(!a)return!1;var b;if((b=this.getSourceBlock())==null?0:b.isInFlyout){let d,e;if((d=this.getSourceBlock())==null||!d.getFullBlockField()||((e=this.getSourceBlock())==null?0:e.getParent()))return l(a,p.HIDDEN,!0),!1;var c;b=((c=this.getSourceBlock())==null?void 0:c.getAriaRoleDescription())||$.C.BLOCK_LABEL_VALUE;l(a,p.ROLEDESCRIPTION,b)}za(a,p.HIDDEN);ya(a,Ka.BUTTON);c=this.computeAriaLabel(!0);this.isFullBlockField()&&(c=Ce(this.getSourceBlock(),we.STANDARD,
c));l(a,p.LABEL,c);return!0}static fromJson(){throw Error("Attempted to instantiate a field from the registry that hasn't defined a 'fromJson' method.");}};rg.NBSP="\u00a0";rg.SKIP_SETUP=Symbol("SKIP_SETUP");var Dj=class extends Error{constructor(){super("The field has not yet been attached to its input. Call appendField to attach it.")}};var og=null,qg=null,pg=null,sg="",tg="",mg,jg=null,rn={};rn.createDom=ng;rn.getDiv=function(){return mg};rn.hide=kg;rn.hideIfOwner=vg;rn.hideIfOwnerIsInWorkspace=wg;rn.isVisible=function(){return!!og};rn.positionWithAnchor=yg;rn.repositionForWindowResize=zg;rn.show=ug;rn.testOnly_setDiv=function(a){mg=a;if(a===null){let b;(b=document.querySelector(".blocklyWidgetDiv"))==null||b.remove()}};var Fg=null,Ag={},Dg=null,sn={};sn.callbackFactory=$.Pg;sn.dispose=Bg;sn.getCurrentBlock=function(){return Fg};sn.getMenu=function(){return Dg};sn.hide=Gg;sn.setCurrentBlock=function(a){Fg=a};sn.show=Hg;var dk=class{constructor(){this.registeredItems=new Map;this.reset()}reset(){this.registeredItems.clear()}register(a){if(this.registeredItems.has(a.id))throw Error('Menu item with ID "'+a.id+'" is already registered.');this.registeredItems.set(a.id,a)}unregister(a){if(!this.registeredItems.has(a))throw Error('Menu item with ID "'+a+'" not found.');this.registeredItems.delete(a)}getItem(a){var b;return(b=this.registeredItems.get(a))!=null?b:null}getContextMenuOptions(a,b){var c=[];for(let d of this.registeredItems.values()){if(d.scopeType){if(d.scopeType===
tn.BLOCK&&!a.block)continue;if(d.scopeType===tn.COMMENT&&!a.comment)continue;if(d.scopeType===tn.WORKSPACE&&!a.workspace)continue}let e;e={id:d.id,scope:a,weight:d.weight};let f,g,h=(g=(f=d).preconditionFn)==null?void 0:g.call(f,a,b);if(h!=="hidden"){if(d.separator)e=Object.assign({},e,{separator:!0});else{let m=typeof d.displayText==="function"?d.displayText(a):d.displayText;e=Object.assign({},e,{text:m,callback:d.callback,enabled:h==="enabled",associatedKeyboardShortcut:d.associatedKeyboardShortcut})}c.push(e)}}c.sort(function(d,
e){return d.weight-e.weight});return c}},un=dk||(dk={}),vn=un.ScopeType||(un.ScopeType={});vn.BLOCK="block";vn.WORKSPACE="workspace";vn.COMMENT="comment";un.registry=new un;var tn=dk.ScopeType;var wn=class{constructor(a){this.comment=a;this.startLoc=null;this.workspace=a.workspace}isMovable(){return this.comment.isOwnMovable()&&!this.comment.isDeadOrDying()&&!this.workspace.isReadOnly()}startDrag(){this.fireDragStartEvent();this.startLoc=this.comment.getRelativeToSurfaceXY();this.workspace.setResizesEnabled(!1);var a;(a=this.workspace.getLayerManager())==null||a.moveToDragLayer(this.comment);this.comment.setDragging(!0);return this.comment}drag(a){this.comment.moveDuringDrag(a)}endDrag(){this.fireDragEndEvent();
this.fireMoveEvent();var a;(a=this.workspace.getLayerManager())==null||a.moveOffDragLayer(this.comment,50);this.workspace.getAudioManager().play("drop");this.comment.setDragging(!1);this.comment.snapToGrid();this.workspace.setResizesEnabled(!0)}fireDragStartEvent(){var a=new (u(v.COMMENT_DRAG))(this.comment,!0);w(a)}fireDragEndEvent(){var a=new (u(v.COMMENT_DRAG))(this.comment,!1);w(a)}fireMoveEvent(){if(!this.comment.isDeadOrDying()){var a=new (u(v.COMMENT_MOVE))(this.comment);a.setReason(["drag"]);
a.oldCoordinate_=this.startLoc;a.recordNew();w(a)}}revertDrag(){this.startLoc&&this.comment.moveDuringDrag(this.startLoc)}};var Rg=new WeakMap;var xn=class{constructor(a,b,c,d){this.id=a;this.workspace=b;this.container=c;this.commentView=d}isVisible(){return this.icon.checkVisibility()}getCommentView(){return this.commentView}getSize(a=!1){var b=this.icon.getBBox();b=cc.from(b);a&&(a=this.getMargin(),b.left-=a,b.top-=a,b.bottom+=a,b.right+=a);return b}getMargin(){return(this.container.getBBox().height-this.icon.getBBox().height)/2}getFocusableElement(){return this.icon}getFocusableTree(){return this.workspace}onNodeFocus(){var a=this.getCommentView(),
b=a.getRelativeToSurfaceXY(),c=a.getSize();b=new cc(b.y,b.y+c.height,b.x,b.x+c.width);a.workspace.scrollBoundsIntoView(b)}onNodeBlur(){}canBeFocused(){return this.isVisible()}recomputeAriaContext(){if(this.icon){ya(this.icon,Ka.BUTTON);var a=this.getAriaLabel();l(this.icon,p.LABEL,a||$.C.ARIA_LABEL_BUTTON)}}getAriaLabel(){return null}};var yn=class extends xn{constructor(a,b,c,d){super(`${a}_collapse_bar_button`,b,c,d);this.icon=r(q.IMAGE,{"class":"blocklyFoldoutIcon",href:`${this.workspace.options.pathToMedia}foldout-icon.svg`,id:this.id},this.container);this.recomputeAriaContext();this.bindId=k(this.icon,"pointerdown",this,this.performAction.bind(this))}dispose(){la(this.bindId)}reposition(){var a=this.getMargin();this.icon.setAttribute("y",`${a}`);this.icon.setAttribute("x",`${a}`)}performAction(a){ha=null;this.getCommentView().bringToFront();
a&&a instanceof PointerEvent&&oa(a)?a.stopPropagation():(this.getCommentView().setCollapsed(!this.getCommentView().isCollapsed()),this.recomputeAriaContext(),this.workspace.hideChaff(),a==null||a.stopPropagation())}getAriaLabel(){return this.getCommentView().isCollapsed()?$.C.ARIA_LABEL_COMMENT_EXPAND:$.C.ARIA_LABEL_COMMENT_COLLAPSE}};var zn=class{constructor(a,b,c){this.workspace=a;this.onFinishEditing=c;this.textChangeListeners=[];this.text="";this.foreignObject=r(q.FOREIGNOBJECT,{"class":"blocklyCommentForeignObject"});a=document.createElementNS("http://www.w3.org/1999/xhtml","body");a.setAttribute("xmlns","http://www.w3.org/1999/xhtml");a.className="blocklyMinimalBody";this.textArea=document.createElementNS("http://www.w3.org/1999/xhtml","textarea");this.textArea.setAttribute("tabindex","-1");this.textArea.setAttribute("dir",
this.workspace.RTL?"RTL":"LTR");ya(this.textArea,Ka.TEXTBOX);this.textArea.setAttribute("placeholder",$.C.WORKSPACE_COMMENT_DEFAULT_TEXT);n(this.textArea,"blocklyCommentText");n(this.textArea,"blocklyTextarea");n(this.textArea,"blocklyText");a.appendChild(this.textArea);this.foreignObject.appendChild(a);this.id=b+"_comment_textarea_";this.textArea.setAttribute("id",this.id);k(this.textArea,"change",this,this.onTextChange);k(this.textArea,"pointerdown",this,d=>{d.stopPropagation();$.t().focusNode(this);
ha=null});k(this.textArea,"wheel",this,d=>{d.stopPropagation()},!1,{passive:!0});k(this.textArea,"keydown",this,this.handleKeyDown)}getDom(){return this.foreignObject}getText(){return this.text}setText(a){this.textArea.value=a;this.onTextChange()}setParent(a){this.parent=a}getParent(){return this.parent}onTextChange(){var a=this.text;this.text=this.textArea.value;for(let b=this.textChangeListeners.length-1;b>=0;b--)this.textChangeListeners[b](a,this.text)}handleKeyDown(a){if(a.key==="Escape"||a.key===
"Enter"&&(a.ctrlKey||a.metaKey)){if(this.onFinishEditing)this.onFinishEditing();a.stopPropagation()}}addTextChangeListener(a){this.textChangeListeners.push(a)}removeTextChangeListener(a){this.textChangeListeners.splice(this.textChangeListeners.indexOf(a),1)}setPlaceholderText(a){this.textArea.placeholder=a}setEditable(a){a?this.textArea.removeAttribute("readonly"):this.textArea.setAttribute("readonly","true")}updateSize(a,b){this.foreignObject.setAttribute("height",`${a.height-b.height}`);this.foreignObject.setAttribute("width",
`${a.width}`);this.foreignObject.setAttribute("y",`${b.height}`);this.workspace.RTL&&this.foreignObject.setAttribute("x",`${-a.width}`)}getFocusableElement(){return this.textArea}getFocusableTree(){return this.workspace}onNodeFocus(){var a=cc.from(this.foreignObject.getBoundingClientRect());this.workspace.scrollBoundsIntoView(cc.createFromPoint(pc(this.workspace,a.getOrigin()),a.getWidth(),a.getHeight()))}onNodeBlur(){}canBeFocused(){return this.id?!0:!1}};var An=class extends xn{constructor(a,b,c,d){super(`${a}_delete_bar_button`,b,c,d);this.icon=r(q.IMAGE,{"class":"blocklyDeleteIcon",href:`${this.workspace.options.pathToMedia}delete-icon.svg`,id:this.id},c);this.recomputeAriaContext();this.bindId=k(this.icon,"pointerdown",this,this.performAction.bind(this))}dispose(){la(this.bindId)}reposition(){var a=this.getMargin();this.icon.setAttribute("x","0");var b=this.container.getBBox();this.icon.setAttribute("y",`${a}`);this.icon.setAttribute("x",`${b.width-
this.getSize(!0).getWidth()}`)}performAction(a){ha=null;a&&a instanceof PointerEvent&&oa(a)?a.stopPropagation():(this.getCommentView().dispose(),a==null||a.stopPropagation(),$.t().focusNode(this.workspace),this.workspace.getAudioManager().play("delete"))}getAriaLabel(){return $.C.REMOVE_COMMENT}};var Bn=class{constructor(a,b){this.workspace=a;this.commentId=b;this.collapsed=!1;this.editable=!0;this.location=new D(0,0);this.sizeChangeListeners=[];this.disposeListeners=[];this.collapseChangeListeners=[];this.resizePointerMoveListener=this.resizePointerUpListener=null;this.disposed=this.disposing=!1;this.svgRoot=r(q.G,{"class":"blocklyComment blocklyEditable blocklyDraggable"});ya(this.svgRoot,Ka.BUTTON);l(this.svgRoot,p.ROLEDESCRIPTION,$.C.ARIA_LABEL_COMMENT);this.highlightRect=this.createHighlightRect(this.svgRoot);
({topBarGroup:this.topBarGroup,topBarBackground:this.topBarBackground,deleteButton:this.deleteButton,foldoutButton:this.foldoutButton,textPreview:this.textPreview,textPreviewNode:this.textPreviewNode}=this.createTopBar(this.svgRoot));this.commentEditor=this.createTextArea();l(this.svgRoot,p.LABELLEDBY,this.commentEditor.getFocusableElement().id);this.resizeHandle=this.createResizeHandle(this.svgRoot,a);var c;(c=a.getLayerManager())==null||c.append(this,50);this.size=Bn.defaultCommentSize;this.setSizeWithoutFiringEvents(this.size);
this.moveTo(new D(0,0))}createHighlightRect(a){return r(q.RECT,{"class":"blocklyCommentHighlight"},a)}createTopBar(a){a=r(q.G,{"class":"blocklyCommentTopbar"},a);var b=r(q.RECT,{"class":"blocklyCommentTopbarBackground"},a),c=new An(this.commentId,this.workspace,a,this),d=new yn(this.commentId,this.workspace,a,this);this.addDisposeListener(()=>{c.dispose();d.dispose()});var e=r(q.TEXT,{"class":"blocklyCommentPreview blocklyCommentText blocklyText"},a),f=document.createTextNode("");e.appendChild(f);
return{topBarGroup:a,topBarBackground:b,deleteButton:c,foldoutButton:d,textPreview:e,textPreviewNode:f}}createTextArea(){var a=new zn(this.workspace,this.commentId,()=>this.svgRoot.focus());this.svgRoot.appendChild(a.getDom());a.addTextChangeListener((b,c)=>{this.updateTextPreview(c);this.setSize(this.size)});return a}getEditorFocusableNode(){return this.commentEditor}createResizeHandle(a,b){a=r(q.IMAGE,{"class":"blocklyResizeHandle",href:`${b.options.pathToMedia}resize-handle.svg`},a);k(a,"pointerdown",
this,this.onResizePointerDown);return a}getSvgRoot(){return this.svgRoot}getSize(){return this.collapsed?this.topBarBackground.getBBox():this.size}setSizeWithoutFiringEvents(a){var b=this.topBarBackground.getBBox(),c=this.textPreview.getBBox(),d=this.resizeHandle.getBBox();this.size=a=ic.max(a,this.calcMinSize(b));this.svgRoot.setAttribute("height",`${a.height}`);this.svgRoot.setAttribute("width",`${a.width}`);this.updateHighlightRect(a);this.updateTopBarSize(a);this.commentEditor.updateSize(a,b);
this.deleteButton.reposition();this.foldoutButton.reposition();this.updateTextPreviewSize(a,b,c);this.updateResizeHandlePosition(a,d)}setSize(a){var b=this.preResizeSize||this.size;this.setSizeWithoutFiringEvents(a);this.onSizeChange(b,this.size)}calcMinSize(a){var b;this.updateTextPreview((b=this.commentEditor.getText())!=null?b:"");var c=b=Wa(this.textPreview);this.foldoutButton.isVisible()?c+=this.foldoutButton.getSize(!0).getWidth():b&&(c+=4);this.deleteButton.isVisible()?c+=this.deleteButton.getSize(!0).getWidth():
b&&(c+=4);return new ic(c,a.height+20)}updateHighlightRect(a){this.highlightRect.setAttribute("height",`${a.height}`);this.highlightRect.setAttribute("width",`${a.width}`);this.workspace.RTL&&this.highlightRect.setAttribute("x",`${-a.width}`)}updateTopBarSize(a){this.topBarBackground.setAttribute("width",`${a.width}`)}updateTextPreviewSize(a,b,c){b=(b.height-c.height)/2;var d=this.foldoutButton.getSize(!0),e=this.deleteButton.getSize(!0);a=a.width-d.getWidth()-e.getWidth();this.textPreview.setAttribute("x",
`${(this.workspace.RTL?-1:1)*d.getWidth()}`);this.textPreview.setAttribute("y",`${b+c.height/2}`);this.textPreview.setAttribute("width",`${a}`)}updateResizeHandlePosition(a,b){this.resizeHandle.setAttribute("y",`${a.height-b.height}`);this.resizeHandle.setAttribute("x",`${a.width-b.width}`)}onSizeChange(a,b){for(let c=this.sizeChangeListeners.length-1;c>=0;c--)this.sizeChangeListeners[c](a,b)}addSizeChangeListener(a){this.sizeChangeListeners.push(a)}removeSizeChangeListener(a){this.sizeChangeListeners.splice(this.sizeChangeListeners.indexOf(a),
1)}onResizePointerDown(a){this.isEditable()&&(this.bringToFront(),oa(a)||(this.preResizeSize=this.getSize(),Sg(this.workspace,a,new D(this.workspace.RTL?-this.getSize().width:this.getSize().width,this.getSize().height)),this.resizePointerUpListener=k(document,"pointerup",this,this.onResizePointerUp),this.resizePointerMoveListener=k(document,"pointermove",this,this.onResizePointerMove),this.workspace.hideChaff()),a.stopPropagation())}onResizePointerUp(){ha=null;this.resizePointerUpListener&&(la(this.resizePointerUpListener),
this.resizePointerUpListener=null);this.resizePointerMoveListener&&(la(this.resizePointerMoveListener),this.resizePointerMoveListener=null);this.setSize(this.size);this.preResizeSize=void 0}onResizePointerMove(a){a=Tg(this.workspace,a);this.setSizeWithoutFiringEvents(new ic(this.workspace.RTL?-a.x:a.x,a.y))}isCollapsed(){return this.collapsed}setCollapsed(a){(this.collapsed=a)?n(this.svgRoot,"blocklyCollapsed"):Ma(this.svgRoot,"blocklyCollapsed");this.setSizeWithoutFiringEvents(this.size);this.onCollapse()}onCollapse(){for(let a=
this.collapseChangeListeners.length-1;a>=0;a--)this.collapseChangeListeners[a](this.collapsed)}addOnCollapseListener(a){this.collapseChangeListeners.push(a)}removeOnCollapseListener(a){this.collapseChangeListeners.splice(this.collapseChangeListeners.indexOf(a),1)}isEditable(){return this.editable}setEditable(a){(this.editable=a)?(n(this.svgRoot,"blocklyEditable"),Ma(this.svgRoot,"blocklyReadonly")):(Ma(this.svgRoot,"blocklyEditable"),n(this.svgRoot,"blocklyReadonly"));this.commentEditor.setEditable(a)}getRelativeToSurfaceXY(){return this.location}moveTo(a){this.location=
a;this.svgRoot.setAttribute("transform",`translate(${a.x}, ${a.y})`)}getText(){return this.commentEditor.getText()}setText(a){this.commentEditor.setText(a)}setPlaceholderText(a){this.commentEditor.setPlaceholderText(a)}addTextChangeListener(a){this.commentEditor.addTextChangeListener(a)}removeTextChangeListener(a){this.commentEditor.removeTextChangeListener(a)}updateTextPreview(a){this.textPreviewNode.textContent=this.truncateText(a)}truncateText(a){return a.length>=12?`${a.substring(0,9)}...`:a}bringToFront(){var a=
this.svgRoot.parentNode,b=a.childNodes;b[b.length-1]!==this.svgRoot&&a.appendChild(this.svgRoot)}onDeleteDown(a){ha=null;oa(a)||this.dispose();a.stopPropagation()}dispose(){this.disposing=!0;Oa(this.svgRoot);for(let a=this.disposeListeners.length-1;a>=0;a--)this.disposeListeners[a]();this.disposeListeners.length=0;this.disposed=!0}isDisposed(){return this.disposed}isDeadOrDying(){return this.disposing||this.disposed}addDisposeListener(a){this.disposeListeners.push(a)}removeDisposeListener(a){this.disposeListeners.splice(this.disposeListeners.indexOf(a),
1)}getCommentBarButtons(){return[this.foldoutButton,this.deleteButton]}};Bn.defaultCommentSize=new ic(120,100);ta("\n.injectionDiv {\n  --commentFillColour: #FFFCC7;\n  --commentBorderColour: #F2E49B;\n}\n\n.blocklyComment .blocklyTextarea {\n  background-color: var(--commentFillColour);\n  border: 1px solid var(--commentBorderColour);\n  box-sizing: border-box;\n  display: block;\n  outline: 0;\n  padding: 5px;\n  resize: none;\n  width: 100%;\n  height: 100%;\n}\n\n.blocklyReadonly.blocklyComment .blocklyTextarea {\n  cursor: inherit;\n}\n\n.blocklyDeleteIcon {\n  width: 20px;\n  height: 20px;\n  display: none;\n  cursor: pointer;\n}\n\n.blocklyFoldoutIcon {\n  width: 20px;\n  height: 20px;\n  transform-origin: 12px 12px;\n  cursor: pointer;\n}\n.blocklyResizeHandle {\n  width: 12px;\n  height: 12px;\n  cursor: se-resize;\n}\n.blocklyReadonly.blocklyComment .blocklyResizeHandle {\n  cursor: inherit;\n}\n\n.blocklyCommentTopbarBackground {\n  fill: var(--commentBorderColour);\n  height: 24px;\n}\n\n.blocklyComment .blocklyCommentPreview.blocklyText {\n  fill: #000;\n  dominant-baseline: middle;\n  visibility: hidden;\n}\n\n.blocklyCollapsed.blocklyComment .blocklyCommentPreview {\n  visibility: visible;\n}\n\n.blocklyCollapsed.blocklyComment .blocklyCommentForeignObject,\n.blocklyCollapsed.blocklyComment .blocklyResizeHandle {\n  display: none;\n}\n\n.blocklyCollapsed.blocklyComment .blocklyFoldoutIcon {\n  transform: rotate(-90deg);\n}\n\n.blocklyRTL .blocklyCommentTopbar {\n  transform: scale(-1, 1);\n}\n\n.blocklyRTL .blocklyCommentForeignObject {\n  direction: rtl;\n}\n\n.blocklyRTL .blocklyCommentPreview {\n  /* Revert the scale and control RTL using direction instead. */\n  transform: scale(-1, 1);\n  direction: rtl;\n}\n\n.blocklyRTL .blocklyResizeHandle {\n  transform: scale(-1, 1);\n  cursor: sw-resize;\n}\n\n.blocklyCommentHighlight {\n  fill: none;\n}\n\n.blocklyComment.blocklyActiveFocus .blocklyCommentHighlight {\n  stroke: var(--blockly-active-node-color);\n  stroke-width: calc(2 * var(--blockly-selection-width));\n}\n\n.blocklyCollapsed.blocklyComment.blocklyActiveFocus .blocklyCommentTopbarBackground {\n  stroke: var(--blockly-active-node-color);\n  stroke-width: var(--blockly-selection-width);\n}\n\n.blocklyCommentText.blocklyActiveFocus {\n  border-color: var(--blockly-active-node-color);\n  border-width: var(--blockly-selection-width);\n}\n\n.blocklyCommentTopbar image.blocklyActiveFocus {\n  outline: var(--blockly-selection-width) solid var(--blockly-active-node-color);\n}\n\n.blocklyCollapsed.blocklyComment.blocklyActiveFocus .blocklyCommentHighlight {\n  stroke: none;\n}\n");var eh=class{constructor(a,b){this.workspace=a;this.text="";this.collapsed=!1;this.deletable=this.movable=this.editable=!0;this.location=new D(0,0);this.disposing=this.disposed=!1;this.id=b&&!a.getCommentById(b)?b:Nb();this.size=Bn.defaultCommentSize;a.addTopComment(this);this.fireCreateEvent()}fireCreateEvent(){Vb()&&w(new (u(v.COMMENT_CREATE))(this))}fireDeleteEvent(){Vb()&&w(new (u(v.COMMENT_DELETE))(this))}fireChangeEvent(a,b){Vb()&&w(new (u(v.COMMENT_CHANGE))(this,a,b))}fireCollapseEvent(a){Vb()&&
w(new (u(v.COMMENT_COLLAPSE))(this,a))}setText(a){var b=this.text;this.text=a;this.fireChangeEvent(b,a)}getText(){return this.text}setSize(a){var b=new (u(v.COMMENT_RESIZE))(this);this.size=a;b.recordCurrentSizeAsNewSize();w(b)}getSize(){return this.size}setCollapsed(a){this.collapsed=a;this.fireCollapseEvent(a)}isCollapsed(){return this.collapsed}setEditable(a){this.editable=a}isEditable(){return this.isOwnEditable()&&!this.workspace.isReadOnly()}isOwnEditable(){return this.editable}setMovable(a){this.movable=
a}isMovable(){return this.isOwnMovable()&&!this.workspace.isReadOnly()&&!this.workspace.isFlyout}isOwnMovable(){return this.movable}setDeletable(a){this.deletable=a}isDeletable(){return this.isOwnDeletable()&&!this.isDeadOrDying()&&!this.workspace.isReadOnly()&&!this.workspace.isFlyout}isOwnDeletable(){return this.deletable}moveTo(a,b){var c=new (u(v.COMMENT_MOVE))(this);b&&c.setReason(b);this.location=a;c.recordNew();w(c)}getRelativeToSurfaceXY(){return this.location.clone()}dispose(){this.disposing=
!0;this.fireDeleteEvent();this.workspace.removeTopComment(this);this.disposed=!0}isDisposed(){return this.disposed}isDeadOrDying(){return this.disposing||this.disposed}};var dh=class extends eh{constructor(a,b){super(a,b);this.dragStrategy=new wn(this);this.workspace=a;this.view=new Bn(a,this.id);this.view.getEditorFocusableNode().setParent(this);this.view.setSize(this.getSize());this.view.setEditable(this.isEditable());this.view.getSvgRoot().setAttribute("data-id",this.id);this.view.getSvgRoot().setAttribute("id",this.id);this.addModelUpdateBindings();k(this.view.getSvgRoot(),"pointerdown",this,this.startGesture)}addModelUpdateBindings(){this.view.addTextChangeListener((a,
b)=>void super.setText(b));this.view.addSizeChangeListener((a,b)=>void super.setSize(b));this.view.addOnCollapseListener(()=>void super.setCollapsed(this.view.isCollapsed()));this.view.addDisposeListener(()=>{this.isDeadOrDying()||this.dispose()})}setText(a){this.view.setText(a)}setPlaceholderText(a){this.view.setPlaceholderText(a)}setSize(a){this.view.setSize(a)}setCollapsed(a){this.view.setCollapsed(a)}setEditable(a){super.setEditable(a);this.view.setEditable(this.isEditable())}getSvgRoot(){return this.view.getSvgRoot()}getSize(){return super.getSize()}getBoundingRectangle(){var a=
this.getRelativeToSurfaceXY(),b,c,d=(c=(b=this.view)==null?void 0:b.getSize())!=null?c:this.getSize();this.workspace.RTL?(b=a.x-d.width,c=a.x):(b=a.x,c=a.x+d.width);return new cc(a.y,a.y+d.height,b,c)}moveBy(a,b,c){var d=this.getRelativeToSurfaceXY();a=new D(d.x+a,d.y+b);this.moveTo(a,c)}moveTo(a,b){super.moveTo(a,b);this.view.moveTo(a)}moveDuringDrag(a){this.location=a;this.view.moveTo(a)}setDragging(a){a?n(this.getSvgRoot(),"blocklyDragging"):Ma(this.getSvgRoot(),"blocklyDragging")}dispose(){this.disposing=
!0;var a=$.t();a.getFocusedNode()===this&&setTimeout(()=>{a.isRegistered(this.workspace)&&a.focusTree(this.workspace)},0);this.view.isDeadOrDying()||this.view.dispose();super.dispose()}startGesture(a){var b=this.workspace.getGesture(a);b&&(b.handleCommentStart(a,this),$.t().focusNode(this))}setDeleteStyle(a){a?n(this.getSvgRoot(),"blocklyDraggingDelete"):Ma(this.getSvgRoot(),"blocklyDraggingDelete")}isCopyable(){return this.isOwnMovable()&&this.isOwnDeletable()}isMovable(){return this.dragStrategy.isMovable()}startDrag(){return this.dragStrategy.startDrag()}drag(a){this.dragStrategy.drag(a)}endDrag(){this.dragStrategy.endDrag()}revertDrag(){this.dragStrategy.revertDrag()}select(){n(this.getSvgRoot(),
"blocklySelected");pb(this)}unselect(){Ma(this.getSvgRoot(),"blocklySelected");pb(null)}toCopyData(){return{paster:Ol.TYPE,commentState:Pc(this,{addCoordinates:!0,saveIds:!1})}}showContextMenu(a){var b=dk.registry.getContextMenuOptions({comment:this,focusedNode:this},a);var c=a instanceof PointerEvent?new D(a.clientX,a.clientY):qc(this.workspace,this.getRelativeToSurfaceXY()).translate(10,10);Hg(a,b,this.workspace.RTL,this.workspace,c)}snapToGrid(){if(!this.isDeadOrDying()){var a=this.workspace.getGrid();
if(a!=null&&a.shouldSnap()){var b=this.getRelativeToSurfaceXY();a=a.alignXY(b);a!==b&&this.moveTo(a,["snap"])}}}getEditorFocusableNode(){return this.view.getEditorFocusableNode()}getFocusableElement(){return this.getSvgRoot()}getFocusableTree(){return this.workspace}onNodeFocus(){this.select();var a;(a=this.getSvgRoot().parentElement)==null||a.appendChild(this.getSvgRoot());this.workspace.scrollBoundsIntoView(this.getBoundingRectangle())}onNodeBlur(){this.unselect()}canBeFocused(){return!0}performAction(){this.setCollapsed(!1);
$.t().focusNode(this.getEditorFocusableNode())}};var Cn={appendDomToWorkspace:function(a,b){if(!b.getBlocksBoundingBox)return $.ch(a,b);var c=b.getBlocksBoundingBox();a=$.ch(a,b);if(c&&c.top!==c.bottom){var d=c.bottom;c=b.RTL?c.right:c.left;var e=Infinity;let f=-Infinity,g=Infinity;for(let h=0;h<a.length;h++){let m=b.getBlockById(a[h]).getRelativeToSurfaceXY();m.y<g&&(g=m.y);m.x<e&&(e=m.x);m.x>f&&(f=m.x)}d=d-g+10;c=b.RTL?c-f:c-e;for(e=0;e<a.length;e++)b.getBlockById(a[e]).moveBy(c,d,["create"])}return a}};Cn.blockToDom=Wg;Cn.blockToDomWithXY=Yg;
Cn.clearWorkspaceAndLoadFromXml=function(a,b){b.setResizesEnabled(!1);b.clear();a=$.ch(a,b);b.setResizesEnabled(!0);return a};Cn.deleteNext=function(a){for(let b=0;b<a.childNodes.length;b++){let c=a.childNodes[b];if(c.nodeName.toLowerCase()==="next"){a.removeChild(c);break}}};Cn.domToBlock=$.fh;Cn.domToBlockInternal=Ng;
Cn.domToPrettyText=function(a){a=ae(a).split("<");var b="";for(let c=1;c<a.length;c++){let d=a[c];d[0]==="/"&&(b=b.substring(2));a[c]=b+"<"+d;d[0]!=="/"&&d.slice(-2)!=="/>"&&(b+="  ")}a=a.join("\n");a=a.replace(/(<(\w+)\b[^>]*>[^\n]*)\n *<\/\2>/g,"$1</$2>");return a.replace(/^\n/,"")};Cn.domToText=ae;Cn.domToVariables=bh;Cn.domToWorkspace=$.ch;Cn.loadWorkspaceComment=ah;Cn.saveWorkspaceComment=Ug;Cn.variablesToDom=Vg;
Cn.workspaceToDom=function(a,b=!1){var c=$.sc("xml"),d=Vg($.Bd(a));d.hasChildNodes()&&c.appendChild(d);for(let e of a.getTopComments())c.appendChild(Ug(e,b));a=a.getTopBlocks(!0);for(d=0;d<a.length;d++)c.appendChild(Yg(a[d],b));return c};var kh={fromJsonInternal:function(a){var b=Fb(y.FIELD,a.type,void 0);return b?b.fromJson(a):(console.warn("Blockly could not create a field of type "+a.type+". The field is probably not being registered. This could be because the file is not loaded, the field does not register itself (Issue #1584), or the registration is not being reached."),null)}},Dn={TEST_ONLY:kh};Dn.fromJson=$.lh;Dn.register=jh;Dn.unregister=function(a){Eb(y.FIELD,a)};var zh=class extends rg{constructor(a,b,c){super(rg.SKIP_SETUP);this.svgArrow=this.arrow=this.imageElement=this.menu_=this.selectedMenuItem=null;this.SERIALIZABLE=!0;this.clickTarget_=this.suffixField=this.prefixField=this.generatedOptions=null;this.isInitialized=!1;a!==rg.SKIP_SETUP&&(this.setOptions(a),c&&this.configure_(c),b&&this.setValidator(b))}fromXml(a){this.isOptionListDynamic()&&this.getOptions(!1);this.setValue(a.textContent)}loadState(a){this.loadLegacyState(zh,a)||(this.isOptionListDynamic()&&
this.getOptions(!1),this.setValue(a))}initView(){this.shouldAddBorderRect_()?this.createBorderRect_():this.clickTarget_=this.sourceBlock_.getSvgRoot();this.createTextElement_();this.imageElement=r(q.IMAGE,{},this.fieldGroup_);this.getConstants().FIELD_DROPDOWN_SVG_ARROW?this.createSVGArrow_():this.createTextArrow_();this.borderRect_&&n(this.borderRect_,"blocklyDropdownRect");this.fieldGroup_&&(n(this.fieldGroup_,"blocklyField"),n(this.fieldGroup_,"blocklyDropdownField"));this.recomputeAriaContext();
this.isInitialized=!0}isFullBlockField(){var a;return!this.shouldAddBorderRect_()&&!((a=this.getSourceBlock())==null||!a.isSimpleReporter())}shouldAddBorderRect_(){var a;return!this.getConstants().FIELD_DROPDOWN_NO_BORDER_RECT_SHADOW||this.getConstants().FIELD_DROPDOWN_NO_BORDER_RECT_SHADOW&&!((a=this.getSourceBlock())==null?0:a.isShadow())}createTextArrow_(){this.arrow=r(q.TSPAN,{},this.textElement_);var a;this.arrow.appendChild(document.createTextNode(((a=this.getSourceBlock())==null?0:a.RTL)?zh.ARROW_CHAR+
" ":" "+zh.ARROW_CHAR));this.getConstants().FIELD_TEXT_BASELINE_CENTER&&this.arrow.setAttribute("dominant-baseline","central");var b;((b=this.getSourceBlock())==null?0:b.RTL)?this.getTextElement().insertBefore(this.arrow,this.textContent_):this.getTextElement().appendChild(this.arrow)}createSVGArrow_(){this.svgArrow=r(q.IMAGE,{height:this.getConstants().FIELD_DROPDOWN_SVG_ARROW_SIZE+"px",width:this.getConstants().FIELD_DROPDOWN_SVG_ARROW_SIZE+"px"},this.fieldGroup_);l(this.svgArrow,p.HIDDEN,!0);this.svgArrow.setAttributeNS("http://www.w3.org/1999/xlink",
"xlink:href",this.getConstants().FIELD_DROPDOWN_SVG_ARROW_DATAURI)}showEditor_(a){var b=this.getSourceBlock();if(!b)throw new Dj;this.dropdownCreate();this.menu_&&(this.menu_.openingCoords=a&&typeof a.clientX==="number"?new D(a.clientX,a.clientY):null,Xe(),a=this.menu_.render(Qe),n(a,"blocklyDropdownMenu"),this.getConstants().FIELD_DROPDOWN_COLOURED_DIV&&(b=b.getColour(),a=this.sourceBlock_.getColourTertiary(),Ye(b,a)),bf(this,this.dropdownDispose_.bind(this)),Qe.style.height=`${this.menu_.getSize().height}px`,
this.menu_.focus(),this.selectedMenuItem&&this.menu_.setHighlighted(this.selectedMenuItem),this.applyColour(),l(this.getFocusableElement(),p.EXPANDED,!0))}dropdownCreate(){var a=this.getSourceBlock();if(!a)throw new Dj;var b=new Ig;b.setRole(Ka.LISTBOX);this.menu_=b;l(this.getFocusableElement(),p.CONTROLS,this.menu_.getId());var c=this.getOptions(!1);this.selectedMenuItem=null;for(let f=0;f<c.length;f++){var d=c[f];if(d===zh.SEPARATOR){b.addChild(new Jg);continue}let [g,h]=d;d=this.computeOptionAriaLabel(d,
f);if(mh(g)){var e=new Image(g.width,g.height);e.src=g.src;e.alt=g.alt}else e=g;d=new Kg(e,h,d);d.setRole(Ka.OPTION);d.setRightToLeft(a.RTL);d.setCheckable(!0);b.addChild(d);d.setChecked(h===this.value_);h===this.value_&&(this.selectedMenuItem=d);d.onAction(this.handleMenuActionEvent,this)}}dropdownDispose_(){this.menu_&&this.menu_.dispose();this.selectedMenuItem=this.menu_=null;this.applyColour();l(this.getFocusableElement(),p.EXPANDED,!1)}handleMenuActionEvent(a){pf(this,!0);this.onItemSelected_(this.menu_,
a)}onItemSelected_(a,b){this.setValue(b.getValue())}isOptionListDynamic(){return typeof this.menuGenerator_==="function"}getOptions(a){if(!this.menuGenerator_)throw TypeError("A menu generator was never defined.");if(Array.isArray(this.menuGenerator_))return this.menuGenerator_;if(a&&this.generatedOptions)return this.generatedOptions;this.generatedOptions=this.menuGenerator_();this.validateOptions(this.generatedOptions);return this.generatedOptions}setOptions(a){Array.isArray(a)?(this.validateOptions(a),
a=this.trimOptions(a),this.menuGenerator_=a.options,this.prefixField=a.prefix||null,this.suffixField=a.suffix||null):this.menuGenerator_=a;this.selectedOption=this.getOptions(!1)[0];this.setValue(this.selectedOption[1])}doClassValidation_(a){return this.getOptions(!0).some(b=>b[1]===a)?a:(this.sourceBlock_&&console.warn("Cannot set the dropdown's value to an unavailable option. Block type: "+this.sourceBlock_.type+", Field name: "+this.name+", Value: "+a),null)}doValueUpdate_(a){super.doValueUpdate_(a);
a=this.getOptions(!0);for(let b=0,c;c=a[b];b++)c[1]===this.value_&&(this.selectedOption=c);this.isInitialized&&this.recomputeAriaContext()}applyColour(){var a=this.sourceBlock_;this.borderRect_&&(this.borderRect_.setAttribute("stroke",a.getColourTertiary()),this.menu_?this.borderRect_.setAttribute("fill",a.getColourTertiary()):this.borderRect_.setAttribute("fill","transparent"));a&&this.arrow&&(a.isShadow()?this.arrow.style.fill=a.getColourSecondary():this.arrow.style.fill=a.getColour())}render_(){this.getTextContent().nodeValue=
"";this.imageElement.style.display="none";var a=this.selectedOption&&this.selectedOption[0];mh(a)?this.renderSelectedImage(a):this.renderSelectedText();this.positionBorderRect_()}renderSelectedImage(a){var b=this.getSourceBlock();if(!b)throw new Dj;this.imageElement.style.display="";this.imageElement.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a.src);this.imageElement.setAttribute("height",String(a.height));this.imageElement.setAttribute("width",String(a.width));var c=Number(a.height);
a=Number(a.width);var d=!!this.borderRect_,e=Math.max(d?this.getConstants().FIELD_DROPDOWN_BORDER_RECT_HEIGHT:0,c+zh.IMAGE_Y_PADDING);d=d?this.getConstants().FIELD_BORDER_RECT_X_PADDING:0;var f=this.svgArrow?this.positionSVGArrow(a+d,e/2-this.getConstants().FIELD_DROPDOWN_SVG_ARROW_SIZE/2):Wa(this.arrow);this.size_=new ic(a+f+d*2,e);var g=0;b.RTL?this.imageElement.setAttribute("x",`${d+f}`):(g=a+f,this.getTextElement().setAttribute("text-anchor","end"),this.imageElement.setAttribute("x",`${d}`));
this.imageElement.setAttribute("y",String(e/2-c/2));this.positionTextElement_(g+d,a+f)}renderSelectedText(){this.getTextContent().nodeValue=this.getDisplayText_();var a=this.getTextElement();n(a,"blocklyDropdownText");a.setAttribute("text-anchor","start");var b=!!this.borderRect_;a=Math.max(b?this.getConstants().FIELD_DROPDOWN_BORDER_RECT_HEIGHT:0,this.getConstants().FIELD_TEXT_HEIGHT);var c=Wa(this.getTextElement());b=b?this.getConstants().FIELD_BORDER_RECT_X_PADDING:0;var d=0;this.svgArrow&&(d=
this.positionSVGArrow(c+b,a/2-this.getConstants().FIELD_DROPDOWN_SVG_ARROW_SIZE/2));this.size_=new ic(c+d+b*2,a);this.positionTextElement_(b,c)}positionSVGArrow(a,b){if(!this.svgArrow)return 0;var c=this.getSourceBlock();if(!c)throw new Dj;var d=this.borderRect_?this.getConstants().FIELD_BORDER_RECT_X_PADDING:0,e=this.getConstants().FIELD_DROPDOWN_SVG_ARROW_PADDING,f=this.getConstants().FIELD_DROPDOWN_SVG_ARROW_SIZE;this.svgArrow.setAttribute("transform","translate("+(c.RTL?d:a+e)+","+b+")");return f+
e}getText_(){if(!this.selectedOption)return null;var a=this.selectedOption[0];if(mh(a))return a.alt;if(typeof HTMLElement!=="undefined"&&a instanceof HTMLElement){let b;return a.title||((b=a.ariaLabel)!=null?b:a.innerText)}if(typeof a==="string")return a;console.warn("Can't get text for existing dropdown option. If you're using HTMLElement dropdown options in node, ensure you're using jsdom-global or similar.");return null}static fromJson(a){if(!a.options)throw Error("options are required for the dropdown field. The options property must be assigned an array of [humanReadableValue, languageNeutralValue] tuples.");
return new this(a.options,void 0,a)}trimOptions(a){var b=!1,c=a.map(g=>{if(g===zh.SEPARATOR)return b=!0,g;var [h,m,z]=g;if(typeof h==="string")return g=[hg(h),m],z&&g.push(hg(z)),g;b=!0;g=[mh(h)?Object.assign({},h,{alt:hg(h.alt)}):h,m];z&&g.push(hg(z));return g});if(b||a.length<2)return{options:c};var d=c.map(([g])=>g),e=tf(d);a=uf(d,e);var f=vf(d,e);if(!a&&!f||e<=a+f)return{options:c};e=a?d[0].substring(0,a-1):void 0;d=f?d[0].substr(1-f):void 0;return{options:this.applyTrim(c,a,f),prefix:e,suffix:d}}applyTrim(a,
b,c){return a.map(([d,e,f])=>{d=d.substring(b,d.length-c);return f!==void 0?[d,e,f]:[d,e]})}validateOptions(a){if(!Array.isArray(a))throw TypeError("FieldDropdown options must be an array.");if(!a.length)throw TypeError("FieldDropdown options must not be an empty array.");var b=!1;for(let c=0;c<a.length;c++){let d=a[c];Array.isArray(d)||d===zh.SEPARATOR?typeof d[1]!=="string"?(b=!0,console.error(`Invalid option[${c}]: Each FieldDropdown option id must be a string.
          Found ${d[1]} in: ${d}`)):!d[0]||typeof d[0]==="string"||mh(d[0])||typeof HTMLElement!=="undefined"&&d[0]instanceof HTMLElement?d[2]&&typeof d[2]!=="string"&&(b=!0,console.error(`Invalid option[${c}]: Each FieldDropdown option ARIA label must be a string.
          Found ${d[2]} in: ${d}`)):(b=!0,console.error(`Invalid option[${c}]: Each FieldDropdown option must have a string
          label, image description, or HTML element. Found ${d[0]} in: ${d}`)):(b=!0,console.error(`Invalid option[${c}]: Each FieldDropdown option must be an array or
          the string literal 'separator'. Found: ${d}`))}if(b)throw TypeError("Found invalid FieldDropdown options.");}getAriaTypeName(){return this.ariaTypeName||$.C.ARIA_TYPE_FIELD_DROPDOWN}getAriaValue(){return this.getSelectedAriaLabel()||this.getText()||$.C.FIELD_LABEL_EMPTY}getSelectedAriaLabel(){if(!this.selectedOption)return null;var a=this.selectedOption;a=this.computeOptionAriaLabel(a,this.getOptions(!1).indexOf(a));return typeof a==="string"?a:null}recomputeAriaContext(){if(!super.recomputeAriaContext())return!1;
var a=this.getFocusableElement();l(a,p.HASPOPUP,"listbox");l(a,p.EXPANDED,!!this.menu_);return!0}computeOptionAriaLabel(a,b){if(a===zh.SEPARATOR)return"";var [c,,d]=a;if(typeof d==="string"&&d.trim())return d;a=null;if(mh(c)){let e;a=(e=c.ariaLabel)!=null?e:c.alt}else if(typeof HTMLElement!=="undefined"&&c instanceof HTMLElement){let e;a=(e=c.ariaLabel)!=null?e:c.title||c.innerText}else typeof c==="string"&&(a=c);return a&&a.trim()?a:$.C.FIELD_LABEL_OPTION_INDEX.replace("%1",String(b+1))}};
zh.SEPARATOR="separator";zh.ARROW_CHAR="\u25be";zh.IMAGE_Y_OFFSET=5;zh.IMAGE_Y_PADDING=zh.IMAGE_Y_OFFSET*2;jh("field_dropdown",zh);var L,O=L||(L={});O[O.WIN_KEY_FF_LINUX=0]="WIN_KEY_FF_LINUX";O[O.MAC_ENTER=3]="MAC_ENTER";O[O.BACKSPACE=8]="BACKSPACE";O[O.TAB=9]="TAB";O[O.NUM_CENTER=12]="NUM_CENTER";O[O.ENTER=13]="ENTER";O[O.SHIFT=16]="SHIFT";O[O.CTRL=17]="CTRL";O[O.ALT=18]="ALT";O[O.PAUSE=19]="PAUSE";O[O.CAPS_LOCK=20]="CAPS_LOCK";O[O.ESC=27]="ESC";O[O.SPACE=32]="SPACE";O[O.PAGE_UP=33]="PAGE_UP";O[O.PAGE_DOWN=34]="PAGE_DOWN";O[O.END=35]="END";O[O.HOME=36]="HOME";O[O.LEFT=37]="LEFT";O[O.UP=38]="UP";O[O.RIGHT=39]="RIGHT";
O[O.DOWN=40]="DOWN";O[O.PLUS_SIGN=43]="PLUS_SIGN";O[O.PRINT_SCREEN=44]="PRINT_SCREEN";O[O.INSERT=45]="INSERT";O[O.DELETE=46]="DELETE";O[O.ZERO=48]="ZERO";O[O.ONE=49]="ONE";O[O.TWO=50]="TWO";O[O.THREE=51]="THREE";O[O.FOUR=52]="FOUR";O[O.FIVE=53]="FIVE";O[O.SIX=54]="SIX";O[O.SEVEN=55]="SEVEN";O[O.EIGHT=56]="EIGHT";O[O.NINE=57]="NINE";O[O.FF_SEMICOLON=59]="FF_SEMICOLON";O[O.FF_EQUALS=61]="FF_EQUALS";O[O.FF_DASH=173]="FF_DASH";O[O.FF_HASH=163]="FF_HASH";O[O.QUESTION_MARK=63]="QUESTION_MARK";
O[O.AT_SIGN=64]="AT_SIGN";O[O.A=65]="A";O[O.B=66]="B";O[O.C=67]="C";O[O.D=68]="D";O[O.E=69]="E";O[O.F=70]="F";O[O.G=71]="G";O[O.H=72]="H";O[O.I=73]="I";O[O.J=74]="J";O[O.K=75]="K";O[O.L=76]="L";O[O.M=77]="M";O[O.N=78]="N";O[O.O=79]="O";O[O.P=80]="P";O[O.Q=81]="Q";O[O.R=82]="R";O[O.S=83]="S";O[O.T=84]="T";O[O.U=85]="U";O[O.V=86]="V";O[O.W=87]="W";O[O.X=88]="X";O[O.Y=89]="Y";O[O.Z=90]="Z";O[O.META=91]="META";O[O.WIN_KEY_RIGHT=92]="WIN_KEY_RIGHT";O[O.CONTEXT_MENU=93]="CONTEXT_MENU";
O[O.NUM_ZERO=96]="NUM_ZERO";O[O.NUM_ONE=97]="NUM_ONE";O[O.NUM_TWO=98]="NUM_TWO";O[O.NUM_THREE=99]="NUM_THREE";O[O.NUM_FOUR=100]="NUM_FOUR";O[O.NUM_FIVE=101]="NUM_FIVE";O[O.NUM_SIX=102]="NUM_SIX";O[O.NUM_SEVEN=103]="NUM_SEVEN";O[O.NUM_EIGHT=104]="NUM_EIGHT";O[O.NUM_NINE=105]="NUM_NINE";O[O.NUM_MULTIPLY=106]="NUM_MULTIPLY";O[O.NUM_PLUS=107]="NUM_PLUS";O[O.NUM_MINUS=109]="NUM_MINUS";O[O.NUM_PERIOD=110]="NUM_PERIOD";O[O.NUM_DIVISION=111]="NUM_DIVISION";O[O.F1=112]="F1";O[O.F2=113]="F2";O[O.F3=114]="F3";
O[O.F4=115]="F4";O[O.F5=116]="F5";O[O.F6=117]="F6";O[O.F7=118]="F7";O[O.F8=119]="F8";O[O.F9=120]="F9";O[O.F10=121]="F10";O[O.F11=122]="F11";O[O.F12=123]="F12";O[O.NUMLOCK=144]="NUMLOCK";O[O.SCROLL_LOCK=145]="SCROLL_LOCK";O[O.FIRST_MEDIA_KEY=166]="FIRST_MEDIA_KEY";O[O.LAST_MEDIA_KEY=183]="LAST_MEDIA_KEY";O[O.SEMICOLON=186]="SEMICOLON";O[O.DASH=189]="DASH";O[O.EQUALS=187]="EQUALS";O[O.COMMA=188]="COMMA";O[O.PERIOD=190]="PERIOD";O[O.SLASH=191]="SLASH";O[O.APOSTROPHE=192]="APOSTROPHE";
O[O.TILDE=192]="TILDE";O[O.SINGLE_QUOTE=222]="SINGLE_QUOTE";O[O.OPEN_SQUARE_BRACKET=219]="OPEN_SQUARE_BRACKET";O[O.BACKSLASH=220]="BACKSLASH";O[O.CLOSE_SQUARE_BRACKET=221]="CLOSE_SQUARE_BRACKET";O[O.WIN_KEY=224]="WIN_KEY";O[O.MAC_FF_META=224]="MAC_FF_META";O[O.MAC_WK_CMD_LEFT=91]="MAC_WK_CMD_LEFT";O[O.MAC_WK_CMD_RIGHT=93]="MAC_WK_CMD_RIGHT";O[O.WIN_IME=229]="WIN_IME";O[O.VK_NONAME=252]="VK_NONAME";O[O.PHANTOM=255]="PHANTOM";O[O.CTRL_CMD=na||oj||nj?O.MAC_WK_CMD_LEFT:O.CTRL]="CTRL_CMD";var En=class{constructor(a){this.workspace=a;var b,c,d;this.svgRoot=r(q.G,{},(d=(b=a.getLayerManager())==null?void 0:b.getDragLayer())!=null?d:(c=a.getLayerManager())==null?void 0:c.getBlockLayer());this.svgRoot.classList.add("blocklyMoveIndicator");a=a.RTL;r(q.CIRCLE,{fill:"white","fill-opacity":"0.8",stroke:"grey","stroke-width":"1",r:20,cx:20*(a?-1:1),cy:20},this.svgRoot);r(q.PATH,{fill:"none",stroke:"black","stroke-linecap":"round","stroke-linejoin":"round","stroke-width":"2",d:"m18 9l3 3l-3 3m-3-3h6M6 9l-3 3l3 3m-3-3h6m0 6l3 3l3-3m-3-3v6m3-15l-3-3l-3 3m3-3v6",
transform:`translate(${(a?-4:1)*8} 8)`},this.svgRoot)}moveTo(a,b){this.svgRoot.setAttribute("transform",`translate(${a+(this.workspace.RTL?20:-20)}, ${b-20})`)}dispose(){Oa(this.svgRoot)}};var ti,Fn=ti||(ti={});Fn[Fn.NONE=0]="NONE";Fn[Fn.UP=1]="UP";Fn[Fn.DOWN=2]="DOWN";Fn[Fn.LEFT=3]="LEFT";Fn[Fn.RIGHT=4]="RIGHT";
var si=class{constructor(){this.totalDelta=new D(0,0);this.stepDistance=20;this.allowedShortcuts=[];this.blurListener=()=>{this.abortMove()};this.moving=!1}canMove(a){return!a.workspace.isReadOnly()&&a.isMovable()}isMoving(){return this.moving}startMove(a,b){if(!this.canMove(a)||this.isMoving())return!1;this.moving=!0;var c=Jb(y.BLOCK_DRAGGER,a.workspace.options,!0);if(!c)throw Error("no Dragger registered");this.dragger=new c(a,a.workspace);this.draggable=this.dragger.onDragStart(b);this.startLocation=
this.draggable.getRelativeToSurfaceXY();this.updateTotalDelta();this.draggable.getFocusableElement().addEventListener("blur",this.blurListener);a=Object.values(x.registry.getRegistry()).flatMap(d=>d.keyCodes).filter(d=>d&&![L.RIGHT,L.LEFT,L.UP,L.DOWN,L.ENTER,L.SPACE,L.ESC,L.M].includes(typeof d==="number"?d:parseInt(`${d.split("+").pop()}`))).filter(d=>!!d);x.registry.register({name:"commitMove",preconditionFn:()=>this.isMoving(),callback:()=>{this.finishMove();return!1},keyCodes:a,allowCollision:!0},
!0);this.scrollCurrentElementIntoView();this.moveIndicator=new En(this.draggable.workspace);this.repositionMoveIndicator();return!0}move(a,b){switch(a){case ti.UP:this.totalDelta.y-=this.stepDistance;break;case ti.DOWN:this.totalDelta.y+=this.stepDistance;break;case ti.LEFT:this.totalDelta.x-=this.stepDistance;break;case ti.RIGHT:this.totalDelta.x+=this.stepDistance}var c;(c=this.dragger)==null||c.onDrag(b,this.totalPixelDelta());this.updateTotalDelta();this.scrollCurrentElementIntoView();this.repositionMoveIndicator();
return!0}finishMove(a){this.preDragEndCleanup();var b;(b=this.dragger)==null||b.onDragEnd(a,this.totalPixelDelta());this.postDragEndCleanup();return!0}abortMove(a){this.preDragEndCleanup();var b;(b=this.dragger)==null||b.onDragRevert(a,this.totalPixelDelta());this.postDragEndCleanup();return!0}setMoveDistance(a){this.stepDistance=a}getAllowedShortcuts(){return this.allowedShortcuts}setAllowedShortcuts(a){this.allowedShortcuts=a}repositionMoveIndicator(){cd().then(()=>{var a,b=(a=this.draggable)==
null?void 0:a.getBoundingRectangle();this.draggable&&"getBoundingRectangleWithoutChildren"in this.draggable&&(b=this.positionForBlockMoveIndicator(this.draggable));if(b){var c,d;(d=this.moveIndicator)==null||d.moveTo(((c=this.draggable)==null?0:c.workspace.RTL)?b.left:b.right,b.top)}})}positionForBlockMoveIndicator(a){for(var b=a.workspace.getNavigator(),c=a,d;d=b.getInNode(c);)c=d;b=b.getSourceBlockFromNode(c);c=a.getBoundingRectangleWithoutChildren().getOrigin().y;for(var e;((e=b)==null?void 0:
e.getBoundingRectangleWithoutChildren().getOrigin().y)!==c;){let h,m;b=(m=(h=b)==null?void 0:h.getParent())!=null?m:null}var f,g;return(g=(f=b)==null?void 0:f.getBoundingRectangleWithoutChildren())!=null?g:a.getBoundingRectangleWithoutChildren()}preDragEndCleanup(){x.registry.unregister("commitMove");var a;(a=this.draggable)==null||a.getFocusableElement().removeEventListener("blur",this.blurListener)}postDragEndCleanup(){var a;(a=this.moveIndicator)==null||a.dispose();this.startLocation=this.dragger=
this.draggable=this.moveIndicator=void 0;this.totalDelta=new D(0,0);this.moving=!1}totalPixelDelta(){var a,b,c=(b=(a=this.draggable)==null?void 0:a.workspace.scale)!=null?b:1;return new D(this.totalDelta.x*c,this.totalDelta.y*c)}scrollCurrentElementIntoView(){if(this.draggable){var a=this.draggable.getBoundingRectangle();this.draggable.workspace.scrollBoundsIntoView(a)}}updateTotalDelta(){this.draggable&&this.startLocation&&(this.totalDelta=new D(this.draggable.getRelativeToSurfaceXY().x-this.startLocation.x,
this.draggable.getRelativeToSurfaceXY().y-this.startLocation.y))}};si.mover=new si;var Gn=class{constructor(a,b,c,d){this.name=a;this.startHats=!1;this.blockStyles=b||Object.create(null);this.categoryStyles=c||Object.create(null);this.componentStyles=d||Object.create(null);this.fontStyle=Object.create(null);A(y.THEME,a,this,!0)}getClassName(){return this.name+"-theme"}setBlockStyle(a,b){this.blockStyles[a]=b}setCategoryStyle(a,b){this.categoryStyles[a]=b}getComponentStyle(a){a=this.componentStyles[a];if(!a)return null;if(typeof a==="string"){let b=this.getComponentStyle(a);if(b)return b}return`${a}`}setComponentStyle(a,
b){this.componentStyles[a]=b}setFontStyle(a){this.fontStyle=a}setStartHats(a){this.startHats=a}static defineTheme(a,b){a=a.toLowerCase();var c=new Gn(a),d=b.base;if(d){if(typeof d==="string"){let e;d=(e=Fb(y.THEME,d,void 0))!=null?e:void 0}d instanceof Gn&&(db(c,d),c.name=a)}db(c.blockStyles,b.blockStyles);db(c.categoryStyles,b.categoryStyles);db(c.componentStyles,b.componentStyles);db(c.fontStyle,b.fontStyle);b.startHats!==null&&(c.startHats=b.startHats);return c}};var Hn=new Gn("classic",{colour_blocks:{colourPrimary:"20"},list_blocks:{colourPrimary:"260"},logic_blocks:{colourPrimary:"210"},loop_blocks:{colourPrimary:"120"},math_blocks:{colourPrimary:"230"},procedure_blocks:{colourPrimary:"290"},text_blocks:{colourPrimary:"160"},variable_blocks:{colourPrimary:"330"},variable_dynamic_blocks:{colourPrimary:"310"},hat_blocks:{colourPrimary:"330",hat:"cap"}},{colour_category:{colour:"20"},list_category:{colour:"260"},logic_category:{colour:"210"},loop_category:{colour:"120"},
math_category:{colour:"230"},procedure_category:{colour:"290"},text_category:{colour:"160"},variable_category:{colour:"330"},variable_dynamic_category:{colour:"310"}});var In=class{constructor(a){this.gridPattern=null;this.getMetrics=this.setMetrics=void 0;var b=null,c=!1,d=!1,e=!1,f=!1,g=!1,h=!1,m=!!a.readOnly;if(!m){var z;b=Dc((z=a.toolbox)!=null?z:null);c=Fc(b);d=a.trashcan;d=d===void 0?c:d;e=a.collapse;e=e===void 0?c:e;f=a.comments;f=f===void 0?c:f;g=a.disable;g=g===void 0?c:g;h=a.sounds;h=h===void 0?!0:h}z=a.maxTrashcanContents;d?z===void 0&&(z=32):z=0;var F=!!a.rtl,J=a.horizontalLayout;J===void 0&&(J=!1);var V=a.toolboxPosition!=="end";V=J?V?E.TOP:E.BOTTOM:
V===F?E.RIGHT:E.LEFT;var ja=a.css;ja===void 0&&(ja=!0);var Xa="https://static.blockly.com/media/";a.media&&(Xa=a.media.endsWith("/")?a.media:a.media+"/");var cb=a.oneBasedIndex;cb=cb===void 0?!0:cb;var dj=a.renderer||"thrasos",Us=a.plugins||{},ik=a.modalInputs;ik===void 0&&(ik=!0);this.RTL=F;this.oneBasedIndex=cb;this.collapse=e;this.comments=f;this.disable=g;this.readOnly=m;this.maxBlocks=a.maxBlocks||Infinity;var lp;this.maxInstances=(lp=a.maxInstances)!=null?lp:null;this.modalInputs=ik;this.pathToMedia=
Xa;this.hasCategories=c;this.moveOptions=In.parseMoveOptions(a,c);this.hasScrollbars=!!this.moveOptions.scrollbars;this.hasTrashcan=d;this.maxTrashcanContents=z;this.hasSounds=h;this.hasCss=ja;this.horizontalLayout=J;this.languageTree=b;this.gridOptions=In.parseGridOptions(a);this.zoomOptions=In.parseZoomOptions(a);this.toolboxPosition=V;this.theme=In.parseThemeOptions(a);this.renderer=dj;var mp;this.rendererOverrides=(mp=a.rendererOverrides)!=null?mp:null;var np;this.parentWorkspace=(np=a.parentWorkspace)!=
null?np:null;this.plugins=Us}static parseMoveOptions(a,b){var c=a.move||{},d={};c.scrollbars===void 0&&a.scrollbars===void 0?d.scrollbars=b:typeof c.scrollbars==="object"?(d.scrollbars={horizontal:!!c.scrollbars.horizontal,vertical:!!c.scrollbars.vertical},d.scrollbars.horizontal&&d.scrollbars.vertical?d.scrollbars=!0:d.scrollbars.horizontal||d.scrollbars.vertical||(d.scrollbars=!1)):d.scrollbars=!!c.scrollbars||!!a.scrollbars;d.wheel=d.scrollbars&&c.wheel!==void 0?!!c.wheel:typeof d.scrollbars===
"object";d.drag=d.scrollbars?c.drag===void 0?!0:!!c.drag:!1;return d}static parseZoomOptions(a){a=a.zoom||{};var b={};b.controls=a.controls===void 0?!1:!!a.controls;b.wheel=a.wheel===void 0?!1:!!a.wheel;b.startScale=a.startScale===void 0?1:Number(a.startScale);b.maxScale=a.maxScale===void 0?3:Number(a.maxScale);b.minScale=a.minScale===void 0?.3:Number(a.minScale);b.scaleSpeed=a.scaleSpeed===void 0?1.2:Number(a.scaleSpeed);b.pinch=a.pinch===void 0?b.wheel||b.controls:!!a.pinch;return b}static parseGridOptions(a){a=
a.grid||{};var b={};b.spacing=Number(a.spacing)||0;b.colour=a.colour||"#888";b.length=a.length===void 0?1:Number(a.length);b.snap=b.spacing>0&&!!a.snap;return b}static parseThemeOptions(a){a=a.theme||Hn;return typeof a==="string"?Fb(y.THEME,a,void 0):a instanceof Gn?a:Gn.defineTheme(a.name||"builtin"+Lb(),a)}};var Jn=class{constructor(a,b){this.bubble=a;this.workspace=b;this.startLoc=null}isMovable(){return!0}startDrag(){this.startLoc=this.bubble.getRelativeToSurfaceXY();this.workspace.setResizesEnabled(!1);var a;(a=this.workspace.getLayerManager())==null||a.moveToDragLayer(this.bubble);this.bubble.setDragging&&this.bubble.setDragging(!0);return this.bubble}drag(a){this.bubble.moveDuringDrag(a)}endDrag(){this.workspace.setResizesEnabled(!0);var a;(a=this.workspace.getLayerManager())==null||a.moveOffDragLayer(this.bubble,
100);this.bubble.setDragging(!1)}revertDrag(){this.startLoc&&this.bubble.moveDuringDrag(this.startLoc)}};var Kn,Ln=class{constructor(a,b,c,d,e){this.workspace=a;this.anchor=b;this.ownerRect=c;this.owner=e;this.size=new ic(0,0);this.colour="#ffffff";this.disposed=!1;this.relativeLeft=this.relativeTop=0;this.dragStrategy=new Jn(this,this.workspace);this.ariaLabelProvider=null;this.id=Lb();this.svgRoot=r(q.G,{"class":"blocklyBubble"},a.getBubbleCanvas());a=r(q.G,{"class":"blocklyEmboss"},this.svgRoot);this.tail=r(q.PATH,{"class":"blocklyBubbleTail"},a);this.background=r(q.RECT,{"class":"blocklyDraggable",
x:0,y:0,rx:Kn.BORDER_WIDTH,ry:Kn.BORDER_WIDTH},a);this.contentContainer=r(q.G,{},this.svgRoot);this.focusableElement=d!=null?d:this.svgRoot;this.focusableElement.setAttribute("id",this.id);k(this.background,"pointerdown",this,this.onMouseDown);k(this.focusableElement,"keydown",this,this.onKeyDown);this.recomputeAriaContext()}dispose(){Oa(this.svgRoot);this.disposed=!0}setAnchorLocation(a,b=!1){this.anchor=a;b?this.positionByRect(this.ownerRect):this.positionRelativeToAnchor();this.renderTail()}setPositionRelativeToAnchor(a,
b){this.relativeLeft=a;this.relativeTop=b;this.positionRelativeToAnchor();this.renderTail()}getSize(){return this.size}setSize(a,b=!1){a.width=Math.max(a.width,Kn.MIN_SIZE);a.height=Math.max(a.height,Kn.MIN_SIZE);this.size=a;this.background.setAttribute("width",`${a.width}`);this.background.setAttribute("height",`${a.height}`);b?this.positionByRect(this.ownerRect):this.positionRelativeToAnchor();this.renderTail()}getColour(){return this.colour}setColour(a){this.colour=a;this.tail.setAttribute("fill",
a);this.background.setAttribute("fill",a)}onMouseDown(a){var b;(b=this.workspace.getGesture(a))==null||b.handleBubbleStart(a,this);$.t().focusNode(this)}onKeyDown(a){a.key==="Escape"&&this.owner&&(this.owner.setBubbleVisible(!1),$.t().focusNode(this.owner))}positionRelativeToAnchor(){var a=this.anchor.x;a=this.workspace.RTL?a-(this.relativeLeft+this.size.width):a+this.relativeLeft;this.moveTo(a,this.relativeTop+this.anchor.y)}moveTo(a,b){this.svgRoot.setAttribute("transform",`translate(${a}, ${b})`)}moveBy(a,
b){var c=this.getRelativeToSurfaceXY();this.moveTo(c.x+a,c.y+b)}positionByRect(a=new cc(0,0,0,0)){var b=this.workspace.getMetricsManager().getViewMetrics(!0),c=this.getOptimalRelativeLeft(b),d=this.getOptimalRelativeTop(b),e={x:c,y:-this.size.height-this.workspace.getRenderer().getConstants().MIN_BLOCK_HEIGHT},f={x:-this.size.width-30,y:d};d={x:a.getWidth(),y:d};var g={x:c,y:a.getHeight()};c=a.getWidth()<a.getHeight()?d:g;a=a.getWidth()<a.getHeight()?g:d;d=this.getOverlap(e,b);g=this.getOverlap(f,
b);var h=this.getOverlap(c,b);b=this.getOverlap(a,b);b=Math.max(d,g,h,b);d===b?(this.relativeLeft=e.x,this.relativeTop=e.y):g===b?(this.relativeLeft=f.x,this.relativeTop=f.y):h===b?(this.relativeLeft=c.x,this.relativeTop=c.y):(this.relativeLeft=a.x,this.relativeTop=a.y);this.positionRelativeToAnchor()}getOverlap(a,b){var c=this.workspace.RTL?this.anchor.x-a.x-this.size.width:a.x+this.anchor.x;a=a.y+this.anchor.y;return Math.max(0,Math.min(1,(Math.min(c+this.size.width,b.left+b.width)-Math.max(c,b.left))*
(Math.min(a+this.size.height,b.top+b.height)-Math.max(a,b.top))/(this.size.width*this.size.height)))}getOptimalRelativeLeft(a){var b=-this.size.width/4;if(this.size.width>a.width)return b;a=this.getWorkspaceViewRect(a);if(this.workspace.RTL){var c=this.anchor.x-b;c-this.size.width<a.left?b=-(a.left-this.anchor.x+this.size.width):c>a.right&&(b=-(a.right-this.anchor.x))}else{c=b+this.anchor.x;let d=c+this.size.width;c<a.left?b=a.left-this.anchor.x:d>a.right&&(b=a.right-this.anchor.x-this.size.width)}return b}getOptimalRelativeTop(a){var b=
-this.size.height/4;if(this.size.height>a.height)return b;var c=this.anchor.y+b,d=c+this.size.height;a=this.getWorkspaceViewRect(a);c<a.top?b=a.top-this.anchor.y:d>a.bottom&&(b=a.bottom-this.anchor.y-this.size.height);return b}getWorkspaceViewRect(a){var b=a.top,c=a.top+a.height,d=a.left;a=a.left+a.width;c-=this.getScrollbarThickness();this.workspace.RTL?d-=this.getScrollbarThickness():a-=this.getScrollbarThickness();return new cc(b,c,d,a)}getScrollbarThickness(){return Ic.scrollbarThickness/this.workspace.scale}renderTail(){var a=
[],b=this.size.width/2,c=this.size.height/2,d=-this.relativeLeft,e=-this.relativeTop;if(b===d&&c===e)a.push("M "+b+","+c);else{e-=c;d-=b;this.workspace.RTL&&(d*=-1);var f=Math.sqrt(e*e+d*d),g=Math.acos(d/f);e<0&&(g=2*Math.PI-g);var h=g+Math.PI/2;h>Math.PI*2&&(h-=Math.PI*2);var m=Math.sin(h);let F=Math.cos(h),J=(this.size.width+this.size.height)/Kn.TAIL_THICKNESS;J=Math.min(J,this.size.width,this.size.height)/4;h=1-Kn.ANCHOR_RADIUS/f;d=b+h*d;e=c+h*e;h=b+J*F;let V=c+J*m;b-=J*F;c-=J*m;m=Ne(this.workspace.RTL?
-Kn.TAIL_ANGLE:Kn.TAIL_ANGLE);m=g+m;m>Math.PI*2&&(m-=Math.PI*2);g=Math.sin(m)*f/Kn.TAIL_BEND;f=Math.cos(m)*f/Kn.TAIL_BEND;a.push("M"+h+","+V);a.push("C"+(h+f)+","+(V+g)+" "+d+","+e+" "+d+","+e);a.push("C"+d+","+e+" "+(b+f)+","+(c+g)+" "+b+","+c)}a.push("z");var z;(z=this.tail)==null||z.setAttribute("d",a.join(" "))}bringToFront(){var a,b=(a=this.svgRoot)==null?void 0:a.parentNode;return this.svgRoot&&(b==null?void 0:b.lastChild)!==this.svgRoot?(b==null||b.appendChild(this.svgRoot),!0):!1}getRelativeToSurfaceXY(){return new D(this.workspace.RTL?
-this.relativeLeft+this.anchor.x-this.size.width:this.anchor.x+this.relativeLeft,this.anchor.y+this.relativeTop)}getBoundingRectangle(){var a=this.getRelativeToSurfaceXY();return new cc(a.y,a.y+this.size.height,a.x,a.x+this.size.width)}getSvgRoot(){return this.svgRoot}moveDuringDrag(a){this.moveTo(a.x,a.y);this.relativeLeft=this.workspace.RTL?this.anchor.x-a.x-this.size.width:a.x-this.anchor.x;this.relativeTop=a.y-this.anchor.y;this.renderTail()}setDragging(){}setDeleteStyle(){}isDeletable(){return!1}showContextMenu(){}isMovable(){return!0}startDrag(){return this.dragStrategy.startDrag()}drag(a){this.dragStrategy.drag(a)}endDrag(){this.dragStrategy.endDrag()}revertDrag(){this.dragStrategy.revertDrag()}select(){pb(this)}unselect(){pb(null)}getFocusableElement(){return this.focusableElement}getFocusableTree(){return this.workspace}onNodeFocus(){this.select();
this.bringToFront();var a=this.getRelativeToSurfaceXY(),b=this.getSize();a=new cc(a.y,a.y+b.height,a.x,a.x+b.width);this.workspace.scrollBoundsIntoView(a)}onNodeBlur(){this.unselect()}canBeFocused(){return!0}getOwner(){return this.owner}recomputeAriaContext(){var a=this.getFocusableElement();if(a){ya(a,Ka.GROUP);var b,c=(b=this.getAriaLabel())==null?void 0:b.trim();l(a,p.LABEL,c?c:$.C.BUBBLE_LABEL_DEFAULT)}}setAriaLabelProvider(a){this.ariaLabelProvider=a;this.recomputeAriaContext()}getAriaLabel(){if(this.ariaLabelProvider){if(typeof this.ariaLabelProvider===
"string")return this.ariaLabelProvider;if(typeof this.ariaLabelProvider==="function")return this.ariaLabelProvider(this)}return null}};Kn=Ln;Ln.BORDER_WIDTH=6;Ln.DOUBLE_BORDER=Kn.BORDER_WIDTH*2;Ln.MIN_SIZE=Kn.DOUBLE_BORDER;Ln.TAIL_THICKNESS=1;Ln.TAIL_ANGLE=20;Ln.TAIL_BEND=4;Ln.ANCHOR_RADIUS=8;var Mn=class extends Ln{constructor(a,b,c,d,e){super(b,c,d,void 0,e);this.workspace=b;this.anchor=c;this.ownerRect=d;this.owner=e;this.autoLayout=!0;b=new In(a);this.validateWorkspaceOptions(b);this.svgDialog=r(q.SVG,{x:Ln.BORDER_WIDTH,y:Ln.BORDER_WIDTH},this.contentContainer);a.parentWorkspace=this.workspace;this.miniWorkspace=this.newWorkspaceSvg(new In(a));this.miniWorkspace.internalIsMutator=!0;a=this.miniWorkspace.createDom("blocklyMutatorBackground");this.svgDialog.appendChild(a);b.languageTree&&
(a.insertBefore(this.miniWorkspace.addFlyout(q.G),this.miniWorkspace.getCanvas()),a=this.miniWorkspace.getFlyout(),a==null||a.init(this.miniWorkspace),a==null||a.show(b.languageTree));n(this.svgRoot,"blocklyMiniWorkspaceBubble");this.miniWorkspace.addChangeListener(this.onWorkspaceChange.bind(this));var f,g;(f=this.miniWorkspace.getFlyout())==null||(g=f.getWorkspace())==null||g.addChangeListener(this.onWorkspaceChange.bind(this));this.updateBubbleSize()}dispose(){this.miniWorkspace.dispose();super.dispose()}getWorkspace(){return this.miniWorkspace}addWorkspaceChangeListener(a){this.miniWorkspace.addChangeListener(a)}validateWorkspaceOptions(a){if(a.hasCategories)throw Error("The miniworkspace bubble does not support toolboxes with categories");
if(a.hasTrashcan)throw Error("The miniworkspace bubble does not support trashcans");if(a.zoomOptions.controls||a.zoomOptions.wheel||a.zoomOptions.pinch)throw Error("The miniworkspace bubble does not support zooming");if(a.moveOptions.scrollbars||a.moveOptions.wheel||a.moveOptions.drag)throw Error("The miniworkspace bubble does not allow scrolling/moving the workspace");if(a.horizontalLayout)throw Error("The miniworkspace bubble does not support horizontal layouts");}onWorkspaceChange(){this.bumpBlocksIntoBounds();
this.updateBubbleSize()}bumpBlocksIntoBounds(){if(!this.miniWorkspace.isDragging()||si.mover.isMoving())for(let a of this.miniWorkspace.getTopBlocks(!1)){let b=a.getRelativeToSurfaceXY();b.y<20&&a.moveBy(0,20-b.y);if(a.RTL){let c=-20,d=this.miniWorkspace.getFlyout();d&&(c-=d.getWidth());b.x>c&&a.moveBy(c-b.x,0)}else b.x<20&&a.moveBy(20-b.x,0)}}updateBubbleSize(){if(!this.miniWorkspace.isDragging()||si.mover.isMoving()){this.autoLayout&&(this.autoLayout=!si.mover.isMoving());var a=this.getSize(),b=
this.calculateWorkspaceSize();Math.abs(a.width-b.width)<Mn.MINIMUM_VIEW_CHANGE&&Math.abs(a.height-b.height)<Mn.MINIMUM_VIEW_CHANGE||(this.svgDialog.setAttribute("width",`${b.width}px`),this.svgDialog.setAttribute("height",`${b.height}px`),this.miniWorkspace.setCachedParentSvgSize(b.width,b.height),this.miniWorkspace.RTL&&this.miniWorkspace.getCanvas().setAttribute("transform",`translate(${b.width}, 0)`),this.setSize(new ic(b.width+Ln.DOUBLE_BORDER,b.height+Ln.DOUBLE_BORDER),this.autoLayout),this.miniWorkspace.resize(),
this.miniWorkspace.recordDragTargets())}}calculateWorkspaceSize(){var a=this.miniWorkspace.getCanvas().getBBox(),b=a.width+Mn.MARGIN;a=a.height+Mn.MARGIN;var c=this.miniWorkspace.getFlyout();if(c){let d=c.getWorkspace().getMetricsManager().getScrollMetrics();a=Math.max(a,d.height+20);b+=c.getWidth()}return new ic(b,a)}updateBlockStyles(){for(var a of this.miniWorkspace.getAllBlocks(!1))a.setStyle(a.getStyleName());var b;if(a=(b=this.miniWorkspace.getFlyout())==null?void 0:b.getWorkspace())for(let c of a.getAllBlocks(!1))c.setStyle(c.getStyleName())}moveDuringDrag(a){super.moveDuringDrag(a);
this.autoLayout=!1}moveTo(a,b){super.moveTo(a,b);this.miniWorkspace.recordDragTargets()}newWorkspaceSvg(){throw Error("The implementation of newWorkspaceSvg should be monkey-patched in by blockly.ts");}performAction(){$.t().focusTree(this.getWorkspace())}};Mn.MINIMUM_VIEW_CHANGE=10;Mn.MARGIN=Ln.DOUBLE_BORDER*3;var Nn=class{constructor(a){this.sourceBlock=a;this.offsetInBlock=new D(0,0);this.workspaceLocation=new D(0,0);this.svgRoot=null;this.tooltip=a;this.id=Lb()}getType(){throw Error("Icons must implement getType");}initView(a){if(!this.svgRoot){var b=this.sourceBlock;this.svgRoot=r(q.G,{"class":"blocklyIconGroup",id:this.id});b.getSvgRoot().appendChild(this.svgRoot);this.updateSvgRootOffset();k(this.svgRoot,"pointerdown",this,a);this.svgRoot.tooltip=this;Hf(this.svgRoot);this.recomputeAriaContext()}}dispose(){this.svgRoot&&
(If(this.svgRoot),delete this.svgRoot.tooltip,Oa(this.svgRoot));this.tooltip=""}getWeight(){return-1}getSize(){return new ic(0,0)}setTooltip(a){this.tooltip=a!=null?a:this.sourceBlock}getTooltip(){return this.tooltip}applyColour(){}updateEditable(){}updateCollapsed(){this.svgRoot&&(this.sourceBlock.isCollapsed()?this.svgRoot.style.display="none":this.svgRoot.style.display="block",xd(this)&&this.setBubbleVisible(!1))}hideForInsertionMarker(){this.svgRoot&&(this.svgRoot.style.display="none")}isShownWhenCollapsed(){return!1}setOffsetInBlock(a){this.offsetInBlock=
a;this.updateSvgRootOffset()}updateSvgRootOffset(){var a;(a=this.svgRoot)==null||a.setAttribute("transform",`translate(${this.offsetInBlock.x}, ${this.offsetInBlock.y})`)}onLocationChange(a){this.workspaceLocation=D.sum(a,this.offsetInBlock)}onClick(){}isClickableInFlyout(){return!0}getFocusableElement(){var a=this.svgRoot;if(!a)throw Error("Attempting to focus uninitialized icon.");return a}getFocusableTree(){return this.sourceBlock.workspace}onNodeFocus(){var a=this.sourceBlock.getBoundingRectangle();
a=new cc(a.top+this.offsetInBlock.y,a.top+this.offsetInBlock.y+this.getSize().height,a.left+this.offsetInBlock.x,a.left+this.offsetInBlock.x+this.getSize().width);this.sourceBlock.workspace.scrollBoundsIntoView(a)}onNodeBlur(){}canBeFocused(){return!0}performAction(){this.onClick();cd().then(()=>{if(xd(this)&&this.bubbleIsVisible()){let a=this.getBubble();a&&$.t().focusNode(a)}})}getSourceBlock(){return this.sourceBlock}showContextMenu(a){this.getSourceBlock().showContextMenu(a)}recomputeAriaContext(){var a=
this.getFocusableElement();if(a){var b,c=(b=this.sourceBlock.workspace.targetWorkspace)==null?void 0:b.getFlyout();if(c&&!this.isClickableInFlyout(c.autoClose))l(a,p.HIDDEN,!0);else{za(a,p.HIDDEN);ya(a,Ka.BUTTON);var d;b=(d=this.getAriaLabel())!=null?d:$.C.ICON_LABEL_DEFAULT;l(a,p.LABEL,b)}}}getAriaLabel(){return null}};$.sh=class extends Nn{constructor(a,b){super(b);this.flyoutBlockTypes=a;this.sourceBlock=b;this.saveConnectionsListener=this.updateWorkspacePid=this.rootBlock=this.miniWorkspaceBubble=null}getType(){return $.sh.TYPE}initView(a){this.svgRoot||(super.initView(a),r(q.RECT,{"class":"blocklyIconShape",rx:"4",ry:"4",height:"16",width:"16"},this.svgRoot),r(q.PATH,{"class":"blocklyIconSymbol",d:"m4.203,7.296 0,1.368 -0.92,0.677 -0.11,0.41 0.9,1.559 0.41,0.11 1.043,-0.457 1.187,0.683 0.127,1.134 0.3,0.3 1.8,0 0.3,-0.299 0.127,-1.138 1.185,-0.682 1.046,0.458 0.409,-0.11 0.9,-1.559 -0.11,-0.41 -0.92,-0.677 0,-1.366 0.92,-0.677 0.11,-0.41 -0.9,-1.559 -0.409,-0.109 -1.046,0.458 -1.185,-0.682 -0.127,-1.138 -0.3,-0.299 -1.8,0 -0.3,0.3 -0.126,1.135 -1.187,0.682 -1.043,-0.457 -0.41,0.11 -0.899,1.559 0.108,0.409z"},
this.svgRoot),r(q.CIRCLE,{"class":"blocklyIconShape",r:"2.7",cx:"8",cy:"8"},this.svgRoot),n(this.svgRoot,"blocklyMutatorIcon"))}dispose(){super.dispose();var a;(a=this.miniWorkspaceBubble)==null||a.dispose()}getWeight(){return $.sh.WEIGHT}getSize(){return new ic(17,17)}applyColour(){super.applyColour();var a;(a=this.miniWorkspaceBubble)==null||a.setColour(this.sourceBlock.getColour());var b;(b=this.miniWorkspaceBubble)==null||b.updateBlockStyles()}updateCollapsed(){super.updateCollapsed();this.sourceBlock.isCollapsed()&&
this.setBubbleVisible(!1)}onLocationChange(a){super.onLocationChange(a);var b;(b=this.miniWorkspaceBubble)==null||b.setAnchorLocation(this.getAnchorLocation())}onClick(){super.onClick();this.sourceBlock.isEditable()&&this.setBubbleVisible(!this.bubbleIsVisible())}isClickableInFlyout(){return!1}bubbleIsVisible(){return!!this.miniWorkspaceBubble}setBubbleVisible(a){var b=this;return(0,M.asyncExecutePromiseGeneratorFunction)(function*(){if(b.bubbleIsVisible()!==a){yield cd();if(a){b.miniWorkspaceBubble=
new Mn(b.getMiniWorkspaceConfig(),b.sourceBlock.workspace,b.getAnchorLocation(),b.getBubbleOwnerRect(),b);b.applyColour();b.createRootBlock();b.addSaveConnectionsListener();let c;(c=b.miniWorkspaceBubble)==null||c.addWorkspaceChangeListener(b.createMiniWorkspaceChangeListener());b.miniWorkspaceBubble.setAriaLabelProvider($.C.WORKSPACE_LABEL_MUTATOR_WORKSPACE)}else{let c;(c=b.miniWorkspaceBubble)==null||c.dispose();b.miniWorkspaceBubble=null;b.saveConnectionsListener&&b.sourceBlock.workspace.removeChangeListener(b.saveConnectionsListener);
b.saveConnectionsListener=null}w(new (u(v.BUBBLE_OPEN))(b.sourceBlock,a,"mutator"));b.recomputeAriaContext()}})}getBubble(){return this.miniWorkspaceBubble}getMiniWorkspaceConfig(){var a,b={disable:!1,media:this.sourceBlock.workspace.options.pathToMedia,rtl:this.sourceBlock.RTL,renderer:this.sourceBlock.workspace.options.renderer,rendererOverrides:(a=this.sourceBlock.workspace.options.rendererOverrides)!=null?a:void 0};this.flyoutBlockTypes.length&&(b.toolbox={kind:"flyoutToolbox",contents:this.flyoutBlockTypes.map(c=>
({kind:"block",type:c}))});return b}getAnchorLocation(){return D.sum(this.workspaceLocation,new D(8.5,8.5))}getBubbleOwnerRect(){var a=this.sourceBlock.getSvgRoot().getBBox();return new cc(a.y,a.y+a.height,a.x,a.x+a.width)}createRootBlock(){if(!this.sourceBlock.decompose)throw Error("Blocks with mutator icons must include a decompose method");this.rootBlock=this.sourceBlock.decompose(this.miniWorkspaceBubble.getWorkspace());for(var a of this.rootBlock.getDescendants(!1))a.queueRender();this.rootBlock.setMovable(!1);
this.rootBlock.setDeletable(!1);var b,c,d,e;a=(e=(b=this.miniWorkspaceBubble)==null?void 0:(c=b.getWorkspace())==null?void 0:(d=c.getFlyout())==null?void 0:d.getWidth())!=null?e:0;this.rootBlock.moveBy(this.rootBlock.RTL?-(a+16):16,16)}addSaveConnectionsListener(){this.sourceBlock.saveConnections&&this.rootBlock&&(this.saveConnectionsListener=()=>{this.sourceBlock.saveConnections&&this.rootBlock&&this.sourceBlock.saveConnections(this.rootBlock)},this.saveConnectionsListener(),this.sourceBlock.workspace.addChangeListener(this.saveConnectionsListener))}createMiniWorkspaceChangeListener(){return a=>
{$.sh.isIgnorableMutatorEvent(a)||this.updateWorkspacePid||(this.updateWorkspacePid=setTimeout(()=>{this.updateWorkspacePid=null;this.recomposeSourceBlock()},0))}}static isIgnorableMutatorEvent(a){return a.isUiEvent||a.type===v.BLOCK_CREATE||a.type===v.BLOCK_CHANGE&&a.element==="disabled"}recomposeSourceBlock(){if(this.rootBlock){if(!this.sourceBlock.compose)throw Error("Blocks with mutator icons must include a compose method");var a=$.gd;a||$.B(!0);var b=Xl.getExtraBlockState_(this.sourceBlock);
this.sourceBlock.compose(this.rootBlock);var c=Xl.getExtraBlockState_(this.sourceBlock);b!==c&&w(new (u(v.BLOCK_CHANGE))(this.sourceBlock,"mutation",null,b,c));$.B(a)}}getWorkspace(){var a;return(a=this.miniWorkspaceBubble)==null?void 0:a.getWorkspace()}getAriaLabel(){return this.bubbleIsVisible()?$.C.ICON_LABEL_MUTATOR_OPEN:$.C.ICON_LABEL_MUTATOR_CLOSED}};$.sh.TYPE=Zg.MUTATOR;$.sh.WEIGHT=1;var nh=Object.create(null),On={allExtensions:nh};$.oh("parent_tooltip_when_inline",function(){var a=this.tooltip;this.setTooltip(function(){var b=this.getParent();return b&&b.getInputsInline()&&b.tooltip||a}.bind(this))});var Pn={TEST_ONLY:On};Pn.apply=wh;Pn.buildTooltipForDropdown=$.yh;Pn.buildTooltipWithFieldText=$.Ah;Pn.isRegistered=uh;Pn.register=$.oh;Pn.registerMixin=$.ph;Pn.registerMutator=$.th;
Pn.runAfterPageLoad=function(a){if(typeof document!=="object")throw Error("runAfterPageLoad() requires browser document.");if(document.readyState==="complete")a();else{let b=setInterval(function(){document.readyState==="complete"&&(clearInterval(b),a())},10)}};Pn.unregister=function(a){uh(a)?delete nh[a]:console.warn('No extension mapping for name "'+a+'" found to unregister')};var Qn={};Qn.arc=Gh;Qn.curve=Bh;Qn.line=Fh;Qn.lineOnAxis=I;Qn.lineTo=Eh;Qn.moveBy=Dh;Qn.moveTo=Ch;Qn.point=H;var Rn={};Rn.Coordinate=D;Rn.KeyCodes=L;Rn.Rect=cc;Rn.Size=ic;Rn.Svg=q;Rn.aria=el;Rn.array=Uk;Rn.browserEvents=Tk;Rn.colour=pn;Rn.deprecation=ml;Rn.dom=gl;Rn.extensions=Pn;Rn.idGenerator=rl;Rn.math=ln;Rn.object=jl;Rn.parsing=qn;Rn.string=nn;Rn.style=tl;Rn.svgMath=ul;Rn.svgPaths=Qn;Rn.toolbox=zl;Rn.userAgent=Sk;Rn.xml=xl;var Sn=class extends Ln{constructor(a,b,c,d){super(a,b,c,void 0,d);this.workspace=a;this.anchor=b;this.ownerRect=c;this.owner=d;this.resizePointerMoveListener=this.resizePointerUpListener=null;this.sizeChangeListeners=[];this.locationChangeListeners=[];this.DEFAULT_SIZE=new ic(160+Ln.DOUBLE_BORDER,80+Ln.DOUBLE_BORDER);this.MIN_SIZE=new ic(45+Ln.DOUBLE_BORDER,20+Ln.DOUBLE_BORDER);this.editable=!0;this.textChangeListener=()=>{this.recomputeAriaContext()};n(this.svgRoot,"blocklyTextInputBubble");this.editor=
new zn(a,this.id,()=>{$.t().focusNode(this)});this.contentContainer.appendChild(this.editor.getDom());this.resizeGroup=this.createResizeHandle(this.svgRoot,a);this.setSize(this.DEFAULT_SIZE,!0);this.addTextChangeListener(this.textChangeListener)}getText(){return this.editor.getText()}setText(a){this.editor.setText(a)}setEditable(a){this.editable=a;this.editor.setEditable(a)}isEditable(){return this.editable}addTextChangeListener(a){this.editor.addTextChangeListener(a)}addSizeChangeListener(a){this.sizeChangeListeners.push(a)}addLocationChangeListener(a){this.locationChangeListeners.push(a)}createResizeHandle(a,
b){a=r(q.IMAGE,{"class":"blocklyResizeHandle",href:`${b.options.pathToMedia}resize-handle.svg`},a);k(a,"pointerdown",this,this.onResizePointerDown);return a}setSize(a,b=!1){a.width=Math.max(a.width,this.MIN_SIZE.width);a.height=Math.max(a.height,this.MIN_SIZE.height);var c=a.width-Ln.DOUBLE_BORDER,d=a.height-Ln.DOUBLE_BORDER;this.editor.updateSize(new ic(c,d),new ic(0,0));this.editor.getDom().setAttribute("x",`${Ln.DOUBLE_BORDER/2}`);this.editor.getDom().setAttribute("y",`${Ln.DOUBLE_BORDER/2}`);
this.resizeGroup.setAttribute("y",`${d}`);this.workspace.RTL?this.resizeGroup.setAttribute("x",`${-Ln.DOUBLE_BORDER}`):this.resizeGroup.setAttribute("x",`${c}`);super.setSize(a,b);this.onSizeChange()}getSize(){return super.getSize()}moveDuringDrag(a){super.moveDuringDrag(a);this.onLocationChange()}setPositionRelativeToAnchor(a,b){super.setPositionRelativeToAnchor(a,b);this.onLocationChange()}positionByRect(a=new cc(0,0,0,0)){super.positionByRect(a);this.onLocationChange()}onResizePointerDown(a){this.bringToFront();
oa(a)||(Sg(this.workspace,a,new D(this.workspace.RTL?-this.getSize().width:this.getSize().width,this.getSize().height)),this.resizePointerUpListener=k(document,"pointerup",this,this.onResizePointerUp),this.resizePointerMoveListener=k(document,"pointermove",this,this.onResizePointerMove),this.workspace.hideChaff());a.stopPropagation()}onResizePointerUp(){ha=null;this.resizePointerUpListener&&(la(this.resizePointerUpListener),this.resizePointerUpListener=null);this.resizePointerMoveListener&&(la(this.resizePointerMoveListener),
this.resizePointerMoveListener=null)}onResizePointerMove(a){a=Tg(this.workspace,a);this.setSize(new ic(this.workspace.RTL?-a.x:a.x,a.y),!1);this.onSizeChange()}onSizeChange(){for(let a of this.sizeChangeListeners)a()}onLocationChange(){for(let a of this.locationChangeListeners)a()}getEditor(){return this.editor}performAction(){$.t().focusNode(this.getEditor())}dispose(){super.dispose();this.editor.removeTextChangeListener(this.textChangeListener)}};ta("\n.blocklyTextInputBubble .blocklyTextarea {\n  background-color: var(--commentFillColour);\n  border: 0;\n  box-sizing: border-box;\n  display: block;\n  outline: 0;\n  padding: 5px;\n  resize: none;\n  width: 100%;\n  height: 100%;\n}\n");var Tn=class{constructor(a){this.connectionChecker=a;this.connections=[];this.bulkCounter=0}addConnection(a,b){b=this.calculateIndexForYPos(b);this.connections.splice(b,0,a)}findIndexOfConnection(a,b){if(!this.connections.length)return-1;var c=this.calculateIndexForYPos(b);if(c>=this.connections.length)return-1;b=a.y;for(var d=c;d>=0&&this.connections[d].y===b;){if(this.connections[d]===a)return d;d--}for(d=c;d<this.connections.length&&this.connections[d].y===b;){if(this.connections[d]===a)return d;
d++}return-1}calculateIndexForYPos(a){if(!this.connections.length)return 0;for(var b=0,c=this.connections.length;b<c;){let d=Math.floor((b+c)/2);if(this.connections[d].y<a)b=d+1;else if(this.connections[d].y>a)c=d;else{b=d;break}}return b}removeConnection(a,b){a=this.findIndexOfConnection(a,b);if(a===-1)throw Error("Unable to find connection in connectionDB.");this.connections.splice(a,1)}reorderConnection(a,b){this.bulkCounter===0&&(this.removeConnection(a,a.y),this.addConnection(a,b))}getNeighbours(a,
b){function c(z){var F=e-d[z].x,J=f-d[z].y;Math.sqrt(F*F+J*J)<=b&&m.push(d[z]);return J<b}var d=this.connections,e=a.x,f=a.y;a=0;for(var g=d.length-2,h=g;a<h;)d[h].y<f?a=h:g=h,h=Math.floor((a+g)/2);var m=[];g=a=h;if(d.length){for(;a>=0&&c(a);)a--;do g++;while(g<d.length&&c(g))}return m}isInYRange(a,b,c){return Math.abs(this.connections[a].y-b)<=c}searchForClosest(a,b,c){if(!this.connections.length)return{connection:null,radius:b};var d=a.y,e=a.x;a.x=e+c.x;a.y=d+c.y;var f=this.calculateIndexForYPos(a.y);
c=null;for(var g=b,h,m=f-1;m>=0&&this.isInYRange(m,a.y,b);)h=this.connections[m],this.connectionChecker.canConnect(a,h,!0,g)&&(c=h,g=h.distanceFrom(a)),m--;for(;f<this.connections.length&&this.isInYRange(f,a.y,b);)h=this.connections[f],this.connectionChecker.canConnect(a,h,!0,g)&&(c=h,g=h.distanceFrom(a)),f++;a.x=e;a.y=d;return{connection:c,radius:g}}beginBulkUpdates(){this.bulkCounter++}endBulkUpdates(){if(this.bulkCounter===0)throw Error("Bulk updates are already ended.");this.bulkCounter--;this.bulkCounter===
0&&this.reorderConnections()}reorderConnections(){this.connections.sort((a,b)=>a.y-b.y)}static init(a){var b=[];b[G.INPUT_VALUE]=new Tn(a);b[G.OUTPUT_VALUE]=new Tn(a);b[G.NEXT_STATEMENT]=new Tn(a);b[G.PREVIOUS_STATEMENT]=new Tn(a);return b}};var Un=class{constructor(a,b){this.type=b;this.targetConnection=null;this.disposed=!1;this.shadowDom=this.check=null;this.y=this.x=0;this.shadowState=null;this.sourceBlock_=a;if(a.id.includes("_connection"))throw Error(`Connection ID indicator is contained in block ID. This will cause problems with focus: ${a.id}.`);this.id=`${a.id}_connection_${Lb()}`}connect_(a){var b=G.INPUT_VALUE,c=this.getSourceBlock(),d=a.getSourceBlock();a.isConnected()&&a.disconnectInternal(!1);if(this.isConnected()){let g=
this.stashShadowState(),h=this.targetBlock();if(h.isShadow())h.dispose(!1);else{this.disconnectInternal();var e=h}this.applyShadowState(g)}if(Vb()){var f=new (u(v.BLOCK_MOVE))(d);f.setReason(["connect"])}if(!this||!a)throw Error("Cannot connect null connections.");this.targetConnection=a;a.targetConnection=this;d.setParent(c);f&&(f.recordNew(),w(f));if(e&&(a=this.type===b?e.outputConnection:e.previousConnection))if(d=Un.getConnectionForOrphanedConnection(d,a))a.connect(d);else a.onFailedConnect(this)}dispose(){if(this.isConnected()){this.isSuperior()&&
this.setShadowStateInternal();let a=this.targetBlock();a&&!a.isDeadOrDying()&&a.unplug()}this.disposed=!0}getSourceBlock(){return this.sourceBlock_}isSuperior(){return this.type===G.INPUT_VALUE||this.type===G.NEXT_STATEMENT}isConnected(){return!!this.targetConnection}getConnectionChecker(){return this.sourceBlock_.workspace.connectionChecker}onFailedConnect(){}connect(a){if(this.targetConnection===a)return!0;if(this.getConnectionChecker().canConnect(this,a,!1)){let b=$.gd;b||$.B(!0);this.isSuperior()?
this.connect_(a):a.connect_(this);$.B(b)}return this.isConnected()}disconnect(){this.disconnectInternal()}disconnectInternal(a=!0){var {parentConnection:b,childConnection:c}=this.getParentAndChildConnections();if(!b||!c)throw Error("Source connection not connected.");var d=$.gd;d||$.B(!0);if(Vb()){var e=new (u(v.BLOCK_MOVE))(c.getSourceBlock());e.setReason(["disconnect"])}var f=this.targetConnection;f&&(f.targetConnection=null);this.targetConnection=null;a&&c.getSourceBlock().setParent(null);e&&(e.recordNew(),
w(e));c.getSourceBlock().isShadow()||b.respawnShadow_();$.B(d)}getParentAndChildConnections(){return this.targetConnection?this.isSuperior()?{parentConnection:this,childConnection:this.targetConnection}:{parentConnection:this.targetConnection,childConnection:this}:{}}respawnShadow_(){this.createShadowBlock(!0)}reconnect(a,b){if(this.getSourceBlock().isDeadOrDying())return!1;var c;b=(c=a.getInput(b))==null?void 0:c.connection;c=this.targetBlock();return c&&c!==a||!b||b.targetConnection===this?!1:(b.isConnected()&&
b.disconnect(),b.connect(this),!0)}targetBlock(){if(this.isConnected()){let a,b;return(b=(a=this.targetConnection)==null?void 0:a.getSourceBlock())!=null?b:null}return null}onCheckChanged_(){!this.isConnected()||this.targetConnection&&this.getConnectionChecker().canConnect(this,this.targetConnection,!1)||(this.isSuperior()?this.targetBlock():this.sourceBlock_).unplug()}setCheck(a){a?(Array.isArray(a)||(a=[a]),this.check=a,this.onCheckChanged_()):this.check=null;return this}getCheck(){return this.check}setShadowDom(a){this.setShadowStateInternal({shadowDom:a})}getShadowDom(a){return a&&
this.targetBlock().isShadow()?Wg(this.targetBlock()):this.shadowDom}setShadowState(a){this.setShadowStateInternal({shadowState:a})}getShadowState(a){return a&&this.targetBlock()&&this.targetBlock().isShadow()?ce(this.targetBlock()):this.shadowState}neighbours(){return[]}getParentInput(){var a=null,b=this.sourceBlock_.inputList;for(let c=0;c<b.length;c++)if(b[c].connection===this){a=b[c];break}return a}toString(){var a=this.sourceBlock_;if(!a)return"Orphan Connection";if(a.outputConnection===this)var b=
"Output Connection of ";else if(a.previousConnection===this)b="Previous Connection of ";else if(a.nextConnection===this)b="Next Connection of ";else{b=null;for(let c=0,d;d=a.inputList[c];c++)if(d.connection===this){b=d;break}if(b)b='Input "'+b.name+'" connection on ';else return console.warn("Connection not actually connected to sourceBlock_"),"Orphan Connection"}return b+a.toDevString()}stashShadowState(){var a=this.getShadowDom(!0),b=this.getShadowState(!0);this.shadowState=this.shadowDom=null;
return{shadowDom:a,shadowState:b}}applyShadowState({shadowDom:a,shadowState:b}){this.shadowDom=a;this.shadowState=b}setShadowStateInternal({shadowDom:a=null,shadowState:b=null}={}){this.shadowDom=a;this.shadowState=b;this.getSourceBlock().isDeadOrDying()||((a=this.targetBlock())?a.isShadow()?(a.dispose(!1),this.respawnShadow_(),this.targetBlock()&&this.targetBlock().isShadow()&&this.serializeShadow(this.targetBlock())):(a=this.createShadowBlock(!1),this.serializeShadow(a),a&&a.dispose(!1)):(this.respawnShadow_(),
this.targetBlock()&&this.targetBlock().isShadow()&&this.serializeShadow(this.targetBlock())))}createShadowBlock(a){var b=this.getSourceBlock(),c=this.getShadowState(),d=this.getShadowDom();if(b.isDeadOrDying()||!c&&!d)return null;if(c)return b=de(c,b.workspace,{parentConnection:a?this:void 0,isShadow:!0,recordUndo:!1});if(d){b=Ng(d,b.workspace);if(a)if(this.type===G.INPUT_VALUE){if(!b.outputConnection)throw Error("Shadow block is missing an output connection");if(!this.connect(b.outputConnection))throw Error("Could not connect shadow block to connection");
}else if(this.type===G.NEXT_STATEMENT){if(!b.previousConnection)throw Error("Shadow block is missing previous connection");if(!this.connect(b.previousConnection))throw Error("Could not connect shadow block to connection");}else throw Error("Cannot connect a shadow block to a previous/output connection");return b}return null}serializeShadow(a){a&&(this.shadowDom=Wg(a),this.shadowState=ce(a))}static getConnectionForOrphanedConnection(a,b){if(b.type===G.OUTPUT_VALUE){a:{b=b.getSourceBlock();for(var c;c=
Hh(a,b);)if(a=c.targetBlock(),!a||a.isShadow()){b=c;break a}b=null}return b}a=a.lastConnectionInStack(!0);c=b.getConnectionChecker();return a&&c.canConnect(b,a,!1)?a:null}};Un.CAN_CONNECT=0;Un.REASON_SELF_CONNECTION=1;Un.REASON_WRONG_TYPE=2;Un.REASON_TARGET_NULL=3;Un.REASON_CHECKS_FAILED=4;Un.REASON_DIFFERENT_WORKSPACES=5;Un.REASON_SHADOW_PARENT=6;Un.REASON_DRAG_CHECKS_FAILED=7;Un.REASON_PREVIOUS_AND_OUTPUT=8;var Vn=class extends Error{constructor(a){super(`Tried to append an icon of type ${a.getType()} when an icon of that type already exists on the block. Use getIcon to access the existing icon.`);this.icon=a}},Wn={};Wn.DuplicateIconType=Vn;var Yn;Yn=$.Xn||($.Xn={});Yn[Yn.LEFT=-1]="LEFT";Yn[Yn.CENTRE=0]="CENTRE";Yn[Yn.RIGHT=1]="RIGHT";var Zn=[];Zn[G.INPUT_VALUE]=G.OUTPUT_VALUE;Zn[G.OUTPUT_VALUE]=G.INPUT_VALUE;Zn[G.NEXT_STATEMENT]=G.PREVIOUS_STATEMENT;Zn[G.PREVIOUS_STATEMENT]=G.NEXT_STATEMENT;var Ri=class extends Un{constructor(a,b){super(a,b);this.highlighted=!1;this.targetConnection=null;this.db=a.workspace.connectionDBList[b];this.dbOpposite=a.workspace.connectionDBList[Zn[b]];this.offsetInBlock=new D(0,0);this.trackedState=Ri.TrackedState.WILL_TRACK}dispose(){super.dispose();this.trackedState===Ri.TrackedState.TRACKED&&this.db.removeConnection(this,this.y);var a,b;(b=(a=this.sourceBlock_.pathObject).removeConnectionHighlight)==null||b.call(a,this)}getSourceBlock(){return super.getSourceBlock()}targetBlock(){return super.targetBlock()}distanceFrom(a){var b=
this.x-a.x;a=this.y-a.y;return Math.sqrt(b*b+a*a)}bumpAwayFrom(a,b=!1){if(!this.sourceBlock_.workspace.isDragging()){var c=$.Og.snapRadius+Math.floor(Math.random()*10),d=$.Og.snapRadius+Math.floor(Math.random()*10),e=a.sourceBlock_.getRootBlock(),f=this.sourceBlock_.getRootBlock();if(!e.isInFlyout&&!f.isInFlyout){var g=!0;if(f.isMovable())e.isMovable()&&b&&(d=-d);else if(e.isMovable())g=!1,c=-c,d=-d;else return;b=g?a:this;a=g?this:a;e=g?f:e;e.RTL&&(c=-c);e.moveBy(b.x+c-a.x,b.y+d-a.y,["bump"])}}}moveTo(a,
b){var c=this.x!==a||this.y!==b,d=!1;this.trackedState===Ri.TrackedState.WILL_TRACK?(this.db.addConnection(this,b),this.trackedState=Ri.TrackedState.TRACKED,d=!0):this.trackedState===Ri.TrackedState.TRACKED&&c&&(this.db.reorderConnection(this,b),d=!0);this.x=a;this.y=b;return d}moveBy(a,b){return this.moveTo(this.x+a,this.y+b)}moveToOffset(a){return this.moveTo(a.x+this.offsetInBlock.x,a.y+this.offsetInBlock.y)}setOffsetInBlock(a,b){this.offsetInBlock.x=a;this.offsetInBlock.y=b}getOffsetInBlock(){return this.offsetInBlock}tightenEfficiently(){var a=
this.targetConnection,b=this.targetBlock();a&&b&&(a=D.difference(this.offsetInBlock,a.offsetInBlock),this.insertionMarker&&(this.type===G.INPUT_VALUE?a.x+=this.insertionMarker.getHeightWidth().width:a.y+=this.insertionMarker.getHeightWidth().height),b.translate(a.x,a.y))}closest(a,b){return this.dbOpposite.searchForClosest(this,a,b)}setAriaRole(a){var b=this.type===G.INPUT_VALUE?$.C.INPUT_LABEL_VALUE:$.C.INPUT_LABEL_STATEMENT;ya(a,Ka.FIGURE);l(a,p.ROLEDESCRIPTION,b)}recomputeAriaContext(a){this.setAriaRole(a);
var b,c,d,e=(d=this.getParentInput())!=null?d:(b=this.getSourceBlock().getTopStackBlock().previousConnection)==null?void 0:(c=b.targetConnection)==null?void 0:c.getParentInput();if(e){var f;b=(f=e==null?void 0:e.getAriaLabelText())!=null?f:Ee(e.getSourceBlock(),e,!0).join(", ");this.type===G.NEXT_STATEMENT?l(a,p.LABEL,$.C.INPUT_LABEL_END_STATEMENT.replace("%1",b)):l(a,p.LABEL,b)}else l(a,p.LABEL,$.C.INPUT_LABEL_EMPTY)}highlight(){this.highlighted=!0;var a=this.findHighlightSvg();a&&(n(a,"blocklyHighlightedConnectionPathVisible"),
requestAnimationFrame(()=>{var b=a.parentElement;if(b)for(;a.nextSibling;)b.insertBefore(a.nextSibling,a)}),this.recomputeAriaContext(a))}unhighlight(){this.highlighted=!1;var a=this.findHighlightSvg();a&&Ma(a,"blocklyHighlightedConnectionPathVisible")}isHighlighted(){return this.highlighted}setTracking(a){a&&this.trackedState===Ri.TrackedState.TRACKED||!a&&this.trackedState===Ri.TrackedState.UNTRACKED||this.sourceBlock_.isInFlyout||(a?(this.db.addConnection(this,this.y),this.trackedState=Ri.TrackedState.TRACKED):
(this.trackedState===Ri.TrackedState.TRACKED&&this.db.removeConnection(this,this.y),this.trackedState=Ri.TrackedState.UNTRACKED))}stopTrackingAll(){this.setTracking(!1);if(this.targetConnection){let a=this.targetBlock().getDescendants(!1);for(let b=0;b<a.length;b++){let c=a[b],d=c.getConnections_(!0);for(let e=0;e<d.length;e++)d[e].setTracking(!1);for(let e of c.getIcons())xd(e)&&e.setBubbleVisible(!1)}}}startTrackingAll(){this.setTracking(!0);var a=[];if(this.type!==G.INPUT_VALUE&&this.type!==G.NEXT_STATEMENT)return a;
var b=this.targetBlock();if(b){let c;b.isCollapsed()?(c=[],b.outputConnection&&c.push(b.outputConnection),b.nextConnection&&c.push(b.nextConnection),b.previousConnection&&c.push(b.previousConnection)):c=b.getConnections_(!0);for(let d=0;d<c.length;d++)a.push(...c[d].startTrackingAll());a.length||(a=[b])}return a}onFailedConnect(a){var b=this.getSourceBlock();if($.Qc){let c=$.gd;setTimeout(function(){b.isDisposed()||b.getParent()||($.B(c),this.bumpAwayFrom(a),$.B(!1))}.bind(this),$.Og.bumpDelay)}}disconnectInternal(a=
!0){var {parentConnection:b,childConnection:c}=this.getParentAndChildConnections();if(b&&c){var d=$.gd;d||$.B(!0);var e=b.getSourceBlock(),f=c.getSourceBlock();super.disconnectInternal(a);e.queueRender();f.updateDisabled();f.queueRender();f.getSvgRoot().style.display="block";$.B(d)}}respawnShadow_(){super.respawnShadow_();var a=this.targetBlock();a&&(a.initSvg(),a.queueRender())}neighbours(a){return this.dbOpposite.getNeighbours(this,a)}connect_(a){super.connect_(a);var b=this.getSourceBlock();a=
a.getSourceBlock();b.updateDisabled();a.updateDisabled();a.queueRender();if(b=b.getInputWithBlock(a))b=b.isVisible(),a.getSvgRoot().style.display=b?"block":"none"}onCheckChanged_(){!this.isConnected()||this.targetConnection&&this.getConnectionChecker().canConnect(this,this.targetConnection,!1)||(this.isSuperior()?this.targetBlock():this.sourceBlock_).unplug()}setCheck(a){super.setCheck(a);this.sourceBlock_.queueRender();return this}showContextMenu(a){var b=dk.registry.getContextMenuOptions({focusedNode:this},
a);if(b.length){var c=this.getSourceBlock(),d=c.workspace;if(a instanceof PointerEvent)var e=new D(a.clientX,a.clientY);else e=new D(this.x,this.y),e=qc(d,e).translate(c.RTL?-5:5,5);Hg(a,b,c.RTL,d,e)}}getFocusableElement(){var a=this.findHighlightSvg();if(a)return a;throw Error("No highlight SVG found corresponding to this connection.");}getFocusableTree(){return this.getSourceBlock().workspace}onNodeFocus(){this.highlight();var a=this.getSourceBlock();a.workspace.isFlyout||a.moveSvgRootToFront();
a.workspace.scrollBoundsIntoView(a.getBoundingRectangleWithoutChildren())}onNodeBlur(){this.unhighlight()}canBeFocused(){return this.findHighlightSvg()!==null}findHighlightSvg(){return this.getSourceBlock().getSvgRoot().querySelector(`#${CSS.escape(this.id)}`)}attachInsertionMarker(a){this.insertionMarker=a}detachInsertionMarker(){this.insertionMarker=void 0}getInsertionMarker(){return this.insertionMarker}},$n=Ri||(Ri={}),ao=$n.TrackedState||($n.TrackedState={});ao[ao.WILL_TRACK=-1]="WILL_TRACK";
ao[ao.UNTRACKED=0]="UNTRACKED";ao[ao.TRACKED=1]="TRACKED";var bo=class{constructor(a,b){this.name=a;this.sourceBlock=b;this.fieldRow=[];this.align=$.Xn.LEFT;this.visible=!0;this.ariaLabelProvider=null;this.type=$.je.CUSTOM;this.connection=null}getSourceBlock(){return this.sourceBlock}appendField(a,b){this.insertFieldAt(this.fieldRow.length,a,b);return this}insertFieldAt(a,b,c){if(a<0||a>this.fieldRow.length)throw Error("index "+a+" out of bounds.");if(!(b||b===""&&c))return a;typeof b==="string"&&(b=$.lh({type:"field_label",text:b}));b.setSourceBlock(this.sourceBlock);
this.sourceBlock.initialized&&this.initField(b);b.name=c;b.setVisible(this.isVisible());b.prefixField&&(a=this.insertFieldAt(a,b.prefixField));this.fieldRow.splice(a,0,b);a++;b.suffixField&&(a=this.insertFieldAt(a,b.suffixField));this.sourceBlock.rendered&&this.sourceBlock.queueRender();return a}removeField(a,b){for(let c=0,d;d=this.fieldRow[c];c++)if(d.name===a)return d.dispose(),this.fieldRow.splice(c,1),this.sourceBlock.rendered&&this.sourceBlock.queueRender(),!0;if(b)return!1;throw Error('Field "'+
a+'" not found.');}isVisible(){return this.visible}setVisible(a){var b=[];if(this.visible===a)return b;this.visible=a;for(let c=0,d;d=this.fieldRow[c];c++)d.setVisible(a);if(this.connection&&this.connection instanceof Ri){a?b=this.connection.startTrackingAll():this.connection.stopTrackingAll();let c=this.connection.targetBlock();c&&(c.getSvgRoot().style.display=a?"block":"none")}return b}markDirty(){for(let a=0,b;b=this.fieldRow[a];a++)b.markDirty()}setCheck(a){if(!this.connection)throw Error("This input does not have a connection.");
this.connection.setCheck(a);return this}setAlign(a){this.align=a;this.sourceBlock.rendered&&this.sourceBlock.queueRender();return this}setShadowDom(a){if(!this.connection)throw Error("This input does not have a connection.");this.connection.setShadowDom(a);return this}getShadowDom(){if(!this.connection)throw Error("This input does not have a connection.");return this.connection.getShadowDom()}init(){for(let a of this.fieldRow)a.init()}setAriaLabelProvider(a){this.ariaLabelProvider=a;return this}getAriaLabelText(){return this.ariaLabelProvider?
typeof this.ariaLabelProvider==="string"?hg(this.ariaLabelProvider):this.ariaLabelProvider(this):null}initModel(){for(let a of this.fieldRow)a.initModel()}initField(a){this.sourceBlock.rendered?a.init():a.initModel()}dispose(){for(let a=0,b;b=this.fieldRow[a];a++)b.dispose();this.connection&&this.connection.dispose()}makeConnection(a){return this.sourceBlock.makeConnection_(a)}getRowId(){var a=this.getSourceBlock().inputList;if(this===a.find(f=>f.isVisible())||this===a[0])return this.getSourceBlock().getRowId();
var b=a.indexOf(this),c,d=((c=a[b-1].connection)==null?void 0:c.type)===G.NEXT_STATEMENT,e;return((e=this.connection)==null?void 0:e.type)===G.NEXT_STATEMENT||d?`${this.getSourceBlock().id}-input${b}`:a[b-1].getRowId()}getLabel(a=we.STANDARD,b=!0){if(!this.isVisible())return"";var c=De(this,!1,a),d;b&&((d=this.connection)==null?void 0:d.type)===G.INPUT_VALUE&&(b=this.connection.targetBlock())&&!b.isInsertionMarker()&&c.push(ze(b,a).join(", "));return c.join(", ")}getIndex(){var a=[$.je.DUMMY,$.je.END_ROW];
return this.getSourceBlock().inputList.filter(b=>!a.includes(b.type)).indexOf(this)}};var co=class extends bo{constructor(a,b){super(a,b);this.name=a;this.type=$.je.DUMMY}};var eo=class extends bo{constructor(a,b){super(a,b);this.name=a;this.type=$.je.END_ROW}};var fo=class extends bo{constructor(a,b){if(!a)throw Error("Statement inputs must have a non-empty name");super(a,b);this.name=a;this.type=$.je.STATEMENT;this.connection=this.makeConnection(G.NEXT_STATEMENT)}};$.go=class extends bo{constructor(a,b){if(!a)throw Error("Value inputs must have a non-empty name");super(a,b);this.name=a;this.type=$.je.VALUE;this.connection=this.makeConnection(G.INPUT_VALUE)}};var ho=class{constructor(a,b,c){this.data=null;this.disposed=!1;this.hue=null;this.colour_="#000000";this.styleName_="";this.suppressPrefixSuffix=!1;this.previousConnection=this.nextConnection=this.outputConnection=null;this.inputList=[];this.icons=[];this.disabledReasons=new Set;this.tooltip="";this.contextMenu=!0;this.parentBlock_=null;this.childBlocks_=[];this.editable=this.movable=this.deletable=!0;this.collapsed_=this.shadow=!1;this.outputShape_=null;this.rendered=this.isInsertionMarker_=this.initialized=
this.disposing=!1;this.onchangeWrapper=this.helpUrl=null;this.statementInputCount=0;this.workspace=a;this.id=c&&!a.getBlockById(c)?c:Nb();a.setBlockById(this.id,this);this.xy=new D(0,0);this.isInFlyout=a.isFlyout;this.isInMutator=a.isMutator;this.RTL=a.RTL;if(b){this.type=b;c=zb[b];if(!c||typeof c!=="object")throw TypeError("Invalid block definition for type: "+b);Object.assign(this,c)}a.addTopBlock(this);a.addTypedBlock(this);new.target===ho&&this.doInit_()}doInit_(){var a=$.gd;a||$.B(!0);var b=
$.Qc;try{typeof this.init==="function"&&($.Qc=!1,this.init(),$.Qc=b),Vb()&&w(new (u(v.BLOCK_CREATE))(this))}finally{$.B(a),$.Qc=b}this.inputsInlineDefault=this.inputsInline;typeof this.onchange==="function"&&this.setOnChange(this.onchange)}dispose(a=!1){this.disposing=!0;this.tooltip="";this.onchangeWrapper&&this.workspace.removeChangeListener(this.onchangeWrapper);this.unplug(a);Vb()&&w(new (u(v.BLOCK_DELETE))(this));this.workspace.removeTopBlock(this);this.disposeInternal()}disposeInternal(){this.disposing=
!0;this.onchangeWrapper&&this.workspace.removeChangeListener(this.onchangeWrapper);this.workspace.removeTypedBlock(this);this.workspace.removeBlockById(this.id);typeof this.destroy==="function"&&this.destroy();this.childBlocks_.forEach(a=>a.disposeInternal());this.inputList.forEach(a=>a.dispose());this.inputList.length=0;this.getConnections_(!0).forEach(a=>a.dispose());this.disposed=!0}isDeadOrDying(){return this.disposing||this.disposed}initModel(){if(!this.initialized){for(let a of this.inputList)a.initModel();
this.initialized=!0}}unplug(a){this.outputConnection&&this.unplugFromRow(a);this.previousConnection&&this.unplugFromStack(a)}unplugFromRow(a){var b=null,c;if((c=this.outputConnection)==null?0:c.isConnected())b=this.outputConnection.targetConnection,this.outputConnection.disconnect();b&&a&&(a=this.getOnlyValueConnection())&&a.isConnected()&&!a.targetBlock().isShadow()&&(a=a.targetConnection,a==null||a.disconnect(),this.workspace.connectionChecker.canConnect(a,b,!1)?b.connect(a):a==null||a.onFailedConnect(b))}getOnlyValueConnection(){var a=
null;for(let b=0;b<this.inputList.length;b++){let c=this.inputList[b].connection;if(c&&c.type===G.INPUT_VALUE&&c.targetConnection){if(a)return null;a=c}}return a}unplugFromStack(a){var b=null,c;if((c=this.previousConnection)==null?0:c.isConnected())b=this.previousConnection.targetConnection,this.previousConnection.disconnect();if(a){for(a=this.getNextBlock();a&&(a.isShadow()||!a.isMovable());)a=a.getNextBlock();if(a){var d,e,f,g;a=(g=(d=a.previousConnection)==null?void 0:(e=d.targetBlock())==null?
void 0:(f=e.nextConnection)==null?void 0:f.targetConnection)!=null?g:null;a==null||a.disconnect();b&&this.workspace.connectionChecker.canConnect(b,a,!1)&&b.connect(a)}}}getConnections_(){var a=[];this.outputConnection&&a.push(this.outputConnection);this.previousConnection&&a.push(this.previousConnection);this.nextConnection&&a.push(this.nextConnection);for(let b=0,c;c=this.inputList[b];b++)c.connection&&a.push(c.connection);return a}lastConnectionInStack(a){for(var b=this.nextConnection;b;){let c=
b.targetBlock();if(!c||a&&c.isShadow())return b;b=c.nextConnection}return null}bumpNeighbours(){}getParent(){return this.parentBlock_}getInputWithBlock(a){for(let b=0,c;c=this.inputList[b];b++)if(c.connection&&c.connection.targetBlock()===a)return c;return null}getSurroundParent(){var a=this;do{var b=a;a=a.getParent();if(!a)return null}while(a.getNextBlock()===b);return a}getNextBlock(){return this.nextConnection&&this.nextConnection.targetBlock()}getPreviousBlock(){return this.previousConnection&&
this.previousConnection.targetBlock()}getRootBlock(){var a=this;do{var b=a;a=b.parentBlock_}while(a);return b}getTopStackBlock(){var a=this;do var b=a.getPreviousBlock();while(b&&b.getNextBlock()===a&&(a=b));return a}getChildren(a){if(!a)return this.childBlocks_;a=[];for(let c=0,d;d=this.inputList[c];c++)if(d.connection){var b=d.connection.targetBlock();b&&a.push(b)}(b=this.getNextBlock())&&a.push(b);return a}setParent(a){if(a!==this.parentBlock_){var b=this.previousConnection&&this.previousConnection.targetBlock()||
this.outputConnection&&this.outputConnection.targetBlock(),c=!!b;if(c&&a&&b!==a)throw Error("Block connected to superior one that is not new parent.");if(!c&&a)throw Error("Block not connected to new parent.");if(c&&!a)throw Error("Cannot set parent to null while block is still connected to superior block.");this.parentBlock_?ra(this.parentBlock_.childBlocks_,this):this.workspace.removeTopBlock(this);(this.parentBlock_=a)?a.childBlocks_.push(this):this.workspace.addTopBlock(this)}}getDescendants(a){var b=
[this],c=this.getChildren(a);for(let d,e=0;d=c[e];e++)b.push(...d.getDescendants(a));return b}isDeletable(){return this.deletable&&!this.isInFlyout&&!this.shadow&&!this.isDeadOrDying()&&!this.workspace.isReadOnly()}isOwnDeletable(){return this.deletable}setDeletable(a){this.deletable=a}isMovable(){return this.movable&&!this.isInFlyout&&!this.shadow&&!this.isDeadOrDying()&&!this.workspace.isReadOnly()}isOwnMovable(){return this.movable}setMovable(a){this.movable=a}isDuplicatable(){return this.workspace.hasBlockLimits()?
this.workspace.isCapacityAvailable(ub(this,!0)):!0}isShadow(){return this.shadow}setShadow(a){this.shadow=a}isInsertionMarker(){return this.isInsertionMarker_}setInsertionMarker(a){this.isInsertionMarker_=a}isEditable(){return this.editable&&!this.isDeadOrDying()&&!this.workspace.isReadOnly()}isOwnEditable(){return this.editable}setEditable(a){this.editable=a;for(let b of this.getFields())b.updateEditable()}isDisposed(){return this.disposed}getFullBlockField(){if(!this.isSimpleReporter())return null;
var a,b=(a=this.inputList[0])==null?void 0:a.fieldRow[0];return(b==null?0:b.isFullBlockField())?b:null}isSimpleReporter(){if(!this.outputConnection)return!1;for(let a of this.inputList)if(a.connection||a.fieldRow.length>1)return!1;return!0}getMatchingConnection(a,b){var c=this.getConnections_(!0);a=a.getConnections_(!0);if(c.length!==a.length)throw Error("Connection lists did not match in length.");for(let d=0;d<a.length;d++)if(a[d]===b)return c[d];return null}setHelpUrl(a){this.helpUrl=a}setTooltip(a){this.tooltip=
a}getTooltip(){return Bf(this)}getColour(){return this.colour_}getStyleName(){return this.styleName_}getHue(){return this.hue}setColour(a){a=ig(a);this.hue=a.hue;this.colour_=a.hex}setStyle(a){this.styleName_=a}setOnChange(a){if(a&&typeof a!=="function")throw Error("onchange must be a function.");this.onchangeWrapper&&this.workspace.removeChangeListener(this.onchangeWrapper);this.onchange=a;this.onchangeWrapper=a.bind(this);this.workspace.addChangeListener(this.onchangeWrapper)}getField(a){if(typeof a!==
"string")throw TypeError("Block.prototype.getField expects a string with the field name but received "+(a===void 0?"nothing":a+" of type "+typeof a)+" instead");for(let b of this.getFields())if(b.name===a)return b;return null}*getFields(){for(let a of this.inputList)for(let b of a.fieldRow)yield b}getVarModels(){var a=[];for(let b of this.getFields())if(b.referencesVariables()){let c=this.workspace.getVariableMap().getVariableById(b.getValue());c&&a.push(c)}return a}updateVarName(a){for(let b of this.getFields())b.referencesVariables()&&
a.getId()===b.getValue()&&b.refreshVariableName()}renameVarById(a,b){for(let c of this.getFields())c.referencesVariables()&&a===c.getValue()&&c.setValue(b)}getFieldValue(a){return(a=this.getField(a))?a.getValue():null}setFieldValue(a,b){var c=this.getField(b);if(!c)throw Error('Field "'+b+'" not found.');c.setValue(a)}setPreviousStatement(a,b){if(a)b===void 0&&(b=null),this.previousConnection||(this.previousConnection=this.makeConnection_(G.PREVIOUS_STATEMENT)),this.previousConnection.setCheck(b);
else if(this.previousConnection){if(this.previousConnection.isConnected())throw Error("Must disconnect previous statement before removing connection.");this.previousConnection.dispose();this.previousConnection=null}}setNextStatement(a,b){if(a)b===void 0&&(b=null),this.nextConnection||(this.nextConnection=this.makeConnection_(G.NEXT_STATEMENT)),this.nextConnection.setCheck(b);else if(this.nextConnection){if(this.nextConnection.isConnected())throw Error("Must disconnect next statement before removing connection.");
this.nextConnection.dispose();this.nextConnection=null}}setOutput(a,b){if(a)b===void 0&&(b=null),this.outputConnection||(this.outputConnection=this.makeConnection_(G.OUTPUT_VALUE)),this.outputConnection.setCheck(b);else if(this.outputConnection){if(this.outputConnection.isConnected())throw Error("Must disconnect output value before removing connection.");this.outputConnection.dispose();this.outputConnection=null}}setInputsInline(a){this.inputsInline!==a&&(w(new (u(v.BLOCK_CHANGE))(this,"inline",null,
this.inputsInline,a)),this.inputsInline=a)}getInputsInline(){if(this.inputsInline!==void 0)return this.inputsInline;for(var a=1;a<this.inputList.length;a++)if(this.inputList[a-1]instanceof co&&this.inputList[a]instanceof co)return!1;for(a=1;a<this.inputList.length;a++)if(this.inputList[a-1]instanceof $.go&&this.inputList[a]instanceof co)return!0;for(a=0;a<this.inputList.length;a++)if(this.inputList[a]instanceof eo)return!0;return!1}setOutputShape(a){this.outputShape_=a}getOutputShape(){return this.outputShape_}isEnabled(){return this.disabledReasons.size===
0}setDisabledReason(a,b){a||this.workspace.options.disable||!this.hasDisabledReason("MANUALLY_DISABLED")||b=="MANUALLY_DISABLED"||this.setDisabledReason(!1,"MANUALLY_DISABLED");this.disabledReasons.has(b)!==a&&(a?this.disabledReasons.add(b):this.disabledReasons.delete(b),a=new (u(v.BLOCK_CHANGE))(this,"disabled",null,!a,a),a.setDisabledReason(b),w(a))}getInheritedDisabled(){for(var a=this.getSurroundParent();a;){if(!a.isEnabled())return!0;a=a.getSurroundParent()}return!1}hasDisabledReason(a){return this.disabledReasons.has(a)}getDisabledReasons(){return this.disabledReasons}isCollapsed(){return this.collapsed_}setCollapsed(a){this.collapsed_!==
a&&(w(new (u(v.BLOCK_CHANGE))(this,"collapsed",null,this.collapsed_,a)),this.collapsed_=a)}setAriaRoleDescriptionProvider(a){this.ariaRoleDescriptionProvider=a}getAriaRoleDescription(){return this.ariaRoleDescriptionProvider?typeof this.ariaRoleDescriptionProvider==="function"?this.ariaRoleDescriptionProvider():hg(this.ariaRoleDescriptionProvider):this.statementInputCount?$.C.BLOCK_LABEL_CONTAINER:this.outputConnection?$.C.BLOCK_LABEL_VALUE:$.C.BLOCK_LABEL_STATEMENT}toString(a,b){b=this.toTokens(b);
for(let d=2;d<b.length;d++)b[d-2]==="("&&b[d]===")"&&(b[d-2]=b[d-1],b.splice(d-1,2));var c="";b=b.reduce((d,e)=>{d=d+(c==="("||e===")"?"":" ")+e;c=e[e.length-1];return d},"");b=b.trim()||"???";a&&b.length>a&&(b=b.substring(0,a-3)+"...");return b}toTokens(a="?"){var b=[];for(let d of this.inputList)if(d.name!="_TEMP_COLLAPSED_INPUT"){for(let e of d.fieldRow)b.push(e.getText());if(d.connection){let e=d.connection.targetBlock();if(e){var c=d.connection;let f=c.getCheck();!f&&c.targetConnection&&(f=c.targetConnection.getCheck());
(c=!!f&&(f.includes("Boolean")||f.includes("Number")))&&b.push("(");b.push(...e.toTokens(a));c&&b.push(")")}else b.push(a)}}return b}appendValueInput(a){return this.appendInput(new $.go(a,this))}appendStatementInput(a){this.statementInputCount++;return this.appendInput(new fo(a,this))}appendDummyInput(a=""){return this.appendInput(new co(a,this))}appendEndRowInput(a=""){return this.appendInput(new eo(a,this))}appendInput(a){this.inputList.push(a);return a}appendInputFromRegistry(a,b){return(a=Fb(y.INPUT,
a,!1))?this.appendInput(new a(b,this)):null}jsonInit(a){var b=a.type?'Block "'+a.type+'": ':"";if(a.output&&a.previousStatement)throw Error(b+"Must not have both an output and a previousStatement.");for(var c=0;a[`args${c}`];){if(a[`message${c}`]===void 0)throw Error(b+`args${c} must have a corresponding message (message${c}).`);c++}a.style&&typeof a.style==="object"&&(this.hat=a.style.hat,a.style=null);if(a.style&&a.colour)throw Error(b+"Must not have both a colour and a style.");a.style?this.jsonInitStyle(a,
b):this.jsonInitColour(a,b);for(c=0;a[`message${c}`]!==void 0;)this.interpolate(a[`message${c}`]||"",a[`args${c}`]||[],a[`implicitAlign${c}`]||a[`lastDummyAlign${c}`],b),c++;a.inputsInline!==void 0&&($.Ub++,this.setInputsInline(a.inputsInline),$.Ub--);a.output!==void 0&&this.setOutput(!0,a.output);a.outputShape!==void 0&&this.setOutputShape(a.outputShape);a.previousStatement!==void 0&&this.setPreviousStatement(!0,a.previousStatement);a.nextStatement!==void 0&&this.setNextStatement(!0,a.nextStatement);
a.tooltip!==void 0&&(c=hg(a.tooltip),this.setTooltip(c));a.enableContextMenu!==void 0&&(this.contextMenu=!!a.enableContextMenu);a.suppressPrefixSuffix!==void 0&&(this.suppressPrefixSuffix=!!a.suppressPrefixSuffix);a.helpUrl!==void 0&&(c=hg(a.helpUrl),this.setHelpUrl(c));a.ariaRoleDescription!==void 0&&this.setAriaRoleDescriptionProvider(a.ariaRoleDescription);typeof a.extensions==="string"&&(console.warn(b+"JSON attribute 'extensions' should be an array of strings. Found raw string in JSON for '"+
a.type+"' block."),a.extensions=[a.extensions]);a.mutator!==void 0&&wh(a.mutator,this,!0);a=a.extensions;if(Array.isArray(a))for(b=0;b<a.length;b++)wh(a[b],this,!1)}jsonInitColour(a,b){if("colour"in a)if(a.colour===void 0)console.warn(b+"Undefined colour value.");else{a=a.colour;try{this.setColour(a)}catch(c){console.warn(b+"Illegal colour value: ",a)}}}jsonInitStyle(a,b){a=a.style;try{this.setStyle(a)}catch(c){console.warn(b+"Style does not exist: ",a)}}mixin(a,b){if(b!==void 0&&typeof b!=="boolean")throw Error("opt_disableCheck must be a boolean if provided");
if(!b){b=[];for(let c in a)this[c]!==void 0&&b.push(c);if(b.length)throw Error("Mixin will overwrite block members: "+JSON.stringify(b));}Object.assign(this,a)}interpolate(a,b,c,d){a=gg(a);this.validateTokens(a,b.length);b=this.interpolateArguments(a,b,c);c=[];for(let e=0,f;f=b[e];e++)if(this.isInputKeyword(f.type)){if(a=this.inputFromJson(f,d)){for(let g=0,h;h=c[g];g++)a.appendField(h[0],h[1]);c.length=0}}else(a=this.fieldFromJson(f))&&c.push([a,f.name])}validateTokens(a,b){var c=[],d=0;for(let e=
0;e<a.length;e++){let f=a[e];if(typeof f==="number"){if(f<1||f>b)throw Error('Block "'+this.type+'": Message index %'+f+" out of range.");if(c[f])throw Error('Block "'+this.type+'": Message index %'+f+" duplicated.");c[f]=!0;d++}}if(d!==b)throw Error('Block "'+this.type+'": Message does not reference all '+b+" arg(s).");}interpolateArguments(a,b,c){var d=[];for(let f=0;f<a.length;f++){var e=a[f];typeof e==="number"&&(e=b[e-1]);if(typeof e==="string")if(e==="\n")e={type:"input_end_row"},c&&(e.align=
c);else if(e=this.stringToFieldJson(e),!e)continue;d.push(e)}(a=d.length)&&!this.isInputKeyword(d[a-1].type)&&(a={type:"input_dummy"},c&&(a.align=c),d.push(a));return d}fieldFromJson(a){var b=$.lh(a);return!b&&a.alt?typeof a.alt==="string"?(a=this.stringToFieldJson(a.alt))?this.fieldFromJson(a):null:this.fieldFromJson(a.alt):b}inputFromJson(a,b){var c={LEFT:$.Xn.LEFT,RIGHT:$.Xn.RIGHT,CENTRE:$.Xn.CENTRE,CENTER:$.Xn.CENTRE};switch(a.type){case "input_value":var d=this.appendValueInput(a.name);break;
case "input_statement":d=this.appendStatementInput(a.name);break;case "input_dummy":d=this.appendDummyInput(a.name);break;case "input_end_row":d=this.appendEndRowInput(a.name);break;default:d=this.appendInputFromRegistry(a.type,a.name)}if(!d)return null;a.check&&d.setCheck(a.check);a.align&&(c=c[a.align.toUpperCase()],c===void 0?console.warn(b+"Illegal align value: ",a.align):d.setAlign(c));a.ariaLabelText&&d.setAriaLabelProvider(a.ariaLabelText);return d}isInputKeyword(a){return a==="input_value"||
a==="input_statement"||a==="input_dummy"||a==="input_end_row"||Gb(y.INPUT,a)}stringToFieldJson(a){return(a=a.trim())?{type:"field_label",text:a}:null}moveInputBefore(a,b){if(a!==b){var c=-1,d=b?-1:this.inputList.length;for(let e=0,f;f=this.inputList[e];e++)if(f.name===a){if(c=e,d!==-1)break}else if(b&&f.name===b&&(d=e,c!==-1))break;if(c===-1)throw Error('Named input "'+a+'" not found.');if(d===-1)throw Error('Reference input "'+b+'" not found.');this.moveNumberedInputBefore(c,d)}}moveNumberedInputBefore(a,
b){if(a===b)throw Error("Can't move input to itself.");if(a>=this.inputList.length)throw RangeError("Input index "+a+" out of bounds.");if(b>this.inputList.length)throw RangeError("Reference input "+b+" out of bounds.");var c=this.inputList[a];this.inputList.splice(a,1);a<b&&b--;this.inputList.splice(b,0,c)}removeInput(a,b){for(let c=0,d;d=this.inputList[c];c++)if(d.name===a)return d instanceof fo&&this.statementInputCount--,d.dispose(),this.inputList.splice(c,1),!0;if(b)return!1;throw Error("Input not found: "+
a);}getInput(a){for(let b=0,c;c=this.inputList[b];b++)if(c.name===a)return c;return null}getInputTargetBlock(a){return(a=this.getInput(a))&&a.connection&&a.connection.targetBlock()}getCommentText(){var a,b;return(b=(a=this.getIcon(Zg.COMMENT))==null?void 0:a.getText())!=null?b:null}setCommentText(a){var b,c,d=(c=(b=this.getIcon(Zg.COMMENT))==null?void 0:b.getText())!=null?c:null;if(d!==a){if(a!==null){b=this.getIcon(Zg.COMMENT);if(!b){b=Fb(y.ICON,Zg.COMMENT.toString(),!1);if(!b)throw Error("No comment icon class is registered, so a comment cannot be set");
b=new b(this);if(!(Ih(b)&&xd(b)&&Vc(b)&&typeof b.setText==="function"&&typeof b.getText==="function"&&typeof b.setBubbleSize==="function"&&typeof b.getBubbleSize==="function"&&typeof b.setBubbleLocation==="function"&&typeof b.getBubbleLocation==="function"&&b.getType()===Zg.COMMENT))throw Error("The class registered as a comment icon does not conform to the ICommentIcon interface");b=this.addIcon(b)}$.Ub++;b.setText(a);$.Ub--}else this.removeIcon(Zg.COMMENT);w(new (u(v.BLOCK_CHANGE))(this,"comment",
null,d,a))}}setWarningText(){}setMutator(){}addIcon(a){if(this.hasIcon(a.getType()))throw new Vn(a);this.icons.push(a);this.icons.sort((b,c)=>b.getWeight()-c.getWeight());return a}removeIcon(a){if(!this.hasIcon(a))return!1;var b;(b=this.getIcon(a))==null||b.dispose();this.icons=this.icons.filter(c=>!c.getType().equals(a));return!0}hasIcon(a){return this.icons.some(b=>b.getType().equals(a))}getIcon(a){return a instanceof Zg?this.icons.find(b=>b.getType().equals(a)):this.icons.find(b=>b.getType().toString()===
a)}getIcons(){return[...this.icons]}getRelativeToSurfaceXY(){return this.xy.clone()}moveBy(a,b,c){if(this.parentBlock_)throw Error("Block has parent");var d=new (u(v.BLOCK_MOVE))(this);c&&d.setReason(c);this.xy.translate(a,b);d.recordNew();w(d)}makeConnection_(a){return new Un(this,a)}allInputsFilled(a){a===void 0&&(a=!0);if(!a&&this.isShadow())return!1;for(let c=0,d;d=this.inputList[c];c++){if(!d.connection)continue;var b=d.connection.targetBlock();if(!b||!b.allInputsFilled(a))return!1}return(b=
this.getNextBlock())?b.allInputsFilled(a):!0}toDevString(){var a=this.type?'"'+this.type+'" block':"Block";this.id&&(a+=' (id="'+this.id+'")');return a}};ho.COLLAPSED_INPUT_NAME="_TEMP_COLLAPSED_INPUT";ho.COLLAPSED_FIELD_NAME="_TEMP_COLLAPSED_FIELD";var Qh=null,Nh=null,io={};io.connectionUiEffect=Lh;io.disconnectUiEffect=Ph;io.disconnectUiStop=Mh;io.disposeUiEffect=Kh;var jo=class{paste(a,b,c){if(!b.isCapacityAvailable(a.typeCounts))return null;c&&(a.blockState.x=c.x,a.blockState.y=c.y);c=c!=null?c:new D(a.blockState.x||0,a.blockState.y||0);$.Ub++;try{var d=ee(a.blockState,b);Th(d,c)}finally{$.Ub--}if(!d)return d;Vb()&&!d.isShadow()&&w(new (u(v.BLOCK_CREATE))(d));var e=d;cd().then(()=>{d.isDeadOrDying()||$.t().focusNode(e)});return d}};jo.TYPE="block";Sc(jo.TYPE,new jo);var ko={};ko.bumpIntoBounds=Uh;ko.bumpIntoBoundsHandler=Xh;ko.bumpTopObjectsIntoBounds=Wh;var Yh=null,Zh=null,ai=void 0,lo={};lo.BlockPaster=jo;lo.copy=bi;lo.getLastCopiedData=function(){return Yh};lo.getLastCopiedLocation=function(){return ai};lo.getLastCopiedWorkspace=function(){return Zh};lo.paste=di;lo.registry=Nl;lo.setLastCopiedData=function(a){Yh=a};lo.setLastCopiedLocation=function(a){ai=a};lo.setLastCopiedWorkspace=function(a){Zh=a};var mo={};mo.CollapseCommentBarButton=yn;mo.CommentBarButton=xn;mo.CommentEditor=zn;mo.CommentView=Bn;mo.DeleteCommentBarButton=An;mo.RenderedWorkspaceComment=dh;mo.WorkspaceComment=eh;var Ii=class{constructor(a,b,c,d){this.workspace=a;this.targetWorkspace=b;this.isFlyoutLabel=d;this.height=this.width=0;this.cursorSvg=this.svgText=null;this.text=c.text;this.position=new D(0,0);this.callbackKey=c.callbackKey||c.callbackkey;this.cssClass=c["web-class"]||null;this.info=c;a=this.isFlyoutLabel?"blocklyFlyoutLabel":"blocklyFlyoutButton";this.cssClass&&(a+=" "+this.cssClass);this.id=Lb();this.svgGroup=r(q.G,{id:this.id,"class":a},this.workspace.getCanvas());if(!this.isFlyoutLabel){var e=
r(q.RECT,{"class":"blocklyFlyoutButtonShadow",rx:Ii.BORDER_RADIUS,ry:Ii.BORDER_RADIUS,x:1,y:1},this.svgGroup);ya(e,Ka.NONE)}a=r(q.RECT,{"class":this.isFlyoutLabel?"blocklyFlyoutLabelBackground":"blocklyFlyoutButtonBackground",rx:Ii.BORDER_RADIUS,ry:Ii.BORDER_RADIUS},this.svgGroup);ya(a,Ka.NONE);b=r(q.TEXT,{"class":this.isFlyoutLabel?"blocklyFlyoutLabelText":"blocklyText",x:0,y:0,"text-anchor":"middle"},this.svgGroup);c=hg(this.text);this.workspace.RTL&&(c+="\u200f");b.textContent=c;this.isFlyoutLabel&&
(this.svgText=b,this.workspace.getThemeManager().subscribe(this.svgText,"flyoutForegroundColour","fill"));ya(b,Ka.NONE);d=`${c}, ${this.isFlyoutLabel?$.C.ARIA_LABEL_HEADING:$.C.ARIA_LABEL_BUTTON}`;l(this.getFocusableElement(),p.LABEL,d);ya(this.getFocusableElement(),Ka.OPTION);d=$b(b,"fontSize");var f=$b(b,"fontWeight"),g=$b(b,"fontFamily");this.width=Va(b,d,f,g);c=Za(c,d,f,g);this.height=this.height||c.height;if(!this.isFlyoutLabel){this.width+=2*Ii.TEXT_MARGIN_X;this.height+=2*Ii.TEXT_MARGIN_Y;
let h;(h=e)==null||h.setAttribute("width",String(this.width));let m;(m=e)==null||m.setAttribute("height",String(this.height))}a.setAttribute("width",String(this.width));a.setAttribute("height",String(this.height));b.setAttribute("x",String(this.width/2));b.setAttribute("y",String(this.height/2-c.height/2+c.baseline));this.updateTransform();this.onMouseDownWrapper=k(this.svgGroup,"pointerdown",this,this.onMouseDown);this.onMouseUpWrapper=k(this.svgGroup,"pointerup",this,this.onMouseUp)}createDom(){return this.svgGroup}show(){this.updateTransform();
this.svgGroup.setAttribute("display","block")}updateTransform(){this.svgGroup.setAttribute("transform","translate("+this.position.x+","+this.position.y+")")}moveTo(a,b){this.position.x=a;this.position.y=b;this.updateTransform()}moveBy(a,b){this.moveTo(this.position.x+a,this.position.y+b)}isLabel(){return this.isFlyoutLabel}getPosition(){return this.position}getBoundingRectangle(){return new cc(this.position.y,this.position.y+this.height,this.position.x,this.position.x+this.width)}getButtonText(){return this.text}getTargetWorkspace(){return this.targetWorkspace}getWorkspace(){return this.workspace}dispose(){la(this.onMouseDownWrapper);
la(this.onMouseUpWrapper);this.svgGroup&&Oa(this.svgGroup);this.svgText&&this.workspace.getThemeManager().unsubscribe(this.svgText)}setCursorSvg(a){a?this.svgGroup&&(this.svgGroup.appendChild(a),this.cursorSvg=a):this.cursorSvg=null}onMouseUp(a){(a=this.targetWorkspace.getGesture(a))&&a.cancel();this.isFlyoutLabel&&this.callbackKey?console.warn("Labels should not have callbacks. Label text: "+this.text):this.isFlyoutLabel||this.callbackKey&&this.targetWorkspace.getButtonCallback(this.callbackKey)?
this.isFlyoutLabel||(a=this.targetWorkspace.getButtonCallback(this.callbackKey))&&a(this):console.warn("Buttons should have callbacks. Button text: "+this.text)}onMouseDown(a){var b=this.targetWorkspace.getGesture(a),c=this.targetWorkspace.getFlyout();b&&c&&b.handleFlyoutStart(a,c)}getSvgRoot(){return this.svgGroup}getFocusableElement(){return this.svgGroup}getFocusableTree(){return this.workspace}onNodeFocus(){var a=this.getPosition();a=new cc(a.y,a.y+this.height,a.x,a.x+this.width);this.workspace.scrollBoundsIntoView(a)}onNodeBlur(){}canBeFocused(){return!0}getId(){return this.id}performAction(){if(this.isFlyoutLabel){var a=
this.targetWorkspace;let b=$.C.KEYBOARD_NAV_FLYOUT_LABEL_HINT.replace("%1",re(K.NEXT_HEADING));mi.show(a,{message:b,id:"flyoutLabelHint"})}else(a=this.targetWorkspace.getButtonCallback(this.callbackKey))&&a(this)}};Ii.TEXT_MARGIN_X=5;Ii.TEXT_MARGIN_Y=2;Ii.BORDER_RADIUS=4;ta("\n.blocklyFlyoutButton {\n  fill: #888;\n  cursor: default;\n}\n\n.blocklyFlyoutButtonShadow {\n  fill: #666;\n}\n\n@media (hover: hover) {\n  .blocklyFlyoutButton:hover {\n    fill: #aaa;\n  }\n}\n\n.blocklyFlyoutButton:active {\n  fill: #aaa;\n}\n\n.blocklyFlyoutLabel {\n  cursor: default;\n}\n\n.blocklyFlyoutLabelBackground {\n  opacity: 0;\n}\n");var no,oo=no||(no={});oo[oo.COMMIT=1]="COMMIT";oo[oo.DELETE=2]="DELETE";oo[oo.REVERT=3]="REVERT";var K,po=K||(K={});po.ESCAPE="escape";po.DELETE="delete";po.COPY="copy";po.CUT="cut";po.PASTE="paste";po.UNDO="undo";po.REDO="redo";po.MENU="menu";po.FOCUS_WORKSPACE="focus_workspace";po.FOCUS_TOOLBOX="focus_toolbox";po.START_MOVE="start_move";po.START_MOVE_STACK="start_move_stack";po.FINISH_MOVE="finish_move";po.ABORT_MOVE="abort_move";po.MOVE_UP="move_up";po.MOVE_DOWN="move_down";po.MOVE_LEFT="move_left";po.MOVE_RIGHT="move_right";po.NAVIGATE_RIGHT="right";po.NAVIGATE_LEFT="left";
po.NAVIGATE_UP="up";po.NAVIGATE_DOWN="down";po.DISCONNECT="disconnect";po.NEXT_STACK="next_stack";po.PREVIOUS_STACK="previous_stack";po.INFORMATION="information";po.EXTENDED_INFORMATION="extended_information";po.PERFORM_ACTION="perform_action";po.DUPLICATE="duplicate";po.CLEANUP="cleanup";po.SHOW_TOOLTIP="show_tooltip";po.NEXT_HEADING="next_heading";po.PREVIOUS_HEADING="previous_heading";po.TOGGLE_SCREENREADER="toggle_screenreader";po.JUMP_TOP_STACK="jump_to_top_of_stack";po.JUMP_BOTTOM_STACK="jump_to_bottom_of_stack";
po.JUMP_BLOCK_START="jump_to_block_start";po.JUMP_BLOCK_END="jump_to_block_end";po.JUMP_FIRST_BLOCK="jump_to_first_block";po.JUMP_LAST_BLOCK="jump_to_last_block";po.JUMP_PREVIOUS_PAGE="jump_to_previous_page";po.JUMP_NEXT_PAGE="jump_to_next_page";po.SCROLL_LEFT="scroll_left";po.SCROLL_RIGHT="scroll_right";po.SCROLL_UP="scroll_up";po.SCROLL_DOWN="scroll_down";
var ui=x.registry.createSerializedKey(L.LEFT,[L.CTRL_CMD]),vi=x.registry.createSerializedKey(L.RIGHT,[L.CTRL_CMD]),wi=x.registry.createSerializedKey(L.UP,[L.CTRL_CMD]),xi=x.registry.createSerializedKey(L.DOWN,[L.CTRL_CMD]),Bi=a=>{if(a.isFlyout){let c=a.targetWorkspace;if(c)return Bi(c)}var b;return(b=a.getRootWorkspace())!=null?b:a},Pi=(a,b)=>!a.isFlyout&&!!b.focusedNode&&!a.isDragging()&&!$.t().ephemeralFocusTaken()&&!!a.getNavigator().getSourceBlockFromNode(b.focusedNode),aj=a=>(a=a.getToolbox())&&
$.t().getFocusedTree()===a?a:null,Vi=a=>{var b,c=(b=aj(a))!=null?b:a.isFlyout&&$.t().getFocusedTree()===a?a:null;return c?c.getNavigator().getNavigableItems(c.getRootFocusableNode()):null},cj=a=>{var b;if(b=!a.isDragging()&&!$.t().ephemeralFocusTaken())(b=!!aj(a))||(b=a.isFlyout&&$.t().getFocusedTree()===a);return b},ij,qo=ij||(ij={});qo[qo.LEFT=0]="LEFT";qo[qo.RIGHT=1]="RIGHT";qo[qo.UP=2]="UP";qo[qo.DOWN=3]="DOWN";
var ro={[ij.LEFT]:"ANNOUNCE_SCROLLED_LEFT",[ij.RIGHT]:"ANNOUNCE_SCROLLED_RIGHT",[ij.UP]:"ANNOUNCE_SCROLLED_UP",[ij.DOWN]:"ANNOUNCE_SCROLLED_DOWN"},gj=a=>{var b;return!a.isDragging()&&a.isMovable()&&!((b=a.targetWorkspace)==null?0:b.isMutator)&&!si.mover.isMoving()&&!ff&&!og},so=a=>{a.getAudioManager().playErrorBeep();Ja($.C.ANNOUNCE_CANT_SCROLL_FURTHER)},hj=(a,b,c)=>{b.preventDefault();if(c===ij.LEFT||c===ij.RIGHT?!a.isMovableHorizontally():!a.isMovableVertically())return so(a),!0;var d=b=0;switch(c){case ij.LEFT:b=
50;break;case ij.RIGHT:b=-50;break;case ij.UP:d=50;break;case ij.DOWN:d=-50}var e=a.scrollX,f=a.scrollY;a.scroll(e+b,f+d);if(a.scrollX===e&&a.scrollY===f)return so(a),!0;Ja($.C[ro[c]]);return!0};kj();lj();mj();var to={};to.names=K;to.registerArrowNavigation=Ai;to.registerCleanup=Mi;to.registerCopy=ni;to.registerCut=oi;to.registerDefaultShortcuts=kj;to.registerDelete=ki;to.registerDisconnectBlock=Gi;to.registerDuplicate=Li;to.registerEscape=ii;to.registerFocusToolbox=Di;to.registerFocusWorkspace=Ci;
to.registerHeadingNavigation=Ji;to.registerJumpBlockEnd=Si;to.registerJumpBlockStart=Qi;to.registerJumpBottomStack=Ui;to.registerJumpFirstBlock=Wi;to.registerJumpLastBlock=Xi;to.registerJumpNextPage=fj;to.registerJumpPreviousPage=ej;to.registerJumpTopStack=Ti;to.registerKeyboardNavigationShortcuts=lj;to.registerMovementShortcuts=yi;to.registerNavigationShortcuts=function(){Qi();Si();Ti();Ui();Wi();Xi();ej();fj();jj()};to.registerPaste=pi;to.registerPerformAction=Ki;
to.registerReadExtendedInformation=Fi;to.registerReadInformation=Ei;to.registerRedo=ri;to.registerScreenReaderShortcuts=mj;to.registerShowContextMenu=zi;to.registerShowTooltip=Ni;to.registerStackNavigation=Hi;to.registerToggleScreenreaderMode=Oi;to.registerUndo=qi;to.registerWorkspaceScrollShortcuts=jj;var uo,vo=uo||(uo={});vo[vo.CONSTRAINED=1]="CONSTRAINED";vo[vo.UNCONSTRAINED=2]="UNCONSTRAINED";
var wo=class{constructor(a){this.block=a;this.connectionPreviewer=this.connectionCandidate=this.startLoc=this.startChildConn=this.startParentConn=null;this.dragging=!1;this.allConnectionPairs=[];this.moveMode=uo.UNCONSTRAINED;this.originalEventGroup="";this.lastAnnouncedNeighbour=this.lastAnnouncedLocal=void 0;this.lastBlockDisabledReasons=new Map;this.WORKSPACE_MARGIN=this.BLOCK_CONNECTION_OFFSET=10;this.workspace=a.workspace}isMovable(){var a;return this.block.isOwnMovable()&&!this.block.isDeadOrDying()&&
!this.workspace.isReadOnly()&&(!this.block.isInFlyout||this.block.isEnabled()&&!((a=this.block.workspace.targetWorkspace)==null?0:a.isReadOnly()))}positionNewBlock(a,b){a=qc(a.workspace,a.getRelativeToSurfaceXY());a=pc(b.workspace,a);b.moveDuringDrag(a);if(this.moveMode===uo.CONSTRAINED){a=b.workspace;var c=a.getMetricsManager().getViewMetrics(!0),d=c.top+this.WORKSPACE_MARGIN,e=a.RTL?c.left+c.width-this.WORKSPACE_MARGIN:c.left+this.WORKSPACE_MARGIN,f=Math.max($.Og.connectingSnapRadius,$.Og.snapRadius)+
2,g=a.getTopBlocks(!0).filter(ja=>ja.id!==b.id).map(ja=>{ja=ja.getBoundingRectangle();return new cc(ja.top-f,ja.bottom+f,ja.left-f,ja.right+f)}),h=b.getHeightWidth().width,m=function(ja){for(let Xa of g)if(ja.intersects(Xa))return Xa;return null},z=e,F=a.getRenderer().getConstants().MIN_BLOCK_HEIGHT,J=b.getBoundingRectangle();b.moveBy(a.RTL?z-J.right:z-J.left,d-J.top,["cleanup"]);J=b.getBoundingRectangle();for(var V=m(J);V!=null;)z=a.RTL?V.left-80:V.right+80,V=V.top+V.getHeight()+F,(a.RTL?z-h>=c.left:
z+h<=c.left+c.width)||(d=V,z=e),b.moveBy(a.RTL?z-J.right:z-J.left,d-J.top,["cleanup"]),J=b.getBoundingRectangle(),V=m(J)}}getTargetBlock(){if(this.block.isShadow()){var a=this.block.getParent();if(a)return a}else if(this.block.isInFlyout&&this.block.workspace.targetWorkspace&&(a=this.block.getRootBlock(),a=ce(a)))return a=de(a,this.block.workspace.targetWorkspace,{recordUndo:!0}),$.Qc=!1,a.render(),this.positionNewBlock(this.block,a),a.setDragging(!0),$.Qc=!0,a;return this.block}announceMove(a=!1){if(this.connectionCandidate)a=
Me(this.connectionCandidate.local,this.connectionCandidate.neighbour,this.hasMultipleCompatibleConnections.bind(this),a);else{var b=a?this.block.getStackBlocksCountLabel():"";a=$.C.ANNOUNCE_MOVE_WORKSPACE;a=a.replace("%1",b)}var c,d;b=(d=(c=this.connectionCandidate)==null?void 0:c.local)!=null?d:null;var e,f;c=(f=(e=this.connectionCandidate)==null?void 0:e.neighbour)!=null?f:null;if(this.lastAnnouncedLocal===void 0||b!==this.lastAnnouncedLocal||c!==this.lastAnnouncedNeighbour)this.lastAnnouncedLocal=
b,this.lastAnnouncedNeighbour=c,Ja(a.replace(/\s+/g," "))}hasMultipleCompatibleConnections(a=!0){var b=this.connectionCandidate;if(!b)return!1;var c=a?"local":"neighbour",d=a?"neighbour":"local";return this.allConnectionPairs.filter(e=>e[d]===b[d]&&e[c]!==b[c].getSourceBlock().nextConnection&&e[c].getSourceBlock().id===b[c].getSourceBlock().id).length>1}startDrag(a){this.updateMoveMode(a);var b=this.getTargetBlock();if(b!==this.block)return b.startDrag(a);this.block.workspace.recordDragTargets();
this.dragging=!0;this.lastAnnouncedNeighbour=this.lastAnnouncedLocal=void 0;this.fireDragStartEvent();this.startLoc=this.block.getRelativeToSurfaceXY();this.connectionCandidate=null;this.connectionPreviewer=new (Jb(y.CONNECTION_PREVIEWER,this.workspace.options))(this.block);Ta();this.workspace.setResizesEnabled(!1);Mh();b=this.shouldHealStack(a);this.storeInitialConnections(b);this.shouldDisconnect(b)&&this.disconnectBlock(b);this.block.setDragging(!0);this.enableAllDraggedBlocks(this.block);this.cacheAllConnectionPairs();
if(a instanceof KeyboardEvent){let d;a=(d=this.getInitialCandidate())!=null?d:void 0;this.updateConnectionPreview(this.block,new D(0,0),a)&&this.block.moveDuringDrag(this.determineConnectionOffset());this.allConnectionPairs.length?qj(this.workspace):pj(this.workspace)}else this.block.moveDuringDrag(this.startLoc);var c;(c=this.workspace.getLayerManager())==null||c.moveToDragLayer(this.block);this.getVisibleBubbles(this.block).forEach(d=>{var e;(e=this.workspace.getLayerManager())==null||e.moveToDragLayer(d,
!1)});this.announceMove(!0);return this.block}cacheAllConnectionPairs(){var a=this.block.workspace.connectionChecker,b=[];this.allConnectionPairs=[];var c=this.getLocalConnections(this.block);for(let d of this.block.workspace.getTopBlocks(!0))b.push(...this.getAllConnections(d));for(let d of b)for(let e of c){let f;!a.canConnect(e,d,!0,Infinity)||((f=d.targetBlock())==null?0:f.isInsertionMarker())||this.allConnectionPairs.push({local:e,neighbour:d})}}getVisibleBubbles(a){return a.getDescendants(!1).flatMap(b=>
b.getIcons()).filter(b=>xd(b)&&b.bubbleIsVisible()).map(b=>b.getBubble()).filter(b=>!!b).sort((b,c)=>{b=b.getSvgRoot().compareDocumentPosition(c.getSvgRoot());return b&Node.DOCUMENT_POSITION_PRECEDING?1:b&Node.DOCUMENT_POSITION_FOLLOWING?-1:0})}shouldHealStack(a){return a instanceof PointerEvent?a.ctrlKey||a.metaKey:a instanceof KeyboardEvent?!(a.shiftKey||!this.block.previousConnection):!1}shouldDisconnect(a){return!!(this.block.getParent()||a&&this.block.nextConnection&&this.block.nextConnection.targetBlock())}disconnectBlock(a){this.block.unplug(a);
Ph(this.block)}storeInitialConnections(a){var b=this.startChildConn=this.startParentConn=null,c=null,d;if((d=this.block.outputConnection)==null?0:d.isConnected())b=this.block.outputConnection,c=this.block.outputConnection.targetConnection;else{let e;if((e=this.block.previousConnection)==null?0:e.isConnected())b=this.block.previousConnection,c=this.block.previousConnection.targetConnection}this.startParentConn=c;b&&c?this.connectionCandidate={local:b,neighbour:c,distance:0}:a&&(a=this.block.nextConnection,
b=a==null?void 0:a.targetConnection,a&&b&&(this.connectionCandidate={local:a,neighbour:b,distance:0}),this.startChildConn=b!=null?b:null)}fireDragStartEvent(){var a=new (u(v.BLOCK_DRAG))(this.block,!0,this.block.getDescendants(!1));w(a)}fireDragEndEvent(){var a=new (u(v.BLOCK_DRAG))(this.block,!1,this.block.getDescendants(!1));w(a)}fireMoveEvent(){if(!this.block.isDeadOrDying()){var a=new (u(v.BLOCK_MOVE))(this.block);a.setReason(["drag"]);a.oldCoordinate=this.startLoc;a.recordNew();w(a)}}drag(a,
b){this.updateMoveMode(b);this.moveMode===uo.UNCONSTRAINED&&this.block.moveDuringDrag(a);b=!!this.connectionCandidate;this.updateConnectionPreview(this.block,D.difference(a,this.startLoc));if(this.connectionCandidate)this.moveMode===uo.CONSTRAINED&&this.block.moveDuringDrag(this.determineConnectionOffset());else if(this.moveMode===uo.CONSTRAINED&&(this.allConnectionPairs.length||pj(this.workspace,!0),!b)){this.workspace.getAudioManager().playErrorBeep();return}this.announceMove()}determineConnectionOffset(){var {local:a,
neighbour:b}=this.connectionCandidate,c=a.getOffsetInBlock(),d=b.x-c.x;c=b.y-c.y;var e=this.BLOCK_CONNECTION_OFFSET;a.type===G.PREVIOUS_STATEMENT||a.type===G.OUTPUT_VALUE?(d+=e,c+=e):(d-=e,c-=e);return new D(d,c)}updateConnectionPreview(a,b,c){var d=this.connectionCandidate;c=c!=null?c:this.getConnectionCandidate(b);this.connectionCandidate=null;if(c){var e=d&&this.currCandidateIsBetter(d,b,c)?d:c;this.connectionCandidate=e;var {local:f,neighbour:g}=e;e=f.type===G.OUTPUT_VALUE||f.type===G.PREVIOUS_STATEMENT;
var h;b=g.isConnected()&&!((h=g.targetBlock())==null?0:h.isInsertionMarker());if(e&&b&&!this.orphanCanConnectAtEnd(a,g.targetBlock(),f.type)){var m;(m=this.connectionPreviewer)==null||m.previewReplacement(f,g,g.targetBlock())}else{let F;(F=this.connectionPreviewer)==null||F.previewConnection(f,g)}return g}if(this.moveMode===uo.CONSTRAINED){let F;h=(F=d==null?void 0:d.neighbour.getSourceBlock())!=null?F:null;let J;m=(J=h==null?void 0:h.getRootBlock())!=null?J:h;m===a&&(m=h);if(!m){let V;(V=this.connectionPreviewer)==
null||V.hidePreview();return}h=a.workspace.getTopBlocks().filter(V=>V!==a.getRootBlock()).map(V=>V.getBoundingRectangle());if(!h.length){let V;(V=this.connectionPreviewer)==null||V.hidePreview();return}var z;d=(z=d==null?void 0:d.neighbour.x)!=null?z:a.getRelativeToSurfaceXY().x;z=this.BLOCK_CONNECTION_OFFSET*2;switch(this.getDirectionToNewLocation(D.sum(this.startLoc,b))){case ti.LEFT:case ti.UP:b=Math.min(...h.map(V=>V.top))-z-a.getHeightWidth().height;break;default:b=Math.max(...h.map(V=>V.bottom))+
z}a.moveDuringDrag(new D(d,b))}(e=this.connectionPreviewer)==null||e.hidePreview()}orphanCanConnectAtEnd(a,b,c){return!!Un.getConnectionForOrphanedConnection(a,c===G.OUTPUT_VALUE?b.outputConnection:b.previousConnection)}currCandidateIsBetter(a,b,c){if(this.moveMode===uo.CONSTRAINED)return!1;var {local:d,neighbour:e}=a;a=new D(d.x,d.y);var f=new D(e.x,e.y);b=D.distance(D.sum(a,b),f);return c.distance>b-$.Og.currentConnectionPreference}getConnectionCandidate(a){return this.moveMode===uo.CONSTRAINED?
this.findTraversalCandidate(a):this.getClosestCandidate(this.block,a)}getClosestCandidate(a,b){var c=this.getSearchRadius();a=this.getLocalConnections(a);var d=null;for(let e of a){let {connection:f,radius:g}=e.closest(c,b);f&&(d={local:e,neighbour:f,distance:g},c=g)}return d}getSearchRadius(){return this.moveMode===uo.CONSTRAINED?Infinity:this.connectionCandidate?$.Og.connectingSnapRadius:$.Og.snapRadius}getLocalConnections(a){var b=a.getConnections_(!1),c=a.lastConnectionInStack(!0);c&&c!==a.nextConnection&&
b.push(c);a=[a.outputConnection,a.previousConnection,a.nextConnection].filter(d=>!!d);c=[];for(let d of b)a.includes(d)||c.push(d);c.reverse();return[...a,...c]}endDrag(a,b){b===no.DELETE&&Kh(this.block);this.originalEventGroup=$.gd;this.fireDragEndEvent();this.fireMoveEvent();Ua();Mh();var c;(c=this.connectionPreviewer)==null||c.hidePreview();if(!this.block.isDeadOrDying()&&this.dragging&&b!==no.DELETE){let d;(d=this.workspace.getLayerManager())==null||d.moveOffDragLayer(this.block,50);this.getVisibleBubbles(this.block).forEach(e=>
{var f;return(f=this.workspace.getLayerManager())==null?void 0:f.moveOffDragLayer(e,100,!1)});this.block.setDragging(!1);this.redisableAllDraggedBlocks(this.block)}this.connectionCandidate&&b!==no.DELETE?(this.applyConnections(this.connectionCandidate),this.disposeStep()):(b!==no.DELETE&&this.workspace.getAudioManager().play("drop"),this.block.queueRender().then(()=>this.disposeStep()));this.allConnectionPairs=[];this.connectionCandidate=this.startChildConn=this.startParentConn=null;this.dragging=
!1}disposeStep(){var a=$.gd;$.B(this.originalEventGroup);this.block.snapToGrid();var b;(b=this.connectionPreviewer)==null||b.dispose();this.workspace.setResizesEnabled(!0);$.B(a)}applyConnections(a){var {local:b,neighbour:c}=a;b.connect(c);var d=b.isSuperior()?c:b,e=this.block.getRootBlock();cd().then(()=>{Lh(d.getSourceBlock());setTimeout(()=>{e.bringToFront()},0)})}revertDrag(){var a;(a=this.connectionPreviewer)==null||a.hidePreview();this.connectionCandidate=null;if(this.block.nextConnection){let b;
(b=this.startChildConn)==null||b.connect(this.block.nextConnection)}if(this.startParentConn)switch(this.startParentConn.type){case G.INPUT_VALUE:this.block.outputConnection&&this.startParentConn.connect(this.block.outputConnection);break;case G.NEXT_STATEMENT:this.block.previousConnection&&this.startParentConn.connect(this.block.previousConnection)}else{this.block.moveDuringDrag(this.startLoc);let b;(b=this.workspace.getLayerManager())==null||b.moveOffDragLayer(this.block,50);this.getVisibleBubbles(this.block).forEach(c=>
{var d;return(d=this.workspace.getLayerManager())==null?void 0:d.moveOffDragLayer(c,100,!1)});Uh(this.workspace,this.workspace.getMetricsManager().getScrollMetrics(!0),this.block)}this.startParentConn=this.startChildConn=null;this.block.setDragging(!1);this.redisableAllDraggedBlocks(this.block);this.dragging=!1;Ja($.C.ANNOUNCE_MOVE_CANCELED)}findTraversalCandidate(a){var b=this.getDirectionToNewLocation(D.sum(this.startLoc,a)),c=this.allConnectionPairs;if(b===ti.NONE||!c.length)return this.connectionCandidate;
b=b===ti.RIGHT||b===ti.DOWN;var d=c.findIndex(f=>{var g,h;return((g=this.connectionCandidate)==null?void 0:g.local)===f.local&&((h=this.connectionCandidate)==null?void 0:h.neighbour)===f.neighbour}),e=this.block.workspace.getNavigator();return b?d===-1?this.isInTerminalPosition(this.block,ti.DOWN)?e.getNavigationLoops()?this.pairToCandidate(c[0]):null:this.getClosestCandidate(this.block,a):d===c.length-1?null:this.pairToCandidate(c[d+1]):d===-1?this.isInTerminalPosition(this.block,ti.UP)?e.getNavigationLoops()?
this.pairToCandidate(c[c.length-1]):null:this.getClosestCandidate(this.block,a):d===0?null:this.pairToCandidate(c[d-1])}isInTerminalPosition(a,b){if(a.getParent())return!1;var c=a.workspace.getTopBlocks(!0),d=a.getBoundingRectangle(),e=(b=b===ti.UP)?"top":"bottom",f=b?(g,h)=>g<=h:(g,h)=>g>=h;b=c.filter(g=>g.id!==a.id&&f(g.getBoundingRectangle()[e],d[e]));c=a.getConnections_(!1);for(let g of b){b=this.getAllConnections(g);for(let h of c)for(let m of b)if(a.workspace.connectionChecker.canConnect(h,
m,!0,Infinity))return!1}return!0}pairToCandidate(a){return Object.assign({},a,{distance:0})}getDirectionToNewLocation(a){var b=this.block.getRelativeToSurfaceXY();a=D.difference(a,b);var {x:c,y:d}=a;return Math.abs(c)>Math.abs(d)?c<0?ti.LEFT:ti.RIGHT:Math.abs(d)>0?d<0?ti.UP:ti.DOWN:ti.NONE}getAllConnections(a){if(a.isShadow())return[];var b=[];a.outputConnection&&b.push(a.outputConnection);a.previousConnection&&b.push(a.previousConnection);if(!a.isCollapsed())for(let c of a.inputList)if(c.connection&&
c.isVisible()){b.push(c.connection);let d=c.connection.targetBlock();d&&b.push(...this.getAllConnections(d))}a.nextConnection&&(b.push(a.nextConnection),(a=a.nextConnection.targetBlock())&&b.push(...this.getAllConnections(a)));return b}getInitialCandidate(){var a=this.workspace.getSvgGroup().querySelector(`.${$a.PASSIVE_FOCUS_NODE_CSS_CLASS_NAME}`);if(!a||!a.id||a===this.block.getFocusableElement())return null;a=this.workspace.lookUpFocusableNode(a.id);if(!a)return null;var b=this.workspace.getNavigator().getSourceBlockFromNode(a);
if(!b)return null;var c=null;if(b.getConnections_(!1).includes(a)){c=a;let g=this.block.workspace.connectionChecker;if(a=this.block.getConnections_(!1).find(h=>g.canConnect(h,c,!0,Infinity)))return{local:a,neighbour:c,distance:0}}if(a=this.allConnectionPairs.find(g=>g.neighbour.getSourceBlock()===b))return this.pairToCandidate(a);var d,e=(d=b.outputConnection)==null?void 0:d.targetConnection;if(d=this.allConnectionPairs.find(g=>g.neighbour===e))return this.pairToCandidate(d);for(var f=b.getSurroundParent();f;){if(d=
this.allConnectionPairs.find(g=>g.neighbour.getSourceBlock()===f))return this.pairToCandidate(d);f=f.getSurroundParent()}return null}updateMoveMode(a){this.moveMode=a instanceof KeyboardEvent&&!a.ctrlKey&&!a.metaKey?uo.CONSTRAINED:uo.UNCONSTRAINED}enableAllDraggedBlocks(a){var b=$.Qc;$.Qc=!1;this.lastBlockDisabledReasons.clear();a.getDescendants(!1).forEach(c=>{var d=new Set(c.getDisabledReasons());this.lastBlockDisabledReasons.set(c.id,d);d.forEach(e=>c.setDisabledReason(!1,e))});$.Qc=b}redisableAllDraggedBlocks(a){var b=
$.Qc;$.Qc=!1;a.getDescendants(!1).forEach(c=>{var d;(d=this.lastBlockDisabledReasons.get(c.id))==null||d.forEach(e=>{c.setDisabledReason(!0,e)})});$.Qc=b}};var xo=class extends rg{isLabelField(){return!0}constructor(a,b,c){super(rg.SKIP_SETUP);this.class=null;this.EDITABLE=!1;this.maxDisplayLength=Infinity;a!==rg.SKIP_SETUP&&(c?this.configure_(c):this.class=b||null,this.setValue(a))}configure_(a){super.configure_(a);a.class&&(this.class=a.class)}initView(){this.createTextElement_();this.class&&n(this.getTextElement(),this.class);this.fieldGroup_&&(n(this.fieldGroup_,"blocklyLabelField"),l(this.fieldGroup_,p.HIDDEN,!0))}computeAriaLabel(a=!0){a=a?this.getAriaTypeName():
null;var b,c=(b=this.getAriaValue())!=null?b:"";return a?`${a}: ${c}`:c}doClassValidation_(a){return a===null||a===void 0?null:`${a}`}setClass(a){this.textElement_&&(this.class&&Ma(this.textElement_,this.class),a&&n(this.textElement_,a));this.class=a}static fromJson(a){return new this(hg(a.text),void 0,a)}};jh("field_label",xo);xo.prototype.DEFAULT_VALUE="";var yo=class extends Ln{constructor(a,b,c,d,e){super(b,c,d,void 0,e);this.text=a;this.workspace=b;this.anchor=c;this.ownerRect=d;this.owner=e;this.paragraph=this.stringToSvg(a,this.contentContainer);this.updateBubbleSize();n(this.svgRoot,"blocklyTextBubble")}getText(){return this.text}setText(a){this.text=a;Oa(this.paragraph);this.paragraph=this.stringToSvg(a,this.contentContainer);this.updateBubbleSize()}stringToSvg(a,b){b=this.createParagraph(b);a=this.createTextFragments(b,a);this.workspace.RTL&&
this.rightAlignTextFragments(b.getBBox().width,a);return b}createParagraph(a){return r(q.G,{"class":"blocklyText blocklyBubbleText blocklyNoPointerEvents",transform:`translate(0,${Ln.BORDER_WIDTH})`,style:`direction: ${this.workspace.RTL?"rtl":"ltr"}`},a)}createTextFragments(a,b){var c=1;return b.split("\n").map(d=>{var e=r(q.TEXT,{y:`${c}em`,x:Ln.BORDER_WIDTH},a);d=document.createTextNode(d);e.appendChild(d);c+=1;return e})}rightAlignTextFragments(a,b){for(let c of b)c.setAttribute("text-anchor",
"start"),c.setAttribute("x",`${a+Ln.BORDER_WIDTH}`)}updateBubbleSize(){var a=this.paragraph.getBBox();this.setSize(new ic(a.width+Ln.BORDER_WIDTH*2,a.height+Ln.BORDER_WIDTH*2),!0)}};var zo=class extends Nn{constructor(a){super(a);this.sourceBlock=a;this.textMap=new Map;this.textBubble=null}getType(){return zo.TYPE}initView(a){this.svgRoot||(super.initView(a),r(q.PATH,{"class":"blocklyIconShape",d:"M2,15Q-1,15 0.5,12L6.5,1.7Q8,-1 9.5,1.7L15.5,12Q17,15 14,15z"},this.svgRoot),r(q.PATH,{"class":"blocklyIconSymbol",d:"m7,4.8v3.16l0.27,2.27h1.46l0.27,-2.27v-3.16z"},this.svgRoot),r(q.RECT,{"class":"blocklyIconSymbol",x:"7",y:"11",height:"2",width:"2"},this.svgRoot),n(this.svgRoot,"blocklyWarningIcon"))}dispose(){super.dispose();
var a;(a=this.textBubble)==null||a.dispose()}getWeight(){return zo.WEIGHT}getSize(){return new ic(17,17)}applyColour(){super.applyColour();var a;(a=this.textBubble)==null||a.setColour(this.sourceBlock.getColour())}updateCollapsed(){}isShownWhenCollapsed(){return!0}onLocationChange(a){super.onLocationChange(a);var b;(b=this.textBubble)==null||b.setAnchorLocation(this.getAnchorLocation())}addMessage(a,b){if(this.textMap.get(b)===a)return this;a?this.textMap.set(b,a):this.textMap.delete(b);var c;(c=
this.textBubble)==null||c.setText(this.getText());return this}getText(){return[...this.textMap.values()].join("\n")}onClick(){super.onClick();this.setBubbleVisible(!this.bubbleIsVisible())}isClickableInFlyout(){return!1}bubbleIsVisible(){return!!this.textBubble}setBubbleVisible(a){var b=this;return(0,M.asyncExecutePromiseGeneratorFunction)(function*(){if(b.bubbleIsVisible()!==a){yield cd();if(a)b.textBubble=new yo(b.getText(),b.sourceBlock.workspace,b.getAnchorLocation(),b.getBubbleOwnerRect(),b),
b.applyColour(),b.textBubble.setAriaLabelProvider(()=>$.C.BUBBLE_LABEL_WARNING.replace("%1",b.getText()));else{let c;(c=b.textBubble)==null||c.dispose();b.textBubble=null}w(new (u(v.BUBBLE_OPEN))(b.sourceBlock,a,"warning"));b.recomputeAriaContext()}})}getBubble(){return this.textBubble}getAnchorLocation(){return D.sum(this.workspaceLocation,new D(8.5,8.5))}getBubbleOwnerRect(){var a=this.sourceBlock.getSvgRoot().getBBox();return new cc(a.y,a.y+a.height,a.x,a.x+a.width)}getAriaLabel(){return this.bubbleIsVisible()?
$.C.ICON_LABEL_WARNING_OPEN:$.C.ICON_LABEL_WARNING_CLOSED}};zo.TYPE=Zg.WARNING;zo.WEIGHT=2;var ji=class extends ho{constructor(a,b,c){super(a,b,c);this.childlessWidth=this.width=this.height=0;this.warningTextDb=new Map;this.mutator=null;this.rendered=!0;this.visuallyDisabled=!1;this.previousConnection=this.nextConnection=this.outputConnection=null;this.translation="";this.dragging=!1;this.relativeCoords=new D(0,0);this.dragStrategy=new wo(this);if(!a.rendered)throw TypeError("Cannot create a rendered block in a headless workspace");this.workspace=a;this.svgGroup=r(q.G,{});b&&n(this.svgGroup,
b);this.style=a.getRenderer().getConstants().getBlockStyle(null);this.pathObject=a.getRenderer().makePathObject(this.svgGroup,this.style);a=this.pathObject.svgPath;a.tooltip=this;Hf(a);this.svgGroup.setAttribute("data-id",this.id);a.id=Lb();this.doInit_()}initSvg(){if(!this.initialized){for(var a of this.inputList)a.init();for(let b of this.getIcons())b.initView(this.createIconPointerDownListener(b)),b.updateEditable();this.applyColour();this.pathObject.updateMovable(this.isMovable()||this.isInFlyout);
(a=this.getSvgRoot())&&k(a,"pointerdown",this,this.onMouseDown);a.parentNode||this.workspace.getCanvas().appendChild(a);this.recomputeAriaContext();this.initialized=!0}}getColourSecondary(){return this.style.colourSecondary}getColourTertiary(){return this.style.colourTertiary}select(){this.addSelect();pb(this)}unselect(){this.removeSelect();pb(null)}setParent(a){var b=this.parentBlock_;if(a!==b){Ta();super.setParent(a);Ua();var c=this.getSvgRoot();if(!this.workspace.isClearing&&c){var d=$.t().getFocusedNode(),
e,f=this.getSvgRoot().contains((e=d==null?void 0:d.getFocusableElement())!=null?e:null);a?(a.getSvgRoot().appendChild(c),f&&d&&$.t().focusNode(d)):b&&(a=this.getRelativeToSurfaceXY(),this.workspace.getCanvas().appendChild(c),this.translate(a.x,a.y));f&&d&&$.t().focusNode(d);this.applyColour();this.recomputeAriaContext()}}}moveBy(a,b,c){if(this.parentBlock_)throw Error("Block has parent");var d=Vb(),e=null;d&&(e=new (u(v.BLOCK_MOVE))(this),c&&e.setReason(c));a=new D(a,b);b=this.getRelativeToSurfaceXY();
a=D.sum(b,a);this.translate(a.x,a.y);this.workspace.connectionDBList.forEach(f=>f==null?void 0:f.beginBulkUpdates());this.updateComponentLocations(a);this.workspace.connectionDBList.forEach(f=>f==null?void 0:f.endBulkUpdates());d&&e&&(e.recordNew(),w(e));this.workspace.resizeContents()}translate(a,b){this.translation=`translate(${a}, ${b})`;this.relativeCoords=new D(a,b);this.getSvgRoot().setAttribute("transform",this.getTranslation())}getTranslation(){return this.translation}moveTo(a,b){var c=this.getRelativeToSurfaceXY();
this.moveBy(a.x-c.x,a.y-c.y,b)}moveDuringDrag(a){this.translate(a.x,a.y);this.updateComponentLocations(a)}snapToGrid(){if(!this.isDeadOrDying()&&!this.getParent()&&!this.isInFlyout){var a=this.workspace.getGrid();if(a!=null&&a.shouldSnap()){var b=this.getRelativeToSurfaceXY();a=a.alignXY(b);a!==b&&this.moveTo(a,["snap"])}}}getBoundingRectangle(){return this.getBoundingRectangleWithDimensions(this.getHeightWidth())}getBoundingRectangleWithoutChildren(){return this.getBoundingRectangleWithDimensions({height:this.height,
width:this.childlessWidth})}getBoundingRectangleWithDimensions(a){var b=this.getRelativeToSurfaceXY();if(this.RTL){var c=b.x-a.width;var d=b.x}else c=b.x,d=b.x+a.width;return new cc(b.y,b.y+a.height,c,d)}markDirty(){this.pathObject.constants=this.workspace.getRenderer().getConstants();for(let a=0,b;b=this.inputList[a];a++)b.markDirty()}setCollapsed(a){this.collapsed_!==a&&(super.setCollapsed(a),this.updateCollapsed())}childHasWarning(){var a=this.getNextBlock();a=a?new Set(a.getDescendants(!1)):null;
var b=this.getDescendants(!1);for(let c of b)if(c!==this&&(a==null||!a.has(c))&&c.getIcon(zo.TYPE))return!0;return!1}updateCollapsed(){var a=this.isCollapsed();for(let c=0,d;d=this.inputList[c];c++)d.name!=="_TEMP_COLLAPSED_INPUT"&&d.setVisible(!a);for(var b of this.getIcons())b.updateCollapsed();a?(n(this.svgGroup,"blocklyCollapsed"),this.childHasWarning()&&this.setWarningText($.C.COLLAPSED_WARNINGS_WARNING,ji.COLLAPSED_WARNING_ID),a=this.toString(30),(b=this.getField("_TEMP_COLLAPSED_FIELD"))?b.setValue(a):
((this.getInput("_TEMP_COLLAPSED_INPUT")||this.appendDummyInput("_TEMP_COLLAPSED_INPUT")).appendField(new xo(a),"_TEMP_COLLAPSED_FIELD"),this.recomputeAriaContext())):(this.updateDisabled(),this.removeInput("_TEMP_COLLAPSED_INPUT"),Ma(this.svgGroup,"blocklyCollapsed"),this.setWarningText(null,ji.COLLAPSED_WARNING_ID))}onMouseDown(a){if(!this.workspace.isReadOnly()){var b=this.workspace.getGesture(a);b&&b.handleBlockStart(a,this)}}showHelp(){var a=typeof this.helpUrl==="function"?this.helpUrl():this.helpUrl;
a&&window.open(a)}generateContextMenu(a){if(this.workspace.isReadOnly()||!this.contextMenu)return null;a=dk.registry.getContextMenuOptions({block:this,focusedNode:this},a);this.customContextMenu&&this.customContextMenu(a);return a}calculateContextMenuLocation(a){if(a instanceof PointerEvent)return new D(a.clientX,a.clientY);a=qc(this.workspace,this.getRelativeToSurfaceXY());var b,c,d=(b=this.inputList.filter(e=>e.isVisible()).flatMap(e=>e.fieldRow).find(e=>e.isVisible()))==null?void 0:(c=b.getSvgRoot())==
null?void 0:c.getBoundingClientRect();return new D(this.RTL?a.x-5:a.x+5,(d&&d.height?d.y+d.height:a.y+this.height)+5)}showContextMenu(a){if(this.isShadow()){for(var b=this.getParent();b&&b.isShadow();)b=b.getParent();b&&($.t().focusNode(b),b.showContextMenu(a))}else{b=this.generateContextMenu(a);var c=this.calculateContextMenuLocation(a);b&&b.length&&(Hg(a,b,this.RTL,this.workspace,c),Fg=this)}}updateComponentLocations(a){this.xy.x=a.x;this.xy.y=a.y;this.dragging||this.updateConnectionLocations(a);
this.updateIconLocations(a);this.updateFieldLocations(a);for(let b of this.getChildren(!1))b.updateComponentLocations(D.sum(a,b.relativeCoords))}updateConnectionLocations(a){for(let b of this.getConnections_(!1))b.moveToOffset(a)}updateIconLocations(a){for(let b of this.getIcons())b.onLocationChange(a)}updateFieldLocations(a){for(let b of this.inputList)for(let c of b.fieldRow)c.onLocationChange(a)}addClass(a){n(this.svgGroup,a)}removeClass(a){Ma(this.svgGroup,a)}setDragging(a){(this.dragging=a)?
(this.translation="",nl.push(...this.getConnections_(!0)),this.addClass("blocklyDragging")):(nl.length=0,this.removeClass("blocklyDragging"),this.getFullBlockField()&&this.recomputeAriaContext());for(let b=0;b<this.childBlocks_.length;b++)this.childBlocks_[b].setDragging(a)}isDragging(){return this.dragging}setMovable(a){super.setMovable(a);this.pathObject.updateMovable(a)}setEditable(a){super.setEditable(a);a?Ma(this.svgGroup,"blocklyNotEditable"):n(this.svgGroup,"blocklyNotEditable");a=this.getIcons();
for(let b=0;b<a.length;b++)a[b].updateEditable()}setShadow(a){super.setShadow(a);this.applyColour();this.recomputeAriaContext()}setInsertionMarker(a){this.isInsertionMarker_!==a&&(this.isInsertionMarker_=a)&&(this.setColour(this.workspace.getRenderer().getConstants().INSERTION_MARKER_COLOUR),this.pathObject.updateInsertionMarker(!0))}getSvgRoot(){return this.svgGroup}getNearestNeighbour(){if(!this.workspace.rendered)return null;var a=this.workspace.getAllBlocks(!1).filter(e=>!e.isDeadOrDying()),b=
null,c=Number.MAX_SAFE_INTEGER,d=this.getRelativeToSurfaceXY();for(let e of a)a=e.getRelativeToSurfaceXY(),a=Math.sqrt(Math.pow(a.x-d.x,2)+Math.pow(a.y-d.y,2)),a<c&&(b=e,c=a);return b}dispose(a,b){this.disposing=!0;If(this.pathObject.svgPath);delete this.pathObject.svgPath.tooltip;Tf();Gg();b&&(this.unplug(a),Kh(this));var c=$.t();try{let e,f;var d=(f=(e=c.getFocusedNode())==null?void 0:e.getFocusableElement())!=null?f:null}catch(e){d=null}super.dispose(!!a);Oa(this.svgGroup);if(this.getSvgRoot().contains(d)){let e=
this.getParent();if(!e){let f;if(a=(f=this.outputConnection)!=null?f:this.previousConnection){let g;e=(g=a.closest(0,new D(0,0)).connection)==null?void 0:g.getSourceBlock()}}setTimeout(()=>{if(this.workspace.rendered)if(e)c.focusNode(e);else{let f=this.getNearestNeighbour();f?c.focusNode(f):c.focusTree(this.workspace)}},0)}}disposeInternal(){this.disposing=!0;super.disposeInternal();$.t().getFocusedNode()===this&&this.workspace.cancelCurrentGesture();[...this.warningTextDb.values()].forEach(a=>clearTimeout(a));
this.warningTextDb.clear();this.getIcons().forEach(a=>a.dispose())}checkAndDelete(){this.workspace.isFlyout||($.B(!0),this.workspace.hideChaff(),this.outputConnection?this.dispose(!1,!0):this.dispose(!0,!0),$.B(!1))}toCopyData(a=!1){return this.isInsertionMarker_?null:{paster:jo.TYPE,blockState:ce(this,{addCoordinates:!0,addNextBlocks:a,saveIds:!1}),typeCounts:ub(this,!0)}}applyColour(){var a,b;(b=(a=this.pathObject).applyColour)==null||b.call(a,this);a=this.getIcons();for(b=0;b<a.length;b++)a[b].applyColour();
for(let c of this.getFields())c.applyColour()}updateDisabled(){var a=!this.isEnabled()||this.getInheritedDisabled();if(this.visuallyDisabled===a){let b;(b=this.getNextBlock())==null||b.updateDisabled()}else{this.applyColour();this.visuallyDisabled=a;for(let b of this.getChildren(!1))b.updateDisabled();this.recomputeAriaContext()}}setWarningText(a,b=""){if(b)this.warningTextDb.has(b)&&(clearTimeout(this.warningTextDb.get(b)),this.warningTextDb.delete(b));else{for(var c of this.warningTextDb.values())clearTimeout(c);
this.warningTextDb.clear()}if(this.workspace.isDragging())this.warningTextDb.set(b,setTimeout(()=>{this.isDeadOrDying()||(this.warningTextDb.delete(b),this.setWarningText(a,b))},100));else if(this.isInFlyout&&(a=null),c=this.getIcon(zo.TYPE),a){let d=this.getSurroundParent(),e=null;for(;d;)d.isCollapsed()&&(e=d),d=d.getSurroundParent();e&&e.setWarningText($.C.COLLAPSED_WARNINGS_WARNING,ji.COLLAPSED_WARNING_ID);c?c.addMessage(a,b):this.addIcon((new zo(this)).addMessage(a,b))}else c&&(b?(c.addMessage("",
b),c.getText()||this.removeIcon(zo.TYPE)):this.removeIcon(zo.TYPE))}setMutator(a){this.removeIcon($.sh.TYPE);a&&this.addIcon(a)}addIcon(a){super.addIcon(a);a instanceof $.sh&&(this.mutator=a);a.initView(this.createIconPointerDownListener(a));a.applyColour();a.updateEditable();this.queueRender();return a}createIconPointerDownListener(a){return b=>{!this.isDeadOrDying()&&(b=this.workspace.getGesture(b))&&(this.bringToFront(),b.setStartIcon(a),$.t().focusNode(a))}}removeIcon(a){var b=super.removeIcon(a);
a.equals($.sh.TYPE)&&(this.mutator=null);this.queueRender();return b}setDisabledReason(a,b){var c=this.isEnabled();super.setDisabledReason(a,b);this.isEnabled()===c||this.getInheritedDisabled()||this.updateDisabled()}setDeletable(a){super.setDeletable(a);a?Ma(this.svgGroup,"blocklyNotDeletable"):n(this.svgGroup,"blocklyNotDeletable")}setHighlighted(a){this.pathObject.updateHighlighted(a)}addSelect(){this.pathObject.updateSelected(!0)}removeSelect(){this.pathObject.updateSelected(!1)}setDeleteStyle(a){this.pathObject.updateDraggingDelete(a)}getColour(){return this.style.colourPrimary}setColour(a){super.setColour(a);
a=this.workspace.getRenderer().getConstants().getBlockStyleForColour(this.colour_);var b,c;(c=(b=this.pathObject).setStyle)==null||c.call(b,a.style);this.style=a.style;this.styleName_=a.name;this.applyColour()}setStyle(a){var b=this.workspace.getRenderer().getConstants().getBlockStyle(a);this.styleName_&&Ma(this.svgGroup,this.styleName_);if(b){this.hat=b.hat;let c,d;(d=(c=this.pathObject).setStyle)==null||d.call(c,b);this.colour_=b.colourPrimary;this.style=b;this.applyColour();n(this.svgGroup,a);
this.styleName_=a}else throw Error("Invalid style name: "+a);}getStyle(){return this.style}bringToFront(a=!1){var b=$.t().getFocusedNode();this.moveSvgRootToFront(a);b&&$.t().focusNode(b)}moveSvgRootToFront(a=!1){this.isDeadOrDying()||requestAnimationFrame(()=>{if(!this.dragging){var b=this;do{if(b.isDeadOrDying())break;let c=b.getSvgRoot(),d=c.parentNode;if(!d)break;let e=d.childNodes;if(e[e.length-1]!==c)for(;c.nextSibling;)d.insertBefore(c.nextSibling,c);if(a)break;b=b.getParent()}while(b)}})}setPreviousStatement(a,
b){super.setPreviousStatement(a,b);this.queueRender()}setNextStatement(a,b){super.setNextStatement(a,b);this.queueRender()}setOutput(a,b){super.setOutput(a,b);this.queueRender()}setInputsInline(a){super.setInputsInline(a);this.queueRender()}removeInput(a,b){a=super.removeInput(a,b);this.queueRender();return a}moveNumberedInputBefore(a,b){super.moveNumberedInputBefore(a,b);this.queueRender()}appendInput(a){super.appendInput(a);this.queueRender();return a}setConnectionTracking(a){this.previousConnection&&
this.previousConnection.setTracking(a);this.outputConnection&&this.outputConnection.setTracking(a);if(this.nextConnection){this.nextConnection.setTracking(a);var b=this.nextConnection.targetBlock();b&&b.setConnectionTracking(a)}if(!this.collapsed_)for(b=0;b<this.inputList.length;b++){var c=this.inputList[b].connection;c&&(c.setTracking(a),(c=c.targetBlock())&&c.setConnectionTracking(a))}}getConnections_(a){var b=[];this.outputConnection&&b.push(this.outputConnection);this.previousConnection&&b.push(this.previousConnection);
this.nextConnection&&b.push(this.nextConnection);if(a||!this.collapsed_)for(let c=0,d;d=this.inputList[c];c++)d.connection&&b.push(d.connection);return b}lastConnectionInStack(a){return super.lastConnectionInStack(a)}getMatchingConnection(a,b){return super.getMatchingConnection(a,b)}makeConnection_(a){return new Ri(this,a)}getNextBlock(){return super.getNextBlock()}getPreviousBlock(){return super.getPreviousBlock()}bumpNeighbours(){var a=this.getRootBlock();if(!(this.isDeadOrDying()||this.workspace.isDragging()||
this.isDragging()||a.isInFlyout))for(let b of this.getConnections_(!1)){if(b.isSuperior()){let c;(c=b.targetBlock())==null||c.bumpNeighbours()}for(let c of b.neighbours($.Og.snapRadius))c.getSourceBlock().getRootBlock()!==a&&(b.isConnected()&&c.isConnected()||(b.isSuperior()?c.bumpAwayFrom(b,!1):c.getSourceBlock().isDragging()||b.bumpAwayFrom(c,!0)))}}scheduleSnapAndBump(){this.snapToGrid();this.bumpNeighbours()}positionNearConnection(a,b,c){if(a.type===G.NEXT_STATEMENT||a.type===G.INPUT_VALUE){let d=
b.x;b=b.y;d+=c.x-a.getOffsetInBlock().x;b+=c.y-a.getOffsetInBlock().y;this.moveBy(d,b)}}getChildren(a){return super.getChildren(a)}queueRender(){return bd(this)}render(){this.queueRender();dd()}renderEfficiently(){Ta();this.isCollapsed()&&this.updateCollapsed();this.isEnabled()||this.updateDisabled();this.workspace.getRenderer().render(this);this.tightenChildrenEfficiently();Ua()}tightenChildrenEfficiently(){for(let a of this.inputList){let b=a.connection;b&&b.tightenEfficiently()}this.nextConnection&&
this.nextConnection.tightenEfficiently()}getHeightWidth(){var a=this.height,b=this.width,c=this.getNextBlock();if(c){c=c.getHeightWidth();let d=this.workspace.getRenderer().getConstants().NOTCH_HEIGHT;a+=c.height-d;b=Math.max(b,c.width)}return{height:a,width:b}}fadeForReplacement(a){var b,c;(c=(b=this.pathObject).updateReplacing)==null||c.call(b,a)}getDragStrategy(){return this.dragStrategy}setDragStrategy(a){this.dragStrategy=a}isCopyable(){return this.isOwnDeletable()&&this.isOwnMovable()}isMovable(){return this.dragStrategy.isMovable()}startDrag(a){return this.dragStrategy.startDrag(a)}drag(a,
b){this.dragStrategy.drag(a,b)}endDrag(a,b){this.dragStrategy.endDrag(a,b)}revertDrag(){this.dragStrategy.revertDrag()}toFlyoutInfo(){function a(d){for(let e in d)c.has(e)?delete d[e]:typeof d[e]==="object"&&a(d[e])}var b=Object.assign({},{kind:"BLOCK"},ce(this)),c=new Set(["id","height","width","pinned","enabled"]);a(b);return[b]}jsonInit(a){super.jsonInit(a);a.classes&&this.addClass(Array.isArray(a.classes)?a.classes.join(" "):a.classes)}getNestingLevel(){var a=this.getSurroundParent();return a?
a.getNestingLevel()+1:0}getFocusableElement(){var a=this.getFullBlockField();return a?a.getFocusableElement():this.pathObject.svgPath}getFocusableTree(){return this.workspace}onNodeFocus(){this.recomputeAriaContext();this.select();this.workspace.isFlyout||this.moveSvgRootToFront();var a=$.t().getFocusedNode();a&&a!==this&&cd().then(()=>{this.workspace.scrollBoundsIntoView(this.getBoundingRectangleWithoutChildren())})}onNodeBlur(){this.unselect()}canBeFocused(){return!0}performAction(a){if(this.workspace.isFlyout)si.mover.startMove(this,
a);else{if(this.isSimpleReporter())for(var b of this.inputList)for(let c of b.fieldRow)if(c.isClickable()&&c.isFullBlockField()){c.showEditor();return}if(this.workspace.getNavigator().getInNode(this))a=this.workspace,b=re(a.RTL?K.NAVIGATE_LEFT:K.NAVIGATE_RIGHT),b=$.C.KEYBOARD_NAV_BLOCK_NAVIGATION_HINT.replace("%1",b),mi.show(a,{message:b,id:"blockNavigationHint"});else if(a=this.workspace,b=re("list_shortcuts"))b=$.C.HELP_PROMPT.replace("%1",b),mi.show(a,{message:b,id:"helpHint"})}}getParents(){for(var a=
new Set,b=this.getParent();b;)a.add(b),b=b.getParent();return a}getOutputParents(){var a=new Set;a.add(this);for(var b,c=(b=this.outputConnection)==null?void 0:b.targetBlock();c;){a.add(c);let d;c=(d=c.outputConnection)==null?void 0:d.targetBlock()}return a}getRowId(){var a,b,c=(a=this.outputConnection)==null?void 0:(b=a.targetConnection)==null?void 0:b.getParentInput();return c?c.getRowId():this.id}recomputeAriaContext(){var a=this.getFullBlockField();a?a.recomputeAriaContext():(a=this.getAriaLabel(we.STANDARD),
!a||qe||a.endsWith(",")||(a+=","),l(this.getFocusableElement(),p.LABEL,a),ya(this.getSvgRoot(),Ka.NONE),a=this.getFocusableElement(),this.isInFlyout||ya(a,Ka.FIGURE),l(a,p.ROLEDESCRIPTION,this.getAriaRoleDescription()))}getAriaLabel(a){return Ce(this,a)}getStackBlocksCountLabel(){for(var a=1,b=this.getNextBlock();b;)a++,b=b.getNextBlock();return a<=1?Ce(this,we.TERSE):$.C.BLOCK_LABEL_STACK_BLOCKS.replace("%1",a.toString())}};ji.INLINE=-1;ji.COLLAPSED_WARNING_ID="TEMP_COLLAPSED_WARNING_";var Ao=class{constructor(){}onDragEnter(){}onDragOver(){}onDragExit(){}onDrop(){}getClientRect(){return null}shouldPreventMove(){return!1}};var Bo=class extends Ao{constructor(){super();this.wouldDelete_=!1}wouldDelete(a){si.mover.isMoving()?this.updateWouldDelete_(!1):a instanceof ji?(a=!a.getParent()&&a.isDeletable(),this.updateWouldDelete_(a)):this.updateWouldDelete_(gi(a)&&a.isDeletable());return this.wouldDelete_}updateWouldDelete_(a){this.wouldDelete_=a}};var Co=class{constructor(a,b){this.element=a;this.type=b}getElement(){return this.element}getType(){return this.type}};var Do=class{constructor(a){this.workspace_=a}getDimensionsPx_(a){var b=0,c=0;a&&(b=a.getWidth(),c=a.getHeight());return new ic(b,c)}getFlyoutMetrics(a){a=this.getDimensionsPx_(this.workspace_.getFlyout(a));return{width:a.width,height:a.height,position:this.workspace_.toolboxPosition}}getToolboxMetrics(){var a=this.getDimensionsPx_(this.workspace_.getToolbox());return{width:a.width,height:a.height,position:this.workspace_.toolboxPosition}}getSvgMetrics(){return this.workspace_.getCachedParentSvgSize()}getAbsoluteMetrics(){var a=
0,b=0,c=this.getToolboxMetrics(),d=this.getFlyoutMetrics(),e=!!this.workspace_.getToolbox(),f,g=!((f=this.workspace_.getFlyout())==null?0:f.autoClose);f=e?c.position:d.position;var h=f===E.TOP;f===E.LEFT&&(e&&(a+=c.width),g&&(a+=d.width));h&&(e&&(b+=c.height),g&&(b+=d.height));return{top:b,left:a}}getViewMetrics(a){a=a?this.workspace_.scale:1;var b=this.getSvgMetrics(),c=this.getToolboxMetrics(),d=this.getFlyoutMetrics(),e=!!this.workspace_.getToolbox(),f,g=!((f=this.workspace_.getFlyout())==null?
0:f.autoClose);f=e?c.position:d.position;var h=f===E.LEFT||f===E.RIGHT;if(f===E.TOP||f===E.BOTTOM)e&&(b.height-=c.height),g&&(b.height-=d.height);h&&(e&&(b.width-=c.width),g&&(b.width-=d.width));return{height:b.height/a,width:b.width/a,top:-this.workspace_.scrollY/a,left:-this.workspace_.scrollX/a}}getContentMetrics(a){a=a?1:this.workspace_.scale;var b=this.workspace_.getBlocksBoundingBox();return{height:(b.bottom-b.top)*a,width:(b.right-b.left)*a,top:b.top*a,left:b.left*a}}hasFixedEdges(){return!this.workspace_.isMovableHorizontally()||
!this.workspace_.isMovableVertically()}getComputedFixedEdges_(a){if(!this.hasFixedEdges())return{};var b=this.workspace_.isMovableHorizontally(),c=this.workspace_.isMovableVertically();a=a||this.getViewMetrics(!1);var d={};c||(d.top=a.top,d.bottom=a.top+a.height);b||(d.left=a.left,d.right=a.left+a.width);return d}getPaddedContent_(a,b){var c=b.top+b.height,d=b.left+b.width,e=a.width;a=a.height;var f=e/2,g=a/2;return{top:Math.min(b.top-g,c-a),bottom:Math.max(c+g,b.top+a),left:Math.min(b.left-f,d-e),
right:Math.max(d+f,b.left+e)}}getScrollMetrics(a,b,c){a=a?this.workspace_.scale:1;b=b||this.getViewMetrics(!1);var d=c||this.getContentMetrics();c=this.getComputedFixedEdges_(b);b=this.getPaddedContent_(b,d);d=c.top!==void 0?c.top:b.top;var e=c.left!==void 0?c.left:b.left;return{top:d/a,left:e/a,width:((c.right!==void 0?c.right:b.right)-e)/a,height:((c.bottom!==void 0?c.bottom:b.bottom)-d)/a}}getUiMetrics(){return{viewMetrics:this.getViewMetrics(),absoluteMetrics:this.getAbsoluteMetrics(),toolboxMetrics:this.getToolboxMetrics()}}getMetrics(){var a=
this.getToolboxMetrics(),b=this.getFlyoutMetrics(!0),c=this.getSvgMetrics(),d=this.getAbsoluteMetrics(),e=this.getViewMetrics(),f=this.getContentMetrics(),g=this.getScrollMetrics(!1,e,f);return{contentHeight:f.height,contentWidth:f.width,contentTop:f.top,contentLeft:f.left,scrollHeight:g.height,scrollWidth:g.width,scrollTop:g.top,scrollLeft:g.left,viewHeight:e.height,viewWidth:e.width,viewTop:e.top,viewLeft:e.left,absoluteTop:d.top,absoluteLeft:d.left,svgHeight:c.height,svgWidth:c.width,toolboxWidth:a.width,
toolboxHeight:a.height,toolboxPosition:a.position,flyoutWidth:b.width,flyoutHeight:b.height}}};A(y.METRICS_MANAGER,"default",Do);var Eo=class extends Do{constructor(a,b){super(a);this.flyout_=b}getBoundingBox(){try{var a=this.workspace_.getCanvas().getBBox()}catch(b){a={height:0,y:0,width:0,x:0}}return a}getContentMetrics(a){var b=this.getBoundingBox();a=a?1:this.workspace_.scale;return{height:b.height*a,width:b.width*a,top:b.y*a,left:b.x*a}}getScrollMetrics(a,b,c){b=c||this.getContentMetrics();c=this.flyout_.MARGIN*this.workspace_.scale;a=a?this.workspace_.scale:1;return{height:(b.height+2*c)/a,width:(b.width+b.left+c)/a,
top:0,left:0}}};var Fo=class{constructor(a,b){this.gap=a;this.axis=b;this.y=this.x=0}getBoundingRectangle(){switch(this.axis){case "x":return new cc(this.y,this.y,this.x,this.x+this.gap);case "y":return new cc(this.y,this.y+this.gap,this.x,this.x)}}moveBy(a,b){this.x+=a;this.y+=b}isNavigable(){return!1}getFocusableElement(){throw Error("Cannot be focused");}getFocusableTree(){throw Error("Cannot be focused");}onNodeFocus(){}onNodeBlur(){}canBeFocused(){return!1}};var Go=class{getFirstChild(){return null}getParent(a){return a.getWorkspace()}getNextSibling(){return null}getPreviousSibling(){return null}getRowId(a){return a.getId()}isNavigable(a){return a.canBeFocused()}isApplicable(a){return a instanceof Ii}};var Ho=class{getFirstChild(){return null}getParent(){return null}getNextSibling(){return null}getPreviousSibling(){return null}getRowId(){return"error"}isNavigable(){return!1}isApplicable(a){return a instanceof Fo}};var Io=class{getFirstChild(a){return rj(a)[0]}getParent(a){var b;if((b=a.previousConnection)==null?0:b.targetBlock()){if(b=a.getSurroundParent())return b}else{let c;if((c=a.outputConnection)==null?0:c.targetBlock())return a.outputConnection.targetBlock()}return a.workspace}getNextSibling(a){if(a.nextConnection){let c;return(c=a.nextConnection.targetBlock())!=null?c:a.nextConnection}var b;return((b=a.outputConnection)==null?0:b.targetConnection)?(b=this.getParent(a),sj(b,a,1)):null}getPreviousSibling(a){var b;
if((b=a.previousConnection)==null?0:b.targetBlock())return a.previousConnection;var c;return((c=a.outputConnection)==null?0:c.targetBlock())?sj(a.outputConnection.targetBlock(),a,-1):null}getRowId(a){return a.getRowId()}isNavigable(a){return a.canBeFocused()}isApplicable(a){return a instanceof ji}};var Jo=class{getFirstChild(){return null}getParent(a){var b;return(b=a.getOwner())!=null?b:null}getNextSibling(a){var b;return sj((b=a.getOwner())==null?void 0:b.getSourceBlock(),a,1)}getPreviousSibling(a){var b;return sj((b=a.getOwner())==null?void 0:b.getSourceBlock(),a,-1)}getRowId(a){var b,c,d;return(d=(b=a.getOwner())==null?void 0:(c=b.getSourceBlock())==null?void 0:c.getRowId())!=null?d:""}isNavigable(a){return a.canBeFocused()}isApplicable(a){return a instanceof Ln}};var Ko=class{getFirstChild(){return null}getParent(a){return a.getCommentView().workspace.getCommentById(a.getCommentView().commentId)}getNextSibling(a){var b=a.getCommentView().getCommentBarButtons();a=b.indexOf(a);return a>=0&&a+1<b.length?b[a+1]:null}getPreviousSibling(a){var b=a.getCommentView().getCommentBarButtons();a=b.indexOf(a);return a>0?b[a-1]:null}getRowId(a){return a.getCommentView().commentId}isNavigable(a){return a.canBeFocused()}isApplicable(a){return a instanceof xn}};var Lo=class{getFirstChild(){return null}getParent(){return null}getNextSibling(){return null}getPreviousSibling(){return null}getRowId(a){return a.id}isNavigable(a){return a.canBeFocused()}isApplicable(a){return a instanceof zn}};var Mo=class{getFirstChild(){return null}getParent(a){return a.getSourceBlock()}getNextSibling(a){if(a.getParentInput())return sj(a.getSourceBlock(),a,1);if(a.type===G.NEXT_STATEMENT&&a.getSourceBlock().getSurroundParent()&&!a.targetConnection)return sj(a.getSourceBlock().getSurroundParent(),a,1);switch(a.type){case G.NEXT_STATEMENT:return a.targetConnection;case G.PREVIOUS_STATEMENT:case G.OUTPUT_VALUE:return a.getSourceBlock()}return null}getPreviousSibling(a){if(a.getParentInput())return sj(a.getParentInput().getSourceBlock(),
a,-1);switch(a.type){case G.NEXT_STATEMENT:return a.getSourceBlock();case G.PREVIOUS_STATEMENT:case G.OUTPUT_VALUE:return a.targetConnection}return null}getRowId(a){switch(a.type){case G.NEXT_STATEMENT:case G.PREVIOUS_STATEMENT:return a.id;case G.INPUT_VALUE:return a.getParentInput().getRowId();default:return a.getSourceBlock().getRowId()}}isNavigable(a){if(!a.canBeFocused())return!1;if(a.type===G.NEXT_STATEMENT){if(a.targetBlock())return!1;let b,c=(b=a.getSourceBlock().getRootBlock())!=null?b:a.getSourceBlock();
return a===c.lastConnectionInStack(!1)?!1:!0}return a.type===G.INPUT_VALUE&&!a.targetBlock()}isApplicable(a){return a instanceof Ri}};var No=class{getFirstChild(){return null}getParent(a){return a.getSourceBlock()}getNextSibling(a){return sj(a.getSourceBlock(),a,1)}getPreviousSibling(a){return sj(a.getSourceBlock(),a,-1)}getRowId(a){return a.getParentInput().getRowId()}isNavigable(a){var b;return a.canBeFocused()&&a.isVisible()&&(a.isClickable()||a.isCurrentlyEditable())&&!(((b=a.getSourceBlock())==null?0:b.isSimpleReporter())&&a.isFullBlockField())&&a.getParentInput().isVisible()}isApplicable(a){return a instanceof rg}};var Oo=class{getFirstChild(){return null}getParent(a){return a.getSourceBlock()}getNextSibling(a){return sj(a.getSourceBlock(),a,1)}getPreviousSibling(a){return sj(a.getSourceBlock(),a,-1)}getRowId(a){return a.getSourceBlock().getRowId()}isNavigable(a){return a.canBeFocused()}isApplicable(a){return a instanceof Nn}};var Po=class{getFirstChild(a){return a.view.getCommentBarButtons()[0]}getParent(a){return a.workspace}getNextSibling(){return null}getPreviousSibling(){return null}getRowId(a){return a.id}isNavigable(a){return a.canBeFocused()}isApplicable(a){return a instanceof dh}};var Qo=class{getFirstChild(a){a=a.getTopBlocks(!0);return a.length?a[0]:null}getParent(){return null}getNextSibling(){return null}getPreviousSibling(){return null}getRowId(a){return a.id}isNavigable(a){return a.canBeFocused()&&!a.isMutator}isApplicable(a){return a instanceof $h}};var Ro,So=Ro||(Ro={});So[So.NEXT=0]="NEXT";So[So.PREVIOUS=1]="PREVIOUS";So[So.IN=2]="IN";So[So.OUT=3]="OUT";
var To,Uo=class{constructor(){this.rules=[new Io,new No,new Mo,new Qo,new Oo,new Po,new Ko,new Jo,new Lo];this.navigationLoops=!0}addNavigationPolicy(a){this.rules.push(a)}get(a){return this.rules.find(b=>b.isApplicable(a))}getFirstChild(a){var b,c=(b=this.get(a))==null?void 0:b.getFirstChild(a);return c?this.isNavigable(c)?c:this.getFirstChild(c)||this.getNextSibling(c):null}getParent(a){var b,c=(b=this.get(a))==null?void 0:b.getParent(a);return c?this.isNavigable(c)?c:this.getParent(c):null}getNextSibling(a){var b,
c=(b=this.get(a))==null?void 0:b.getNextSibling(a);return c?this.isNavigable(c)?c:this.getNextSibling(c):null}getPreviousSibling(a){var b,c=(b=this.get(a))==null?void 0:b.getPreviousSibling(a);return c?this.isNavigable(c)?c:this.getPreviousSibling(c):null}getPreviousNode(a=$.t().getFocusedNode()){if(!a)return null;var b=this.getPreviousNodeImpl(a,a,Ro.PREVIOUS);if(!b||b===a.getFocusableTree()){b=this.navigateStacks(a,-1);if(!b)return null;b=this.getLastNodeInStack(b,a)}return this.getLeftmostSibling(b)}getOutNode(a=
$.t().getFocusedNode()){return this.getPreviousNodeImpl(a,a,Ro.OUT)}getNextNode(a=$.t().getFocusedNode()){var b=this.getNextNodeImpl(a,a,Ro.NEXT);return a&&b===null?this.navigateStacks(a,1):b}getInNode(a=$.t().getFocusedNode()){return this.getNextNodeImpl(a,a,Ro.IN)}getPreviousNodeImpl(a,b,c,d=new Set){if(!b||!a||d.has(b))return null;var e=this.getRightMostChild(this.getPreviousSibling(b),b)||this.getParent(b);return e&&this.transitionAllowed(a,e,c)?e:e?(d.add(b),this.getPreviousNodeImpl(a,e,c,d)):
null}getNextNodeImpl(a,b,c,d=new Set){if(!b||!a||d.has(b))return null;for(var e=this.getFirstChild(b)||this.getNextSibling(b),f=b;f&&!e;){f=this.getParent(f);if(!f)break;e=this.getNextSibling(f)}return e&&this.transitionAllowed(a,e,c)?e:e?(d.add(b),this.getNextNodeImpl(a,e,c,d)):null}getRightMostChild(a,b){if(!a)return a;var c=this.getFirstChild(a);if(!c||c===b)return a;for(a=c;a&&a!==b;a=this.getNextSibling(c))c=a;return this.getRightMostChild(c,b)}setNavigationLoops(a){this.navigationLoops=a}getNavigationLoops(){return this.navigationLoops}getNavigableItems(a=
(To=$.t().getFocusedTree())==null?void 0:To.getRootFocusableNode()){return a?this.getTopLevelItems(a).filter(b=>this.isNavigable(b)):[]}getFirstNode(){var a,b=(a=$.t().getFocusedTree())==null?void 0:a.getRootFocusableNode();return b?this.getTopLevelItems(b)[0]:null}getLastNode(){var a,b=(a=$.t().getFocusedTree())==null?void 0:a.getRootFocusableNode();return b?this.getTopLevelItems(b).slice(-1)[0]:null}transitionAllowed(a,b,c){switch(c){case Ro.IN:case Ro.OUT:return this.getRowId(a)===this.getRowId(b);
case Ro.NEXT:case Ro.PREVIOUS:return this.getRowId(a)!==this.getRowId(b)}}getLeftmostSibling(a){if(!a)return null;for(var b;b=this.getPreviousNodeImpl(a,a,Ro.OUT);)a=b;return a}getLastNodeInStack(a,b){for(var c;(c=this.getNextNodeImpl(a,a,Ro.NEXT))&&c!==b;)a=c;return a}getRowId(a){var b;return(b=this.get(a))==null?void 0:b.getRowId(a)}navigateStacks(a,b){var c=this.getTopLevelItems(a),d,e,f=(e=(d=this.getSourceBlockFromNode(a))==null?void 0:d.getRootBlock())!=null?e:a;a=c.indexOf(f)+b;b=null;a>=0&&
a<c.length?b=c[a]:a<0&&this.getNavigationLoops()?b=c[c.length-1]:a>=c.length&&this.getNavigationLoops()&&(b=c[0]);return b}getTopLevelItems(a){return a.getFocusableTree().getTopBoundedElements(!0)}isNavigable(a){var b;return(b=this.get(a))==null?void 0:b.isNavigable(a)}getSourceBlockFromNode(a){return a instanceof ji?a:a instanceof rg||a instanceof Ri||a instanceof Nn?a.getSourceBlock():a instanceof zn?(a=a.getParent(),a instanceof ji?a:null):null}};var Vo=class{getFirstChild(a){return tj(a)?a.getChildToolboxItems()[0]:null}getParent(a){return a.getParent()}getNextSibling(a){var b=a.getParentToolbox().getToolboxItems();a=b.indexOf(a);var c;return(c=b[a+1])!=null?c:null}getPreviousSibling(a){var b=a.getParentToolbox().getToolboxItems();a=b.indexOf(a);var c;return(c=b[a-1])!=null?c:null}getRowId(a){return a.getId()}isNavigable(a){return a.canBeFocused()&&this.allParentsExpanded(a)}allParentsExpanded(a){return(a=a.getParent())&&tj(a)?a.isExpanded()&&
this.allParentsExpanded(a):!0}isApplicable(a){return ue(a)}};var Wo=class extends Uo{constructor(a){super();this.toolbox=a;this.rules=[new Vo]}getInNode(a=$.t().getFocusedNode(),b=!1){var c=uj(this.toolbox.getWorkspace());if(!b)switch(c){case E.TOP:case E.BOTTOM:return this.getNextNode(a,!0);case E.RIGHT:return this.getOutNode(a,!0)}if(!ve(a)||ve(a)&&!a.getContents().length)return null;var d;return(a=(d=this.toolbox.getFlyout())==null?void 0:d.getWorkspace().getNavigator())?!this.toolbox.getWorkspace().RTL||c!==E.TOP&&c!==E.BOTTOM?a.getFirstNode():a.getLastNode():
null}getOutNode(a,b=!1){if(!b)switch(uj(this.toolbox.getWorkspace())){case E.TOP:case E.BOTTOM:return this.getPreviousNode(a,!0);case E.RIGHT:return this.getInNode(a,!0)}return super.getOutNode(a)}getNextNode(a,b=!1){if(!b)switch(uj(this.toolbox.getWorkspace())){case E.TOP:return this.getInNode(a,!0);case E.BOTTOM:return this.getOutNode(a,!0)}return super.getNextNode(a)}getPreviousNode(a,b=!1){if(!b)switch(uj(this.toolbox.getWorkspace())){case E.TOP:return this.getOutNode(a,!0);case E.BOTTOM:return this.getInNode(a,
!0)}return super.getPreviousNode(a)}getTopLevelItems(){return this.toolbox.getToolboxItems()}};var Xo=class extends Uo{constructor(a){super();this.flyout=a;this.rules.push(new Go,new Ho)}getOutNode(a,b=!1){if(!b&&this.flyout.targetWorkspace)switch(uj(this.flyout.targetWorkspace)){case E.TOP:case E.BOTTOM:return this.flyout.RTL?this.getNextNode(a,!0):this.getPreviousNode(a,!0);case E.RIGHT:return null}var c;return(a=(c=this.flyout.targetWorkspace)==null?void 0:c.getToolbox())?a.getSelectedItem():null}getInNode(a,b=!1){if(!b&&this.flyout.targetWorkspace)switch(uj(this.flyout.targetWorkspace)){case E.TOP:case E.BOTTOM:return this.flyout.RTL?
this.getPreviousNode(a,!0):this.getNextNode(a,!0);case E.RIGHT:return this.getOutNode(a,!0)}return super.getInNode(a)}getNextNode(a,b=!1){if(!b&&this.flyout.targetWorkspace)switch(uj(this.flyout.targetWorkspace)){case E.TOP:return null;case E.BOTTOM:return this.getOutNode(a,!0)}return super.getNextNode(a)}getPreviousNode(a,b=!1){if(!b&&this.flyout.targetWorkspace)switch(uj(this.flyout.targetWorkspace)){case E.TOP:return this.getOutNode(a,!0);case E.BOTTOM:return null}return super.getPreviousNode(a)}getTopLevelItems(){return this.flyout.getContents().map(a=>
a.getElement()).filter(a=>this.isNavigable(a))}isNavigable(a){return super.isNavigable(a)&&this.flyout.getContents().map(b=>b.getElement()).includes(a)}};var Zj=class{constructor(a,b,c,d,e){this.workspace=a;this.oldHostMetrics=this.corner_=this.vScroll=this.hScroll=null;b=b===void 0?!0:b;c=c===void 0?!0:c;var f=b&&c;b&&(this.hScroll=new Ic(a,!0,f,d,e));c&&(this.vScroll=new Ic(a,!1,f,d,e));f&&(this.corner_=r(q.RECT,{height:Ic.scrollbarThickness,width:Ic.scrollbarThickness,"class":"blocklyScrollbarBackground"}),Pa(this.corner_,a.getBubbleCanvas()))}dispose(){Oa(this.corner_);this.oldHostMetrics=this.corner_=null;this.hScroll&&(this.hScroll.dispose(),
this.hScroll=null);this.vScroll&&(this.vScroll.dispose(),this.vScroll=null)}resize(){var a=this.workspace.getMetrics();if(a){var b=!1,c=!1;this.oldHostMetrics&&this.oldHostMetrics.viewWidth===a.viewWidth&&this.oldHostMetrics.viewHeight===a.viewHeight&&this.oldHostMetrics.absoluteTop===a.absoluteTop&&this.oldHostMetrics.absoluteLeft===a.absoluteLeft?(this.oldHostMetrics&&this.oldHostMetrics.scrollWidth===a.scrollWidth&&this.oldHostMetrics.viewLeft===a.viewLeft&&this.oldHostMetrics.scrollLeft===a.scrollLeft||
(b=!0),this.oldHostMetrics&&this.oldHostMetrics.scrollHeight===a.scrollHeight&&this.oldHostMetrics.viewTop===a.viewTop&&this.oldHostMetrics.scrollTop===a.scrollTop||(c=!0)):c=b=!0;if(b||c){try{$.Ub++,this.hScroll&&b&&this.hScroll.resize(a),this.vScroll&&c&&this.vScroll.resize(a)}finally{$.Ub--}this.workspace.maybeFireViewportChangeEvent()}if(this.hScroll&&this.vScroll){if(!this.oldHostMetrics||this.oldHostMetrics.viewWidth!==a.viewWidth||this.oldHostMetrics.absoluteLeft!==a.absoluteLeft){let d;(d=
this.corner_)==null||d.setAttribute("x",String(this.vScroll.position.x))}if(!this.oldHostMetrics||this.oldHostMetrics.viewHeight!==a.viewHeight||this.oldHostMetrics.absoluteTop!==a.absoluteTop){let d;(d=this.corner_)==null||d.setAttribute("y",String(this.hScroll.position.y))}}this.oldHostMetrics=a}}canScrollHorizontally(){return!!this.hScroll}canScrollVertically(){return!!this.vScroll}setOrigin(a,b){this.hScroll&&this.hScroll.setOrigin(a,b);this.vScroll&&this.vScroll.setOrigin(a,b)}set(a,b,c){this.hScroll&&
this.hScroll.set(a,!1);this.vScroll&&this.vScroll.set(b,!1);if(c||c===void 0)a={},this.hScroll&&(a.x=this.hScroll.getRatio_()),this.vScroll&&(a.y=this.vScroll.getRatio_()),this.workspace.setMetrics(a)}setX(a){this.hScroll&&this.hScroll.set(a,!0)}setY(a){this.vScroll&&this.vScroll.set(a,!0)}setContainerVisible(a){this.hScroll&&this.hScroll.setContainerVisible(a);this.vScroll&&this.vScroll.setContainerVisible(a)}isVisible(){var a=!1;this.hScroll&&(a=this.hScroll.isVisible());this.vScroll&&(a=a||this.vScroll.isVisible());
return a}setVisible(a){this.hScroll&&this.hScroll.setVisibleInternal(a);this.vScroll&&this.vScroll.setVisibleInternal(a)}resizeContent(a){this.hScroll&&this.hScroll.resizeContentHorizontal(a);this.vScroll&&this.vScroll.resizeContentVertical(a)}resizeView(a){this.hScroll&&this.hScroll.resizeViewHorizontal(a);this.vScroll&&this.vScroll.resizeViewVertical(a)}};var Yo=class{load(a,b){a=new Fo(0,b.horizontalLayout?"x":"y");return new Co(a,"sep")}gapForItem(a,b){var c;return(c=parseInt(String(a.gap)))!=null?c:b}disposeItem(){}getType(){return"sep"}};A(y.FLYOUT_INFLATER,"sep",Yo);var Zo=class extends Bo{constructor(a){super();this.horizontalLayout=!1;this.boundEvents=[];this.reflowWrapper=null;this.inhibitReflowWrapper=!1;this.contents=[];this.autoClose=!0;this.visible=!1;this.containerVisible=!0;this.CORNER_RADIUS=8;this.SCROLLBAR_MARGIN=2.5;this.height_=this.width_=0;this.svgGroup_=this.svgBackground_=null;this.inflaters=new Map;a.setMetrics=this.setMetrics_.bind(this);this.workspace_=new $h(a);this.workspace_.setMetricsManager(new Eo(this.workspace_,this));this.workspace_.internalIsFlyout=
!0;this.workspace_.setVisible(this.visible);this.workspace_.setNavigator(new Xo(this));this.id=Nb();this.RTL=!!a.RTL;this.toolboxPosition_=a.toolboxPosition;this.tabWidth_=this.workspace_.getRenderer().getConstants().TAB_WIDTH;this.MARGIN=this.CORNER_RADIUS;this.GAP_X=this.MARGIN*3;this.GAP_Y=this.MARGIN*3}createDom(a){this.svgGroup_=r(a,{"class":"blocklyFlyout"});this.svgGroup_.style.display="none";this.svgBackground_=r(q.PATH,{"class":"blocklyFlyoutBackground"},this.svgGroup_);this.svgGroup_.appendChild(this.workspace_.createDom());
this.workspace_.getThemeManager().subscribe(this.svgBackground_,"flyoutBackgroundColour","fill");this.workspace_.getThemeManager().subscribe(this.svgBackground_,"flyoutOpacity","fill-opacity");this.svgGroup_.addEventListener("keydown",b=>{b.key==="Escape"&&($.t().focusTree(this.targetWorkspace),this.targetWorkspace.isMutator||this.autoHide(!1),b.preventDefault(),b.stopPropagation())});return this.svgGroup_}init(a){this.targetWorkspace=a;this.workspace_.targetWorkspace=a;this.workspace_.setInitialAriaContext();
this.workspace_.scrollbar=new Zj(this.workspace_,this.horizontalLayout,!this.horizontalLayout,"blocklyFlyoutScrollbar",this.SCROLLBAR_MARGIN);this.hide();this.boundEvents.push(k(this.svgGroup_,"wheel",this,this.wheel_,!1,{passive:!1}));this.boundEvents.push(k(this.svgBackground_,"pointerdown",this,this.onMouseDown));this.workspace_.getGesture=this.targetWorkspace.getGesture.bind(this.targetWorkspace);this.workspace_.setVariableMap(this.targetWorkspace.getVariableMap());this.workspace_.createPotentialVariableMap();
a.getComponentManager().addComponent({component:this,weight:Wk.ComponentWeight.FLYOUT_WEIGHT,capabilities:[Wk.Capability.AUTOHIDEABLE,Wk.Capability.DELETE_AREA,Wk.Capability.DRAG_TARGET]})}dispose(){this.hide();this.targetWorkspace.getComponentManager().removeComponent(this.id);for(let a of this.boundEvents)la(a);this.boundEvents.length=0;this.workspace_&&(this.workspace_.getThemeManager().unsubscribe(this.svgBackground_),this.workspace_.dispose());this.svgGroup_&&Oa(this.svgGroup_)}getWidth(){return this.width_}getHeight(){return this.height_}getFlyoutScale(){return this.targetWorkspace.scale}getWorkspace(){return this.workspace_}setAutoClose(a){this.autoClose=
a;this.targetWorkspace.recordDragTargets();this.targetWorkspace.resizeContents()}autoHide(a){!a&&this.targetWorkspace.getFlyout(!0)===this&&this.autoClose&&this.hide()}getTargetWorkspace(){return this.targetWorkspace}isVisible(){return this.visible}setVisible(a){var b=a!==this.isVisible();this.visible=a;b&&(this.autoClose||this.targetWorkspace.recordDragTargets(),this.updateDisplay())}setContainerVisible(a){var b=a!==this.containerVisible;this.containerVisible=a;b&&this.updateDisplay()}getContents(){return this.contents}setContents(a){this.contents=
a}updateDisplay(){var a=this.containerVisible?this.isVisible():!1;this.svgGroup_&&(this.svgGroup_.style.display=a?"block":"none");var b;(b=this.workspace_.scrollbar)==null||b.setContainerVisible(a)}positionAt_(a,b,c,d){var e;(e=this.svgGroup_)==null||e.setAttribute("width",`${a}`);var f;(f=this.svgGroup_)==null||f.setAttribute("height",`${b}`);this.workspace_.setCachedParentSvgSize(a,b);this.svgGroup_&&Qa(this.svgGroup_,"translate("+c+"px,"+d+"px)");if(a=this.workspace_.scrollbar)a.setOrigin(c,d),
a.resize(),a.hScroll&&a.hScroll.setPosition(a.hScroll.position.x,a.hScroll.position.y),a.vScroll&&a.vScroll.setPosition(a.vScroll.position.x,a.vScroll.position.y)}hide(){this.isVisible()&&(this.setVisible(!1),this.reflowWrapper&&(this.workspace_.removeChangeListener(this.reflowWrapper),this.reflowWrapper=null))}show(a){$.t().getFocusedTree()===this.workspace_&&$.t().getFocusedNode()!==this.workspace_&&$.t().focusNode(this.workspace_);this.workspace_.setResizesEnabled(!1);$.Qc=!1;this.hide();this.clearOldBlocks();
typeof a==="string"&&(a=this.getDynamicCategoryContents(a));this.setVisible(!0);a=Ec(a);a=this.createFlyoutInfo(a);dd(this.workspace_);this.setContents(a);this.layout_(a);this.horizontalLayout?this.height_=0:this.width_=0;this.reflow();this.updateAriaContext();$.Qc=!0;this.workspace_.setResizesEnabled(!0);this.reflowWrapper=b=>{this.inhibitReflowWrapper||b.type!==v.BLOCK_CHANGE&&b.type!==v.BLOCK_FIELD_INTERMEDIATE_CHANGE||this.reflow()};this.workspace_.addChangeListener(this.reflowWrapper)}updateAriaContext(){var a=
this.getContents().map(c=>c.getElement()).filter(c=>c.canBeFocused()).map(c=>c.getFocusableElement().id);l(this.getWorkspace().getCanvas(),p.OWNS,a.join(" "));this.targetWorkspace.isMutator||this.autoClose?ya(this.getWorkspace().svgGroup_,Ka.NONE):ya(this.getWorkspace().svgGroup_,Ka.REGION);var b=(a=(b=this.targetWorkspace.getToolbox())==null?void 0:b.getSelectedItem())&&ve(a)?a.getName():"";b=$.C.WORKSPACE_LABEL_FLYOUT_WORKSPACE.replace("%1",b).trim();l(this.getWorkspace().getCanvas(),p.LABEL,b);
ya(this.getWorkspace().getCanvas(),Ka.LISTBOX)}createFlyoutInfo(a){var b=[],c=this.horizontalLayout?this.GAP_X:this.GAP_Y;for(let d of a)if("custom"in d&&(a=this.getDynamicCategoryContents(d.custom),a=Ec(a),b.push(...this.createFlyoutInfo(a))),a=d.kind.toLowerCase(),a=this.getInflaterForType(a))b.push(a.load(d,this)),(a=a.gapForItem(d,c))&&b.push(new Co(new Fo(a,this.horizontalLayout?"x":"y"),"sep"));return this.normalizeSeparators(b)}normalizeSeparators(a){for(let b=a.length-1;b>0;b--){let c=a[b].getType().toLowerCase(),
d=a[b-1].getType().toLowerCase();c==="sep"&&d==="sep"&&a.splice(b-1,1)}return a}getDynamicCategoryContents(a){a=this.workspace_.targetWorkspace.getToolboxCategoryCallback(a);if(typeof a!=="function")throw TypeError("Couldn't find a callback function when opening a toolbox category.");return a(this.workspace_.targetWorkspace)}clearOldBlocks(){this.getContents().forEach(b=>{var c;(c=this.getInflaterForType(b.getType()))==null||c.disposeItem(b)});var a;(a=this.workspace_.getPotentialVariableMap())==
null||a.clear()}onMouseDown(a){var b=this.targetWorkspace.getGesture(a);b&&b.handleFlyoutStart(a,this)}reflow(){this.inhibitReflowWrapper=!0;this.reflowInternal_();this.inhibitReflowWrapper=!1}isScrollable(){return this.workspace_.scrollbar?this.workspace_.scrollbar.isVisible():!1}getInflaterForType(a){if(this.inflaters.has(a)){var b;return(b=this.inflaters.get(a))!=null?b:null}return(b=Fb(y.FLYOUT_INFLATER,a,void 0))?(b=new b,this.inflaters.set(a,b),b):null}};var $o=class{constructor(a){this.workspace=a;this.horizontalScrollEnabled=this.workspace.isMovableHorizontally();this.verticalScrollEnabled=this.workspace.isMovableVertically();this.startScrollXY_=new D(a.scrollX,a.scrollY)}startDrag(){}endDrag(a){this.drag(a)}drag(a){a=D.sum(this.startScrollXY_,a);if(this.horizontalScrollEnabled&&this.verticalScrollEnabled)this.workspace.scroll(a.x,a.y);else if(this.horizontalScrollEnabled)this.workspace.scroll(a.x,this.workspace.scrollY);else if(this.verticalScrollEnabled)this.workspace.scroll(this.workspace.scrollX,
a.y);else throw new TypeError("Invalid state.");}};var ap=class{constructor(a,b){this.creatorWorkspace=b;this.mouseDownXY=new D(0,0);this.startWorkspace_=this.targetBlock=this.startComment=this.startBlock=this.startIcon=this.startField=this.startBubble=null;this.hasExceededDragRadius=!1;this.boundEvents=[];this.workspaceDragger=this.dragger=null;this.dragging=!1;this.flyout=null;this.multiTouch=this.isEnding_=this.gestureHasStarted=this.calledUpdateIsDragging=!1;this.cachedPoints=new Map;this.startDistance=this.previousScale=0;this.currentDropdownOwner=
this.isPinchZoomEnabled=null;this.mostRecentEvent=a;this.currentDragDeltaXY=new D(0,0)}dispose(){ha=null;Jf=!1;this.creatorWorkspace.clearGesture();for(let a of this.boundEvents)la(a);this.boundEvents.length=0}updateFromEvent(a){var b=new D(a.clientX,a.clientY);this.updateDragDelta(b)&&(this.updateIsDragging(a),aa());this.mostRecentEvent=a}updateDragDelta(a){this.currentDragDeltaXY=D.difference(a,this.mouseDownXY);return this.hasExceededDragRadius?!1:this.hasExceededDragRadius=D.magnitude(this.currentDragDeltaXY)>
(this.flyout?$.Og.flyoutDragRadius:$.Og.dragRadius)}updateIsDraggingWorkspace(){if(!this.startWorkspace_)throw Error("Cannot update dragging the workspace because the start workspace is undefined");if(this.flyout?this.flyout.isScrollable():this.startWorkspace_&&this.startWorkspace_.isDraggable())this.dragging=!0,this.workspaceDragger=new $o(this.startWorkspace_),this.workspaceDragger.startDrag()}updateIsDragging(a){if(!this.startWorkspace_)throw Error("Cannot update dragging because the start workspace is undefined");
if(this.calledUpdateIsDragging)throw Error("updateIsDragging_ should only be called once per gesture.");this.calledUpdateIsDragging=!0;var b=ob();b&&hi(b)&&b.isMovable()?(this.dragging=!0,this.dragger=this.createDragger(b),this.dragger.onDragStart(a),this.dragger.onDrag(a,this.currentDragDeltaXY)):this.updateIsDraggingWorkspace()}createDragger(a){return new (Jb(y.BLOCK_DRAGGER,this.creatorWorkspace.options,!0))(a)}doStart(a){if(!this.startWorkspace_)throw Error("Cannot start the touch gesture becauase the start workspace is undefined");
this.isPinchZoomEnabled=this.startWorkspace_.options.zoomOptions&&this.startWorkspace_.options.zoomOptions.pinch;ma(a)?this.cancel():(this.gestureHasStarted=!0,Mh(),this.startWorkspace_.updateScreenCalculationsIfScrolled(),this.startWorkspace_.isMutator&&this.startWorkspace_.resize(),this.currentDropdownOwner=ff,this.startWorkspace_.hideChaff(!!this.flyout),this.startWorkspace_.markFocused(),this.mostRecentEvent=a,Vf(),oa(a)?this.handleRightClick(a):(a.type.toLowerCase()==="pointerdown"&&a.pointerType!==
"mouse"&&ca(a,this),this.mouseDownXY=new D(a.clientX,a.clientY),this.bindMouseEvents(a),this.isEnding_||this.handleTouchStart(a)))}bindMouseEvents(a){this.boundEvents.push(k(document,"pointerdown",null,this.handleStart.bind(this),!0));this.boundEvents.push(k(document,"pointermove",null,this.handleMove.bind(this),!0));this.boundEvents.push(k(document,"pointerup",null,this.handleUp.bind(this),!0));this.boundEvents.push(k(document,"pointercancel",null,this.handleUp.bind(this),!0));a.preventDefault();
a.stopPropagation()}handleStart(a){this.isDragging()||(this.handleTouchStart(a),this.isMultiTouch()&&aa())}handleMove(a){if(this.isDragging()&&ea(a)||!this.isMultiTouch()){this.updateFromEvent(a);if(this.workspaceDragger)this.workspaceDragger.drag(this.currentDragDeltaXY);else if(this.dragger)this.dragger.onDrag(this.mostRecentEvent,this.currentDragDeltaXY);a.preventDefault();a.stopPropagation()}else this.isMultiTouch()&&(this.handleTouchMove(a),aa())}handleUp(a){this.isDragging()||this.handleTouchEnd(a);
if(!this.isMultiTouch()||this.isDragging()){if(!ea(a))return;this.updateFromEvent(a);aa();if(this.isEnding_){console.log("Trying to end a gesture recursively.");return}this.isEnding_=!0;this.dragger?(Nd.setIsActive(!1),this.dragger.onDragEnd(a,this.currentDragDeltaXY)):this.workspaceDragger?(Nd.setIsActive(!1),this.workspaceDragger.endDrag(this.currentDragDeltaXY)):this.isBubbleClick()||this.isCommentClick()||(this.isFieldClick()?this.doFieldClick():this.isIconClick()?this.doIconClick():this.isBlockClick()?
this.doBlockClick():this.isWorkspaceClick()&&this.doWorkspaceClick(a))}a.preventDefault();a.stopPropagation();this.dispose()}handleTouchStart(a){var b=fa(a);this.cachedPoints.set(b,this.getTouchPoint(a));var c=Array.from(this.cachedPoints.keys());c.length===2&&(b=this.cachedPoints.get(c[0]),c=this.cachedPoints.get(c[1]),this.startDistance=D.distance(b,c),this.multiTouch=!0,a.preventDefault())}handleTouchMove(a){var b=fa(a);this.cachedPoints.set(b,this.getTouchPoint(a));if(this.isPinchZoomEnabled&&
this.cachedPoints.size===2)this.handlePinch(a);else{this.updateFromEvent(a);if(this.workspaceDragger)this.workspaceDragger.drag(this.currentDragDeltaXY);else if(this.dragger)this.dragger.onDrag(this.mostRecentEvent,this.currentDragDeltaXY);a.preventDefault();a.stopPropagation()}}handlePinch(a){var b=Array.from(this.cachedPoints.keys()),c=this.cachedPoints.get(b[0]);b=this.cachedPoints.get(b[1]);c=D.distance(c,b)/this.startDistance;if(this.previousScale>0&&this.previousScale<Infinity){b=c-this.previousScale;
b=b>0?b*5:b*6;if(!this.startWorkspace_)throw Error("Cannot handle a pinch because the start workspace is undefined");let d=this.startWorkspace_,e=pa(a,d.getParentSvg(),d.getInverseScreenCTM());d.zoom(e.x,e.y,b)}this.previousScale=c;a.preventDefault()}handleTouchEnd(a){a=fa(a);this.cachedPoints.has(a)&&this.cachedPoints.delete(a);this.cachedPoints.size<2&&(this.cachedPoints.clear(),this.previousScale=0)}getTouchPoint(a){return this.startWorkspace_?new D(a.pageX,a.pageY):null}isMultiTouch(){return this.multiTouch}cancel(){if(!this.isEnding_){aa();
if(this.dragger)this.dragger.onDragEnd(this.mostRecentEvent,this.currentDragDeltaXY);else this.workspaceDragger&&this.workspaceDragger.endDrag(this.currentDragDeltaXY);this.dispose()}}handleRightClick(a){var b=$.t().getFocusedNode();if(b&&typeof b.showContextMenu==="function"){let c;(c=this.startWorkspace_)==null||c.hideChaff(!!this.flyout);b.showContextMenu(a)}a.preventDefault();a.stopPropagation();Nd.setIsActive(!1);this.dispose()}handleWsStart(a,b){if(this.gestureHasStarted)throw Error("Tried to call gesture.handleWsStart, but the gesture had already been started.");
this.setStartWorkspace(b);this.mostRecentEvent=a;this.targetBlock||this.startBubble||this.startComment||this.startIcon||$.t().focusNode(b);this.doStart(a)}fireWorkspaceClick(a){w(new (u(v.CLICK))(null,a.id,"workspace"))}handleFlyoutStart(a,b){if(this.gestureHasStarted)throw Error("Tried to call gesture.handleFlyoutStart, but the gesture had already been started.");this.setStartFlyout(b);this.handleWsStart(a,b.getWorkspace())}handleBlockStart(a,b){if(this.gestureHasStarted)throw Error("Tried to call gesture.handleBlockStart, but the gesture had already been started.");
this.setStartBlock(b);this.mostRecentEvent=a}handleBubbleStart(a,b){if(this.gestureHasStarted)throw Error("Tried to call gesture.handleBubbleStart, but the gesture had already been started.");this.setStartBubble(b);this.mostRecentEvent=a}handleCommentStart(a,b){if(this.gestureHasStarted)throw Error("Tried to call gesture.handleCommentStart, but the gesture had already been started.");this.setStartComment(b);this.mostRecentEvent=a}doFieldClick(){if(!this.startField)throw Error("Cannot do a field click because the start field is undefined");
this.currentDropdownOwner!==this.startField&&this.startField.showEditor(this.mostRecentEvent)}doIconClick(){if(!this.startIcon)throw Error("Cannot do an icon click because the start icon is undefined");this.startIcon.onClick()}doBlockClick(){if(this.flyout&&this.flyout.autoClose){if(!this.targetBlock)throw Error("Cannot do a block click because the target block is undefined");var a=ce(this.targetBlock);let c=this.flyout.targetWorkspace;if(a&&c){var b=qc(this.flyout.getWorkspace(),this.targetBlock.getRelativeToSurfaceXY());
b=pc(c,b);a.x=b.x;a.y=b.y;de(a,c,{recordUndo:!0});c.hideChaff(!1)}}else{if(!this.startWorkspace_)throw Error("Cannot do a block click because the start workspace is undefined");a=new (u(v.CLICK))(this.startBlock,this.startWorkspace_.id,"block");w(a)}$.B(!1)}doWorkspaceClick(){this.fireWorkspaceClick(this.startWorkspace_||this.creatorWorkspace)}setStartField(a){if(this.gestureHasStarted)throw Error("Tried to call gesture.setStartField, but the gesture had already been started.");this.startField||(this.startField=
a)}setStartIcon(a){if(this.gestureHasStarted)throw Error("Tried to call gesture.setStartIcon, but the gesture had already been started.");this.startIcon||(this.startIcon=a)}setStartBubble(a){this.startBubble||(this.startBubble=a)}setStartComment(a){this.startComment||(this.startComment=a)}setStartBlock(a){var b,c,d;this.startBlock||this.startBubble||this.startIcon&&(!a.isInFlyout||((d=(c=this.startIcon).isClickableInFlyout)==null?0:d.call(c,!((b=a.workspace.getFlyout())==null||!b.autoClose))))||(this.startBlock=
a,a.isInFlyout&&a!==a.getRootBlock()?this.setTargetBlock(a.getRootBlock()):this.setTargetBlock(a))}setTargetBlock(a){a.isShadow()?this.setTargetBlock(a.getParent()):(this.targetBlock=a,this.targetBlock.bringToFront(),$.t().focusNode(this.targetBlock))}setStartWorkspace(a){this.startWorkspace_||(this.startWorkspace_=a)}setStartFlyout(a){this.flyout||(this.flyout=a)}isBubbleClick(){return!!this.startBubble&&!this.hasExceededDragRadius}isCommentClick(){return!!this.startComment&&!this.hasExceededDragRadius}isBlockClick(){return!!this.startBlock&&
!this.hasExceededDragRadius&&!this.isFieldClick()&&!this.isIconClick()}isFieldClick(){return this.startField?this.startField.isClickable()&&!this.hasExceededDragRadius&&(!this.flyout||this.startField.isClickableInFlyout(this.flyout.autoClose)):!1}isIconClick(){if(!this.startIcon)return!1;var a=!this.flyout||!this.startIcon.isClickableInFlyout||this.startIcon.isClickableInFlyout(this.flyout.autoClose);return!this.hasExceededDragRadius&&a}isWorkspaceClick(){return!this.startBlock&&!this.startBubble&&
!this.startField&&!this.hasExceededDragRadius}getCurrentDragger(){var a,b;return(b=(a=this.workspaceDragger)!=null?a:this.dragger)!=null?b:null}isDragging(){return this.dragging}hasStarted(){return this.gestureHasStarted}static inProgress(){var a=ib();for(let b=0,c;c=a[b];b++)if(c.currentGesture_)return!0;return!1}};var Vj=class{constructor(a,b){this.pattern=a;this.scale=1;var c;this.spacing=(c=b.spacing)!=null?c:0;var d;this.length=(d=b.length)!=null?d:1;this.line2=(this.line1=a.firstChild)&&this.line1.nextSibling;var e;this.snapToGrid=(e=b.snap)!=null?e:!1}setSpacing(a){this.spacing=a;this.update(this.scale)}getSpacing(){return this.spacing}setLength(a){this.length=a;this.update(this.scale)}getLength(){return this.length}setSnapToGrid(a){this.snapToGrid=a}shouldSnap(){return this.snapToGrid}getPatternId(){return this.pattern.id}update(a){this.scale=
a;var b=this.spacing*a;this.pattern.setAttribute("width",`${b}`);this.pattern.setAttribute("height",`${b}`);b=Math.floor(this.spacing/2)+.5;var c=b-this.length/2,d=b+this.length/2;b*=a;c*=a;d*=a;this.setLineAttributes(this.line1,a,c,d,b,b);this.setLineAttributes(this.line2,a,b,b,c,d)}setLineAttributes(a,b,c,d,e,f){a&&(a.setAttribute("stroke-width",`${b}`),a.setAttribute("x1",`${c}`),a.setAttribute("y1",`${e}`),a.setAttribute("x2",`${d}`),a.setAttribute("y2",`${f}`))}moveTo(a,b){this.pattern.setAttribute("x",
`${a}`);this.pattern.setAttribute("y",`${b}`)}alignXY(a){var b=this.getSpacing(),c=b/2,d=Math.round(Math.round((a.x-c)/b)*b+c);b=Math.round(Math.round((a.y-c)/b)*b+c);return d===a.x&&b===a.y?a:new D(d,b)}static createDom(a,b,c,d){a=r(q.PATTERN,{id:"blocklyGridPattern"+a,patternUnits:"userSpaceOnUse"},c);var e,f;if(((e=b.length)!=null?e:1)>0&&((f=b.spacing)!=null?f:0)>0){r(q.LINE,{stroke:b.colour},a);let g;(g=b.length)!=null&&g&&r(q.LINE,{stroke:b.colour},a)}else r(q.LINE,{},a);d&&d.style.setProperty("--blocklyGridPattern",
`url(#${a.id})`);return a}};var bp=class{constructor(a){this.workspace=a;this.layers=new Map;if(a=a.getInjectionDiv())this.dragLayer=this.createDragLayer(a),this.animationLayer=this.createAnimationLayer(a);a=this.createLayer(50);n(a,"blocklyBlockCanvas");a=this.createLayer(100);n(a,"blocklyBubbleCanvas")}createDragLayer(a){var b=r(q.SVG,{"class":"blocklyBlockDragSurface",xmlns:"http://www.w3.org/2000/svg","xmlns:html":"http://www.w3.org/1999/xhtml","xmlns:xlink":"http://www.w3.org/1999/xlink",version:"1.1"});a.append(b);return r(q.G,
{},b)}createAnimationLayer(a){var b=r(q.SVG,{"class":"blocklyAnimationLayer",xmlns:"http://www.w3.org/2000/svg","xmlns:html":"http://www.w3.org/1999/xhtml","xmlns:xlink":"http://www.w3.org/1999/xlink",version:"1.1"});a.append(b);return r(q.G,{},b)}appendToAnimationLayer(a){var b,c=(b=this.dragLayer)==null?void 0:b.getAttribute("transform");if(c){let e;(e=this.animationLayer)==null||e.setAttribute("transform",c)}var d;(d=this.animationLayer)==null||d.appendChild(a.getSvgRoot())}translateLayers(a,b){a=
`translate(${a.x}, ${a.y}) scale(${b})`;var c;(c=this.dragLayer)==null||c.setAttribute("transform",a);for(let [,d]of this.layers)d.setAttribute("transform",a)}moveToDragLayer(a,b=!0){var c;(c=this.dragLayer)==null||c.appendChild(a.getSvgRoot());b&&a.canBeFocused()&&$.t().focusNode(a)}moveOffDragLayer(a,b,c=!0){this.append(a,b);c&&a.canBeFocused()&&$.t().focusNode(a)}append(a,b){this.layers.has(b)||this.createLayer(b);a=a.getSvgRoot();var c;if(((c=this.layers.get(b))==null?void 0:c.lastChild)!==a){let d;
(d=this.layers.get(b))==null||d.appendChild(a)}}createLayer(a){var b=this.workspace.getSvgGroup(),c=r(q.G,{}),d=!1,e=[...this.layers].sort((f,g)=>f[0]-g[0]);for(let [f,g]of e)if(a<f){b.insertBefore(c,g);d=!0;break}d||b.appendChild(c);this.layers.set(a,c);return c}hasLayer(a){return a===this.dragLayer||(new Set(this.layers.values())).has(a)}getBlockLayer(){return this.layers.get(50)}getBubbleLayer(){return this.layers.get(100)}getDragLayer(){return this.dragLayer}};var cp={};cp.register=vj;cp.unregister=function(a){Eb(y.ICON,a)};var qk=class extends Nn{constructor(a){super(a);this.sourceBlock=a;this.textInputBubble=null;this.text="";this.bubbleSize=new ic(160,80);this.bubbleVisiblity=!1}getType(){return qk.TYPE}initView(a){this.svgRoot||(super.initView(a),r(q.CIRCLE,{"class":"blocklyIconShape",r:"8",cx:"8",cy:"8"},this.svgRoot),r(q.PATH,{"class":"blocklyIconSymbol",d:"m6.8,10h2c0.003,-0.617 0.271,-0.962 0.633,-1.266 2.875,-2.4050.607,-5.534 -3.765,-3.874v1.7c3.12,-1.657 3.698,0.118 2.336,1.25-1.201,0.998 -1.201,1.528 -1.204,2.19z"},
this.svgRoot),r(q.RECT,{"class":"blocklyIconSymbol",x:"6.8",y:"10.78",height:"2",width:"2"},this.svgRoot),n(this.svgRoot,"blocklyCommentIcon"))}dispose(){super.dispose();var a;(a=this.textInputBubble)==null||a.dispose()}getWeight(){return qk.WEIGHT}getSize(){return new ic(17,17)}applyColour(){super.applyColour();var a=this.sourceBlock.getColour(),b;(b=this.textInputBubble)==null||b.setColour(a)}updateEditable(){var a=this,b=()=>super.updateEditable;return(0,M.asyncExecutePromiseGeneratorFunction)(function*(){b().call(a);
a.bubbleIsVisible()&&(yield a.setBubbleVisible(!1),yield a.setBubbleVisible(!0))})}onLocationChange(a){var b=this.workspaceLocation;super.onLocationChange(a);this.bubbleLocation&&(a=D.difference(this.workspaceLocation,b),this.bubbleLocation=D.sum(this.bubbleLocation,a));a=this.getAnchorLocation();var c;(c=this.textInputBubble)==null||c.setAnchorLocation(a)}setText(a){var b=this.text;w(new (u(v.BLOCK_CHANGE))(this.sourceBlock,"comment",null,b,a));this.text=a;var c;(c=this.textInputBubble)==null||c.setText(this.text)}getText(){return this.text}setBubbleSize(a){this.bubbleSize=
a;var b;(b=this.textInputBubble)==null||b.setSize(this.bubbleSize,!0)}getBubbleSize(){return this.bubbleSize}setBubbleLocation(a){this.bubbleLocation=a;var b;(b=this.textInputBubble)==null||b.moveDuringDrag(a)}getBubbleLocation(){return this.bubbleLocation}saveState(){if(this.text){let a={text:this.text,pinned:this.bubbleIsVisible(),height:this.bubbleSize.height,width:this.bubbleSize.width},b=this.getBubbleLocation();b&&(a.x=this.sourceBlock.workspace.RTL?this.sourceBlock.workspace.getWidth()-(b.x+
this.bubbleSize.width):b.x,a.y=b.y);return a}return null}loadState(a){var b;this.text=(b=a.text)!=null?b:"";var c,d;this.bubbleSize=new ic((c=a.width)!=null?c:160,(d=a.height)!=null?d:80);var e;this.bubbleVisiblity=(e=a.pinned)!=null?e:!1;this.setBubbleVisible(this.bubbleVisiblity);var f=a.x,g=a.y;cd().then(()=>{f&&g&&(f=this.sourceBlock.workspace.RTL?this.sourceBlock.workspace.getWidth()-(f+this.bubbleSize.width):f,this.setBubbleLocation(new D(f,g)))})}onClick(){super.onClick();this.setBubbleVisible(!this.bubbleIsVisible())}isClickableInFlyout(){return!1}onTextChange(){if(this.textInputBubble){var a=
this.textInputBubble.getText();this.text!==a&&(w(new (u(v.BLOCK_CHANGE))(this.sourceBlock,"comment",null,this.text,a)),this.text=a)}}onSizeChange(){this.textInputBubble&&(this.bubbleSize=this.textInputBubble.getSize())}onBubbleLocationChange(){this.textInputBubble&&(this.bubbleLocation=this.textInputBubble.getRelativeToSurfaceXY())}bubbleIsVisible(){return this.bubbleVisiblity}setBubbleVisible(a){var b=this;return(0,M.asyncExecutePromiseGeneratorFunction)(function*(){b.bubbleVisiblity!==a&&(b.bubbleVisiblity=
a,yield cd(),!b.sourceBlock.rendered||b.sourceBlock.isInFlyout||b.sourceBlock.isInsertionMarker()||(a?(b.sourceBlock.isEditable()?b.showEditableBubble():b.showNonEditableBubble(),b.applyColour()):b.hideBubble(),w(new (u(v.BUBBLE_OPEN))(b.sourceBlock,a,"comment")),b.svgRoot&&b.recomputeAriaContext()))})}getBubble(){return this.textInputBubble}showEditableBubble(){this.createBubble();var a;(a=this.textInputBubble)==null||a.addTextChangeListener(()=>this.onTextChange());var b;(b=this.textInputBubble)==
null||b.addSizeChangeListener(()=>this.onSizeChange())}showNonEditableBubble(){this.createBubble();var a;(a=this.textInputBubble)==null||a.setEditable(!1)}createBubble(){this.textInputBubble=new Sn(this.sourceBlock.workspace,this.getAnchorLocation(),this.getBubbleOwnerRect(),this);this.textInputBubble.getEditor().setParent(this.sourceBlock);this.textInputBubble.setText(this.getText());this.textInputBubble.setSize(this.bubbleSize,!0);this.bubbleLocation&&this.textInputBubble.moveDuringDrag(this.bubbleLocation);
this.textInputBubble.addTextChangeListener(()=>this.onTextChange());this.textInputBubble.addSizeChangeListener(()=>this.onSizeChange());this.textInputBubble.addLocationChangeListener(()=>this.onBubbleLocationChange());this.textInputBubble.setAriaLabelProvider(()=>$.C.BUBBLE_LABEL_COMMENT.replace("%1",this.getText()))}hideBubble(){var a;(a=this.textInputBubble)==null||a.dispose();this.textInputBubble=null}getAnchorLocation(){return D.sum(this.workspaceLocation,new D(8.5,8.5))}getBubbleOwnerRect(){return this.sourceBlock.getBoundingRectangleWithoutChildren()}getAriaLabel(){return this.bubbleIsVisible()?
$.C.ICON_LABEL_COMMENT_OPEN:$.C.ICON_LABEL_COMMENT_CLOSED}};qk.TYPE=Zg.COMMENT;qk.WEIGHT=3;vj(qk.TYPE,qk);var dp={};dp.CommentIcon=qk;dp.Icon=Nn;dp.IconType=Zg;dp.MutatorIcon=$.sh;dp.WarningIcon=zo;dp.exceptions=Wn;dp.registry=cp;var ep,fp;
$.Cj=class{constructor(a,b){this.db=new Map;this.dbReverse=new Set;this.variableMap=null;this.variablePrefix=b||"";this.reservedWords=new Set(a?a.split(","):[])}reset(){this.db.clear();this.dbReverse.clear();this.variableMap=null}setVariableMap(a){this.variableMap=a}getNameForUserVariable(a){return this.variableMap?(a=this.variableMap.getVariableById(a))?a.getName():null:(console.warn("Deprecated call to Names.prototype.getName without defining a variable map. To fix, add the following code in your generator's init() function:\nBlockly.YourGeneratorName.nameDB_.setVariableMap(workspace.getVariableMap());"),null)}populateVariables(a){a=
$.Bd(a);for(let b=0;b<a.length;b++)this.getName(a[b].getId(),$.P.VARIABLE)}populateProcedures(){throw Error("The implementation of populateProcedures should be monkey-patched in by blockly.ts");}getName(a,b){var c=a;b===$.P.VARIABLE&&(a=this.getNameForUserVariable(a))&&(c=a);a=c.toLowerCase();var d=b===$.P.VARIABLE||b===$.P.DEVELOPER_VARIABLE?this.variablePrefix:"";this.db.has(b)||this.db.set(b,new Map);var e=this.db.get(b);if(e.has(a))return d+e.get(a);b=this.getDistinctName(c,b);e.set(a,b.substr(d.length));
return b}getUserNames(a){var b;return(a=(b=this.db.get(a))==null?void 0:b.keys())?Array.from(a):[]}getDistinctName(a,b){a=this.safeName(a);for(var c=null,d,e;this.dbReverse.has(a+((d=c)!=null?d:""))||this.reservedWords.has(a+((e=c)!=null?e:""));)c=c?c+1:2;var f;a+=(f=c)!=null?f:"";this.dbReverse.add(a);return(b===$.P.VARIABLE||b===$.P.DEVELOPER_VARIABLE?this.variablePrefix:"")+a}safeName(a){a?(a=encodeURI(a.replace(/ /g,"_")).replace(/[^\w]/g,"_"),"0123456789".includes(a[0])&&(a="my_"+a)):a=$.C.UNNAMED_KEY||
"unnamed";return a}static equals(a,b){return a.toLowerCase()===b.toLowerCase()}};ep=$.Cj||($.Cj={});fp=ep.NameType||(ep.NameType={});fp.DEVELOPER_VARIABLE="DEVELOPER_VARIABLE";fp.VARIABLE="VARIABLE";fp.PROCEDURE="PROCEDURE";$.P=$.Cj.NameType;$.Cj.DEVELOPER_VARIABLE_TYPE=$.P.DEVELOPER_VARIABLE;var gp=class extends Map{constructor(){super()}set(a,b){if(this.get(a)===b)return this;super.set(a,b);xj(b)&&b.startPublishing();return this}delete(a){var b=this.get(a);a=super.delete(a);if(!a)return a;xj(b)&&b.stopPublishing();return a}clear(){if(this.size)for(let a of this.keys())this.delete(a)}add(a){return this.set(a.getId(),a)}getProcedures(){return[...this.values()]}};var hp={CATEGORY_NAME:"PROCEDURE",DEFAULT_ARG:"x"};hp.ObservableProcedureMap=gp;hp.allProcedures=zj;hp.findLegalName=$.Bj;hp.flyoutCategory=Fj;hp.getCallers=Jj;hp.getDefinition=$.Lj;hp.isNameUsed=Aj;hp.isProcedureBlock=wj;hp.mutateCallers=$.Kj;hp.mutatorOpenListener=Ij;hp.rename=$.Ej;var ip=class{constructor(){this.NONE=0;this.FIELD=1;this.HAT=2;this.ICON=4;this.SPACER=8;this.BETWEEN_ROW_SPACER=16;this.IN_ROW_SPACER=32;this.EXTERNAL_VALUE_INPUT=64;this.INPUT=128;this.INLINE_INPUT=256;this.STATEMENT_INPUT=512;this.CONNECTION=1024;this.PREVIOUS_CONNECTION=2048;this.NEXT_CONNECTION=4096;this.OUTPUT_CONNECTION=8192;this.CORNER=16384;this.LEFT_SQUARE_CORNER=32768;this.LEFT_ROUND_CORNER=65536;this.RIGHT_SQUARE_CORNER=131072;this.RIGHT_ROUND_CORNER=262144;this.JAGGED_EDGE=524288;this.ROW=
1048576;this.TOP_ROW=2097152;this.BOTTOM_ROW=4194304;this.INPUT_ROW=8388608;this.LEFT_CORNER=this.LEFT_SQUARE_CORNER|this.LEFT_ROUND_CORNER;this.RIGHT_CORNER=this.RIGHT_SQUARE_CORNER|this.RIGHT_ROUND_CORNER;this.nextTypeValue_=16777216}getType(a){Object.prototype.hasOwnProperty.call(this,a)||(this[a]=this.nextTypeValue_,this.nextTypeValue_<<=1);return this[a]}isField(a){return(a.type&this.FIELD)>=1}isHat(a){return(a.type&this.HAT)>=1}isIcon(a){return(a.type&this.ICON)>=1}isSpacer(a){return(a.type&
this.SPACER)>=1}isInRowSpacer(a){return(a.type&this.IN_ROW_SPACER)>=1}isSpacerRow(a){return(a.type&this.BETWEEN_ROW_SPACER)>=1}isInput(a){return(a.type&this.INPUT)>=1}isExternalInput(a){return(a.type&this.EXTERNAL_VALUE_INPUT)>=1}isInlineInput(a){return(a.type&this.INLINE_INPUT)>=1}isStatementInput(a){return(a.type&this.STATEMENT_INPUT)>=1}isPreviousConnection(a){return(a.type&this.PREVIOUS_CONNECTION)>=1}isNextConnection(a){return(a.type&this.NEXT_CONNECTION)>=1}isPreviousOrNextConnection(a){return this.isPreviousConnection(a)||
this.isNextConnection(a)}isRoundCorner(a){return(a.type&this.LEFT_ROUND_CORNER)>=1||(a.type&this.RIGHT_ROUND_CORNER)>=1}isLeftRoundedCorner(a){return this.isRoundCorner(a)&&(a.type&this.LEFT_ROUND_CORNER)>=1}isRightRoundedCorner(a){return this.isRoundCorner(a)&&(a.type&this.RIGHT_ROUND_CORNER)>=1}isLeftSquareCorner(a){return(a.type&this.LEFT_SQUARE_CORNER)>=1}isRightSquareCorner(a){return(a.type&this.RIGHT_SQUARE_CORNER)>=1}isCorner(a){return(a.type&this.CORNER)>=1}isJaggedEdge(a){return(a.type&this.JAGGED_EDGE)>=
1}isRow(a){return(a.type&this.ROW)>=1}isBetweenRowSpacer(a){return(a.type&this.BETWEEN_ROW_SPACER)>=1}isTopRow(a){return(a.type&this.TOP_ROW)>=1}isBottomRow(a){return(a.type&this.BOTTOM_ROW)>=1}isTopOrBottomRow(a){return this.isTopRow(a)||this.isBottomRow(a)}isInputRow(a){return(a.type&this.INPUT_ROW)>=1}},Q=new ip;var jp=class{constructor(a){this.centerline=this.xPos=this.height=this.width=0;this.constants_=a;this.type=Q.NONE;this.notchOffset=this.constants_.NOTCH_OFFSET_LEFT}};var kp=class{constructor(a){this.elements=[];this.xPos=this.yPos=this.widthWithConnectedBlocks=this.minWidth=this.minHeight=this.width=this.height=0;this.hasStatement=this.hasExternalInput=!1;this.statementEdge=0;this.hasJaggedEdge=this.hasDummyInput=this.hasInlineInput=!1;this.align=null;this.constants_=a;this.type=Q.ROW;this.notchOffset=this.constants_.NOTCH_OFFSET_LEFT}getLastInput(){for(let a=this.elements.length-1;a>=0;a--){let b=this.elements[a];if(Q.isInput(b))return b}return null}measure(){throw Error("Unexpected attempt to measure a base Row.");
}startsWithElemSpacer(){return!0}endsWithElemSpacer(){return!0}getFirstSpacer(){for(let a=0;a<this.elements.length;a++){let b=this.elements[a];if(Q.isInRowSpacer(b))return b}return null}getLastSpacer(){for(let a=this.elements.length-1;a>=0;a--){let b=this.elements[a];if(Q.isInRowSpacer(b))return b}return null}};var op=class extends kp{constructor(a){super(a);this.hasNextConnection=!1;this.connection=null;this.baseline=this.descenderHeight=0;this.type|=Q.BOTTOM_ROW}hasLeftSquareCorner(a){return!!a.outputConnection||!!a.getNextBlock()}hasRightSquareCorner(){return!0}measure(){var a=0,b=0,c=0;for(let d=0;d<this.elements.length;d++){let e=this.elements[d];b+=e.width;Q.isSpacer(e)||(Q.isNextConnection(e)?c=Math.max(c,e.height):a=Math.max(a,e.height))}this.width=Math.max(this.minWidth,b);this.height=Math.max(this.minHeight,
a)+c;this.descenderHeight=c;this.widthWithConnectedBlocks=this.width}startsWithElemSpacer(){return!1}endsWithElemSpacer(){return!1}};var pp=class extends jp{constructor(a,b){super(a);this.connectionModel=b;this.type|=Q.CONNECTION;this.shape=this.constants_.shapeFor(b);this.isDynamicShape="isDynamic"in this.shape&&this.shape.isDynamic;this.highlighted=b.isHighlighted()}};var qp=class extends pp{constructor(a,b){super(a,b.connection);this.input=b;this.connectionOffsetY=this.connectionOffsetX=0;this.type|=Q.INPUT;this.align=b.align;this.connectedBlock=b.connection&&b.connection.targetBlock()?b.connection.targetBlock():null;a=b.connection.getInsertionMarker();this.connectedBlockHeight=this.connectedBlockWidth=0;this.connectedBlock&&(b=this.connectedBlock.getHeightWidth(),this.connectedBlockWidth=b.width,this.connectedBlockHeight=b.height);a&&(a=a.getHeightWidth(),this.connectedBlockWidth+=
a.width,this.connectedBlockHeight+=a.height)}};var rp=class extends qp{constructor(a,b){super(a,b);this.height=0;this.type|=Q.EXTERNAL_VALUE_INPUT;if(this.connectedBlockHeight){if(a=this.connectionModel.getInsertionMarker())this.connectedBlockHeight=a.getHeightWidth().height;this.height=this.connectedBlockHeight-this.constants_.TAB_OFFSET_FROM_TOP-this.constants_.MEDIUM_PADDING}else this.height=this.shape.height;this.width=this.shape.width+this.constants_.EXTERNAL_VALUE_INPUT_PADDING;this.connectionOffsetY=this.constants_.TAB_OFFSET_FROM_TOP;
this.connectionHeight=this.shape.height;this.connectionWidth=this.shape.width}};var sp=class extends jp{constructor(a,b,c){super(a);this.field=b;this.parentInput=c;this.isEditable=b.EDITABLE;this.flipRtl=b.getFlipRtl();this.type|=Q.FIELD;a=this.field.getSize();this.height=a.height;this.width=a.width}};var tp=class extends jp{constructor(a){super(a);this.type|=Q.HAT;this.height=this.constants_.START_HAT.height;this.width=this.constants_.START_HAT.width;this.ascenderHeight=this.height}};var up=class extends jp{constructor(a,b){super(a);this.icon=b;this.flipRtl=!1;this.type|=Q.ICON;a=b.getSize();this.height=a.height;this.width=a.width}};var vp=class extends jp{constructor(a,b){super(a);this.type|=Q.SPACER|Q.IN_ROW_SPACER;this.width=b;this.height=this.constants_.SPACER_DEFAULT_HEIGHT}};var wp=class extends qp{constructor(a,b){super(a,b);this.type|=Q.INLINE_INPUT;this.connectedBlockWidth||this.connectedBlockHeight?(this.width=this.connectedBlockWidth,this.height=this.connectedBlockHeight):(this.height=this.constants_.EMPTY_INLINE_INPUT_HEIGHT,this.width=this.constants_.EMPTY_INLINE_INPUT_PADDING);this.connectionHeight=this.isDynamicShape?this.shape.height(this.height):this.shape.height;this.connectionWidth=this.isDynamicShape?this.shape.width(this.height):this.shape.width;this.connectedBlockHeight||
(this.width+=this.connectionWidth*(this.isDynamicShape?2:1));this.connectionOffsetY="connectionOffsetY"in this.shape?this.shape.connectionOffsetY(this.connectionHeight):this.constants_.TAB_OFFSET_FROM_TOP;this.connectionOffsetX="connectionOffsetX"in this.shape?this.shape.connectionOffsetX(this.connectionWidth):0}};var xp=class extends kp{constructor(a){super(a);this.connectedBlockWidths=0;this.type|=Q.INPUT_ROW}measure(){this.width=this.minWidth;this.height=this.minHeight;var a=0;for(let b=0;b<this.elements.length;b++){let c=this.elements[b];this.width+=c.width;Q.isInput(c)&&(Q.isStatementInput(c)?a+=c.connectedBlockWidth:Q.isExternalInput(c)&&c.connectedBlockWidth!==0&&(a+=c.connectedBlockWidth-c.connectionWidth));Q.isSpacer(c)||(this.height=Math.max(this.height,c.height))}this.connectedBlockWidths=a;this.widthWithConnectedBlocks=
this.width+a}endsWithElemSpacer(){return!this.hasExternalInput&&!this.hasStatement}};var yp=class extends jp{constructor(a){super(a);this.type|=Q.JAGGED_EDGE;this.height=this.constants_.JAGGED_TEETH.height;this.width=this.constants_.JAGGED_TEETH.width}};var zp=class extends pp{constructor(a,b){super(a,b);this.type|=Q.NEXT_CONNECTION;this.height=this.shape.height;this.width=this.shape.width;if(a=b.getInsertionMarker())this.height+=a.getHeightWidth().height}};var Ap=class extends pp{constructor(a,b){super(a,b);this.connectionOffsetX=0;this.type|=Q.OUTPUT_CONNECTION;this.height=this.isDynamicShape?0:this.shape.height;this.startX=this.width=this.isDynamicShape?0:this.shape.width;this.connectionOffsetY=this.constants_.TAB_OFFSET_FROM_TOP}};var Bp=class extends pp{constructor(a,b){super(a,b);this.type|=Q.PREVIOUS_CONNECTION;this.height=this.shape.height;this.width=this.shape.width}};var Cp=class extends jp{constructor(a,b){super(a);this.type=(b&&b!=="left"?Q.RIGHT_ROUND_CORNER:Q.LEFT_ROUND_CORNER)|Q.CORNER;this.width=this.constants_.CORNER_RADIUS;this.height=this.constants_.CORNER_RADIUS/2}};var Dp=class extends kp{constructor(a,b,c){super(a);this.height=b;this.width=c;this.precedesStatement=this.followsStatement=!1;this.widthWithConnectedBlocks=0;this.type|=Q.SPACER|Q.BETWEEN_ROW_SPACER;this.elements=[new vp(this.constants_,c)]}measure(){}};var Ep=class extends jp{constructor(a,b){super(a);this.type=(b&&b!=="left"?Q.RIGHT_SQUARE_CORNER:Q.LEFT_SQUARE_CORNER)|Q.CORNER;this.width=this.height=this.constants_.NO_PADDING}};var Fp=class extends qp{constructor(a,b){super(a,b);this.type|=Q.STATEMENT_INPUT;this.height=this.connectedBlockHeight?this.connectedBlockHeight+this.constants_.STATEMENT_BOTTOM_SPACER:this.constants_.EMPTY_STATEMENT_INPUT_HEIGHT;this.width=this.constants_.STATEMENT_INPUT_NOTCH_OFFSET+this.shape.width}};var Gp=class extends kp{constructor(a){super(a);this.ascenderHeight=this.capline=0;this.hasPreviousConnection=!1;this.connection=null;this.type|=Q.TOP_ROW}hasLeftSquareCorner(a){var b=(a.hat?a.hat==="cap":this.constants_.ADD_START_HATS)&&!a.outputConnection&&!a.previousConnection,c=a.getPreviousBlock();return!!a.outputConnection||b||(c?c.getNextBlock()===a:!1)}hasRightSquareCorner(){return!0}measure(){var a=0,b=0,c=0;for(let d=0;d<this.elements.length;d++){let e=this.elements[d];b+=e.width;Q.isSpacer(e)||
(Q.isHat(e)?c=Math.max(c,e.ascenderHeight):a=Math.max(a,e.height))}this.width=Math.max(this.minWidth,b);this.height=Math.max(this.minHeight,a)+c;this.capline=this.ascenderHeight=c;this.widthWithConnectedBlocks=this.width}startsWithElemSpacer(){return!1}endsWithElemSpacer(){return!1}};var Hp=new Map,Ip=class{constructor(){this.NO_PADDING=0;this.SMALL_PADDING=3;this.MEDIUM_PADDING=5;this.MEDIUM_LARGE_PADDING=8;this.LARGE_PADDING=10;this.TAB_HEIGHT=15;this.TAB_OFFSET_FROM_TOP=5;this.TAB_VERTICAL_OVERLAP=2.5;this.TAB_WIDTH=8;this.NOTCH_WIDTH=15;this.NOTCH_HEIGHT=4;this.MIN_BLOCK_WIDTH=12;this.EMPTY_BLOCK_SPACER_HEIGHT=16;this.CORNER_RADIUS=8;this.NOTCH_OFFSET_LEFT=15;this.STATEMENT_BOTTOM_SPACER=0;this.STATEMENT_INPUT_PADDING_LEFT=20;this.BETWEEN_STATEMENT_PADDING_Y=4;this.ADD_START_HATS=
!1;this.START_HAT_HEIGHT=15;this.START_HAT_WIDTH=100;this.SPACER_DEFAULT_HEIGHT=15;this.MIN_BLOCK_HEIGHT=24;this.EMPTY_INLINE_INPUT_PADDING=14.5;this.EXTERNAL_VALUE_INPUT_PADDING=2;this.JAGGED_TEETH_HEIGHT=12;this.JAGGED_TEETH_WIDTH=6;this.FIELD_TEXT_FONTSIZE=11;this.FIELD_TEXT_FONTWEIGHT="normal";this.FIELD_TEXT_FONTFAMILY="sans-serif";this.FIELD_TEXT_BASELINE=this.FIELD_TEXT_HEIGHT=-1;this.FIELD_BORDER_RECT_RADIUS=4;this.FIELD_BORDER_RECT_HEIGHT=16;this.FIELD_BORDER_RECT_X_PADDING=5;this.FIELD_BORDER_RECT_Y_PADDING=
3;this.FIELD_BORDER_RECT_COLOUR="#fff";this.FIELD_DROPDOWN_SVG_ARROW=this.FIELD_DROPDOWN_COLOURED_DIV=this.FIELD_DROPDOWN_NO_BORDER_RECT_SHADOW=!1;this.FIELD_DROPDOWN_SVG_ARROW_SIZE=12;this.FIELD_COLOUR_FULL_BLOCK=this.FIELD_TEXTINPUT_BOX_SHADOW=!1;this.FIELD_COLOUR_DEFAULT_WIDTH=26;this.defs=null;this.embossFilterId="";this.embossFilter=null;this.disabledPatternId="";this.disabledPattern=null;this.debugFilterId="";this.debugFilter=null;this.CURSOR_COLOUR="#cc0a0a";this.MARKER_COLOUR="#4286f4";this.CURSOR_WS_WIDTH=
100;this.WS_CURSOR_HEIGHT=5;this.CURSOR_STACK_PADDING=10;this.CURSOR_BLOCK_PADDING=2;this.CURSOR_STROKE_WIDTH=4;this.FULL_BLOCK_FIELDS=!1;this.INSERTION_MARKER_COLOUR="#000000";this.INSERTION_MARKER_OPACITY=.2;this.SHAPES={PUZZLE:1,NOTCH:2};this.TALL_INPUT_FIELD_OFFSET_Y=this.MEDIUM_PADDING;this.DUMMY_INPUT_SHADOW_MIN_HEIGHT=this.DUMMY_INPUT_MIN_HEIGHT=this.TAB_HEIGHT;this.STATEMENT_INPUT_NOTCH_OFFSET=this.NOTCH_OFFSET_LEFT;this.TOP_ROW_MIN_HEIGHT=this.MEDIUM_PADDING;this.TOP_ROW_PRECEDES_STATEMENT_MIN_HEIGHT=
this.LARGE_PADDING;this.BOTTOM_ROW_MIN_HEIGHT=this.MEDIUM_PADDING;this.BOTTOM_ROW_AFTER_STATEMENT_MIN_HEIGHT=this.LARGE_PADDING;this.EMPTY_INLINE_INPUT_HEIGHT=this.TAB_HEIGHT+11;this.EMPTY_STATEMENT_INPUT_HEIGHT=this.MIN_BLOCK_HEIGHT;this.START_POINT=Dh(0,0);this.FIELD_TEXT_BASELINE_CENTER=!0;this.FIELD_DROPDOWN_BORDER_RECT_HEIGHT=this.FIELD_BORDER_RECT_HEIGHT;this.FIELD_DROPDOWN_SVG_ARROW_PADDING=this.FIELD_BORDER_RECT_X_PADDING;this.FIELD_DROPDOWN_SVG_ARROW_DATAURI="data:image/svg+xml;base64,PHN2ZyBpZD0iTGF5ZXJfMSIgZGF0YS1uYW1lPSJMYXllciAxIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMi43MSIgaGVpZ2h0PSI4Ljc5IiB2aWV3Qm94PSIwIDAgMTIuNzEgOC43OSI+PHRpdGxlPmRyb3Bkb3duLWFycm93PC90aXRsZT48ZyBvcGFjaXR5PSIwLjEiPjxwYXRoIGQ9Ik0xMi43MSwyLjQ0QTIuNDEsMi40MSwwLDAsMSwxMiw0LjE2TDguMDgsOC4wOGEyLjQ1LDIuNDUsMCwwLDEtMy40NSwwTDAuNzIsNC4xNkEyLjQyLDIuNDIsMCwwLDEsMCwyLjQ0LDIuNDgsMi40OCwwLDAsMSwuNzEuNzFDMSwwLjQ3LDEuNDMsMCw2LjM2LDBTMTEuNzUsMC40NiwxMiwuNzFBMi40NCwyLjQ0LDAsMCwxLDEyLjcxLDIuNDRaIiBmaWxsPSIjMjMxZjIwIi8+PC9nPjxwYXRoIGQ9Ik02LjM2LDcuNzlhMS40MywxLjQzLDAsMCwxLTEtLjQyTDEuNDIsMy40NWExLjQ0LDEuNDQsMCwwLDEsMC0yYzAuNTYtLjU2LDkuMzEtMC41Niw5Ljg3LDBhMS40NCwxLjQ0LDAsMCwxLDAsMkw3LjM3LDcuMzdBMS40MywxLjQzLDAsMCwxLDYuMzYsNy43OVoiIGZpbGw9IiNmZmYiLz48L3N2Zz4=";
this.FIELD_COLOUR_DEFAULT_HEIGHT=this.FIELD_BORDER_RECT_HEIGHT;this.FIELD_CHECKBOX_X_OFFSET=this.FIELD_BORDER_RECT_X_PADDING-3;this.randomIdentifier=String(Math.random()).substring(2)}init(){this.JAGGED_TEETH=this.makeJaggedTeeth();this.NOTCH=this.makeNotch();this.START_HAT=this.makeStartHat();this.PUZZLE_TAB=this.makePuzzleTab();this.INSIDE_CORNERS=this.makeInsideCorners();this.OUTSIDE_CORNERS=this.makeOutsideCorners()}setTheme(a){this.blockStyles=Object.create(null);var b=a.blockStyles;for(let c in b)this.blockStyles[c]=
this.validatedBlockStyle_(b[c]);this.setDynamicProperties_(a)}setDynamicProperties_(a){this.setFontConstants_(a);this.setComponentConstants_(a);this.ADD_START_HATS=a.startHats!==void 0?a.startHats:this.ADD_START_HATS}setFontConstants_(a){a.fontStyle&&a.fontStyle.family&&(this.FIELD_TEXT_FONTFAMILY=a.fontStyle.family);a.fontStyle&&a.fontStyle.weight&&(this.FIELD_TEXT_FONTWEIGHT=a.fontStyle.weight);a.fontStyle&&a.fontStyle.size&&(this.FIELD_TEXT_FONTSIZE=a.fontStyle.size);a=Za("Hg",this.FIELD_TEXT_FONTSIZE+
"pt",this.FIELD_TEXT_FONTWEIGHT,this.FIELD_TEXT_FONTFAMILY);this.FIELD_TEXT_HEIGHT=a.height;this.FIELD_TEXT_BASELINE=a.baseline}setComponentConstants_(a){this.CURSOR_COLOUR=a.getComponentStyle("cursorColour")||this.CURSOR_COLOUR;this.MARKER_COLOUR=a.getComponentStyle("markerColour")||this.MARKER_COLOUR;this.INSERTION_MARKER_COLOUR=a.getComponentStyle("insertionMarkerColour")||this.INSERTION_MARKER_COLOUR;this.INSERTION_MARKER_OPACITY=Number(a.getComponentStyle("insertionMarkerOpacity"))||this.INSERTION_MARKER_OPACITY}getBlockStyleForColour(a){var b=
"auto_"+a;this.blockStyles[b]||(this.blockStyles[b]=this.createBlockStyle_(a));return{style:this.blockStyles[b],name:b}}getBlockStyle(a){return this.blockStyles[a||""]||(a&&a.startsWith("auto_")?this.getBlockStyleForColour(a.substring(5)).style:this.createBlockStyle_("#000000"))}createBlockStyle_(a){return this.validatedBlockStyle_({colourPrimary:a})}validatedBlockStyle_(a){var b={};a&&Object.assign(b,a);a=ig(b.colourPrimary||"#000");b.colourPrimary=a.hex;b.colourSecondary=b.colourSecondary?ig(b.colourSecondary).hex:
this.generateSecondaryColour_(b.colourPrimary);b.colourTertiary=b.colourTertiary?ig(b.colourTertiary).hex:this.generateTertiaryColour_(b.colourPrimary);b.hat=b.hat||"";return b}generateSecondaryColour_(a){return bg("#fff",a,.6)||a}generateTertiaryColour_(a){return bg("#fff",a,.3)||a}dispose(){this.embossFilter&&Oa(this.embossFilter);this.disabledPattern&&Oa(this.disabledPattern);this.debugFilter&&Oa(this.debugFilter)}makeJaggedTeeth(){var a=this.JAGGED_TEETH_HEIGHT,b=this.JAGGED_TEETH_WIDTH,c=Fh([H(b,
a/4),H(-b*2,a/2),H(b,a/4)]);return{height:a,width:b,path:c}}makeStartHat(){var a=this.START_HAT_HEIGHT,b=this.START_HAT_WIDTH,c=Bh("c",[H(30,-a),H(70,-a),H(b,0)]);return{height:a*.75,width:b,path:c}}makePuzzleTab(){function a(f){f=f?-1:1;var g=-f,h=c/2,m=h+2.5,z=h+.5,F=H(-b,f*h);h=H(b,f*h);return Bh("c",[H(0,f*m),H(-b,g*z),F])+Bh("s",[H(b,g*2.5),h])}var b=this.TAB_WIDTH,c=this.TAB_HEIGHT,d=a(!0),e=a(!1);return{type:this.SHAPES.PUZZLE,width:b,height:c,pathDown:e,pathUp:d}}makeNotch(){function a(g){return Fh([H(g*
d,c),H(g*3,0),H(g*d,-c)])}var b=this.NOTCH_WIDTH,c=this.NOTCH_HEIGHT,d=(b-3)/2,e=a(1),f=a(-1);return{type:this.SHAPES.NOTCH,width:b,height:c,pathLeft:e,pathRight:f}}makeInsideCorners(){var a=this.CORNER_RADIUS,b=Gh("a","0 0,0",a,H(-a,a)),c=Gh("a","0 0,0",a,H(a,a));return{width:a,height:a,pathTop:b,pathBottom:c}}makeOutsideCorners(){var a=this.CORNER_RADIUS,b=Dh(0,a)+Gh("a","0 0,1",a,H(a,-a)),c=Gh("a","0 0,1",a,H(a,a)),d=Gh("a","0 0,1",a,H(-a,-a)),e=Gh("a","0 0,1",a,H(-a,a));return{topLeft:b,topRight:c,
bottomRight:e,bottomLeft:d,rightHeight:a}}shapeFor(a){switch(a.type){case G.INPUT_VALUE:case G.OUTPUT_VALUE:return this.PUZZLE_TAB;case G.PREVIOUS_STATEMENT:case G.NEXT_STATEMENT:return this.NOTCH;default:throw Error("Unknown connection type");}}createDom(a,b,c){if(c){let d=c.getRootNode();this.injectCSS_(d,b)}this.defs=r(q.DEFS,{},a);a=r(q.FILTER,{id:"blocklyEmbossFilter"+this.randomIdentifier},this.defs);r(q.FEGAUSSIANBLUR,{"in":"SourceAlpha",stdDeviation:1,result:"blur"},a);b=r(q.FESPECULARLIGHTING,
{"in":"blur",surfaceScale:1,specularConstant:.5,specularExponent:10,"lighting-color":"white",result:"specOut"},a);r(q.FEPOINTLIGHT,{x:-5E3,y:-1E4,z:2E4},b);r(q.FECOMPOSITE,{"in":"specOut",in2:"SourceAlpha",operator:"in",result:"specOut"},a);r(q.FECOMPOSITE,{"in":"SourceGraphic",in2:"specOut",operator:"arithmetic",k1:0,k2:1,k3:1,k4:0},a);this.embossFilterId=a.id;this.embossFilter=a;a=r(q.PATTERN,{id:"blocklyDisabledPattern"+this.randomIdentifier,patternUnits:"userSpaceOnUse",width:10,height:10},this.defs);
r(q.RECT,{width:10,height:10,fill:"#aaa"},a);r(q.PATH,{d:"M 0 0 L 10 10 M 10 0 L 0 10",stroke:"#cc0"},a);this.disabledPatternId=a.id;this.disabledPattern=a;this.createDebugFilter();c&&(c.style.setProperty("--blocklyEmbossFilter",`url(#${this.embossFilterId})`),c.style.setProperty("--blocklyDisabledPattern",`url(#${this.disabledPatternId})`),c.style.setProperty("--blocklyDebugFilter",`url(#${this.debugFilterId})`))}createDebugFilter(){if(!this.debugFilter){let a=r(q.FILTER,{id:"blocklyDebugFilter"+
this.randomIdentifier,height:"160%",width:"180%",y:"-30%",x:"-40%"},this.defs),b=r(q.FECOMPONENTTRANSFER,{result:"outBlur"},a);r(q.FEFUNCA,{type:"table",tableValues:"0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1"},b);r(q.FEFLOOD,{"flood-color":"#ff0000","flood-opacity":.5,result:"outColor"},a);r(q.FECOMPOSITE,{"in":"outColor",in2:"outBlur",operator:"in",result:"outGlow"},a);this.debugFilterId=a.id;this.debugFilter=a}}injectCSS_(a,b){if(typeof window!=="undefined"){var c;if((c=Hp.get(b))==null||!c.has(a)){c=document.createElement("style");
c.className="blockly-renderer-style";c.textContent=this.getCSS_(b).join("\n");(typeof globalThis.ShadowRoot!=="undefined"&&a instanceof ShadowRoot?a:document.head).prepend(c);var d;c=(d=Hp.get(b))!=null?d:new WeakSet;c.add(a);Hp.set(b,c)}}}getCSS_(a){return[`${a}.injectionDiv {`,"--blockly-active-node-color: #fc3;","}",`${a} .blocklyText, `,`${a} .blocklyFlyoutLabelText {`,`font: ${this.FIELD_TEXT_FONTWEIGHT} ${this.FIELD_TEXT_FONTSIZE}pt ${this.FIELD_TEXT_FONTFAMILY};`,"}",`${a} .blocklyText {`,
"fill: #fff;","}",`${a} .blocklyNonEditableField>rect,`,`${a} .blocklyEditableField>rect {`,`fill: ${this.FIELD_BORDER_RECT_COLOUR};`,"fill-opacity: .6;","stroke: none;","}",`${a} .blocklyNonEditableField>text,`,`${a} .blocklyEditableField>text {`,"fill: #000;","}",`${a} .blocklyFlyoutLabelText {`,"fill: #000;","}",`${a} .blocklyText.blocklyBubbleText {`,"fill: #000;","}",`${a} .blocklyEditableField:not(.blocklyEditing):hover>rect {`,"stroke: #fff;","stroke-width: 2;","}",`${a} .blocklyHtmlInput {`,
`font-family: ${this.FIELD_TEXT_FONTFAMILY};`,`font-weight: ${this.FIELD_TEXT_FONTWEIGHT};`,"}",`${a} .blocklySelected>.blocklyPath {`,"stroke: #fc3;","stroke-width: 3px;","}",`${a} .blocklyHighlightedConnectionPathVisible {`,"stroke: #fc3;","}",`${a} .blocklyReplaceable .blocklyPath {`,"fill-opacity: .5;","}",`${a} .blocklyReplaceable .blocklyPathLight,`,`${a} .blocklyReplaceable .blocklyPathDark {`,"display: none;","}",`${a} .blocklyInsertionMarker>.blocklyPath {`,`fill-opacity: ${this.INSERTION_MARKER_OPACITY};`,
"stroke: none;","}"]}};var Jp=class{constructor(a,b){this.inlinePath_=this.outlinePath_="";this.block_=a;this.info_=b;this.topLeft_=a.getRelativeToSurfaceXY();this.constants_=b.getRenderer().getConstants()}draw(){this.drawOutline_();this.drawInternals_();this.updateConnectionHighlights();this.block_.pathObject.setPath(this.outlinePath_+"\n"+this.inlinePath_);this.info_.RTL&&this.block_.pathObject.flipRTL();this.recordSizeOnBlock_()}recordSizeOnBlock_(){this.block_.height=this.info_.height;this.block_.width=this.info_.widthWithChildren;
this.block_.childlessWidth=this.info_.width}drawOutline_(){this.drawTop_();for(let a=1;a<this.info_.rows.length-1;a++){let b=this.info_.rows[a];b.hasJaggedEdge?this.drawJaggedEdge_(b):b.hasStatement?this.drawStatementInput_(b):b.hasExternalInput?this.drawValueInput_(b):this.drawRightSideRow_(b)}this.drawBottom_();this.drawLeft_()}drawTop_(){var a=this.info_.topRow,b=a.elements;this.positionPreviousConnection_();this.outlinePath_+=Dh(a.xPos,this.info_.startY);for(let c=0,d;d=b[c];c++)Q.isLeftRoundedCorner(d)?
this.outlinePath_+=this.constants_.OUTSIDE_CORNERS.topLeft:Q.isRightRoundedCorner(d)?this.outlinePath_+=this.constants_.OUTSIDE_CORNERS.topRight:Q.isPreviousConnection(d)?this.outlinePath_+=d.shape.pathLeft:Q.isHat(d)?this.outlinePath_+=this.constants_.START_HAT.path:Q.isSpacer(d)&&(this.outlinePath_+=I("h",d.width));this.outlinePath_+=I("v",a.height-a.ascenderHeight)}drawJaggedEdge_(a){this.outlinePath_+=this.constants_.JAGGED_TEETH.path+I("v",a.height-this.constants_.JAGGED_TEETH.height)}drawValueInput_(a){var b=
a.getLastInput();this.positionExternalValueConnection_(a);var c=b.shape.isDynamic?b.shape.pathDown(b.height):b.shape.pathDown;this.outlinePath_+=I("H",b.xPos+b.width)+c+I("v",a.height-b.connectionHeight)}drawStatementInput_(a){var b=a.getLastInput();if(b){var c=b.xPos+b.notchOffset+b.shape.width;b=b.shape.pathRight+I("h",-(b.notchOffset-this.constants_.INSIDE_CORNERS.width))+this.constants_.INSIDE_CORNERS.pathTop;var d=a.height-2*this.constants_.INSIDE_CORNERS.height;this.outlinePath_+=I("H",c)+b+
I("v",d)+this.constants_.INSIDE_CORNERS.pathBottom+I("H",a.xPos+a.width);this.positionStatementInputConnection_(a)}}drawRightSideRow_(a){this.outlinePath_+=I("V",a.yPos+a.height)}drawBottom_(){var a=this.info_.bottomRow,b=a.elements;this.positionNextConnection_();var c=0,d="";for(let e=b.length-1,f;f=b[e];e--)Q.isNextConnection(f)?d+=f.shape.pathRight:Q.isLeftSquareCorner(f)?d+=I("H",a.xPos):Q.isLeftRoundedCorner(f)?d+=this.constants_.OUTSIDE_CORNERS.bottomLeft:Q.isRightRoundedCorner(f)?(d+=this.constants_.OUTSIDE_CORNERS.bottomRight,
c=this.constants_.OUTSIDE_CORNERS.rightHeight):Q.isSpacer(f)&&(d+=I("h",f.width*-1));this.outlinePath_+=I("V",a.baseline-c);this.outlinePath_+=d}drawLeft_(){var a=this.info_.outputConnection;this.positionOutputConnection_();if(a){let b=a.connectionOffsetY+a.height;a=a.shape.isDynamic?a.shape.pathUp(a.height):a.shape.pathUp;this.outlinePath_+=I("V",b)+a}this.outlinePath_+="z"}drawInternals_(){for(let a=0,b;b=this.info_.rows[a];a++)for(let c=0,d;d=b.elements[c];c++)Q.isInlineInput(d)?this.drawInlineInput_(d):
(Q.isIcon(d)||Q.isField(d))&&this.layoutField_(d)}layoutField_(a){var b=a.centerline-a.height/2,c=a.xPos,d="";this.info_.RTL&&(c=-(c+a.width),a.flipRtl&&(c+=a.width,d="scale(-1 1)"));Q.isIcon(a)?(d=a.icon,d.setOffsetInBlock(new D(c,b)),this.info_.isInsertionMarker&&d.hideForInsertionMarker()):(a=a.field.getSvgRoot(),a.setAttribute("transform","translate("+c+","+b+")"+d),this.info_.isInsertionMarker&&a.setAttribute("display","none"))}drawInlineInput_(a){var b=a.width,c=a.height,d=a.connectionOffsetY,
e=a.connectionHeight+d;this.inlinePath_+=Ch(a.xPos+a.connectionWidth,a.centerline-c/2)+I("v",d)+a.shape.pathDown+I("v",c-e)+I("h",b-a.connectionWidth)+I("v",-c)+"z";this.positionInlineInputConnection_(a)}positionInlineInputConnection_(a){var b=a.centerline-a.height/2;if(a.connectionModel){let c=a.xPos+a.connectionWidth+a.connectionOffsetX;this.info_.RTL&&(c*=-1);a.connectionModel.setOffsetInBlock(c,b+a.connectionOffsetY)}}positionStatementInputConnection_(a){var b=a.getLastInput();if(b==null?0:b.connectionModel){let c=
a.xPos+a.statementEdge+b.notchOffset;this.info_.RTL&&(c*=-1);b.connectionModel.setOffsetInBlock(c,a.yPos)}}positionExternalValueConnection_(a){var b=a.getLastInput();if(b&&b.connectionModel){let c=a.xPos+a.width;this.info_.RTL&&(c*=-1);b.connectionModel.setOffsetInBlock(c,a.yPos)}}positionPreviousConnection_(){var a=this.info_.topRow;if(a.connection){let b=a.xPos+a.notchOffset;a.connection.connectionModel.setOffsetInBlock(this.info_.RTL?-b:b,0)}}positionNextConnection_(){var a=this.info_.bottomRow;
if(a.connection){let b=a.connection,c=b.xPos;b.connectionModel.setOffsetInBlock(this.info_.RTL?-c:c,a.baseline)}}positionOutputConnection_(){if(this.info_.outputConnection){var a=this.info_.startX+this.info_.outputConnection.connectionOffsetX;a=this.info_.RTL?-a:a;let b;(b=this.block_.outputConnection)==null||b.setOffsetInBlock(a,this.info_.outputConnection.connectionOffsetY)}}updateConnectionHighlights(){for(let a of this.info_.rows)for(let b of a.elements){if(!(b instanceof pp))continue;let c=this.drawConnectionHighlightPath(b);
c&&(b.connectionModel.setAriaRole(c),c.classList.toggle("blocklyHighlightedConnectionPathVisible",b.highlighted))}}drawConnectionHighlightPath(a){var b=a.connectionModel;a=b.type===G.INPUT_VALUE||b.type===G.OUTPUT_VALUE?this.getExpressionConnectionHighlightPath(a):this.getStatementConnectionHighlightPath(a);var c=b.getSourceBlock(),d,e;return(e=(d=c.pathObject).addConnectionHighlight)==null?void 0:e.call(d,b,a,b.getOffsetInBlock(),c.RTL)}getExpressionConnectionHighlightPath(a){var b="";if(a.shape.isDynamic)b=
a.shape.pathDown(a.height);else{var c=a.shape;c.pathDown!==void 0&&c.pathUp!==void 0&&(b=a.shape.pathDown)}a=this.constants_.TAB_OFFSET_FROM_TOP;return Dh(0,-a)+I("v",a)+b+I("v",a)}getStatementConnectionHighlightPath(a){var b=a.shape;if(b.pathLeft===void 0||b.pathRight===void 0)throw Error("Statement connections should have notch shapes");b=this.constants_.NOTCH_OFFSET_LEFT-this.constants_.CORNER_RADIUS;return Dh(-b,0)+I("h",b)+a.shape.pathLeft+I("h",b)}};var Kp=class{constructor(a,b){this.statementEdge=this.width=this.widthWithChildren=this.height=0;this.rows=[];this.inputRows=[];this.startY=this.startX=0;this.renderer_=a;this.block_=b;this.constants_=this.renderer_.getConstants();this.outputConnection=b.outputConnection?new Ap(this.constants_,b.outputConnection):null;this.isInline=b.getInputsInline()&&!b.isCollapsed();this.isCollapsed=b.isCollapsed();this.isInsertionMarker=b.isInsertionMarker();this.RTL=b.RTL;this.topRow=new Gp(this.constants_);
this.bottomRow=new op(this.constants_)}getRenderer(){return this.renderer_}measure(){this.createRows_();this.addElemSpacing_();this.addRowSpacing_();this.computeBounds_();this.alignRowElements_();this.finalize_()}createRows_(){this.populateTopRow_();this.rows.push(this.topRow);var a=new xp(this.constants_);this.inputRows.push(a);var b=this.block_.getIcons();for(let c=0,d;d=b[c];c++){let e=new up(this.constants_,d);this.isCollapsed&&!d.isShownWhenCollapsed()||a.elements.push(e)}b=void 0;for(let c=
0,d;d=this.block_.inputList[c];c++)if(d.isVisible()){this.shouldStartNewRow_(d,b)&&(this.rows.push(a),a=new xp(this.constants_),this.inputRows.push(a));for(let e=0,f;f=d.fieldRow[e];e++)a.elements.push(new sp(this.constants_,f,d));this.addInput_(d,a);b=d}this.isCollapsed&&(a.hasJaggedEdge=!0,a.elements.push(new yp(this.constants_)));(a.elements.length||a.hasDummyInput)&&this.rows.push(a);this.populateBottomRow_();this.rows.push(this.bottomRow)}populateTopRow_(){var a=!!this.block_.previousConnection,
b=(this.block_.hat?this.block_.hat==="cap":this.constants_.ADD_START_HATS)&&!this.outputConnection&&!a,c=this.topRow.hasLeftSquareCorner(this.block_)?Ep:Cp;this.topRow.elements.push(new c(this.constants_));b?(a=new tp(this.constants_),this.topRow.elements.push(a)):a&&(this.topRow.hasPreviousConnection=!0,this.topRow.connection=new Bp(this.constants_,this.block_.previousConnection),this.topRow.elements.push(this.topRow.connection));this.block_.inputList.length&&this.block_.inputList[0]instanceof fo&&
!this.block_.isCollapsed()?this.topRow.minHeight=this.constants_.TOP_ROW_PRECEDES_STATEMENT_MIN_HEIGHT:this.topRow.minHeight=this.constants_.TOP_ROW_MIN_HEIGHT;c=this.topRow.hasRightSquareCorner(this.block_)?Ep:Cp;this.topRow.elements.push(new c(this.constants_,"right"))}populateBottomRow_(){this.bottomRow.hasNextConnection=!!this.block_.nextConnection;this.bottomRow.minHeight=this.block_.inputList.length&&this.block_.inputList[this.block_.inputList.length-1]instanceof fo?this.constants_.BOTTOM_ROW_AFTER_STATEMENT_MIN_HEIGHT:
this.constants_.BOTTOM_ROW_MIN_HEIGHT;this.bottomRow.hasLeftSquareCorner(this.block_)?this.bottomRow.elements.push(new Ep(this.constants_)):this.bottomRow.elements.push(new Cp(this.constants_));this.bottomRow.hasNextConnection&&(this.bottomRow.connection=new zp(this.constants_,this.block_.nextConnection),this.bottomRow.elements.push(this.bottomRow.connection));this.bottomRow.hasRightSquareCorner(this.block_)?this.bottomRow.elements.push(new Ep(this.constants_,"right")):this.bottomRow.elements.push(new Cp(this.constants_,
"right"))}addInput_(a,b){if(this.isInline&&a instanceof $.go)b.elements.push(new wp(this.constants_,a)),b.hasInlineInput=!0;else if(a instanceof fo)b.elements.push(new Fp(this.constants_,a)),b.hasStatement=!0;else if(a instanceof $.go)b.elements.push(new rp(this.constants_,a)),b.hasExternalInput=!0;else if(a instanceof co||a instanceof eo)b.minHeight=Math.max(b.minHeight,a.getSourceBlock()&&a.getSourceBlock().isShadow()?this.constants_.DUMMY_INPUT_SHADOW_MIN_HEIGHT:this.constants_.DUMMY_INPUT_MIN_HEIGHT),
b.hasDummyInput=!0;b.align===null&&(b.align=a.align)}shouldStartNewRow_(a,b){return b?b instanceof eo||a instanceof fo||b instanceof fo?!0:a instanceof $.go||a instanceof co||b instanceof $.go?!this.isInline:!1:!1}addElemSpacing_(){for(let a=0,b;b=this.rows[a];a++){let c=b.elements;b.elements=[];b.startsWithElemSpacer()&&b.elements.push(new vp(this.constants_,this.getInRowSpacing_(null,c[0])));if(c.length){for(let d=0;d<c.length-1;d++){b.elements.push(c[d]);let e=this.getInRowSpacing_(c[d],c[d+1]);
b.elements.push(new vp(this.constants_,e))}b.elements.push(c[c.length-1]);b.endsWithElemSpacer()&&b.elements.push(new vp(this.constants_,this.getInRowSpacing_(c[c.length-1],null)))}}}getInRowSpacing_(a,b){if(!a&&b&&Q.isStatementInput(b))return this.constants_.STATEMENT_INPUT_PADDING_LEFT;if(a&&Q.isInput(a)&&!b){if(Q.isExternalInput(a))return this.constants_.NO_PADDING;if(Q.isInlineInput(a))return this.constants_.LARGE_PADDING;if(Q.isStatementInput(a))return this.constants_.NO_PADDING}return a&&Q.isLeftSquareCorner(a)&&
b&&(Q.isPreviousConnection(b)||Q.isNextConnection(b))?b.notchOffset:a&&Q.isLeftRoundedCorner(a)&&b&&(Q.isPreviousConnection(b)||Q.isNextConnection(b))?b.notchOffset-this.constants_.CORNER_RADIUS:a&&Q.isField(a)&&a.width===0?this.constants_.NO_PADDING:this.constants_.MEDIUM_PADDING}computeBounds_(){var a=0,b=0,c=0;for(let e=0,f;f=this.rows[e];e++){f.measure();b=Math.max(b,f.width);if(f.hasStatement){var d=f.getLastInput();let g;d=f.width-((g=d==null?void 0:d.width)!=null?g:0);a=Math.max(a,d)}c=Math.max(c,
f.widthWithConnectedBlocks)}this.statementEdge=a;this.width=b;for(let e=0,f;f=this.rows[e];e++)f.hasStatement&&(f.statementEdge=this.statementEdge);this.widthWithChildren=Math.max(b,c);this.outputConnection&&(this.startX=this.outputConnection.width,this.width+=this.outputConnection.width,this.widthWithChildren+=this.outputConnection.width)}alignRowElements_(){for(let b=0,c;c=this.rows[b];b++)if(c.hasStatement)this.alignStatementRow_(c);else{var a=c.width;a=this.getDesiredRowWidth_(c)-a;a>0&&this.addAlignmentPadding_(c,
a);Q.isTopOrBottomRow(c)&&(c.widthWithConnectedBlocks=c.width)}}getDesiredRowWidth_(){return this.width-this.startX}addAlignmentPadding_(a,b){var c=a.getFirstSpacer(),d=a.getLastSpacer();if(a.hasExternalInput||a.hasStatement)a.widthWithConnectedBlocks+=b;if(a.align===$.Xn.LEFT&&d)d.width+=b;else if(a.align===$.Xn.CENTRE&&c&&d)c.width+=b/2,d.width+=b/2;else if(a.align===$.Xn.RIGHT&&c)c.width+=b;else if(d)d.width+=b;else return;a.width+=b}alignStatementRow_(a){var b=a.getLastInput();if(b){var c=a.width-
b.width,d=this.statementEdge;c=d-c;c>0&&this.addAlignmentPadding_(a,c);c=a.width;d=this.getDesiredRowWidth_(a);b.width+=d-c;b.height=Math.max(b.height,a.height);a.width+=d-c;a.widthWithConnectedBlocks=Math.max(a.width,this.statementEdge+a.connectedBlockWidths)}}addRowSpacing_(){var a=this.rows;this.rows=[];for(let b=0;b<a.length;b++)this.rows.push(a[b]),b!==a.length-1&&this.rows.push(this.makeSpacerRow_(a[b],a[b+1]))}makeSpacerRow_(a,b){var c=this.getSpacerRowHeight_(a,b),d=this.getSpacerRowWidth_(a,
b);c=new Dp(this.constants_,c,d);a.hasStatement&&(c.followsStatement=!0);b.hasStatement&&(c.precedesStatement=!0);return c}getSpacerRowWidth_(){return this.width-this.startX}getSpacerRowHeight_(){return this.constants_.MEDIUM_PADDING}getElemCenterline_(a,b){return Q.isSpacer(b)?a.yPos+b.height/2:Q.isBottomRow(a)?(a=a.yPos+a.height-a.descenderHeight,Q.isNextConnection(b)?a+b.height/2:a-b.height/2):Q.isTopRow(a)?Q.isHat(b)?a.capline-b.height/2:a.capline+b.height/2:a.yPos+a.height/2}recordElemPositions_(a){var b=
a.xPos;for(let c=0,d;d=a.elements[c];c++)Q.isSpacer(d)&&(d.height=a.height),d.xPos=b,d.centerline=this.getElemCenterline_(a,d),b+=d.width}finalize_(){var a=0,b=0;for(let c=0,d;d=this.rows[c];c++)d.yPos=b,d.xPos=this.startX,b+=d.height,a=Math.max(a,d.widthWithConnectedBlocks),this.recordElemPositions_(d);if(this.outputConnection&&this.block_.nextConnection){let c=this.block_.nextConnection.targetBlock();c&&(a=Math.max(a,c.getHeightWidth().width))}this.widthWithChildren=a+this.startX;this.height=b;
this.startY=this.topRow.capline;this.bottomRow.baseline=b-this.bottomRow.descenderHeight}getMeasureableForConnection(a){var b;if(((b=this.outputConnection)==null?void 0:b.connectionModel)===a)return this.outputConnection;for(let c of this.rows)for(let d of c.elements)if(d instanceof pp&&d.connectionModel===a)return d;return null}};var Lp=class{constructor(a,b,c){this.connectionHighlights=new WeakMap;this.highlightOffsets=new WeakMap;this.constants=c;this.style=b;this.svgRoot=a;this.svgPath=r(q.PATH,{"class":"blocklyPath"},this.svgRoot);this.setClass_("blocklyBlock",!0)}setPath(a){this.svgPath.setAttribute("d",a)}flipRTL(){this.svgPath.setAttribute("transform","scale(-1 1)")}applyColour(a){this.svgPath.setAttribute("stroke",this.style.colourTertiary);this.svgPath.setAttribute("fill",this.style.colourPrimary);this.updateShadow_(a.isShadow());
this.updateDisabled_(!a.isEnabled()||a.getInheritedDisabled())}setStyle(a){this.style=a}setClass_(a,b){a&&(b?n(this.svgRoot,a):Ma(this.svgRoot,a))}updateHighlighted(a){a?this.setClass_("blocklyHighlighted",!0):this.setClass_("blocklyHighlighted",!1)}updateShadow_(a){a?(this.setClass_("blocklyShadow",!0),this.svgPath.setAttribute("stroke","none"),this.svgPath.setAttribute("fill",this.style.colourSecondary)):this.setClass_("blocklyShadow",!1)}updateDisabled_(a){this.setClass_("blocklyDisabled",a);this.setClass_("blocklyDisabledPattern",
a)}updateSelected(a){this.setClass_("blocklySelected",a)}updateDraggingDelete(a){this.setClass_("blocklyDraggingDelete",a)}updateInsertionMarker(a){this.setClass_("blocklyInsertionMarker",a)}updateMovable(a){this.setClass_("blocklyDraggable",a)}updateReplacing(a){this.setClass_("blocklyReplaceable",a)}addConnectionHighlight(a,b,c,d){c=`translate(${c.x}, ${c.y})`+(d?" scale(-1 1)":"");if(d=this.connectionHighlights.get(a))return d.setAttribute("d",b),d.setAttribute("transform",c),d;b=r(q.PATH,{id:a.id,
"class":"blocklyHighlightedConnectionPath",d:b,transform:c},this.svgRoot);this.connectionHighlights.set(a,b);return b}removeConnectionHighlight(a){var b=this.connectionHighlights.get(a);b&&(Oa(b),this.connectionHighlights.delete(a))}};var Mp=class{constructor(a){this.overrides=null;this.name=a}getClassName(){return this.name+"-renderer"}init(a,b){this.constants_=this.makeConstants_();b&&(this.overrides=b,Object.assign(this.constants_,b));this.constants_.setTheme(a);this.constants_.init()}createDom(a,b,c){this.constants_.createDom(a,"."+this.getClassName()+"."+b.getClassName(),c)}refreshDom(a,b,c){var d=this.getConstants();d.dispose();this.constants_=this.makeConstants_();this.overrides&&Object.assign(this.constants_,this.overrides);
this.constants_.randomIdentifier=d.randomIdentifier;this.constants_.setTheme(b);this.constants_.init();this.createDom(a,b,c)}dispose(){this.constants_&&this.constants_.dispose()}makeConstants_(){return new Ip}makeRenderInfo_(a){return new Kp(this,a)}makeDrawer_(a,b){return new Jp(a,b)}makePathObject(a,b){return new Lp(a,b,this.constants_)}getConstants(){return this.constants_}shouldHighlightConnection(a){return!a.getSourceBlock().isDragging()}orphanCanConnectAtEnd(a,b,c){return!!Un.getConnectionForOrphanedConnection(a,
c===G.OUTPUT_VALUE?b.outputConnection:b.previousConnection)}render(a){var b=this.makeRenderInfo_(a);b.measure();this.makeDrawer_(a,b).draw()}};var Np={};Np.BottomRow=op;Np.Connection=pp;Np.ConstantProvider=Ip;Np.Drawer=Jp;Np.ExternalValueInput=rp;Np.Field=sp;Np.Hat=tp;Np.Icon=up;Np.InRowSpacer=vp;Np.InlineInput=wp;Np.InputConnection=qp;Np.InputRow=xp;Np.JaggedEdge=yp;Np.Measurable=jp;Np.NextConnection=zp;Np.OutputConnection=Ap;Np.PathObject=Lp;Np.PreviousConnection=Bp;Np.RenderInfo=Kp;Np.Renderer=Mp;Np.RoundCorner=Cp;Np.Row=kp;Np.SpacerRow=Dp;Np.SquareCorner=Ep;Np.StatementInput=Fp;Np.TopRow=Gp;Np.Types=Q;Np.init=Nj;Np.register=Mj;
Np.unregister=function(a){Eb(y.RENDERER,a)};var Op=class{constructor(a,b){this.workspace=a;this.theme=b;this.subscribedWorkspaces=[];this.componentDB=new Map}getTheme(){return this.theme}setTheme(a){var b=this.theme;this.theme=a;if(a=this.workspace.getInjectionDiv())b&&(b=b.getClassName())&&Ma(a,b),(b=this.theme.getClassName())&&n(a,b);for(let c=0,d;d=this.subscribedWorkspaces[c];c++)d.refreshTheme();for(let [c,d]of this.componentDB)for(let e of d){a=e.element;b=e.propertyName;let f=this.theme&&this.theme.getComponentStyle(c);a.style.setProperty(b,
f||"")}for(let c of this.subscribedWorkspaces)c.hideChaff()}subscribeWorkspace(a){this.subscribedWorkspaces.push(a)}unsubscribeWorkspace(a){if(!ra(this.subscribedWorkspaces,a))throw Error("Cannot unsubscribe a workspace that hasn't been subscribed.");}subscribe(a,b,c){this.componentDB.has(b)||this.componentDB.set(b,[]);this.componentDB.get(b).push({element:a,propertyName:c});b=this.theme&&this.theme.getComponentStyle(b);a.style.setProperty(c,b||"")}unsubscribe(a){if(a)for(let [b,c]of this.componentDB){for(let d=
c.length-1;d>=0;d--)c[d].element===a&&c.splice(d,1);c.length||this.componentDB.delete(b)}}dispose(){this.subscribedWorkspaces.length=0;this.componentDB.clear()}};var Pp={CATEGORY_NAME:"VARIABLE_DYNAMIC"};Pp.flyoutCategory=Rj;
Pp.flyoutCategoryBlocks=function(a){a=a.getVariableMap().getAllVariables();var b=[];if(a.length>0){if(zb.variables_set_dynamic){var c=a[a.length-1];let d=$.sc("block");d.setAttribute("type","variables_set_dynamic");d.setAttribute("gap","24");d.appendChild(Ud(c));b.push(d)}if(zb.variables_get_dynamic){a.sort(Hd);for(let d=0,e;e=a[d];d++)c=$.sc("block"),c.setAttribute("type","variables_get_dynamic"),c.setAttribute("gap","8"),c.appendChild(Ud(e)),b.push(c)}}return b};
Pp.onCreateVariableButtonClick_Colour=Qj;Pp.onCreateVariableButtonClick_Number=Pj;Pp.onCreateVariableButtonClick_String=Oj;var Qp=class{get isFlyout(){return this.internalIsFlyout}get isMutator(){return this.internalIsMutator}constructor(a){this.isClearing=this.internalIsMutator=this.internalIsFlyout=this.rendered=!1;this.MAX_UNDO=1024;this.connectionDBList=[];this.topBlocks=[];this.topComments=[];this.commentDB=new Map;this.listeners=[];this.undoStack_=[];this.redoStack_=[];this.blockDB=new Map;this.typedBlocksDB=new Map;this.procedureMap=new gp;this.readOnly=!1;this.potentialVariableMap=null;this.id=Nb();jb(this);this.options=
a||new In({});this.RTL=!!this.options.RTL;this.horizontalLayout=!!this.options.horizontalLayout;this.toolboxPosition=this.options.toolboxPosition;this.connectionChecker=new (Jb(y.CONNECTION_CHECKER,this.options,!0))(this);this.variableMap=new (this.getVariableMapClass())(this);this.setIsReadOnly(this.options.readOnly)}dispose(){this.listeners.length=0;this.clear();kb(this)}sortObjects(a,b){var c=d=>({getBoundingRectangle:()=>{var e=d.getRelativeToSurfaceXY();return new cc(e.y,e.y,e.x,e.x)},moveBy:()=>
{}});return this.sortByOrigin(c(a),c(b))}sortByOrigin(a,b){var c=Math.sin(Ne(Qp.SCAN_ANGLE))*(this.RTL?-1:1);a=a.getBoundingRectangle().getOrigin();b=b.getBoundingRectangle().getOrigin();return a.y+c*a.x-(b.y+c*b.x)}addTopBlock(a){this.topBlocks.push(a)}removeTopBlock(a){if(!ra(this.topBlocks,a))throw Error("Block not present in workspace's list of top-most blocks.");}getTopBlocks(a=!1){var b=[].concat(this.topBlocks);a&&b.length>1&&b.sort(this.sortObjects.bind(this));return b}addTypedBlock(a){this.typedBlocksDB.has(a.type)||
this.typedBlocksDB.set(a.type,[]);this.typedBlocksDB.get(a.type).push(a)}removeTypedBlock(a){ra(this.typedBlocksDB.get(a.type),a);this.typedBlocksDB.get(a.type).length||this.typedBlocksDB.delete(a.type)}getBlocksByType(a,b=!1){if(!this.typedBlocksDB.has(a))return[];a=this.typedBlocksDB.get(a).slice(0);b&&a&&a.length>1&&a.sort(this.sortObjects.bind(this));return a.filter(c=>!c.isInsertionMarker())}addTopComment(a){this.topComments.push(a);this.commentDB.has(a.id)&&console.warn('Overriding an existing comment on this workspace, with id "'+
a.id+'"');this.commentDB.set(a.id,a)}removeTopComment(a){if(!ra(this.topComments,a))throw Error("Comment not present in workspace's list of top-most comments.");this.commentDB.delete(a.id)}getTopComments(a=!1){var b=[].concat(this.topComments);a&&b.length>1&&b.sort(this.sortObjects.bind(this));return b}getAllBlocks(a=!1){if(a){var b=this.getTopBlocks(!0);a=[];for(let c=0;c<b.length;c++)a.push(...b[c].getDescendants(!0))}else for(a=this.getTopBlocks(!1),b=0;b<a.length;b++)a.push(...a[b].getChildren(!1));
return a.filter(c=>!c.isInsertionMarker())}clear(){this.isClearing=!0;try{let a=$.gd;for(a||$.B(!0);this.topBlocks.length;)this.topBlocks[0].dispose(!1);for(;this.topComments.length;)this.topComments[this.topComments.length-1].dispose();$.B(a);this.isFlyout||this.variableMap.clear();this.potentialVariableMap&&this.potentialVariableMap.clear()}finally{this.isClearing=!1}}getWidth(){return 0}newBlock(){throw Error("The implementation of newBlock should be monkey-patched in by blockly.ts");}newComment(){throw Error("The implementation of newComment should be monkey-patched in by blockly.ts");
}remainingCapacity(){return isNaN(this.options.maxBlocks)?Infinity:this.options.maxBlocks-this.getAllBlocks(!1).length}remainingCapacityOfType(a){return this.options.maxInstances?(this.options.maxInstances[a]!==void 0?this.options.maxInstances[a]:Infinity)-this.getBlocksByType(a,!1).length:Infinity}isCapacityAvailable(a){if(!this.hasBlockLimits())return!0;var b=0;for(let c in a){if(a[c]>this.remainingCapacityOfType(c))return!1;b+=a[c]}return b>this.remainingCapacity()?!1:!0}hasBlockLimits(){return this.options.maxBlocks!==
Infinity||!!this.options.maxInstances}getUndoStack(){return this.undoStack_}getRedoStack(){return this.redoStack_}undo(a=!1){var b=a?this.redoStack_:this.undoStack_,c=a?this.undoStack_:this.redoStack_,d=b.pop();if(d){for(var e=[d];b.length&&d.group&&d.group===b[b.length-1].group;){let f=b.pop();f&&e.push(f)}for(b=0;b<e.length;b++)c.push(e[b]);$.Qc=!1;try{for(c=0;c<e.length;c++)e[c].run(a)}finally{$.Qc=!0}}}redo(){this.undo(!0)}clearUndo(){this.undoStack_.length=0;this.redoStack_.length=0;Tb()}addChangeListener(a){this.listeners.push(a);
return a}removeChangeListener(a){ra(this.listeners,a)}fireChangeListener(a){if(a.recordUndo)for(this.undoStack_.push(a),this.redoStack_.length=0;this.undoStack_.length>this.MAX_UNDO&&this.MAX_UNDO>=0;)this.undoStack_.shift();for(let b=0;b<this.listeners.length;b++)(0,this.listeners[b])(a)}getBlockById(a){return this.blockDB.get(a)||null}setBlockById(a,b){this.blockDB.set(a,b)}removeBlockById(a){this.blockDB.delete(a)}getCommentById(a){var b;return(b=this.commentDB.get(a))!=null?b:null}allInputsFilled(a){var b=
this.getTopBlocks(!1);for(let c=0;c<b.length;c++)if(!b[c].allInputsFilled(a))return!1;return!0}getPotentialVariableMap(){return this.potentialVariableMap}createPotentialVariableMap(){this.potentialVariableMap=new (this.getVariableMapClass())(this,!0)}getVariableMap(){return this.variableMap}setVariableMap(a){this.variableMap=a}getProcedureMap(){return this.procedureMap}getRootWorkspace(){var a=null,b=this.options.parentWorkspace;this.isFlyout?b&&b.options&&(a=b.options.parentWorkspace):b&&(a=b);return a}static getById(a){return hb(a)}static getAll(){return ib()}getVariableMapClass(){var a=
Jb(y.VARIABLE_MAP,this.options,!0);if(!a)throw Error("No variable map is registered.");return a}isReadOnly(){return this.readOnly}setIsReadOnly(a){this.readOnly=a;this.options.readOnly=a}};Qp.SCAN_ANGLE=3;var Rp=class{constructor(a){this.parentWorkspace=a;this.sounds=new Map;this.lastSound=null;this.muted=!1;window.AudioContext&&(this.context=new AudioContext)}dispose(){this.sounds.clear();var a;(a=this.context)==null||a.close()}load(a,b){var c=this;return(0,M.asyncExecutePromiseGeneratorFunction)(function*(){if(a.length){var d=yield(yield fetch(a[0])).arrayBuffer(),e;(e=c.context)==null||e.decodeAudioData(d,f=>{c.sounds.set(b,f)})}})}play(a,b){var c=this;return(0,M.asyncExecutePromiseGeneratorFunction)(function*(){if(c.isPlayingAllowed()&&
b!==0){var d=c.sounds.get(a);if(d){if(yield c.prepareToPlay(),c.context.state==="running"){var e=c.context.createBufferSource(),f=c.context.createGain();f.gain.value=b!=null?b:1;f.connect(c.context.destination);e.buffer=d;e.connect(f);e.addEventListener("ended",()=>{e.disconnect();f.disconnect()});e.start()}}else c.parentWorkspace&&(d=c.parentWorkspace.getAudioManager(),d!==c&&d.play(a,b))}})}beep(a,b=.2){var c=this;return(0,M.asyncExecutePromiseGeneratorFunction)(function*(){if(c.isPlayingAllowed()&&
(yield c.prepareToPlay(),c.context.state==="running")){var d=c.context.createOscillator();d.type="sine";d.frequency.setValueAtTime(a,c.context.currentTime);var e=c.context.createGain();e.gain.setValueAtTime(0,c.context.currentTime);e.gain.linearRampToValueAtTime(.5,c.context.currentTime+.01);e.gain.linearRampToValueAtTime(0,c.context.currentTime+b);d.connect(e);e.connect(c.context.destination);d.start(c.context.currentTime);d.stop(c.context.currentTime+b)}})}playErrorBeep(){var a=this;return(0,M.asyncExecutePromiseGeneratorFunction)(function*(){return a.beep(260)})}maybePlayScopeChangeAudioCue(a){if(Nd.getScopeChangeAudioCuesEnabled()){var b=
this.parentWorkspace.getNavigator(),c=b.getSourceBlockFromNode($.t().getFocusedNode());a=b.getSourceBlockFromNode(a);b=0;c&&a&&c.getNestingLevel()!==(b=a.getNestingLevel())&&this.beep(400+b*60)}}isPlayingAllowed(){var a=new Date;return this.getMuted()||!this.context||this.lastSound!==null&&a.getTime()-this.lastSound.getTime()<100?!1:!0}prepareToPlay(){var a=this;return(0,M.asyncExecutePromiseGeneratorFunction)(function*(){a.lastSound=new Date;a.context.state==="suspended"&&navigator.userActivation.hasBeenActive&&
(yield a.context.resume())})}setMuted(a){this.muted=a}getMuted(){return this.muted}};var Sp=class{constructor(a,b){this.workspace=a;this.element=b}getFocusableElement(){return this.element}getFocusableTree(){return this.workspace}onNodeFocus(){this.workspace.handleWorkspaceFocusTargetFocus()}onNodeBlur(){}canBeFocused(){return!0}getWorkspace(){return this.workspace}showContextMenu(a){this.workspace.showContextMenu(a)}};var $h=class extends Qp{constructor(a){super(a);this.resizeHandlerWrapper=null;this.resizesEnabled=this.visible=this.rendered=!0;this.startScrollY=this.startScrollX=this.scrollY=this.scrollX=0;this.oldScale=this.scale=1;this.oldLeft=this.oldTop=0;this.inverseScreenCTM=this.targetWorkspace=this.dummyWheelListener=this.configureContextMenu=this.lastRecordedPageScroll=this.injectionDiv=this.currentGesture_=this.toolbox=this.flyout=this.scrollbar=this.trashcan=null;this.inverseScreenCTMDirty=!0;this.highlightedBlocks=
[];this.toolboxCategoryCallbacks=new Map;this.flyoutButtonCallbacks=new Map;this.cachedParentSvg=null;this.topBoundedElements=[];this.dragTargetAreas=[];this.workspaceFocusTarget=this.workspaceFocusTargetElement=this.workspaceSelectionRing=this.workspaceFocusRing=this.zoomControls_=this.layerManager=null;this.navigator=new Uo;this.metricsManager=new (Jb(y.METRICS_MANAGER,a,!0))(this);this.getMetrics=a.getMetrics||this.metricsManager.getMetrics.bind(this.metricsManager);this.setMetrics=a.setMetrics||
$h.setTopLevelWorkspaceMetrics;this.componentManager=new Wk;this.connectionDBList=Tn.init(this.connectionChecker);var b;this.audioManager=new Rp((b=a.parentWorkspace)!=null?b:this);this.grid=this.options.gridPattern?new Vj(this.options.gridPattern,a.gridOptions):null;en&&Fd&&this.registerToolboxCategoryCallback("VARIABLE",Fd);Pp&&Rj&&this.registerToolboxCategoryCallback("VARIABLE_DYNAMIC",Rj);hp&&Fj&&(this.registerToolboxCategoryCallback("PROCEDURE",Fj),this.addChangeListener(Ij));this.addChangeListener(this.variableChangeCallback.bind(this));
this.themeManager_=this.options.parentWorkspace?this.options.parentWorkspace.getThemeManager():new Op(this,this.options.theme||Hn);this.themeManager_.subscribeWorkspace(this);var c;this.renderer=Nj(this.options.renderer||"geras",this.getTheme(),(c=this.options.rendererOverrides)!=null?c:void 0);this.cachedParentSvgSize=new ic(0,0)}getMetricsManager(){return this.metricsManager}setMetricsManager(a){this.metricsManager=a;this.getMetrics=this.metricsManager.getMetrics.bind(this.metricsManager)}getComponentManager(){return this.componentManager}getRenderer(){return this.renderer}getThemeManager(){return this.themeManager_}getTheme(){return this.themeManager_.getTheme()}setTheme(a){a||
(a=Hn);this.themeManager_.setTheme(a)}refreshTheme(){if(this.svgGroup_){var a=this.options.parentWorkspace===null;this.renderer.refreshDom(this.svgGroup_,this.getTheme(),a?this.getInjectionDiv():void 0)}this.updateBlockStyles(this.getAllBlocks(!1).filter(b=>!!b.getStyleName()));this.refreshToolboxSelection();this.toolbox&&this.toolbox.refreshTheme();this.isVisible()&&this.setVisible(!0);a=new (u(v.THEME_CHANGE))(this.getTheme().name,this.id);w(a)}updateBlockStyles(a){for(let b=0,c;c=a[b];b++){let d=
c.getStyleName();d&&c.setStyle(d)}}getInverseScreenCTM(){if(this.inverseScreenCTMDirty){let a=this.getParentSvg().getScreenCTM();a&&(this.inverseScreenCTM=a.inverse(),this.inverseScreenCTMDirty=!1)}return this.inverseScreenCTM}updateInverseScreenCTM(){this.inverseScreenCTMDirty=!0}isVisible(){return this.visible}getSvgXY(a){var b=0,c=0,d=1;if(this.getCanvas().contains(a)||this.getBubbleCanvas().contains(a))d=this.scale;do{let e=lc(a);if(a===this.getCanvas()||a===this.getBubbleCanvas())d=1;b+=e.x*
d;c+=e.y*d;a=a.parentNode}while(a&&a!==this.getParentSvg()&&a!==this.getInjectionDiv());return new D(b,c)}getCachedParentSvgSize(){var a=this.cachedParentSvgSize;return new ic(a.width,a.height)}getOriginOffsetInPixels(){return mc(this.getCanvas())}getInjectionDiv(){if(!this.injectionDiv){let a=this.svgGroup_;for(;a;){if((" "+(a.getAttribute("class")||"")+" ").includes(" injectionDiv ")){this.injectionDiv=a;break}a=a.parentNode}}return this.injectionDiv}getSvgGroup(){return this.svgGroup_}getBlockCanvas(){return this.getCanvas()}setResizeHandlerWrapper(a){this.resizeHandlerWrapper=
a}setInitialAriaContext(){if(!this.svgGroup_)throw Error("Must initialize svgGroup_ by calling `createDom` before calling setAriaContext");this.isFlyout||(ya(this.svgGroup_,Ka.REGION),this.isMutator?l(this.svgGroup_,p.LABEL,$.C.WORKSPACE_LABEL_MUTATOR_WORKSPACE):(l(this.svgGroup_,p.LABEL,$.C.WORKSPACE_LABEL_PLAIN),this.workspaceFocusTargetElement&&(ya(this.workspaceFocusTargetElement,Ka.FIGURE),l(this.workspaceFocusTargetElement,p.ROLEDESCRIPTION,$.C.WORKSPACE_ROLEDESCRIPTION),this.updateAriaLabel())))}updateAriaLabel(){if(this.workspaceFocusTargetElement){var a=
this.getTopBlocks(!1).length;a==1?l(this.workspaceFocusTargetElement,p.LABEL,$.C.WORKSPACE_LABEL_1_STACK):l(this.workspaceFocusTargetElement,p.LABEL,$.C.WORKSPACE_LABEL_MANY_STACKS.replace("%1",String(a)))}}createDom(a,b){this.injectionDiv||(this.injectionDiv=b!=null?b:null);this.svgGroup_=r(q.G,{"class":"blocklyWorkspace",id:this.id});a&&(this.svgBackground_=r(q.RECT,{height:"100%",width:"100%","class":a},this.svgGroup_),a==="blocklyMainBackground"&&this.grid?this.svgBackground_.style.fill="var(--blocklyGridPattern)":
this.themeManager_.subscribe(this.svgBackground_,"workspaceBackgroundColour","fill"));this.workspaceSelectionRing=a=r(q.RECT,{fill:"none",class:"blocklyWorkspaceSelectionRing"},this.svgGroup_);this.workspaceFocusRing=r(q.RECT,{fill:"none",class:"blocklyWorkspaceFocusRing"},this.svgGroup_);this.isFlyout||this.isMutator||(a.id=`${this.id}_focusTarget`,this.workspaceFocusTargetElement=a,this.workspaceFocusTarget=new Sp(this,a));this.layerManager=new bp(this);this.svgBlockCanvas_=this.layerManager.getBlockLayer();
this.svgBubbleCanvas_=this.layerManager.getBubbleLayer();this.setInitialAriaContext();this.isFlyout||(k(this.svgGroup_,"pointerdown",this,this.onMouseDown,!1),this.dummyWheelListener=()=>{},document.body.addEventListener("wheel",this.dummyWheelListener,{passive:!0}),k(this.svgGroup_,"wheel",this,this.onMouseWheel,!1,{passive:!1}));this.options.hasCategories&&(this.toolbox=new (Jb(y.TOOLBOX,this.options,!0))(this));this.grid&&this.grid.update(this.scale);this.recordDragTargets();a=this.options.parentWorkspace===
null;this.renderer.createDom(this.svgGroup_,this.getTheme(),a?this.getInjectionDiv():void 0);$.t().registerTree(this,!!this.injectionDiv||this.isFlyout);return this.svgGroup_}dispose(){this.rendered=!1;this.currentGesture_&&this.currentGesture_.cancel();this.svgGroup_&&Oa(this.svgGroup_);this.toolbox&&(this.toolbox.dispose(),this.toolbox=null);this.flyout&&(this.flyout.dispose(),this.flyout=null);this.trashcan&&(this.trashcan.dispose(),this.trashcan=null);this.scrollbar&&(this.scrollbar.dispose(),
this.scrollbar=null);this.zoomControls_&&this.zoomControls_.dispose();this.audioManager&&this.audioManager.dispose();this.grid&&(this.grid=null);this.renderer.dispose();super.dispose();this.themeManager_&&(this.themeManager_.unsubscribeWorkspace(this),this.themeManager_.unsubscribe(this.svgBackground_),this.options.parentWorkspace||this.themeManager_.dispose());this.connectionDBList.length=0;this.toolboxCategoryCallbacks.clear();this.flyoutButtonCallbacks.clear();if(!this.options.parentWorkspace){let c=
this.getParentSvg();c&&c.parentNode&&Oa(c.parentNode)}this.resizeHandlerWrapper&&(la(this.resizeHandlerWrapper),this.resizeHandlerWrapper=null);this.dummyWheelListener&&(document.body.removeEventListener("wheel",this.dummyWheelListener),this.dummyWheelListener=null);var a;(a=this.workspaceFocusRing)==null||a.remove();var b;(b=this.workspaceSelectionRing)==null||b.remove();$.t().isRegistered(this)&&$.t().unregisterTree(this)}addTrashcan(){this.trashcan=$h.newTrashcan(this);var a=this.trashcan.createDom();
this.svgGroup_.appendChild(a)}static newTrashcan(){throw Error("The implementation of newTrashcan should be monkey-patched in by blockly.ts");}addZoomControls(){this.zoomControls_=new Jl(this);var a=this.zoomControls_.createDom();this.svgGroup_.appendChild(a)}copyOptionsForFlyout(){return new In({parentWorkspace:this,rtl:this.RTL,oneBasedIndex:this.options.oneBasedIndex,horizontalLayout:this.horizontalLayout,renderer:this.options.renderer,rendererOverrides:this.options.rendererOverrides,plugins:this.options.plugins,
modalInputs:this.options.modalInputs,move:{scrollbars:!0}})}addFlyout(a){var b=this.copyOptionsForFlyout();b.toolboxPosition=this.options.toolboxPosition;this.flyout=this.horizontalLayout?new (Jb(y.FLYOUTS_HORIZONTAL_TOOLBOX,this.options,!0))(b):new (Jb(y.FLYOUTS_VERTICAL_TOOLBOX,this.options,!0))(b);this.flyout.autoClose=!1;this.flyout.getWorkspace().setVisible(!0);return this.flyout.createDom(a)}getFlyout(a){return this.flyout||a?this.flyout:this.toolbox?this.toolbox.getFlyout():null}getToolbox(){return this.toolbox}updateScreenCalculations(){this.updateInverseScreenCTM();
this.recordDragTargets()}resizeContents(){this.resizesEnabled&&this.rendered&&(this.scrollbar&&this.scrollbar.resize(),this.updateInverseScreenCTM())}resize(){this.toolbox?this.toolbox.position():this.flyout&&this.flyout.position();var a=this.componentManager.getComponents(Wk.Capability.POSITIONABLE,!0),b=this.getMetricsManager().getUiMetrics(),c=[];for(let d=0,e;e=a[d];d++){e.position(b,c);let f=e.getBoundingRectangle();f&&c.push(f)}this.scrollbar&&this.scrollbar.resize();this.updateScreenCalculations();
this.workspaceFocusRing&&this.workspaceSelectionRing&&(this.resizeWorkspaceRing(this.workspaceSelectionRing,5),this.resizeWorkspaceRing(this.workspaceFocusRing,0))}resizeWorkspaceRing(a,b){var c=this.getMetrics();a.setAttribute("x",`${c.absoluteLeft+b}`);a.setAttribute("y",`${c.absoluteTop+b}`);a.setAttribute("width",`${Math.max(0,c.viewWidth-b*2)}`);a.setAttribute("height",`${Math.max(0,c.svgHeight-b*2)}`)}updateScreenCalculationsIfScrolled(){var a=oc();D.equals(this.lastRecordedPageScroll,a)||(this.lastRecordedPageScroll=
a,this.updateScreenCalculations())}getLayerManager(){return this.layerManager}getCanvas(){return this.layerManager.getBlockLayer()}setCachedParentSvgSize(a,b){var c=this.getParentSvg();a!=null&&(this.cachedParentSvgSize.width=a,c.setAttribute("data-cached-width",`${a}`));b!=null&&(this.cachedParentSvgSize.height=b,c.setAttribute("data-cached-height",`${b}`))}getBubbleCanvas(){return this.layerManager.getBubbleLayer()}getParentSvg(){if(!this.cachedParentSvg){let a=this.svgGroup_;for(;a;){if(a.tagName===
"svg"){this.cachedParentSvg=a;break}a=a.parentNode}}return this.cachedParentSvg}maybeFireViewportChangeEvent(){if(Vb()){var a=this.scale,b=-this.scrollY,c=-this.scrollX;if(!(a===this.oldScale&&Math.abs(b-this.oldTop)<1&&Math.abs(c-this.oldLeft)<1)){var d=new (u(v.VIEWPORT_CHANGE))(b,c,a,this.id,this.oldScale);this.oldScale=a;this.oldTop=b;this.oldLeft=c;w(d)}}}translate(a,b){var c;(c=this.layerManager)==null||c.translateLayers(new D(a,b),this.scale);var d;(d=this.grid)==null||d.moveTo(a,b);this.maybeFireViewportChangeEvent()}getWidth(){var a=
this.getMetrics();return a?a.viewWidth/this.scale:0}setVisible(a){this.visible=a;this.svgGroup_&&(this.scrollbar&&this.scrollbar.setContainerVisible(a),this.getFlyout()&&this.getFlyout().setContainerVisible(a),this.getParentSvg().style.display=a?"block":"none",this.toolbox&&this.toolbox.setVisible(a),a||this.hideChaff(!0))}render(){var a=this.getAllBlocks(!1);for(let b=a.length-1;b>=0;b--)a[b].queueRender();this.getTopBlocks().flatMap(b=>b.getDescendants(!1)).filter(b=>b.isInsertionMarker()).forEach(b=>
b.queueRender())}highlightBlock(a,b){if(b===void 0){for(let c=0,d;d=this.highlightedBlocks[c];c++)d.setHighlighted(!1);this.highlightedBlocks.length=0}if(a=a?this.getBlockById(a):null)(b=b===void 0||b)?this.highlightedBlocks.includes(a)||this.highlightedBlocks.push(a):ra(this.highlightedBlocks,a),a.setHighlighted(b)}variableChangeCallback(a){switch(a.type){case v.VAR_CREATE:case v.VAR_DELETE:case v.VAR_RENAME:case v.VAR_TYPE_CHANGE:this.refreshToolboxSelection()}}refreshToolboxSelection(){var a=this.isFlyout?
this.targetWorkspace:this;a&&!a.currentGesture_&&a.toolbox&&a.toolbox.getFlyout()&&a.toolbox.refreshSelection()}recordDragTargets(){var a=this.componentManager.getComponents(Wk.Capability.DRAG_TARGET,!0);this.dragTargetAreas=[];for(let b=0,c;c=a[b];b++){let d=c.getClientRect();d&&this.dragTargetAreas.push({component:c,clientRect:d})}}newBlock(){throw Error("The implementation of newBlock should be monkey-patched in by blockly.ts");}newComment(){throw Error("The implementation of newComment should be monkey-patched in by blockly.ts");
}getDragTarget(a){a=a instanceof D?a:new D(a.clientX,a.clientY);for(let b=0,c;c=this.dragTargetAreas[b];b++)if(c.clientRect.contains(a.x,a.y))return c.component;return null}onMouseDown(a){var b=this.getGesture(a);b&&b.handleWsStart(a,this)}startDrag(a,b){Sg(this,a,b)}moveDrag(a){return Tg(this,a)}isDragging(){return si.mover.isMoving()||this.currentGesture_!==null&&this.currentGesture_.isDragging()}isDraggable(){return this.options.moveOptions&&this.options.moveOptions.drag}isMovable(){return this.options.moveOptions&&
!!this.options.moveOptions.scrollbars||this.options.moveOptions&&this.options.moveOptions.wheel||this.options.moveOptions&&this.options.moveOptions.drag||this.options.zoomOptions&&this.options.zoomOptions.wheel||this.options.zoomOptions&&this.options.zoomOptions.pinch}isMovableHorizontally(){var a=!!this.scrollbar;return this.isMovable()&&(!a||a&&this.scrollbar.canScrollHorizontally())}isMovableVertically(){var a=!!this.scrollbar;return this.isMovable()&&(!a||a&&this.scrollbar.canScrollVertically())}onMouseWheel(a){if(ap.inProgress())a.preventDefault(),
a.stopPropagation();else{var b=this.options.zoomOptions&&this.options.zoomOptions.wheel,c=this.options.moveOptions&&this.options.moveOptions.wheel;if(b||c){var d=qa(a);if(na)var e=a.metaKey;b&&(a.ctrlKey||e||!c)?(d=-d.y/50,b=pa(a,this.getParentSvg(),this.getInverseScreenCTM()),this.zoom(b.x,b.y,d)):(b=this.scrollX-d.x,c=this.scrollY-d.y,a.shiftKey&&!d.x&&(b=this.scrollX-d.y,c=this.scrollY),this.scroll(b,c));a.preventDefault()}}}getBlocksBoundingBox(){var a=this.getTopBoundedElements();if(!a.length)return new cc(0,
0,0,0);var b=a[0].getBoundingRectangle();for(let d=1;d<a.length;d++){var c=a[d];if(c.isInsertionMarker&&c.isInsertionMarker())continue;c=c.getBoundingRectangle();c.top<b.top&&(b.top=c.top);c.bottom>b.bottom&&(b.bottom=c.bottom);c.left<b.left&&(b.left=c.left);c.right>b.right&&(b.right=c.right)}return b}cleanUp(){function a(g){for(let h of e)if(g.intersects(h))return h;return null}this.setResizesEnabled(!1);var b=$.gd;b||$.B(!0);var c=this.getTopBlocks(!0),d=c.filter(g=>g.isMovable()),e=c.filter(g=>
!g.isMovable()).map(g=>g.getBoundingRectangle()),f=0;c=this.renderer.getConstants().MIN_BLOCK_HEIGHT;for(let g of d){d=g.getBoundingRectangle();g.moveBy(-d.left,f-d.top,["cleanup"]);g.snapToGrid();d=g.getBoundingRectangle();for(f=a(d);f!=null;)f=f.top+f.getHeight()+c,g.moveBy(0,f-d.top,["cleanup"]),g.snapToGrid(),d=g.getBoundingRectangle(),f=a(d);f=g.getRelativeToSurfaceXY().y+g.getHeightWidth().height+c}$.B(b);this.setResizesEnabled(!0)}showContextMenu(a){if(!this.isReadOnly()&&!this.isFlyout){var b=
dk.registry.getContextMenuOptions({workspace:this,focusedNode:this},a);this.configureContextMenu&&this.configureContextMenu(b,a);if(a instanceof PointerEvent)var c=new D(a.clientX,a.clientY);else c=this.getMetricsManager().getViewMetrics(!0),c=qc(this,new D(this.RTL?c.left+c.width-5:c.left+5,c.top+5));Hg(a,b,this.RTL,this,c)}}updateToolbox(a){if(a=Dc(a)){if(!this.options.languageTree)throw Error("Existing toolbox is null.  Can't create new toolbox.");if(Fc(a)){if(!this.toolbox)throw Error("Existing toolbox has no categories.  Can't change mode.");
this.options.languageTree=a;this.toolbox.render(a)}else{if(!this.flyout)throw Error("Existing toolbox has categories.  Can't change mode.");this.options.languageTree=a;this.flyout.show(a)}}else if(this.options.languageTree)throw Error("Can't nullify an existing toolbox.");}markFocused(){this.options.parentWorkspace?this.options.parentWorkspace.markFocused():(nb(this),this.getParentSvg().focus({preventScroll:!0}))}zoom(a,b,c){c=Math.pow(this.options.zoomOptions.scaleSpeed,c);var d=this.scale*c;if(this.scale!==
d){d>this.options.zoomOptions.maxScale?c=this.options.zoomOptions.maxScale/this.scale:d<this.options.zoomOptions.minScale&&(c=this.options.zoomOptions.minScale/this.scale);var e=this.getCanvas().getCTM(),f=this.getParentSvg().createSVGPoint();f.x=a;f.y=b;f=f.matrixTransform(e.inverse());a=f.x;b=f.y;e=e.translate(a*(1-c),b*(1-c)).scale(c);this.scrollX=Math.round(e.e);this.scrollY=Math.round(e.f);this.setScale(d)}}zoomCenter(a){var b=this.getMetrics();if(this.flyout){var c=b.svgWidth?b.svgWidth/2:0;
b=b.svgHeight?b.svgHeight/2:0}else c=b.viewWidth/2+b.absoluteLeft,b=b.viewHeight/2+b.absoluteTop;this.zoom(c,b,a)}zoomToFit(){if(this.isMovable()){var a=this.getMetrics(),b=a.viewWidth;a=a.viewHeight;var c=this.getBlocksBoundingBox(),d=c.right-c.left+40;c=c.bottom-c.top+40;if(d){this.flyout&&(this.horizontalLayout?(a+=this.flyout.getHeight(),c+=this.flyout.getHeight()/this.scale):(b+=this.flyout.getWidth(),d+=this.flyout.getWidth()/this.scale));$.Ub++;try{this.setScale(Math.min(b/d,a/c)),this.scrollCenter()}finally{$.Ub--}this.maybeFireViewportChangeEvent()}}else console.warn("Tried to move a non-movable workspace. This could result in blocks becoming inaccessible.")}beginCanvasTransition(){n(this.getCanvas(),
"blocklyCanvasTransitioning");n(this.getBubbleCanvas(),"blocklyCanvasTransitioning")}endCanvasTransition(){Ma(this.getCanvas(),"blocklyCanvasTransitioning");Ma(this.getBubbleCanvas(),"blocklyCanvasTransitioning")}scrollCenter(){if(this.isMovable()){var a=this.getMetrics(),b=(a.scrollWidth-a.viewWidth)/2,c=(a.scrollHeight-a.viewHeight)/2;b=-b-a.scrollLeft;c=-c-a.scrollTop;this.scroll(b,c)}else console.warn("Tried to move a non-movable workspace. This could result in blocks becoming inaccessible.")}centerOnBlock(a,
b){if(this.isMovable()){var c=a?this.getBlockById(a):null;if(c){a=c.getRelativeToSurfaceXY();c=b?{height:c.height,width:c.width}:c.getHeightWidth();var d=this.scale;b=(a.x+(this.RTL?-1:1)*c.width/2)*d;a=(a.y+c.height/2)*d;c=this.getMetrics();this.scroll(-(b-c.viewWidth/2),-(a-c.viewHeight/2))}}else console.warn("Tried to move a non-movable workspace. This could result in blocks becoming inaccessible.")}setScale(a){a=Math.round(a*1E3)/1E3;this.options.zoomOptions.maxScale&&a>this.options.zoomOptions.maxScale?
a=this.options.zoomOptions.maxScale:this.options.zoomOptions.minScale&&a<this.options.zoomOptions.minScale&&(a=this.options.zoomOptions.minScale);this.scale=a;this.hideChaff(!1);(a=this.getFlyout(!1))&&a.isVisible()&&(a.reflow(),this.recordDragTargets());this.grid&&this.grid.update(this.scale);a=this.getMetrics();this.scrollX-=a.absoluteLeft;this.scrollY-=a.absoluteTop;a.viewLeft+=a.absoluteLeft;a.viewTop+=a.absoluteTop;this.scroll(this.scrollX,this.scrollY);this.scrollbar&&(this.flyout?this.scrollbar.resizeView(a):
this.scrollbar.resizeContent(a))}getScale(){return this.scale}getAbsoluteScale(){var a=c=>{if(c.isFlyout){let d,e=(d=c.targetWorkspace)==null?void 0:d.getFlyout();if(e instanceof Zo)return e.getFlyoutScale()}return c.getScale()},b=(c,d)=>c.options.parentWorkspace&&c.options.parentWorkspace.getSvgGroup().contains(c.getSvgGroup())?b(c.options.parentWorkspace,d*a(c)):d*a(c);return b(this,1)}scroll(a,b,c=!0){c&&this.hideChaff(!0);c=this.getMetrics();a=Math.min(a,-c.scrollLeft);b=Math.min(b,-c.scrollTop);
var d=c.scrollTop+Math.max(0,c.scrollHeight-c.viewHeight);a=Math.round(Math.max(a,-(c.scrollLeft+Math.max(0,c.scrollWidth-c.viewWidth))));b=Math.round(Math.max(b,-d));this.scrollX=a;this.scrollY=b;this.scrollbar&&this.scrollbar.set(-(a+c.scrollLeft),-(b+c.scrollTop),!1);a+=c.absoluteLeft;b+=c.absoluteTop;this.translate(a,b)}getBlockById(a){return super.getBlockById(a)}getAllBlocks(a=!1){return super.getAllBlocks(a)}getTopBlocks(a=!1){return super.getTopBlocks(a)}addTopBlock(a){this.addTopBoundedElement(a);
super.addTopBlock(a)}removeTopBlock(a){this.removeTopBoundedElement(a);super.removeTopBlock(a)}addTopComment(a){this.addTopBoundedElement(a);super.addTopComment(a)}removeTopComment(a){this.removeTopBoundedElement(a);super.removeTopComment(a)}getTopComments(a=!1){return super.getTopComments(a)}getCommentById(a){return super.getCommentById(a)}getRootWorkspace(){return super.getRootWorkspace()}addTopBoundedElement(a){this.topBoundedElements.push(a)}removeTopBoundedElement(a){ra(this.topBoundedElements,
a)}getTopBoundedElements(a=!1){var b=[].concat(this.topBoundedElements);a&&b.sort(this.sortByOrigin.bind(this));return b}setResizesEnabled(a){var b=!this.resizesEnabled&&a;this.resizesEnabled=a;b&&this.resizeContents()}clear(){this.setResizesEnabled(!1);super.clear();this.topBoundedElements=[];this.setResizesEnabled(!0)}registerButtonCallback(a,b){if(typeof b!=="function")throw TypeError("Button callbacks must be functions.");this.flyoutButtonCallbacks.set(a,b)}getButtonCallback(a){var b;return(b=
this.flyoutButtonCallbacks.get(a))!=null?b:null}removeButtonCallback(a){this.flyoutButtonCallbacks.delete(a)}registerToolboxCategoryCallback(a,b){if(typeof b!=="function")throw TypeError("Toolbox category callbacks must be functions.");this.toolboxCategoryCallbacks.set(a,b)}getToolboxCategoryCallback(a){return this.toolboxCategoryCallbacks.get(a)||null}removeToolboxCategoryCallback(a){this.toolboxCategoryCallbacks.delete(a)}getGesture(a){if(si.mover.isMoving())return a==null||a.preventDefault(),a==
null||a.stopPropagation(),null;var b=(a==null?void 0:a.type)==="pointerdown",c;b&&((c=this.currentGesture_)==null?0:c.hasStarted())&&(console.warn("Tried to start the same gesture twice."),this.currentGesture_.cancel());!this.currentGesture_&&b&&(this.currentGesture_=new ap(a,this));return this.currentGesture_}clearGesture(){this.currentGesture_=null}cancelCurrentGesture(){this.currentGesture_&&this.currentGesture_.cancel()}getAudioManager(){return this.audioManager}getGrid(){return this.grid}hideChaff(a=
!1){Lf();wg(this);of();this.hideComponents(a)}hideComponents(a=!1){this.getComponentManager().getComponents(Wk.Capability.AUTOHIDEABLE,!0).forEach(b=>b.autoHide(a))}static setTopLevelWorkspaceMetrics(a){var b=this.getMetrics();typeof a.x==="number"&&(this.scrollX=-(b.scrollLeft+(b.scrollWidth-b.viewWidth)*a.x));typeof a.y==="number"&&(this.scrollY=-(b.scrollTop+(b.scrollHeight-b.viewHeight)*a.y));this.translate(this.scrollX+b.absoluteLeft,this.scrollY+b.absoluteTop)}addClass(a){this.injectionDiv&&
n(this.injectionDiv,a)}removeClass(a){this.injectionDiv&&Ma(this.injectionDiv,a)}setIsReadOnly(a){super.setIsReadOnly(a);a?this.addClass("blocklyReadOnly"):this.removeClass("blocklyReadOnly")}scrollBoundsIntoView(a,b=10){if(!ap.inProgress()){var c=this.getScale(),d=this.getMetricsManager().getViewMetrics(!0);d=new cc(d.top,d.top+d.height,d.left,d.left+d.width);if(!(a.left>=d.left&&a.top>=d.top&&a.right<=d.right&&a.bottom<=d.bottom)){a=a.clone();a.top-=b;a.bottom+=b;a.left-=b;a.right+=b;var e=b=0;
a.left<d.left?b=this.RTL?Math.min(d.left-a.left,d.right-a.right):d.left-a.left:a.right>d.right&&(b=this.RTL?d.right-a.right:Math.max(d.right-a.right,d.left-a.left));a.top<d.top?e=d.top-a.top:a.bottom>d.bottom&&(e=Math.max(d.bottom-a.bottom,d.top-a.top));this.scroll(this.scrollX+b*c,this.scrollY+e*c,!1)}}}getFocusableElement(){return this.svgGroup_}getFocusableTree(){return this}onNodeFocus(){this.maybeAnnounceScreenreaderHint()}handleWorkspaceFocusTargetFocus(){this.updateAriaLabel();this.maybeAnnounceScreenreaderHint()}maybeAnnounceScreenreaderHint(){$h.everFocused||
this.options.parentWorkspace||(Ja($.C.SCREENREADER_HINT.replace("%1",re(K.TOGGLE_SCREENREADER))),$h.everFocused=!0)}onNodeBlur(){}canBeFocused(){return!0}getRootFocusableNode(){return this}getRestoredFocusableNode(a){if(a)return a;var b;a=(b=this.targetWorkspace)==null?void 0:b.getFlyout();if(this.isFlyout&&a){let c,d;return(d=(c=a.getContents().find(e=>{e=e.getElement();return ab(e)&&e.canBeFocused()}))==null?void 0:c.getElement())!=null?d:null}if(this.isMutator){let c;return(c=this.getTopBlocks(!0)[0])!=
null?c:null}return this.workspaceFocusTarget}getWorkspaceFocusTarget(){return this.workspaceFocusTarget}getNestedTrees(){var a=ib().filter(c=>c.isMutator&&c.options.parentWorkspace===this),b=this.getFlyout(!0);b&&a.push(b.getWorkspace());return a}searchForWorkspaceComment(a){for(let b of this.getTopComments())if(b instanceof dh&&b.canBeFocused()&&b.getFocusableElement().id===a)return b}lookUpFocusableNode(a){if(this.workspaceFocusTargetElement&&this.workspaceFocusTargetElement.id===a)return this.workspaceFocusTarget;
var b,c=(b=this.targetWorkspace)==null?void 0:b.getFlyout();if(this.isFlyout&&c)for(var d of c.getContents())if(b=d.getElement(),ab(b)&&b.canBeFocused()&&b.getFocusableElement().id===a)return b;d=a.indexOf("_field_");b=a.indexOf("_connection_");if(d!==-1){var e=a.substring(0,d);if(e=this.getBlockById(e))for(var f of e.getFields())if(f.canBeFocused()&&f.getFocusableElement().id===a)return f;return null}if(b!==-1){e=a.substring(0,b);if(e=this.getBlockById(e))for(let m of e.getConnections_(!0))if(m.id===
a)return m;return null}f=Math.max(a.indexOf("_comment_textarea_"),a.indexOf("_collapse_bar_button"),a.indexOf("_delete_bar_button"));if(f!==-1&&(f=a.substring(0,f),f=this.searchForWorkspaceComment(f))){if(a.indexOf("_comment_textarea_")>-1)return f.getEditorFocusableNode();var g;return(g=f.view.getCommentBarButtons().find(m=>m.id.includes(a)))!=null?g:null}if((g=this.getAllBlocks(!1).find(m=>m.getFocusableElement().id===a))||(g=this.searchForWorkspaceComment(a)))return g;g=this.getAllBlocks().map(m=>
m.getIcons()).flat();for(var h of g){if(h.canBeFocused()&&h.getFocusableElement().id===a)return h;if(xd(h)){if((g=h.getBubble())&&g.canBeFocused()&&g.getFocusableElement().id===a)return g;if(g instanceof Sn&&g.getEditor().getFocusableElement().id===a)return g.getEditor()}}h=this.getComponentManager().getComponents(Wk.Capability.FOCUSABLE,!1);for(e of h)if(e.getFocusableElement().getAttribute("id")===a)return e;return null}onTreeFocus(){this.updateAriaLabel()}onTreeBlur(a){if(this.isFlyout&&this.targetWorkspace){var b=
this.targetWorkspace.getToolbox();b&&a===b||$.t().ephemeralFocusTaken()&&a!==this.targetWorkspace||(b&&typeof b.autoHide==="function"?b.autoHide(!1):(a=this.targetWorkspace.getFlyout())&&typeof a.autoHide==="function"&&a.autoHide(!1))}}performAction(){mi.show(this,{message:$.C.KEYBOARD_NAV_WORKSPACE_NAVIGATION_HINT,id:"workspaceNavigationHint"})}getNavigator(){return this.navigator}setNavigator(a){this.navigator=a}};$h.everFocused=!1;var Tp=class{constructor(a,b,c,d){this.workspace=a;this.name=b;this.type=c||"";this.id=d||Nb()}getId(){return this.id}getName(){return this.name}setName(a){this.name=a;return this}getType(){return this.type}setType(a){this.type=a;return this}getWorkspace(){return this.workspace}save(){var a={name:this.getName(),id:this.getId()},b=this.getType();b&&(a.type=b);return a}static load(a,b){a=new this(b,a.name,a.type,a.id);b.getVariableMap().addVariable(a);w(new (u(v.VAR_CREATE))(a))}};
A(y.VARIABLE_MODEL,"default",Tp);var Up=class{constructor(a,b=!1){this.workspace=a;this.potentialMap=b;this.variableMap=new Map}clear(){for(let a of this.variableMap.values())for(let b of a.values())this.deleteVariable(b);if(this.variableMap.size!==0)throw Error("Non-empty variable map");}renameVariable(a,b){if(a.getName()===b)return a;var c=a.getType();c=this.getVariable(b,c);var d=this.workspace.getAllBlocks(!1),e="";this.potentialMap||(e=$.gd)||$.B(!0);try{c&&c.getId()!==a.getId()?this.renameVariableWithConflict(a,b,c,d):this.renameVariableAndUses(a,
b,d)}finally{this.potentialMap||$.B(e)}return a}changeVariableType(a,b){var c=a.getType();if(c===b)return a;var d=this.variableMap.get(c);d==null||d.delete(a.getId());(d==null?void 0:d.size)===0&&this.variableMap.delete(c);a.setType(b);var e;d=(e=this.variableMap.get(b))!=null?e:new Map;d.set(a.getId(),a);this.variableMap.has(b)||this.variableMap.set(b,d);w(new (u(v.VAR_TYPE_CHANGE))(a,c,b));return a}renameVariableAndUses(a,b,c){this.potentialMap||w(new (u(v.VAR_RENAME))(a,b));a.setName(b);for(b=
0;b<c.length;b++)c[b].updateVarName(a)}renameVariableWithConflict(a,b,c,d){var e=a.getType(),f=c.getName();b!==f&&this.renameVariableAndUses(c,b,d);for(b=0;b<d.length;b++)d[b].renameVarById(a.getId(),c.getId());this.potentialMap||w(new (u(v.VAR_DELETE))(a));var g;(g=this.variableMap.get(e))==null||g.delete(a.getId())}createVariable(a,b,c){var d=this.getVariable(a,b);if(d){if(c&&d.getId()!==c)throw Error('Variable "'+a+'" is already in use and its id is "'+d.getId()+'" which conflicts with the passed in id, "'+
c+'".');return d}if(c&&this.getVariableById(c))throw Error('Variable id, "'+c+'", is already in use.');d=c||Nb();b=b||"";c=Jb(y.VARIABLE_MODEL,this.workspace.options,!0);if(!c)throw Error("No variable model is registered.");d=new c(this.workspace,a,b,d);var e;a=(e=this.variableMap.get(b))!=null?e:new Map;a.set(d.getId(),d);this.variableMap.has(b)||this.variableMap.set(b,a);this.potentialMap||w(new (u(v.VAR_CREATE))(d));return d}addVariable(a){var b=a.getType();this.variableMap.has(b)||this.variableMap.set(b,
new Map);var c;(c=this.variableMap.get(b))==null||c.set(a.getId(),a)}deleteVariable(a){var b=Zd(this.workspace,a.getId()),c="";this.potentialMap||(c=$.gd)||$.B(!0);try{for(let e=0;e<b.length;e++)b[e].isDeadOrDying()||b[e].dispose(!0);let d=this.variableMap.get(a.getType());d&&d.has(a.getId())&&(d.delete(a.getId()),this.potentialMap||w(new (u(v.VAR_DELETE))(a)),d.size===0&&this.variableMap.delete(a.getType()))}finally{this.potentialMap||$.B(c)}}getVariable(a,b){b=this.variableMap.get(b||"");if(!b)return null;
var c;return(c=[...b.values()].find(d=>$.Cj.equals(d.getName(),a)))!=null?c:null}getVariableById(a){for(let b of this.variableMap.values())if(b.has(a)){let c;return(c=b.get(a))!=null?c:null}return null}getVariablesOfType(a){return(a=this.variableMap.get(a||""))?[...a.values()]:[]}getTypes(){return[...this.variableMap.keys()]}getAllVariables(){var a=[];for(let b of this.variableMap.values())a=a.concat(...b.values());return a}};A(y.VARIABLE_MAP,"default",Up);var Vp=class extends Bo{constructor(a){super();this.workspace=a;this.id="trashcan";this.uniqueId=Lb();this.contents=[];this.flyout=null;this.isLidOpen=!1;this.svgGroup=null;this.top=this.left=0;this.initialized=!1;this.workspace.options.maxTrashcanContents<=0||(a=this.workspace.copyOptionsForFlyout(),this.workspace.horizontalLayout?(a.toolboxPosition=this.workspace.toolboxPosition===E.TOP?E.BOTTOM:E.TOP,this.flyout=new (Jb(y.FLYOUTS_HORIZONTAL_TOOLBOX,this.workspace.options,!0))(a)):(a.toolboxPosition=
this.workspace.toolboxPosition===E.RIGHT?E.LEFT:E.RIGHT,this.flyout=new (Jb(y.FLYOUTS_VERTICAL_TOOLBOX,this.workspace.options,!0))(a)),this.workspace.addChangeListener(this.onDelete.bind(this)))}createDom(){this.svgGroup=r(q.G,{"class":"blocklyTrash",tabindex:"0",id:this.uniqueId});r(q.RECT,{width:55,height:68,x:-4,y:-4,rx:2,ry:2,fill:"none","class":"blocklyFocusRing"},this.svgGroup);ya(this.svgGroup,Ka.BUTTON);l(this.svgGroup,p.LABEL,$.C.ARIA_LABEL_TRASH_EMPTY);l(this.svgGroup,p.DISABLED,!0);var a=
String(Math.random()).substring(2);var b=r(q.CLIPPATH,{id:"blocklyTrashBodyClipPath"+a},this.svgGroup);r(q.RECT,{width:47,height:44,y:16},b);r(q.IMAGE,{width:El.width,x:-0,height:El.height,y:-32,"clip-path":"url(#blocklyTrashBodyClipPath"+a+")"},this.svgGroup).setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",this.workspace.options.pathToMedia+El.url);b=r(q.CLIPPATH,{id:"blocklyTrashLidClipPath"+a},this.svgGroup);r(q.RECT,{width:47,height:16},b);b=r(q.G,{"class":"blocklyTrashLid"},this.svgGroup);
b=r(q.SVG,{viewBox:"0 32 47 16",width:47,height:16},b);r(q.IMAGE,{width:El.width,height:El.height,href:this.workspace.options.pathToMedia+El.url},b);ka(this.svgGroup,"pointerdown",this,this.blockMouseDownWhenOpenable);ka(this.svgGroup,"pointerup",this,this.click);ka(this.svgGroup,"keydown",this,this.onKeyDown);return this.svgGroup}init(){if(this.workspace.options.maxTrashcanContents>0){let a=this.flyout.createDom(q.SVG);n(a,"blocklyTrashcanFlyout");Pa(a,this.workspace.getParentSvg());this.flyout.init(this.workspace)}this.workspace.getComponentManager().addComponent({component:this,
weight:Wk.ComponentWeight.TRASHCAN_WEIGHT,capabilities:[Wk.Capability.AUTOHIDEABLE,Wk.Capability.DELETE_AREA,Wk.Capability.DRAG_TARGET,Wk.Capability.POSITIONABLE]});this.initialized=!0;this.setLidOpen(!1)}dispose(){this.workspace.getComponentManager().removeComponent("trashcan");var a;(a=this.flyout)==null||a.dispose();this.flyout=null;this.svgGroup&&Oa(this.svgGroup)}hasContents(){return!!this.contents.length}contentsIsOpen(){return!!this.flyout&&this.flyout.isVisible()}openFlyout(){if(!this.contentsIsOpen()){var a=
this.contents.map(function(c){return JSON.parse(c)}),b=this.workspace.getParentSvg().style;b.cursor="wait";setTimeout(()=>{var c;(c=this.flyout)==null||c.show(a);b.cursor="";var d;(d=this.workspace.scrollbar)==null||d.setVisible(!1);if(Nd.getIsActive()){let e,f;(c=(f=(e=this.flyout)==null?void 0:e.getWorkspace())==null?void 0:f.getNavigator().getFirstNode())&&$.t().focusNode(c)}},10);this.fireUiEvent(!0)}}closeFlyout(){if(this.contentsIsOpen()){var a;(a=this.flyout)==null||a.hide();var b;(b=this.workspace.scrollbar)==
null||b.setVisible(!0);this.fireUiEvent(!1);this.workspace.recordDragTargets()}}autoHide(a){!a&&this.flyout&&this.closeFlyout()}emptyContents(){this.hasContents()&&this.svgGroup&&(this.contents.length=0,this.svgGroup.classList.remove("blocklyTrashFull"),l(this.svgGroup,p.LABEL,$.C.ARIA_LABEL_TRASH_EMPTY),l(this.svgGroup,p.DISABLED,!0),this.closeFlyout())}position(a,b){if(this.initialized){var c=Lc(this.workspace,a);a=Kc(c,new ic(47,60),20,20,a,this.workspace);b=Nc(a,20,c.vertical===Jc.TOP?Mc.DOWN:
Mc.UP,b);this.top=b.top;this.left=b.left;var d;(d=this.svgGroup)==null||d.setAttribute("transform","translate("+this.left+","+this.top+")");var e;(e=this.flyout)==null||e.position()}}getBoundingRectangle(){return new cc(this.top,this.top+44+16,this.left,this.left+47)}getClientRect(){if(!this.svgGroup)return null;var a=this.svgGroup.getBoundingClientRect(),b=a.top+32-10;a=a.left+0-10;return new cc(b,b+16+44+20,a,a+47+20)}onDragOver(){si.mover.isMoving()||this.setLidOpen(this.wouldDelete_)}onDragExit(){si.mover.isMoving()||
this.setLidOpen(!1)}onDrop(){si.mover.isMoving()||setTimeout(this.setLidOpen.bind(this,!1),100)}setLidOpen(a){if(this.isLidOpen!==a){this.isLidOpen=a;var b;(b=this.svgGroup)==null||b.classList.toggle("blocklyTrashOpen",a)}}closeLid(){this.setLidOpen(!1)}click(){this.hasContents()&&!this.workspace.isDragging()&&this.openFlyout()}onKeyDown(a){if(a.key==="Enter"||a.key===" ")a.preventDefault(),this.click()}fireUiEvent(a){a=new (u(v.TRASHCAN_OPEN))(a,this.workspace.id);w(a)}blockMouseDownWhenOpenable(a){!this.contentsIsOpen()&&
this.hasContents()&&a.stopPropagation()}onDelete(a){if(!(this.workspace.options.maxTrashcanContents<=0||a.type!==v.BLOCK_DELETE||a.wasShadow)&&this.svgGroup){if(!a.oldJson)throw Error("Encountered a delete event without proper oldJson");a=JSON.stringify(this.cleanBlockJson(a.oldJson));if(!this.contents.includes(a)){for(this.contents.unshift(a);this.contents.length>this.workspace.options.maxTrashcanContents;)this.contents.pop();this.svgGroup.classList.add("blocklyTrashFull");l(this.svgGroup,p.LABEL,
$.C.OPEN_TRASH);za(this.svgGroup,p.DISABLED)}}}cleanBlockJson(a){function b(c){if(c){delete c.id;delete c.x;delete c.y;delete c.enabled;delete c.disabledReasons;if(c.icons&&c.icons.comment){var d=c.icons.comment;delete d.height;delete d.width;delete d.pinned}d=c.inputs;for(var e in d){var f=d[e];let g=f.block;f=f.shadow;g&&b(g);f&&b(f)}c.next&&(e=c.next,c=e.block,e=e.shadow,c&&b(c),e&&b(e))}}a=JSON.parse(JSON.stringify(a));b(a);return Object.assign({},{kind:"BLOCK"},a)}};ta("\n  .blocklyTrash > image {\n    opacity: 0.4;\n    transition: opacity 0.08s ease-out;\n  }\n\n  .blocklyTrashLid {\n    opacity: 0.4;\n    transition: rotate 0.08s ease-out, opacity 0.08s ease-out;\n    transform-origin: 46px 12px;\n    rotate: 0deg;\n    pointer-events: none;\n  }\n\n  .blocklyRTL .blocklyTrashLid {\n    transform-origin: 0px 12px;\n  }\n\n  .blocklyTrash.blocklyTrashFull .blocklyTrashLid {\n    rotate: 5deg;\n  }\n\n  .blocklyRTL .blocklyTrash.blocklyTrashFull .blocklyTrashLid {\n    rotate: -5deg;\n  }\n\n  .blocklyTrash.blocklyTrashOpen > image,\n  .blocklyTrash.blocklyTrashOpen > .blocklyTrashLid,\n  .blocklyTrash.blocklyTrashFull:hover > image,\n  .blocklyTrash.blocklyTrashFull:hover > .blocklyTrashLid,\n  .blocklyTrash.blocklyTrashFull:focus > image,\n  .blocklyTrash.blocklyTrashFull:focus > .blocklyTrashLid {\n    opacity: 0.8;\n  }\n\n  .blocklyTrash.blocklyTrashOpen .blocklyTrashLid,\n  .blocklyTrash.blocklyTrashFull:hover .blocklyTrashLid,\n  .blocklyTrash.blocklyTrashFull:focus .blocklyTrashLid {\n    rotate: 45deg;\n  }\n\n  .blocklyRTL .blocklyTrash.blocklyTrashOpen .blocklyTrashLid,\n  .blocklyRTL .blocklyTrash.blocklyTrashFull:hover .blocklyTrashLid,\n  .blocklyRTL .blocklyTrash.blocklyTrashFull:focus .blocklyTrashLid {\n    rotate: -45deg;\n  }\n");var Wp=class{constructor(a,b){this.procedureModelClass=a;this.parameterModelClass=b;this.priority=75}save(a){a=a.getProcedureMap().getProcedures().map(b=>Sj(b));return a.length?a:null}load(a,b){var c=b.getProcedureMap();for(let d of a)c.add(Tj(this.procedureModelClass,this.parameterModelClass,d,b))}clear(a){a.getProcedureMap().clear()}},Xp={};Xp.ProcedureSerializer=Wp;Xp.loadProcedure=Tj;Xp.saveProcedure=Sj;var Yp=class{constructor(){this.priority=100}save(a){a=a.getVariableMap().getAllVariables().map(b=>b.save());return a.length?a:null}load(a,b){var c=Fb(y.VARIABLE_MODEL,"default",void 0);a.forEach(d=>{c==null||c.load(d,b)})}clear(a){a.getVariableMap().clear()}};Oc("variables",new Yp);var Zp={};Zp.VariableSerializer=Yp;var $p={blocks:jn,exceptions:gn,priorities:{BLOCKS:50,PROCEDURES:75,VARIABLES:100,WORKSPACE_COMMENTS:25},procedures:Xp,registry:Kl,variables:Zp,workspaceComments:Ml,workspaces:{load:function(a,b,{recordUndo:c=!1}={}){var d=Ib(y.SERIALIZER,!0);if(d){d=Object.entries(d).sort((f,g)=>g[1].priority-f[1].priority);var e=$.Qc;$.Qc=c;(c=$.gd)||$.B(!0);Ta();b instanceof $h&&b.setResizesEnabled(!1);for(let [,f]of d.reverse()){let g;(g=f)==null||g.clear(b)}for(let [f,g]of d.reverse())if(a[f]){let h;(h=g)==null||
h.load(a[f],b)}b instanceof $h&&b.setResizesEnabled(!0);Ua();w(new (u(v.FINISHED_LOADING))(b));$.B(c);$.Qc=e}},save:function(a){var b=Object.create(null),c=Ib(y.SERIALIZER,!0);for(let d in c){let e,f=(e=c[d])==null?void 0:e.save(a);f&&(b[d]=f)}return b}}};"Blockly"in globalThis||(globalThis.Blockly={Msg:sl});var aq=class{load(a,b){a=new Ii(b.getWorkspace(),b.targetWorkspace,a,!0);a.show();return new Co(a,"label")}gapForItem(a,b){return b}disposeItem(a){a=a.getElement();a instanceof Ii&&a.dispose()}getType(){return"label"}};A(y.FLYOUT_INFLATER,"label",aq);var bq=class{constructor(){this.size=new ic(0,0)}getHeightWidth(){return this.size}show(a,b){this.parentConnection=a;this.parentConnection.attachInsertionMarker(this);var c=b.getSourceBlock(),d=new Map;for(var e of c.getConnections_(!1))d.set(e,e.targetConnection),e.targetConnection=null;b.targetConnection=a;c.workspace.getRenderer().render(c);this.partiallyTighten(c,b);this.marker=this.makeMarker(c);e=c.getBoundingRectangleWithoutChildren();this.size=new ic(e.getWidth(),e.getHeight());e=a.getSourceBlock().getRelativeToSurfaceXY();
var f=D.difference(a.getOffsetInBlock(),b.getOffsetInBlock());for(let [g,h]of d.entries())g.targetConnection=h;c.workspace.getRenderer().render(c);this.partiallyTighten(c,b);this.marker.setAttribute("transform",`${`translate(${e.x+f.x}, ${e.y+f.y})`} ${c.workspace.RTL?"scale(-1, 1)":""}`);a.getSourceBlock().queueRender();dd()}hide(){if(this.parentConnection){var a;(a=this.marker)==null||a.remove();this.marker=void 0;this.parentConnection.detachInsertionMarker();var b;(b=this.parentConnection)==null||
b.getSourceBlock().queueRender();dd();this.parentConnection=void 0}}makeMarker(a){var b=r(q.G,{transform:`translate(${a.relativeCoords.x}, ${a.relativeCoords.y})`,"class":"blocklyInsertionMarker"}),c;r(q.PATH,{d:(c=a.pathObject.svgPath.getAttribute("d"))!=null?c:"","class":"blocklyPath"},b);a.workspace.getCanvas().appendChild(b);return b}partiallyTighten(a,b){for(let c of a.inputList){if(c===b.getParentInput())continue;let d=c.connection;d&&d.tightenEfficiently()}a.nextConnection&&a.nextConnection!==
b&&a.nextConnection.tightenEfficiently()}};var cq=class extends Ip{constructor(){super();this.FIELD_TEXT_BASELINE_CENTER=!1;this.DARK_PATH_OFFSET=1;this.MAX_BOTTOM_WIDTH=30;this.STATEMENT_BOTTOM_SPACER=-this.NOTCH_HEIGHT/2}getCSS_(a){return super.getCSS_(a).concat([`${a} .blocklyInsertionMarker>.blocklyPathLight,`,`${a} .blocklyInsertionMarker>.blocklyPathDark {`,`fill-opacity: ${this.INSERTION_MARKER_OPACITY};`,"stroke: none;","}"])}};var dq=class{constructor(a){this.inlineSteps_=this.steps_="";this.info_=a;this.RTL_=this.info_.RTL;a=a.getRenderer();this.constants_=a.getConstants();this.highlightConstants_=a.getHighlightConstants();this.highlightOffset=this.highlightConstants_.OFFSET;this.outsideCornerPaths_=this.highlightConstants_.OUTSIDE_CORNER;this.insideCornerPaths_=this.highlightConstants_.INSIDE_CORNER;this.puzzleTabPaths_=this.highlightConstants_.PUZZLE_TAB;this.notchPaths_=this.highlightConstants_.NOTCH;this.startPaths_=
this.highlightConstants_.START_HAT;this.jaggedTeethPaths_=this.highlightConstants_.JAGGED_TEETH}getPath(){return this.steps_+"\n"+this.inlineSteps_}drawTopCorner(a){this.steps_+=Dh(a.xPos,this.info_.startY);for(let b=0,c;c=a.elements[b];b++)Q.isLeftSquareCorner(c)?this.steps_+=this.highlightConstants_.START_POINT:Q.isLeftRoundedCorner(c)?this.steps_+=this.outsideCornerPaths_.topLeft(this.RTL_):Q.isPreviousConnection(c)?this.steps_+=this.notchPaths_.pathLeft:Q.isHat(c)?this.steps_+=this.startPaths_.path(this.RTL_):
Q.isSpacer(c)&&c.width!==0&&(this.steps_+=I("H",c.xPos+c.width-this.highlightOffset));this.steps_+=I("H",a.xPos+a.width-this.highlightOffset)}drawJaggedEdge_(a){this.info_.RTL&&(this.steps_+=this.jaggedTeethPaths_.pathLeft+I("v",a.height-this.jaggedTeethPaths_.height-this.highlightOffset))}drawValueInput(a){var b=a.getLastInput();if(this.RTL_){let c=a.height-b.connectionHeight;this.steps_+=Ch(b.xPos+b.width-this.highlightOffset,a.yPos)+this.puzzleTabPaths_.pathDown(this.RTL_)+I("v",c)}else this.steps_+=
Ch(b.xPos+b.width,a.yPos)+this.puzzleTabPaths_.pathDown(this.RTL_)}drawStatementInput(a){var b=a.getLastInput();if(b)if(this.RTL_){let c=a.height-2*this.insideCornerPaths_.height;this.steps_+=Ch(b.xPos,a.yPos)+this.insideCornerPaths_.pathTop(this.RTL_)+I("v",c)+this.insideCornerPaths_.pathBottom(this.RTL_)+Eh(a.width-b.xPos-this.insideCornerPaths_.width,0)}else this.steps_+=Ch(b.xPos,a.yPos+a.height)+this.insideCornerPaths_.pathBottom(this.RTL_)+Eh(a.width-b.xPos-this.insideCornerPaths_.width,0)}drawRightSideRow(a){var b=
a.xPos+a.width-this.highlightOffset;a instanceof Dp&&a.followsStatement&&(this.steps_+=I("H",b));this.RTL_&&(this.steps_+=I("H",b),a.height>this.highlightOffset&&(this.steps_+=I("V",a.yPos+a.height-this.highlightOffset)))}drawBottomRow(a){if(this.RTL_)this.steps_+=I("V",a.baseline-this.highlightOffset);else{let b=this.info_.bottomRow.elements[0];Q.isLeftSquareCorner(b)?this.steps_+=Ch(a.xPos+this.highlightOffset,a.baseline-this.highlightOffset):Q.isLeftRoundedCorner(b)&&(this.steps_+=Ch(a.xPos,a.baseline),
this.steps_+=this.outsideCornerPaths_.bottomLeft())}}drawLeft(){var a=this.info_.outputConnection;a&&(a=a.connectionOffsetY+a.height,this.RTL_?this.steps_+=Ch(this.info_.startX,a):(this.steps_+=Ch(this.info_.startX+this.highlightOffset,this.info_.bottomRow.baseline-this.highlightOffset),this.steps_+=I("V",a)),this.steps_+=this.puzzleTabPaths_.pathUp(this.RTL_));this.RTL_||(a=this.info_.topRow,Q.isLeftRoundedCorner(a.elements[0])?this.steps_+=I("V",this.outsideCornerPaths_.height):this.steps_+=I("V",
a.capline+this.highlightOffset))}drawInlineInput(a){var b=this.highlightOffset,c=a.xPos+a.connectionWidth,d=a.centerline-a.height/2,e=a.width-a.connectionWidth,f=d+b;this.RTL_?(d=a.connectionOffsetY-b,a=a.height-(a.connectionOffsetY+a.connectionHeight)+b,this.inlineSteps_+=Ch(c-b,f)+I("v",d)+this.puzzleTabPaths_.pathDown(this.RTL_)+I("v",a)+I("h",e)):this.inlineSteps_+=Ch(a.xPos+a.width+b,f)+I("v",a.height)+I("h",-e)+Ch(c,d+a.connectionOffsetY)+this.puzzleTabPaths_.pathDown(this.RTL_)}};var eq=class extends Jp{constructor(a,b){super(a,b);this.highlighter_=new dq(b)}draw(){this.drawOutline_();this.drawInternals_();this.updateConnectionHighlights();var a=this.block_.pathObject;a.setPath(this.outlinePath_+"\n"+this.inlinePath_);a.setHighlightPath(this.highlighter_.getPath());this.info_.RTL&&a.flipRTL();this.recordSizeOnBlock_()}drawTop_(){this.highlighter_.drawTopCorner(this.info_.topRow);this.highlighter_.drawRightSideRow(this.info_.topRow);super.drawTop_()}drawJaggedEdge_(a){this.highlighter_.drawJaggedEdge_(a);
super.drawJaggedEdge_(a)}drawValueInput_(a){this.highlighter_.drawValueInput(a);super.drawValueInput_(a)}drawStatementInput_(a){this.highlighter_.drawStatementInput(a);super.drawStatementInput_(a)}drawRightSideRow_(a){this.highlighter_.drawRightSideRow(a);this.outlinePath_+=I("H",a.xPos+a.width)+I("V",a.yPos+a.height)}drawBottom_(){this.highlighter_.drawBottomRow(this.info_.bottomRow);super.drawBottom_()}drawLeft_(){this.highlighter_.drawLeft();super.drawLeft_()}drawInlineInput_(a){this.highlighter_.drawInlineInput(a);
super.drawInlineInput_(a)}positionInlineInputConnection_(a){var b=a.centerline-a.height/2;if(a.connectionModel){let c=a.xPos+a.connectionWidth+this.constants_.DARK_PATH_OFFSET;this.info_.RTL&&(c*=-1);a.connectionModel.setOffsetInBlock(c,b+a.connectionOffsetY+this.constants_.DARK_PATH_OFFSET)}}positionStatementInputConnection_(a){var b=a.getLastInput();if(b==null?0:b.connectionModel){let c=a.xPos+a.statementEdge+b.notchOffset;c=this.info_.RTL?c*-1:c+this.constants_.DARK_PATH_OFFSET;b.connectionModel.setOffsetInBlock(c,
a.yPos+this.constants_.DARK_PATH_OFFSET)}}positionExternalValueConnection_(a){var b=a.getLastInput();if(b&&b.connectionModel){let c=a.xPos+a.width+this.constants_.DARK_PATH_OFFSET;this.info_.RTL&&(c*=-1);b.connectionModel.setOffsetInBlock(c,a.yPos)}}positionNextConnection_(){var a=this.info_.bottomRow;if(a.connection){let b=a.connection,c=b.xPos;b.connectionModel.setOffsetInBlock((this.info_.RTL?-c:c)+this.constants_.DARK_PATH_OFFSET/2,a.baseline+this.constants_.DARK_PATH_OFFSET)}}};var fq=class{constructor(a){this.OFFSET=.5;this.constantProvider=a;this.START_POINT=Dh(this.OFFSET,this.OFFSET)}init(){this.INSIDE_CORNER=this.makeInsideCorner();this.OUTSIDE_CORNER=this.makeOutsideCorner();this.PUZZLE_TAB=this.makePuzzleTab();this.NOTCH=this.makeNotch();this.JAGGED_TEETH=this.makeJaggedTeeth();this.START_HAT=this.makeStartHat()}makeInsideCorner(){var a=this.constantProvider.CORNER_RADIUS,b=this.OFFSET,c=(1-Math.SQRT1_2)*(a+b)-b,d=Dh(c,c)+Gh("a","0 0,0",a,H(-c-b,a-c)),e=Gh("a","0 0,0",
a+b,H(a+b,a+b)),f=Dh(c,-c)+Gh("a","0 0,0",a+b,H(a-c,c+b));return{width:a+b,height:a,pathTop(g){return g?d:""},pathBottom(g){return g?e:f}}}makeOutsideCorner(){var a=this.constantProvider.CORNER_RADIUS,b=this.OFFSET,c=(1-Math.SQRT1_2)*(a-b)+b,d=Dh(c,c)+Gh("a","0 0,1",a-b,H(a-c,-c+b)),e=Dh(b,a)+Gh("a","0 0,1",a-b,H(a,-a+b)),f=-c,g=Dh(c,f)+Gh("a","0 0,1",a-b,H(-c+b,-f-a));return{height:a,topLeft(h){return h?d:e},bottomLeft(){return g}}}makePuzzleTab(){var a=this.constantProvider.TAB_WIDTH,b=this.constantProvider.TAB_HEIGHT,
c=Dh(-2,-b+2.5+.9)+Eh(a*-.45,-2.1),d=I("v",2.5)+Dh(-a*.97,2.5)+Bh("q",[H(-a*.05,10),H(a*.3,9.5)])+Dh(a*.67,-1.9)+I("v",2.5),e=I("v",-1.5)+Dh(a*-.92,-.5)+Bh("q",[H(a*-.19,-5.5),H(0,-11)])+Dh(a*.92,1),f=Dh(-5,b-.7)+Eh(a*.46,-2.1);return{width:a,height:b,pathUp(g){return g?c:e},pathDown(g){return g?d:f}}}makeNotch(){return{pathLeft:I("h",this.OFFSET)+this.constantProvider.NOTCH.pathLeft}}makeJaggedTeeth(){return{pathLeft:Eh(5.1,2.6)+Dh(-10.2,6.8)+Eh(5.1,2.6),height:12,width:10.2}}makeStartHat(){var a=
this.constantProvider.START_HAT.height,b=Dh(25,-8.7)+Bh("c",[H(29.7,-6.2),H(57.2,-.5),H(75,8.7)]),c=Bh("c",[H(17.8,-9.2),H(45.3,-14.9),H(75,-8.7)])+Ch(100.5,a+.5);return{path(d){return d?b:c}}}};var gq=class extends wp{constructor(a,b){super(a,b);this.constants_=a;this.connectedBlock&&(this.width+=this.constants_.DARK_PATH_OFFSET,this.height+=this.constants_.DARK_PATH_OFFSET)}};var hq=class extends Fp{constructor(a,b){super(a,b);this.constants_=a;this.connectedBlock&&(this.height+=this.constants_.DARK_PATH_OFFSET)}};var iq=class extends Kp{constructor(a,b){super(a,b);this.renderer_=a}getRenderer(){return this.renderer_}populateBottomRow_(){super.populateBottomRow_();this.block_.inputList.length&&this.block_.inputList[this.block_.inputList.length-1]instanceof fo||(this.bottomRow.minHeight=this.constants_.MEDIUM_PADDING-this.constants_.DARK_PATH_OFFSET)}addInput_(a,b){if(this.isInline&&a instanceof $.go)b.elements.push(new gq(this.constants_,a)),b.hasInlineInput=!0;else if(a instanceof fo)b.elements.push(new hq(this.constants_,
a)),b.hasStatement=!0;else if(a instanceof $.go)b.elements.push(new rp(this.constants_,a)),b.hasExternalInput=!0;else if(a instanceof co||a instanceof eo)b.minHeight=Math.max(b.minHeight,this.constants_.DUMMY_INPUT_MIN_HEIGHT),b.hasDummyInput=!0;this.isInline||b.align!==null||(b.align=a.align)}addElemSpacing_(){var a=!1;for(let c=0,d;d=this.rows[c];c++)d.hasExternalInput&&(a=!0);for(let c=0,d;d=this.rows[c];c++){var b=d.elements;d.elements=[];d.startsWithElemSpacer()&&d.elements.push(new vp(this.constants_,
this.getInRowSpacing_(null,b[0])));if(b.length){for(let e=0;e<b.length-1;e++){d.elements.push(b[e]);let f=this.getInRowSpacing_(b[e],b[e+1]);d.elements.push(new vp(this.constants_,f))}d.elements.push(b[b.length-1]);d.endsWithElemSpacer()&&(b=this.getInRowSpacing_(b[b.length-1],null),a&&d.hasDummyInput&&(b+=this.constants_.TAB_WIDTH),d.elements.push(new vp(this.constants_,b)))}}}getInRowSpacing_(a,b){if(!a)return b&&Q.isField(b)&&b.isEditable?this.constants_.MEDIUM_PADDING:b&&Q.isInlineInput(b)?this.constants_.MEDIUM_LARGE_PADDING:
b&&Q.isStatementInput(b)?this.constants_.STATEMENT_INPUT_PADDING_LEFT:this.constants_.LARGE_PADDING;if(!Q.isInput(a)&&(!b||Q.isStatementInput(b)))return Q.isField(a)&&a.isEditable?a.width===0?this.constants_.NO_PADDING:this.constants_.MEDIUM_PADDING:Q.isIcon(a)?this.constants_.LARGE_PADDING*2+1:Q.isHat(a)?this.constants_.NO_PADDING:Q.isPreviousOrNextConnection(a)?this.constants_.LARGE_PADDING:Q.isLeftRoundedCorner(a)?this.constants_.MIN_BLOCK_WIDTH:Q.isJaggedEdge(a)?this.constants_.NO_PADDING:this.constants_.LARGE_PADDING;
if(Q.isInput(a)&&!b){if(Q.isExternalInput(a))return this.constants_.NO_PADDING;if(Q.isInlineInput(a))return this.constants_.LARGE_PADDING;if(Q.isStatementInput(a))return this.constants_.NO_PADDING}if(!Q.isInput(a)&&b&&Q.isInput(b)){if(Q.isField(a)&&a.isEditable){if(Q.isInlineInput(b)||Q.isExternalInput(b))return this.constants_.SMALL_PADDING}else{if(Q.isInlineInput(b)||Q.isExternalInput(b))return this.constants_.MEDIUM_LARGE_PADDING;if(Q.isStatementInput(b))return this.constants_.LARGE_PADDING}return this.constants_.LARGE_PADDING-
1}if(Q.isIcon(a)&&b&&!Q.isInput(b))return this.constants_.LARGE_PADDING;if(Q.isInlineInput(a)&&b&&Q.isField(b))return b.isEditable?this.constants_.MEDIUM_PADDING:this.constants_.LARGE_PADDING;if(Q.isLeftSquareCorner(a)&&b){if(Q.isHat(b))return this.constants_.NO_PADDING;if(Q.isPreviousConnection(b))return b.notchOffset;if(Q.isNextConnection(b))return b.notchOffset+(this.RTL?1:-1)*this.constants_.DARK_PATH_OFFSET/2}if(Q.isLeftRoundedCorner(a)&&b){if(Q.isPreviousConnection(b))return b.notchOffset-this.constants_.CORNER_RADIUS;
if(Q.isNextConnection(b))return b.notchOffset-this.constants_.CORNER_RADIUS+(this.RTL?1:-1)*this.constants_.DARK_PATH_OFFSET/2}return Q.isField(a)&&b&&Q.isField(b)&&a.isEditable===b.isEditable?a.width===0?this.constants_.NO_PADDING:this.constants_.LARGE_PADDING:b&&Q.isJaggedEdge(b)?this.constants_.LARGE_PADDING:this.constants_.MEDIUM_PADDING}getSpacerRowHeight_(a,b){return Q.isTopRow(a)&&Q.isBottomRow(b)?this.constants_.EMPTY_BLOCK_SPACER_HEIGHT:Q.isTopRow(a)||Q.isBottomRow(b)?this.constants_.NO_PADDING:
a.hasExternalInput&&b.hasExternalInput?this.constants_.LARGE_PADDING:!a.hasStatement&&b.hasStatement?this.constants_.BETWEEN_STATEMENT_PADDING_Y:a.hasStatement&&b.hasStatement||!a.hasStatement&&b.hasDummyInput||a.hasDummyInput?this.constants_.LARGE_PADDING:this.constants_.MEDIUM_PADDING}getElemCenterline_(a,b){if(Q.isSpacer(b))return a.yPos+b.height/2;if(Q.isBottomRow(a))return a=a.yPos+a.height-a.descenderHeight,Q.isNextConnection(b)?a+b.height/2:a-b.height/2;if(Q.isTopRow(a))return Q.isHat(b)?a.capline-
b.height/2:a.capline+b.height/2;var c=a.yPos;Q.isField(b)||Q.isIcon(b)?(c+=b.height/2,(a.hasInlineInput||a.hasStatement)&&b.height+this.constants_.TALL_INPUT_FIELD_OFFSET_Y<=a.height&&(c+=this.constants_.TALL_INPUT_FIELD_OFFSET_Y)):c=Q.isInlineInput(b)?c+b.height/2:c+a.height/2;return c}alignRowElements_(){if(this.isInline){var a=0,b=new WeakMap,c=null;for(let d=this.rows.length-1,e;e=this.rows[d];d--)b.set(e,a),Q.isInputRow(e)&&(e.hasStatement&&this.alignStatementRow_(e),c&&c.hasStatement&&e.width<
c.width?b.set(e,c.width):a=e.hasStatement?e.width:Math.max(a,e.width),c=e);a=0;for(let d=0,e;e=this.rows[d];d++)e.hasStatement?a=this.getDesiredRowWidth_(e):Q.isSpacer(e)?e.width=Math.max(a,b.get(e)):(c=e.width,a=Math.max(a,b.get(e))-c,a>0&&this.addAlignmentPadding_(e,a),a=e.width)}else super.alignRowElements_()}getDesiredRowWidth_(a){return this.isInline&&a.hasStatement?this.statementEdge+this.constants_.MAX_BOTTOM_WIDTH+this.startX:super.getDesiredRowWidth_(a)}finalize_(){var a=0,b=0;for(let d=
0,e;e=this.rows[d];d++){e.yPos=b;e.xPos=this.startX;b+=e.height;a=Math.max(a,e.widthWithConnectedBlocks);var c=b-this.topRow.ascenderHeight;e===this.bottomRow&&c<this.constants_.MIN_BLOCK_HEIGHT&&(c=this.constants_.MIN_BLOCK_HEIGHT-c,this.bottomRow.height+=c,b+=c);this.recordElemPositions_(e)}this.outputConnection&&this.block_.nextConnection&&this.block_.nextConnection.isConnected()&&(c=this.block_.nextConnection.targetBlock())&&(a=Math.max(a,c.getHeightWidth().width-this.constants_.DARK_PATH_OFFSET));
this.bottomRow.baseline=b-this.bottomRow.descenderHeight;this.widthWithChildren=a+this.startX+this.constants_.DARK_PATH_OFFSET;this.width+=this.constants_.DARK_PATH_OFFSET;this.height=b+this.constants_.DARK_PATH_OFFSET;this.startY=this.topRow.capline}};var jq=class extends Lp{constructor(a,b,c){super(a,b,c);this.constants=c;this.colourDark="#000000";this.svgPathDark=r(q.PATH,{"class":"blocklyPathDark",transform:"translate(1,1)"});this.svgRoot.insertBefore(this.svgPathDark,this.svgPath);this.svgPathLight=r(q.PATH,{"class":"blocklyPathLight"},this.svgRoot)}setPath(a){this.svgPath.setAttribute("d",a);this.svgPathDark.setAttribute("d",a)}setHighlightPath(a){this.svgPathLight.setAttribute("d",a)}flipRTL(){this.svgPath.setAttribute("transform","scale(-1 1)");
this.svgPathLight.setAttribute("transform","scale(-1 1)");this.svgPathDark.setAttribute("transform","translate(1,1) scale(-1 1)")}applyColour(a){this.svgPathLight.style.display="";this.svgPathDark.style.display="";this.svgPathLight.setAttribute("stroke",this.style.colourTertiary);this.svgPathDark.setAttribute("fill",this.colourDark);super.applyColour(a);this.svgPath.setAttribute("stroke","none")}setStyle(a){this.style=a;this.colourDark=bg("#000",this.style.colourPrimary,.2)||this.colourDark}updateHighlighted(a){super.updateHighlighted(a);
this.svgPathLight.style.display=a?"none":"inline"}updateShadow_(a){super.updateShadow_(a);a&&(this.svgPathLight.style.display="none",this.svgPathDark.setAttribute("fill",this.style.colourSecondary))}updateDisabled_(a){super.updateDisabled_(a);a&&this.svgPath.setAttribute("stroke","none")}};var kq=class extends Mp{constructor(a){super(a);this.highlightConstants=null}init(a,b){super.init(a,b);this.highlightConstants=this.makeHighlightConstants_();this.highlightConstants.init()}refreshDom(a,b,c){super.refreshDom(a,b,c);this.getHighlightConstants().init()}makeConstants_(){return new cq}makeRenderInfo_(a){return new iq(this,a)}makeDrawer_(a,b){return new eq(a,b)}makePathObject(a,b){return new jq(a,b,this.getConstants())}makeHighlightConstants_(){return new fq(this.getConstants())}getHighlightConstants(){if(!this.highlightConstants)throw Error("Cannot access the highlight constants because init has not been called");
return this.highlightConstants}};Mj("geras",kq);var lq=class extends Kp{constructor(a,b){super(a,b)}getRenderer(){return this.renderer_}addElemSpacing_(){var a=!1;for(var b=0;b<this.rows.length;b++)if(this.rows[b].hasExternalInput){a=!0;break}for(b=0;b<this.rows.length;b++){let d=this.rows[b];var c=d.elements;d.elements=[];d.startsWithElemSpacer()&&d.elements.push(new vp(this.constants_,this.getInRowSpacing_(null,c[0])));if(c.length){for(let e=0;e<c.length-1;e++){d.elements.push(c[e]);let f=this.getInRowSpacing_(c[e],c[e+1]);d.elements.push(new vp(this.constants_,
f))}d.elements.push(c[c.length-1]);d.endsWithElemSpacer()&&(c=this.getInRowSpacing_(c[c.length-1],null),a&&d.hasDummyInput&&(c+=this.constants_.TAB_WIDTH),d.elements.push(new vp(this.constants_,c)))}}}getInRowSpacing_(a,b){if(!a)return b&&Q.isField(b)&&b.isEditable?this.constants_.MEDIUM_PADDING:b&&Q.isInlineInput(b)?this.constants_.MEDIUM_LARGE_PADDING:b&&Q.isStatementInput(b)?this.constants_.STATEMENT_INPUT_PADDING_LEFT:this.constants_.LARGE_PADDING;if(!Q.isInput(a)&&!b)return Q.isField(a)&&a.isEditable?
a.width===0?this.constants_.NO_PADDING:this.constants_.MEDIUM_PADDING:Q.isIcon(a)?this.constants_.LARGE_PADDING*2+1:Q.isHat(a)?this.constants_.NO_PADDING:Q.isPreviousOrNextConnection(a)?this.constants_.LARGE_PADDING:Q.isLeftRoundedCorner(a)?this.constants_.MIN_BLOCK_WIDTH:Q.isJaggedEdge(a)?this.constants_.NO_PADDING:this.constants_.LARGE_PADDING;if(Q.isInput(a)&&!b){if(Q.isExternalInput(a))return this.constants_.NO_PADDING;if(Q.isInlineInput(a))return this.constants_.LARGE_PADDING;if(Q.isStatementInput(a))return this.constants_.NO_PADDING}if(!Q.isInput(a)&&
b&&Q.isInput(b)){if(Q.isField(a)&&a.isEditable){if(Q.isInlineInput(b)||Q.isExternalInput(b))return this.constants_.SMALL_PADDING}else{if(Q.isInlineInput(b)||Q.isExternalInput(b))return this.constants_.MEDIUM_LARGE_PADDING;if(Q.isStatementInput(b))return this.constants_.LARGE_PADDING}return this.constants_.LARGE_PADDING-1}if(Q.isIcon(a)&&b&&!Q.isInput(b))return this.constants_.LARGE_PADDING;if(Q.isInlineInput(a)&&b&&Q.isField(b))return b.isEditable?this.constants_.MEDIUM_PADDING:this.constants_.LARGE_PADDING;
if(Q.isLeftSquareCorner(a)&&b){if(Q.isHat(b))return this.constants_.NO_PADDING;if(Q.isPreviousConnection(b)||Q.isNextConnection(b))return b.notchOffset}return Q.isLeftRoundedCorner(a)&&b?b.notchOffset-this.constants_.CORNER_RADIUS:Q.isField(a)&&b&&Q.isField(b)&&a.isEditable===b.isEditable?a.width===0?this.constants_.NO_PADDING:this.constants_.LARGE_PADDING:b&&Q.isJaggedEdge(b)?this.constants_.LARGE_PADDING:this.constants_.MEDIUM_PADDING}getSpacerRowHeight_(a,b){return Q.isTopRow(a)&&Q.isBottomRow(b)?
this.constants_.EMPTY_BLOCK_SPACER_HEIGHT:Q.isTopRow(a)||Q.isBottomRow(b)?this.constants_.NO_PADDING:a.hasExternalInput&&b.hasExternalInput?this.constants_.LARGE_PADDING:!a.hasStatement&&b.hasStatement?this.constants_.BETWEEN_STATEMENT_PADDING_Y:a.hasStatement&&b.hasStatement||a.hasDummyInput||b.hasDummyInput?this.constants_.LARGE_PADDING:this.constants_.MEDIUM_PADDING}getElemCenterline_(a,b){if(Q.isSpacer(b))return a.yPos+b.height/2;if(Q.isBottomRow(a))return a=a.yPos+a.height-a.descenderHeight,
Q.isNextConnection(b)?a+b.height/2:a-b.height/2;if(Q.isTopRow(a))return Q.isHat(b)?a.capline-b.height/2:a.capline+b.height/2;var c=a.yPos;return c=Q.isField(b)&&a.hasStatement?c+(this.constants_.TALL_INPUT_FIELD_OFFSET_Y+b.height/2):c+a.height/2}finalize_(){var a=0,b=0;for(var c=0;c<this.rows.length;c++){let e=this.rows[c];e.yPos=b;e.xPos=this.startX;b+=e.height;a=Math.max(a,e.widthWithConnectedBlocks);var d=b-this.topRow.ascenderHeight;e===this.bottomRow&&d<this.constants_.MIN_BLOCK_HEIGHT&&(d=this.constants_.MIN_BLOCK_HEIGHT-
d,this.bottomRow.height+=d,b+=d);this.recordElemPositions_(e)}this.outputConnection&&this.block_.nextConnection&&this.block_.nextConnection.isConnected()&&(c=this.block_.nextConnection.targetBlock())&&(a=Math.max(a,c.getHeightWidth().width));this.bottomRow.baseline=b-this.bottomRow.descenderHeight;this.widthWithChildren=a+this.startX;this.height=b;this.startY=this.topRow.capline}};var mq=class extends Mp{constructor(a){super(a)}makeRenderInfo_(a){return new lq(this,a)}};Mj("thrasos",mq);var nq=class extends Ip{constructor(a){super();this.GRID_UNIT=4;this.CURSOR_COLOUR="#ffa200";this.CURSOR_RADIUS=5;this.JAGGED_TEETH_WIDTH=this.JAGGED_TEETH_HEIGHT=0;this.START_HAT_HEIGHT=22;this.START_HAT_WIDTH=96;this.SHAPES={HEXAGONAL:1,ROUND:2,SQUARE:3,PUZZLE:4,NOTCH:5};this.SHAPE_IN_SHAPE_PADDING={1:{0:5*this.GRID_UNIT,1:2*this.GRID_UNIT,2:5*this.GRID_UNIT,3:5*this.GRID_UNIT},2:{0:3*this.GRID_UNIT,1:3*this.GRID_UNIT,2:1*this.GRID_UNIT,3:2*this.GRID_UNIT},3:{0:2*this.GRID_UNIT,1:2*this.GRID_UNIT,
2:2*this.GRID_UNIT,3:2*this.GRID_UNIT}};this.FULL_BLOCK_FIELDS=!0;this.FIELD_TEXT_FONTWEIGHT="bold";this.FIELD_TEXT_FONTFAMILY='"Helvetica Neue", "Segoe UI", Helvetica, sans-serif';this.FIELD_COLOUR_FULL_BLOCK=this.FIELD_TEXTINPUT_BOX_SHADOW=this.FIELD_DROPDOWN_SVG_ARROW=this.FIELD_DROPDOWN_COLOURED_DIV=this.FIELD_DROPDOWN_NO_BORDER_RECT_SHADOW=!0;this.SELECTED_GLOW_COLOUR="#fff200";this.SELECTED_GLOW_SIZE=.5;this.selectedGlowFilterId="";this.SQUARED=this.ROUNDED=this.HEXAGONAL=this.selectedGlowFilter=
null;a&&(this.GRID_UNIT=a);this.SMALL_PADDING=this.GRID_UNIT;this.MEDIUM_PADDING=2*this.GRID_UNIT;this.MEDIUM_LARGE_PADDING=3*this.GRID_UNIT;this.LARGE_PADDING=4*this.GRID_UNIT;this.CORNER_RADIUS=1*this.GRID_UNIT;this.NOTCH_WIDTH=9*this.GRID_UNIT;this.NOTCH_HEIGHT=2*this.GRID_UNIT;this.STATEMENT_INPUT_NOTCH_OFFSET=this.NOTCH_OFFSET_LEFT=3*this.GRID_UNIT;this.MIN_BLOCK_WIDTH=2*this.GRID_UNIT;this.MIN_BLOCK_HEIGHT=12*this.GRID_UNIT;this.EMPTY_STATEMENT_INPUT_HEIGHT=6*this.GRID_UNIT;this.TOP_ROW_MIN_HEIGHT=
this.CORNER_RADIUS;this.TOP_ROW_PRECEDES_STATEMENT_MIN_HEIGHT=this.LARGE_PADDING;this.BOTTOM_ROW_MIN_HEIGHT=this.CORNER_RADIUS;this.BOTTOM_ROW_AFTER_STATEMENT_MIN_HEIGHT=6*this.GRID_UNIT;this.STATEMENT_BOTTOM_SPACER=-this.NOTCH_HEIGHT;this.STATEMENT_INPUT_SPACER_MIN_WIDTH=40*this.GRID_UNIT;this.STATEMENT_INPUT_PADDING_LEFT=4*this.GRID_UNIT;this.EMPTY_INLINE_INPUT_PADDING=4*this.GRID_UNIT;this.EMPTY_INLINE_INPUT_HEIGHT=8*this.GRID_UNIT;this.DUMMY_INPUT_MIN_HEIGHT=8*this.GRID_UNIT;this.DUMMY_INPUT_SHADOW_MIN_HEIGHT=
6*this.GRID_UNIT;this.CURSOR_WS_WIDTH=20*this.GRID_UNIT;this.FIELD_TEXT_FONTSIZE=3*this.GRID_UNIT;this.FIELD_BORDER_RECT_RADIUS=this.CORNER_RADIUS;this.FIELD_BORDER_RECT_X_PADDING=2*this.GRID_UNIT;this.FIELD_BORDER_RECT_Y_PADDING=1.625*this.GRID_UNIT;this.FIELD_BORDER_RECT_HEIGHT=8*this.GRID_UNIT;this.FIELD_DROPDOWN_BORDER_RECT_HEIGHT=8*this.GRID_UNIT;this.FIELD_DROPDOWN_SVG_ARROW_PADDING=this.FIELD_BORDER_RECT_X_PADDING;this.FIELD_COLOUR_DEFAULT_WIDTH=6*this.GRID_UNIT;this.FIELD_COLOUR_DEFAULT_HEIGHT=
8*this.GRID_UNIT;this.FIELD_CHECKBOX_X_OFFSET=1*this.GRID_UNIT;this.MAX_DYNAMIC_CONNECTION_SHAPE_WIDTH=12*this.GRID_UNIT}setFontConstants_(a){super.setFontConstants_(a);this.FIELD_DROPDOWN_BORDER_RECT_HEIGHT=this.FIELD_BORDER_RECT_HEIGHT=this.FIELD_TEXT_HEIGHT+this.FIELD_BORDER_RECT_Y_PADDING*2}init(){super.init();this.HEXAGONAL=this.makeHexagonal();this.ROUNDED=this.makeRounded();this.SQUARED=this.makeSquared();this.STATEMENT_INPUT_NOTCH_OFFSET=this.NOTCH_OFFSET_LEFT+this.INSIDE_CORNERS.rightWidth}setDynamicProperties_(a){super.setDynamicProperties_(a);
this.SELECTED_GLOW_COLOUR=a.getComponentStyle("selectedGlowColour")||this.SELECTED_GLOW_COLOUR;this.SELECTED_GLOW_SIZE=(a=Number(a.getComponentStyle("selectedGlowSize")))&&!isNaN(a)?a:this.SELECTED_GLOW_SIZE}dispose(){super.dispose();this.selectedGlowFilter&&Oa(this.selectedGlowFilter)}makeStartHat(){var a=this.START_HAT_HEIGHT,b=this.START_HAT_WIDTH,c=Bh("c",[H(25,-a),H(71,-a),H(b,0)]);return{height:a*.75,width:b,path:c}}makeHexagonal(){function a(c,d,e){var f=c/2;f=f>b?b:f;e=e?-1:1;c=(d?-1:1)*c/
2;return Eh(-e*f,c)+Eh(e*f,c)}var b=this.MAX_DYNAMIC_CONNECTION_SHAPE_WIDTH;return{type:this.SHAPES.HEXAGONAL,isDynamic:!0,width(c){c/=2;return c>b?b:c},height(c){return c},connectionOffsetY(c){return c/2},connectionOffsetX(c){return-c},pathDown(c){return a(c,!1,!1)},pathUp(c){return a(c,!0,!1)},pathRightDown(c){return a(c,!1,!0)},pathRightUp(c){return a(c,!1,!0)}}}makeRounded(){function a(d,e,f){var g=d>c?d-c:0;d=(d>c?c:d)/2;var h=f===e?"0":"1";return Gh("a","0 0,"+h,d,H((f?1:-1)*d,(e?-1:1)*d))+
I("v",(e?-1:1)*g)+Gh("a","0 0,"+h,d,H((f?-1:1)*d,(e?-1:1)*d))}var b=this.MAX_DYNAMIC_CONNECTION_SHAPE_WIDTH,c=b*2;return{type:this.SHAPES.ROUND,isDynamic:!0,width(d){d/=2;return d>b?b:d},height(d){return d},connectionOffsetY(d){return d/2},connectionOffsetX(d){return-d},pathDown(d){return a(d,!1,!1)},pathUp(d){return a(d,!0,!1)},pathRightDown(d){return a(d,!1,!0)},pathRightUp(d){return a(d,!1,!0)}}}makeSquared(){function a(c,d,e){c-=b*2;var f=e===d?"0":"1";return Gh("a","0 0,"+f,b,H((e?1:-1)*b,(d?
-1:1)*b))+I("v",(d?-1:1)*c)+Gh("a","0 0,"+f,b,H((e?-1:1)*b,(d?-1:1)*b))}var b=this.CORNER_RADIUS;return{type:this.SHAPES.SQUARE,isDynamic:!0,width(){return b},height(c){return c},connectionOffsetY(c){return c/2},connectionOffsetX(c){return-c},pathDown(c){return a(c,!1,!1)},pathUp(c){return a(c,!0,!1)},pathRightDown(c){return a(c,!1,!0)},pathRightUp(c){return a(c,!1,!0)}}}shapeFor(a){var b=a.getCheck();!b&&a.targetConnection&&(b=a.targetConnection.getCheck());switch(a.type){case G.INPUT_VALUE:case G.OUTPUT_VALUE:a=
a.getSourceBlock().getOutputShape();if(a!==null)switch(a){case this.SHAPES.HEXAGONAL:return this.HEXAGONAL;case this.SHAPES.ROUND:return this.ROUNDED;case this.SHAPES.SQUARE:return this.SQUARED}if(b&&b.includes("Boolean"))return this.HEXAGONAL;if(b&&b.includes("Number"))return this.ROUNDED;b&&b.includes("String");return this.ROUNDED;case G.PREVIOUS_STATEMENT:case G.NEXT_STATEMENT:return this.NOTCH;default:throw Error("Unknown type");}}makeNotch(){function a(z){return Bh("c",[H(z*e/2,0),H(z*e*3/4,
g/2),H(z*e,g)])+Fh([H(z*e,f)])+Bh("c",[H(z*e/4,g/2),H(z*e/2,g),H(z*e,g)])+I("h",z*d)+Bh("c",[H(z*e/2,0),H(z*e*3/4,-(g/2)),H(z*e,-g)])+Fh([H(z*e,-f)])+Bh("c",[H(z*e/4,-(g/2)),H(z*e/2,-g),H(z*e,-g)])}var b=this.NOTCH_WIDTH,c=this.NOTCH_HEIGHT,d=b/3,e=d/3,f=c/2,g=f/2,h=a(1),m=a(-1);return{type:this.SHAPES.NOTCH,width:b,height:c,pathLeft:h,pathRight:m}}makeInsideCorners(){var a=this.CORNER_RADIUS,b=Gh("a","0 0,0",a,H(-a,a)),c=Gh("a","0 0,1",a,H(-a,a)),d=Gh("a","0 0,0",a,H(a,a)),e=Gh("a","0 0,1",a,H(a,
a));return{width:a,height:a,pathTop:b,pathBottom:d,rightWidth:a,rightHeight:a,pathTopRight:c,pathBottomRight:e}}generateSecondaryColour_(a){return bg("#000",a,.15)||a}generateTertiaryColour_(a){return bg("#000",a,.25)||a}createDom(a,b,c){super.createDom(a,b,c);a=r(q.DEFS,{},a);a=r(q.FILTER,{id:"blocklySelectedGlowFilter"+this.randomIdentifier,height:"160%",width:"180%",y:"-30%",x:"-40%"},a);r(q.FEGAUSSIANBLUR,{"in":"SourceGraphic",stdDeviation:this.SELECTED_GLOW_SIZE},a);b=r(q.FECOMPONENTTRANSFER,
{result:"outBlur"},a);r(q.FEFUNCA,{type:"table",tableValues:"0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1"},b);r(q.FEFLOOD,{"flood-color":this.SELECTED_GLOW_COLOUR,"flood-opacity":1,result:"outColor"},a);r(q.FECOMPOSITE,{"in":"outColor",in2:"outBlur",operator:"in",result:"outGlow"},a);this.selectedGlowFilterId=a.id;this.selectedGlowFilter=a;c&&c.style.setProperty("--blocklySelectedGlowFilter",`url(#${this.selectedGlowFilterId})`)}getCSS_(a){return[`${a} .blocklyText,`,`${a} .blocklyFlyoutLabelText {`,`font: ${this.FIELD_TEXT_FONTWEIGHT} ${this.FIELD_TEXT_FONTSIZE}pt ${this.FIELD_TEXT_FONTFAMILY};`,
"}",`${a} .blocklyTextInputBubble textarea {`,"font-weight: normal;","}",`${a} .blocklyText {`,"fill: #fff;","}",`${a} .blocklyNonEditableField>rect:not(.blocklyDropdownRect),`,`${a} .blocklyEditableField>rect:not(.blocklyDropdownRect) {`,`fill: ${this.FIELD_BORDER_RECT_COLOUR};`,"}",`${a} .blocklyNonEditableField>text,`,`${a} .blocklyEditableField>text,`,`${a} .blocklyNonEditableField>g>text,`,`${a} .blocklyEditableField>g>text {`,"fill: #575E75;","}",`${a} .blocklyFlyoutLabelText {`,"fill: #575E75;",
"}",`${a} .blocklyText.blocklyBubbleText {`,"fill: #575E75;","}",`${a} .blocklyDraggable:not(.blocklyDisabled)`," .blocklyEditableField:not(.blocklyEditing):hover>rect,",`${a} .blocklyDraggable:not(.blocklyDisabled)`," .blocklyEditableField:not(.blocklyEditing):hover>.blocklyPath {","stroke: #fff;","stroke-width: 2;","}",`${a} .blocklyHtmlInput {`,`font-family: ${this.FIELD_TEXT_FONTFAMILY};`,`font-weight: ${this.FIELD_TEXT_FONTWEIGHT};`,"color: #575E75;","}",`${a} .blocklyDropdownText {`,"fill: #fff !important;",
"}",`${a}.blocklyWidgetDiv .blocklyMenuItem,`,`${a}.blocklyDropDownDiv .blocklyMenuItem {`,`font-family: ${this.FIELD_TEXT_FONTFAMILY};`,"}",`${a}.blocklyDropDownDiv .blocklyMenuItemContent {`,"color: #fff;","}",`${a} .blocklyHighlightedConnectionPathVisible {`,`stroke: ${this.SELECTED_GLOW_COLOUR};`,"}",`${a} .blocklyDisabledPattern > .blocklyOutlinePath {`,"fill: var(--blocklyDisabledPattern)","}",`${a} .blocklyInsertionMarker>.blocklyPath {`,`fill-opacity: ${this.INSERTION_MARKER_OPACITY};`,"stroke: none;",
"}",`${a} .blocklySelected>.blocklyPath.blocklyPathSelected {`,"fill: none;","filter: var(--blocklySelectedGlowFilter);","}"]}};var oq=class extends Jp{constructor(a,b){super(a,b)}draw(){var a=this.block_.pathObject;a.beginDrawing();this.drawOutline_();this.drawInternals_();this.updateConnectionHighlights();a.setPath(this.outlinePath_+"\n"+this.inlinePath_);this.info_.RTL&&a.flipRTL();this.recordSizeOnBlock_();this.info_.outputConnection&&(a.outputShapeType=this.info_.outputConnection.shape.type);a.endDrawing()}drawOutline_(){this.info_.outputConnection&&this.info_.outputConnection.isDynamicShape&&!this.info_.hasStatementInput&&
!this.info_.bottomRow.hasNextConnection?(this.drawFlatTop_(),this.drawRightDynamicConnection_(),this.drawFlatBottom_(),this.drawLeftDynamicConnection_()):super.drawOutline_()}drawLeft_(){this.info_.outputConnection&&this.info_.outputConnection.isDynamicShape?this.drawLeftDynamicConnection_():super.drawLeft_()}drawRightSideRow_(a){if(!(a.height<=0)){if(Q.isSpacer(a)){let d=a.precedesStatement;var b=a.followsStatement;if(d||b){let e=this.constants_.INSIDE_CORNERS;var c=e.rightHeight;c=a.height-(d?c:
0);b=b?e.pathBottomRight:"";a=c>0?I("V",a.yPos+c):"";this.outlinePath_+=b+a+(d?e.pathTopRight:"");return}}this.outlinePath_+=I("V",a.yPos+a.height)}}drawRightDynamicConnection_(){if(!this.info_.outputConnection)throw Error("Cannot draw the output connection of a block that doesn't have one");this.outlinePath_+=this.info_.outputConnection.shape.pathRightDown(this.info_.outputConnection.height)}drawLeftDynamicConnection_(){if(!this.info_.outputConnection)throw Error("Cannot draw the output connection of a block that doesn't have one");
this.positionOutputConnection_();this.outlinePath_+=this.info_.outputConnection.shape.pathUp(this.info_.outputConnection.height);this.outlinePath_+="z"}drawFlatTop_(){var a=this.info_.topRow;this.positionPreviousConnection_();this.outlinePath_+=Dh(a.xPos,this.info_.startY);this.outlinePath_+=I("h",a.width)}drawFlatBottom_(){var a=this.info_.bottomRow;this.positionNextConnection_();this.outlinePath_+=I("V",a.baseline);this.outlinePath_+=I("h",-a.width)}drawInlineInput_(a){this.positionInlineInputConnection_(a);
var b=a.input.name;a.connectedBlock||this.info_.isInsertionMarker||(a=Ch(a.xPos+a.connectionWidth,a.centerline-a.height/2)+this.getInlineInputPath(a),this.block_.pathObject.setOutlinePath(b,a))}getInlineInputPath(a){var b=a.width-a.connectionWidth*2,c=a.height;return I("h",b)+a.shape.pathRightDown(c)+I("h",-b)+a.shape.pathUp(c)+"z"}drawStatementInput_(a){var b=a.getLastInput(),c=b.xPos+b.notchOffset+b.shape.width,d=this.constants_.INSIDE_CORNERS,e=b.shape.pathRight+I("h",-(b.notchOffset-d.width))+
d.pathTop,f=a.height-2*d.height;b=d.pathBottom+I("h",b.notchOffset-d.width)+(b.connectedBottomNextConnection?"":b.shape.pathLeft);this.outlinePath_+=I("H",c)+e+I("v",f)+b+I("H",a.xPos+a.width);this.positionStatementInputConnection_(a)}drawConnectionHighlightPath(a){var b=a.connectionModel;if(b.type===G.NEXT_STATEMENT||b.type===G.PREVIOUS_STATEMENT||b.type===G.OUTPUT_VALUE&&!a.isDynamicShape)return super.drawConnectionHighlightPath(a);a=b.type===G.INPUT_VALUE?Ch(a.connectionWidth,-a.height/2)+this.getInlineInputPath(a):
Ch(a.width,-a.height/2)+a.shape.pathDown(a.height);var c=b.getSourceBlock(),d,e;return(e=(d=c.pathObject).addConnectionHighlight)==null?void 0:e.call(d,b,a,b.getOffsetInBlock(),c.RTL)}};var pq=class extends rg{constructor(a,b,c,d,e,f,g){super(rg.SKIP_SETUP);this.imageElement=this.clickHandler=null;this.flipRtl=this.isDirty_=this.EDITABLE=!1;this.altText="";c=Number(hg(c));b=Number(hg(b));if(isNaN(c)||isNaN(b))throw Error("Height and width values of an image field must cast to numbers.");if(c<=0||b<=0)throw Error("Height and width values of an image field must be greater than 0.");this.size_=new ic(b,c+pq.Y_PADDING);this.imageHeight=c;typeof e==="function"&&(this.clickHandler=e);
a!==rg.SKIP_SETUP&&(g?this.configure_(g):typeof d==="object"&&d!==null&&!Array.isArray(d)&&("alt"in d||"flipRtl"in d)?this.configure_(d):(this.flipRtl=!!f,this.altText=typeof d==="string"?hg(d)||"":""),this.setValue(hg(a)))}configure_(a){super.configure_(a);a.flipRtl&&(this.flipRtl=a.flipRtl);a.alt&&(this.altText=hg(a.alt))}initView(){this.imageElement=r(q.IMAGE,{height:this.imageHeight+"px",width:this.size_.width+"px",alt:this.altText},this.fieldGroup_);this.imageElement.setAttributeNS("http://www.w3.org/1999/xlink",
"xlink:href",this.value_);this.fieldGroup_&&n(this.fieldGroup_,"blocklyImageField");this.clickHandler&&(this.imageElement.style.cursor="pointer");this.recomputeAriaContext()}updateSize_(){}doClassValidation_(a){return typeof a!=="string"?null:a}doValueUpdate_(a){this.value_=a;this.imageElement&&this.imageElement.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",this.value_);this.recomputeAriaContext()}getFlipRtl(){return this.flipRtl}setAlt(a){a!==this.altText&&(this.altText=a||"",this.imageElement&&
this.imageElement.setAttribute("alt",this.altText))}isClickable(){return super.isClickable()&&!!this.clickHandler}showEditor_(){this.clickHandler&&this.clickHandler(this)}setOnClickHandler(a){this.clickHandler=a}getText_(){return this.altText}static fromJson(a){if(!a.src||!a.width||!a.height)throw Error("src, width, and height values for an image field arerequired. The width and height must be non-zero.");return new this(a.src,a.width,a.height,void 0,void 0,void 0,a)}getAriaTypeName(){return this.ariaTypeName||
$.C.ARIA_TYPE_FIELD_IMAGE}getAriaValue(){return this.altText||null}computeAriaLabel(a){var b=this.getAriaValue();return this.isClickable()||!b?"":(a=a?this.getAriaTypeName():null)?`${a}: ${b}`:b}recomputeAriaContext(){if(!super.recomputeAriaContext())return!1;var a=this.getFocusableElement();if(!this.isClickable())return ya(a,Ka.NONE),za(a,p.LABEL),!1;var b=this.getAriaValue()||"";l(a,p.LABEL,b);return!0}};pq.Y_PADDING=1;jh("field_image",pq);pq.prototype.DEFAULT_VALUE="";var qq=class extends rg{set size_(a){super.size_=a}get size_(){var a=super.size_;a.width<14&&(a.width=14);return a}constructor(a,b,c){super(rg.SKIP_SETUP);this.spellcheck_=!0;this.htmlInput_=null;this.isTextValid_=this.isBeingEdited_=!1;this.onInputWrapper=this.onKeyDownWrapper=this.valueWhenEditorWasOpened_=this.warningIcon=null;this.fullBlockClickTarget_=!1;this.workspace_=null;this.SERIALIZABLE=!0;a!==rg.SKIP_SETUP&&(c&&this.configure_(c),this.setValue(a),b&&this.setValidator(b))}configure_(a){super.configure_(a);
a.spellcheck!==void 0&&(this.spellcheck_=a.spellcheck)}initView(){if(!this.getSourceBlock())throw new Dj;this.isFullBlockField()||this.createBorderRect_();this.createTextElement_();this.fieldGroup_&&n(this.fieldGroup_,"blocklyField");this.isFullBlockField()&&(this.clickTarget_=this.sourceBlock_.getSvgRoot());this.fieldGroup_&&n(this.fieldGroup_,"blocklyInputField");this.recomputeAriaContext()}isFullBlockField(){var a=this.getSourceBlock();if(!a)throw new Dj;var b;return this.fullBlockClickTarget_=
!((b=this.getConstants())==null||!b.FULL_BLOCK_FIELDS)&&a.isSimpleReporter()}createWarningIcon(){if(!this.sourceBlock_)return null;var a=this.getScaledBBox();a=a.bottom-a.top;a=r(q.SVG,{"class":"blocklyInputWarning",viewBox:"-4 0 24 16",x:"0",y:"0",height:`${a}px`,width:`${a}px`});r(q.PATH,{"class":"blocklyInputWarningIconShape",d:"M2,15Q-1,15 0.5,12L6.5,1.7Q8,-1 9.5,1.7L15.5,12Q17,15 14,15z"},a);r(q.PATH,{"class":"blocklyInputWarningIconSymbol",d:"m7,4.8v3.16l0.27,2.27h1.46l0.27,-2.27v-3.16z"},a);
r(q.RECT,{"class":"blocklyInputWarningIconSymbol",x:"7",y:"11",height:"2",width:"2"},a);return a}doValueInvalid_(a,b=!0){this.isBeingEdited_&&(this.isDirty_=!0,this.isTextValid_=!1,a=this.value_,this.value_=this.valueWhenEditorWasOpened_,this.sourceBlock_&&Vb()&&this.value_!==a&&b&&w(new (u(v.BLOCK_CHANGE))(this.sourceBlock_,"field",this.name||null,a,this.value_)));this.recomputeAriaContext()}doValueUpdate_(a){this.isTextValid_=this.isDirty_=!0;this.value_=a;this.recomputeAriaContext()}applyColour(){var a=
this.getSourceBlock();if(!a)throw new Dj;this.getConstants().FULL_BLOCK_FIELDS&&this.fieldGroup_&&(!this.isFullBlockField()&&this.borderRect_?(this.borderRect_.style.display="block",this.borderRect_.setAttribute("stroke",a.getColourTertiary())):a.pathObject.svgPath.setAttribute("fill",this.getConstants().FIELD_BORDER_RECT_COLOUR))}getSize(){var a;if((a=this.getConstants())==null?0:a.FULL_BLOCK_FIELDS)this.render_(),this.isDirty_=!1;return super.getSize()}onLocationChange(){this.isBeingEdited_&&this.resizeEditor_()}render_(){super.render_();
var a=this.getSourceBlock();if(!a)throw new Dj;if(this.isBeingEdited_){let b=this.htmlInput_;this.renderWarningIcon(a.RTL,this.isTextValid_);this.isTextValid_?(Ma(b,"blocklyInvalidInput"),l(b,p.INVALID,!1)):(n(b,"blocklyInvalidInput"),l(b,p.INVALID,!0))}this.getConstants().FULL_BLOCK_FIELDS&&a.applyColour()}renderWarningIcon(a,b){var c=this.htmlInput_;if(this.warningIcon)if(b)c.style.paddingRight="",c.style.paddingLeft="",Ma(this.warningIcon,"blocklyInputWarningInvalid");else{b=this.getScaledBBox();
var d=b.bottom-b.top;d=(b=!!this.borderRect_)?this.getConstants().FIELD_BORDER_RECT_X_PADDING:d/2;n(this.warningIcon,"blocklyInputWarningInvalid");let e=this.warningIcon.getBoundingClientRect().width;c.setAttribute("width",`${c.offsetWidth+e}px`);let f=e/1.5;a?c.style.paddingRight=`${f}px`:c.style.paddingLeft=`${f}px`;this.size_.width=e;a=b?this.getConstants().FIELD_TEXT_HEIGHT-this.getConstants().FIELD_BORDER_RECT_X_PADDING:0;this.updateSize_(d+a)}}setSpellcheck(a){a!==this.spellcheck_&&(this.spellcheck_=
a,this.htmlInput_&&this.htmlInput_.setAttribute("spellcheck",this.spellcheck_))}showEditor_(a,b=!1,c=!0){this.workspace_=this.sourceBlock_.workspace;!b&&this.workspace_.options.modalInputs&&(Rk||Qk||nj)?this.showPromptEditor():this.showInlineEditor(b,c)}showPromptEditor(){vd($.C.CHANGE_VALUE_TITLE,this.getText(),a=>{a!==null&&this.setValue(this.getValueFromEditorText_(a));this.onFinishEditing_(this.value_)})}showInlineEditor(a,b){var c=this.getSourceBlock();if(!c)throw new Dj;ug(this,c.RTL,this.widgetDispose_.bind(this),
this.workspace_,b);this.htmlInput_=this.widgetCreate_();this.isBeingEdited_=!0;this.valueWhenEditorWasOpened_=this.value_;a||(this.htmlInput_.focus({preventScroll:!0}),this.htmlInput_.select())}widgetCreate_(){var a=this.getSourceBlock();if(!a)throw new Dj;$.B(!0);var b=mg,c=this.getClickTarget_();if(!c)throw Error("A click target has not been set.");n(c,"blocklyEditing");c=document.createElement("input");c.className="blocklyHtmlInput";c.setAttribute("spellcheck",this.spellcheck_);this.warningIcon=
this.createWarningIcon();var d=this.workspace_.getAbsoluteScale(),e=this.getConstants().FIELD_TEXT_FONTSIZE*d+"pt";b.style.fontSize=e;c.style.fontSize=e;e=qq.BORDERRADIUS*d+"px";if(this.isFullBlockField()){let f=this.getScaledBBox();e=(f.bottom-f.top)/2+"px";a=a.getParent()?a.getParent().getColourTertiary():this.sourceBlock_.getColourTertiary();c.style.border=1*d+"px solid "+a;b.style.borderRadius=e;b.style.transition="box-shadow 0.25s ease 0s";this.getConstants().FIELD_TEXTINPUT_BOX_SHADOW&&(b.style.boxShadow=
"rgba(255, 255, 255, 0.3) 0 0 0 "+4*d+"px");a=(f.bottom-f.top)/4;this.warningIcon.style.paddingLeft=`${a}px`;this.warningIcon.style.paddingRight=`${a}px`}c.style.borderRadius=e;this.warningIcon&&b.appendChild(this.warningIcon);b.appendChild(c);c.value=c.defaultValue=this.getEditorText_(this.value_);c.setAttribute("data-untyped-default-value",String(this.value_));this.resizeEditor_();this.bindInputEvents_(c);return c}widgetDispose_(){this.isBeingEdited_=!1;this.isTextValid_=!0;this.forceRerender();
this.onFinishEditing_(this.value_);this.sourceBlock_&&Vb()&&this.valueWhenEditorWasOpened_!==null&&this.valueWhenEditorWasOpened_!==this.value_&&(w(new (u(v.BLOCK_CHANGE))(this.sourceBlock_,"field",this.name||null,this.valueWhenEditorWasOpened_,this.value_)),this.valueWhenEditorWasOpened_=null);$.B(!1);this.unbindInputEvents_();var a=mg.style;a.width="auto";a.height="auto";a.fontSize="";a.transition="";a.boxShadow="";this.htmlInput_=null;a=this.getClickTarget_();if(!a)throw Error("A click target has not been set.");
Ma(a,"blocklyEditing");this.recomputeAriaContext()}onFinishEditing_(){}bindInputEvents_(a){this.onKeyDownWrapper=k(a,"keydown",this,this.onHtmlInputKeyDown_);this.onInputWrapper=k(a,"input",this,this.onHtmlInputChange)}unbindInputEvents_(){this.onKeyDownWrapper&&(la(this.onKeyDownWrapper),this.onKeyDownWrapper=null);this.onInputWrapper&&(la(this.onInputWrapper),this.onInputWrapper=null)}onHtmlInputKeyDown_(a){if(a.key==="Enter")vg(this),of(),a.stopPropagation();else if(a.key==="Escape")this.setValue(this.htmlInput_.getAttribute("data-untyped-default-value"),
!1),vg(this),of();else if(a.key==="Tab"){a.preventDefault();var b;let c=(b=this.workspace_)==null?void 0:b.getNavigator(),d=e=>(e instanceof qq||e instanceof ji&&e.isSimpleReporter())&&e!==this.getSourceBlock();b=this;do b=a.shiftKey?c==null?void 0:c.getOutNode(b):c==null?void 0:c.getInNode(b);while(b&&!d(b));b=b instanceof ji&&b.isSimpleReporter()?b.getFields().next().value:b;b instanceof qq&&(vg(this),of(),a=b.getSourceBlock(),b.isFullBlockField()&&a&&a instanceof ji?$.t().focusNode(a):$.t().focusNode(b),
b.showEditor())}}onHtmlInputChange(){var a=this.value_;this.setValue(this.getValueFromEditorText_(this.htmlInput_.value),!1);this.sourceBlock_&&Vb()&&this.value_!==a&&w(new (u(v.BLOCK_FIELD_INTERMEDIATE_CHANGE))(this.sourceBlock_,this.name||null,a,this.value_))}setEditorValue_(a,b=!0){this.isDirty_=!0;this.isBeingEdited_&&(this.htmlInput_.value=this.getEditorText_(a));this.setValue(a,b)}resizeEditor_(){cd().then(()=>{var a=this.getSourceBlock();if(!a)throw new Dj;var b=mg;if(b){var c=this.getScaledBBox();
b.style.width=c.right-c.left+"px";b.style.height=c.bottom-c.top+"px";a=a.RTL?c.right-b.offsetWidth:c.left;c=c.top;var d=b==null?void 0:b.parentElement;d&&({x:a,y:c}=ec(a,c,d));b.style.left=`${a}px`;b.style.top=`${c}px`}})}repositionForWindowResize(){var a=this.getSourceBlock(),b=this.workspace_;if(!(a instanceof ji))return!1;this.resizeEditor_();a=this.getClickTarget_();if(!a||!b)return!0;a=cc.from(a.getBoundingClientRect());var c=pc(b,a.getOrigin()),d=b.scale;b.scrollBoundsIntoView(cc.createFromPoint(c,
a.getWidth()/d,a.getHeight()/d));return!0}positionTextElement_(a,b){var c=a*2+b;super.positionTextElement_(a+(c<14?(14-c)/2:0),b)}getText_(){return this.isBeingEdited_&&this.htmlInput_?this.htmlInput_.value:null}getEditorText_(a){return`${a}`}getValueFromEditorText_(a){return a}getAriaTypeName(){return this.ariaTypeName||$.C.ARIA_TYPE_FIELD_INPUT}getAriaValue(){return this.getText()||$.C.FIELD_LABEL_EMPTY}recomputeAriaContext(){if(!super.recomputeAriaContext())return!1;var a=this.getFocusableElement(),
b=this.computeAriaLabel(!0),c,d=this.isCurrentlyEditable()&&!((c=this.getSourceBlock())==null?0:c.isInFlyout);if(this.isFullBlockField()){if(c=Ce(this.getSourceBlock(),we.STANDARD,b),d){b=c.split(", ");d=xe(this.getSourceBlock());d=d===void 0?-1:b.indexOf(d);d=d===-1?0:d+1;let e;b[d]=$.C.FIELD_LABEL_EDIT_PREFIX.replace("%1",(e=b[d])!=null?e:"");b=b.join(", ")}}else d&&(b=$.C.FIELD_LABEL_EDIT_PREFIX.replace("%1",b));l(a,p.LABEL,b);return!0}};qq.BORDERRADIUS=4;ta("\n  .blocklyInputWarningIconShape {\n    stroke: #1f1f1f;\n    stroke-width: 1px;\n    fill: none;\n  }\n  .blocklyInputWarningIconSymbol {\n    fill: #1f1f1f;\n  }\n  .blocklyInputWarning {\n    display: none;\n    position: absolute;\n  }\n  .blocklyInputWarning.blocklyInputWarningInvalid {\n    display: inline;\n  }\n");var rq=class extends op{constructor(a){super(a)}endsWithElemSpacer(){return!1}hasLeftSquareCorner(a){return!!a.outputConnection}hasRightSquareCorner(a){return!!a.outputConnection&&!a.statementInputCount&&!a.nextConnection}};var sk=class extends Fp{constructor(a,b){super(a,b);this.connectedBottomNextConnection=!1;if(this.connectedBlock){for(a=this.connectedBlock;b=a.getNextBlock();)a=b;a.nextConnection||(this.height=this.connectedBlockHeight,this.connectedBottomNextConnection=!0)}}};var sq=class extends jp{constructor(a){super(a);this.width=this.height=0;this.type|=Q.getType("RIGHT_CONNECTION")}};var tq=class extends Gp{constructor(a){super(a)}endsWithElemSpacer(){return!1}hasLeftSquareCorner(a){var b=(a.hat?a.hat==="cap":this.constants_.ADD_START_HATS)&&!a.outputConnection&&!a.previousConnection;return!!a.outputConnection||b}hasRightSquareCorner(a){return!!a.outputConnection&&!a.statementInputCount&&!a.nextConnection}};var uq=class extends Kp{constructor(a,b){super(a,b);this.isInline=!0;this.renderer_=a;this.constants_=this.renderer_.getConstants();this.topRow=new tq(this.constants_);this.bottomRow=new rq(this.constants_);this.isMultiRow=!b.getInputsInline()||b.isCollapsed();this.hasStatementInput=b.statementInputCount>0;this.rightSide=this.outputConnection?new sq(this.constants_):null;this.rightAlignedDummyInputs=new WeakMap}getRenderer(){return this.renderer_}measure(){this.createRows_();this.addElemSpacing_();
this.addRowSpacing_();this.adjustXPosition_();this.computeBounds_();this.alignRowElements_();this.finalize_()}shouldStartNewRow_(a,b){return b?b instanceof eo||a instanceof fo||b instanceof fo?!0:a instanceof $.go||a instanceof co||a instanceof eo?!this.isInline||this.isMultiRow:!1:!1}getDesiredRowWidth_(a){return a.hasStatement?this.width-this.startX-(this.constants_.INSIDE_CORNERS.rightWidth||0):super.getDesiredRowWidth_(a)}getInRowSpacing_(a,b){return a&&b||!this.outputConnection||!this.outputConnection.isDynamicShape||
this.hasStatementInput||this.bottomRow.hasNextConnection?!a&&b&&Q.isStatementInput(b)?this.constants_.STATEMENT_INPUT_PADDING_LEFT:a&&Q.isLeftRoundedCorner(a)&&b&&(Q.isPreviousConnection(b)||Q.isNextConnection(b))?b.notchOffset-this.constants_.CORNER_RADIUS:a&&Q.isLeftSquareCorner(a)&&b&&Q.isHat(b)||a&&Q.isField(a)&&a.width===0?this.constants_.NO_PADDING:this.constants_.MEDIUM_PADDING:this.constants_.NO_PADDING}getSpacerRowHeight_(a,b){if(Q.isTopRow(a)&&Q.isBottomRow(b))return this.constants_.EMPTY_BLOCK_SPACER_HEIGHT;
var c=Q.isInputRow(a)&&a.hasStatement,d=Q.isInputRow(b)&&b.hasStatement;return d||c?(a=Math.max(this.constants_.NOTCH_HEIGHT,this.constants_.INSIDE_CORNERS.rightHeight||0),d&&c?Math.max(a,this.constants_.DUMMY_INPUT_MIN_HEIGHT):a):Q.isTopRow(a)?a.hasPreviousConnection||this.outputConnection&&!this.hasStatementInput?this.constants_.NO_PADDING:Math.abs(this.constants_.NOTCH_HEIGHT-this.constants_.CORNER_RADIUS):Q.isBottomRow(b)?this.outputConnection?!b.hasNextConnection&&this.hasStatementInput?Math.abs(this.constants_.NOTCH_HEIGHT-
this.constants_.CORNER_RADIUS):this.constants_.NO_PADDING:Math.max(this.topRow.minHeight,Math.max(this.constants_.NOTCH_HEIGHT,this.constants_.CORNER_RADIUS))-this.constants_.CORNER_RADIUS:this.constants_.MEDIUM_PADDING}getSpacerRowWidth_(a,b){var c=this.width-this.startX;return Q.isInputRow(a)&&a.hasStatement||Q.isInputRow(b)&&b.hasStatement?Math.max(c,this.constants_.STATEMENT_INPUT_SPACER_MIN_WIDTH):c}getElemCenterline_(a,b){if(a.hasStatement&&!Q.isSpacer(b)&&!Q.isStatementInput(b))return a.yPos+
this.constants_.EMPTY_STATEMENT_INPUT_HEIGHT/2;if(Q.isInlineInput(b)){let c=b.connectedBlock;if(c&&c.outputConnection&&c.nextConnection)return a.yPos+c.height/2}return super.getElemCenterline_(a,b)}addInput_(a,b){if((a instanceof co||a instanceof eo)&&b.hasDummyInput&&b.align===$.Xn.LEFT&&a.align===$.Xn.RIGHT)this.rightAlignedDummyInputs.set(b,a);else if(a instanceof fo){b.elements.push(new sk(this.constants_,a));b.hasStatement=!0;b.align===null&&(b.align=a.align);return}super.addInput_(a,b)}addAlignmentPadding_(a,
b){if(this.rightAlignedDummyInputs.get(a)){let c;for(let d=0;d<a.elements.length;d++){let e=a.elements[d];Q.isSpacer(e)&&(c=e);if(Q.isField(e)&&e.parentInput===this.rightAlignedDummyInputs.get(a))break}if(c){c.width+=b;a.width+=b;return}}super.addAlignmentPadding_(a,b)}adjustXPosition_(){var a=this.constants_.NOTCH_OFFSET_LEFT+this.constants_.NOTCH_WIDTH,b=a;for(let e=2;e<this.rows.length-1;e+=2){var c=this.rows[e-1];let f=this.rows[e];var d=this.rows[e+1];c=e===2?!!this.topRow.hasPreviousConnection:
!!c.followsStatement;d=e+2>=this.rows.length-1?!!this.bottomRow.hasNextConnection:!!d.precedesStatement;if(Q.isInputRow(f)&&f.hasStatement){f.measure();let g,h;b=f.width-((h=(g=f.getLastInput())==null?void 0:g.width)!=null?h:0)+a}else if(c&&(e===2||d)&&Q.isInputRow(f)&&!f.hasStatement){d=f.xPos;c=null;for(let g=0;g<f.elements.length;g++){let h=f.elements[g];Q.isSpacer(h)&&(c=h);!(c&&(Q.isField(h)||Q.isInput(h))&&d<b)||Q.isField(h)&&(h.field instanceof xo||h.field instanceof pq)||(c.width+=b-d);d+=
h.width}}}}finalizeOutputConnection_(){if(this.outputConnection&&this.outputConnection.isDynamicShape){var a=this.outputConnection.shape;if("isDynamic"in a&&a.isDynamic){var b=0;for(var c=0;c<this.rows.length;c++){let d=this.rows[c];d.yPos=b;b+=d.height}this.height=b;c=this.bottomRow.hasNextConnection?this.height-this.bottomRow.descenderHeight:this.height;b=a.height(c);c=a.width(c);this.outputConnection.height=b;this.outputConnection.width=c;this.outputConnection.startX=c;this.outputConnection.connectionOffsetY=
a.connectionOffsetY(b);this.outputConnection.connectionOffsetX=a.connectionOffsetX(c);a=0;this.hasStatementInput||this.bottomRow.hasNextConnection||(a=c,this.rightSide.height=b,this.rightSide.width=a,this.rightSide.centerline=b/2,this.rightSide.xPos=this.width+a);this.startX=c;this.width+=c+a;this.widthWithChildren+=c+a}}}finalizeHorizontalAlignment_(){if(this.outputConnection&&!this.hasStatementInput&&!this.bottomRow.hasNextConnection){var a=0;for(var b=0;b<this.rows.length;b++){var c=this.rows[b];
if(!Q.isInputRow(c))continue;a=c.elements[c.elements.length-2];let d=this.getNegativeSpacing_(c.elements[1]),e=this.getNegativeSpacing_(a);a=d+e;let f=this.constants_.MIN_BLOCK_WIDTH+this.outputConnection.width*2;this.width-a<f&&(a=this.width-f,d=a/2,e=a/2);c.elements.unshift(new vp(this.constants_,-d));c.elements.push(new vp(this.constants_,-e))}if(a)for(this.width-=a,this.widthWithChildren-=a,this.rightSide.xPos-=a,b=0;b<this.rows.length;b++)c=this.rows[b],Q.isTopOrBottomRow(c)&&(c.elements[1].width-=
a),c.width-=a,c.widthWithConnectedBlocks-=a}}getNegativeSpacing_(a){if(!a||!this.outputConnection)return 0;var b=this.outputConnection.width,c=this.outputConnection.shape.type,d=this.constants_;if(this.inputRows.length>1)switch(c){case d.SHAPES.ROUND:return c=this.constants_.MAX_DYNAMIC_CONNECTION_SHAPE_WIDTH,c=this.height/2>c?c:this.height/2,c=Uj(c,c-this.constants_.SMALL_PADDING),b-c;default:return 0}if(Q.isInlineInput(a)){var e=a.connectedBlock;a=e?e.pathObject.outputShapeType:a.shape.type;return a==
null||e&&e.outputConnection&&(e.statementInputCount||e.nextConnection)||c===d.SHAPES.HEXAGONAL&&c!==a?0:b-this.constants_.SHAPE_IN_SHAPE_PADDING[c][a]}if(Q.isField(a)){if(c===d.SHAPES.ROUND&&a.field instanceof qq)return b-2.75*d.GRID_UNIT;let f=e=this.constants_.SHAPE_IN_SHAPE_PADDING[c][0];c===d.SHAPES.ROUND&&(c=Uj(b,a.height/2)+d.SMALL_PADDING,f=Math.min(b,Math.max(e,c)));return b-f}return Q.isIcon(a)?this.constants_.SMALL_PADDING:0}finalizeVerticalAlignment_(){if(!this.outputConnection)for(let d=
2;d<this.rows.length-1;d+=2){let e=this.rows[d-1],f=this.rows[d],g=this.rows[d+1];var a=d===2,b=d+2>=this.rows.length-1?!!this.bottomRow.hasNextConnection:!!g.precedesStatement;if(a?this.topRow.hasPreviousConnection:e.followsStatement){var c=f.elements[1];c=f.elements.length===3&&c instanceof sp&&(c.field instanceof xo||c.field instanceof pq);if(!a&&c)e.height-=this.constants_.SMALL_PADDING,g.height-=this.constants_.SMALL_PADDING,f.height-=this.constants_.MEDIUM_PADDING;else if(!a&&!b)e.height+=this.constants_.SMALL_PADDING;
else if(b){a=!1;for(b=0;b<f.elements.length;b++)if(c=f.elements[b],Q.isInlineInput(c)&&c.connectedBlock&&!c.connectedBlock.isShadow()&&c.connectedBlock.getHeightWidth().height>=40){a=!0;break}a&&(e.height-=this.constants_.SMALL_PADDING,g.height-=this.constants_.SMALL_PADDING)}}}}finalize_(){this.finalizeOutputConnection_();this.finalizeHorizontalAlignment_();this.finalizeVerticalAlignment_();super.finalize_();this.rightSide&&(this.widthWithChildren+=this.rightSide.width)}};var vq=class extends Lp{constructor(a,b,c){super(a,b,c);this.svgPathSelected=null;this.outlines=new Map;this.remainingOutlines=new Set;this.outputShapeType=null;this.constants=c}setPath(a){super.setPath(a);this.svgPathSelected&&this.svgPathSelected.setAttribute("d",a)}applyColour(a){super.applyColour(a);var b=a.getParent();a.isShadow()&&b&&this.svgPath.setAttribute("stroke",b.getColourTertiary());for(let c of this.outlines.values())c.setAttribute("fill",this.style.colourTertiary)}flipRTL(){super.flipRTL();
for(let b of this.outlines.values())b.setAttribute("transform","scale(-1 1)");var a;(a=this.svgPathSelected)==null||a.setAttribute("transform","scale(-1 1)")}updateSelected(a){this.setClass_("blocklySelected",a);a?this.svgPathSelected||(this.svgPathSelected=r(q.PATH,{"class":"blocklyPath blocklyPathSelected",stroke:this.svgPath.getAttribute("stroke")||"",fill:this.svgPath.getAttribute("fill")||"",d:this.svgPath.getAttribute("d")||"",transform:this.svgPath.getAttribute("transform")||"",role:Ka.NONE},
this.svgRoot),this.svgRoot.appendChild(this.svgPathSelected)):this.svgPathSelected&&(this.svgRoot.removeChild(this.svgPathSelected),this.svgPathSelected=null)}beginDrawing(){this.remainingOutlines.clear();for(let a of this.outlines.keys())this.remainingOutlines.add(a)}endDrawing(){if(this.remainingOutlines.size)for(let a of this.remainingOutlines)this.removeOutlinePath(a);this.remainingOutlines.clear()}setOutlinePath(a,b){a=this.getOutlinePath(a);a.setAttribute("d",b);a.setAttribute("fill",this.style.colourTertiary)}getOutlinePath(a){if(!this.outlines.has(a)){let b=
r(q.PATH,{"class":"blocklyOutlinePath",d:""},this.svgRoot);l(b,p.HIDDEN,!0);this.outlines.set(a,b)}this.remainingOutlines.delete(a);return this.outlines.get(a)}removeOutlinePath(a){var b,c;(b=this.outlines.get(a))==null||(c=b.parentNode)==null||c.removeChild(this.outlines.get(a));this.outlines.delete(a)}};var wq=class extends Mp{constructor(a){super(a)}makeConstants_(){return new nq}makeRenderInfo_(a){return new uq(this,a)}makeDrawer_(a,b){return new oq(a,b)}makePathObject(a,b){return new vq(a,b,this.getConstants())}getConstants(){return this.constants_}shouldHighlightConnection(a){return super.shouldHighlightConnection(a)||a.type===G.INPUT_VALUE}};Mj("zelos",wq);var xq=class{constructor(a){this.staticConn=this.draggedConn=this.markerConn=this.fadedBlock=null;this.workspace=a.workspace;this.insertionMarker=new bq}previewReplacement(a,b,c){$.Ub++;try{this.hidePreview(),this.fadedBlock=c,c.fadeForReplacement(!0),this.workspace.getRenderer().shouldHighlightConnection(b)&&(b.highlight(),this.staticConn=b)}finally{$.Ub--}}previewConnection(a,b){if(a!==this.draggedConn||b!==this.staticConn){$.Ub++;try{this.hidePreview(),this.shouldUseMarkerPreview(a,b)&&(this.shouldUseFastInsertionMarkers()?
this.insertionMarker.show(b,a):this.markerConn=this.previewMarker(a,b)),this.workspace.getRenderer().shouldHighlightConnection(b)&&b.highlight(),this.workspace.getRenderer().shouldHighlightConnection(a)&&a.highlight(),this.draggedConn=a,this.staticConn=b}finally{$.Ub--}}}shouldUseMarkerPreview(a,b){return b.type===G.PREVIOUS_STATEMENT||b.type===G.NEXT_STATEMENT||!(this.workspace.getRenderer()instanceof wq)}previewMarker(a,b){var c=a.getSourceBlock(),d=this.createInsertionMarker(c),e=this.getMatchingConnection(c,
d,a);if(!e)return null;d.queueRender();dd();e.connect(b);var f={x:b.x-e.x,y:b.y-e.y},g=e.getOffsetInBlock().clone();cd().then(()=>{if(!d.isDeadOrDying()){$.Ub++;try{d==null||d.positionNearConnection(e,f,g),d==null||d.getSvgRoot().setAttribute("visibility","visible")}finally{$.Ub--}}});return e}serializeBlockToInsertionMarker(a){var b=ce(a,{addCoordinates:!1,addInputBlocks:!1,addNextBlocks:!1,doFullSerialization:!1});if(!b)throw Error(`Failed to serialize source block. ${a.toDevString()}`);return b}createInsertionMarker(a){a=
this.serializeBlockToInsertionMarker(a);a=ee(a,this.workspace);for(let b of a.getDescendants(!1))b.setInsertionMarker(!0);a.initSvg();a.getSvgRoot().setAttribute("visibility","hidden");return a}getMatchingConnection(a,b,c){a=a.getConnections_(!0);b=b.getConnections_(!0);if(a.length!==b.length)return null;for(let d=0;d<a.length;d++)if(a[d]===c)return b[d];return null}hidePreview(){$.Ub++;try{this.staticConn&&(this.staticConn.unhighlight(),this.staticConn=null),this.draggedConn&&(this.draggedConn.unhighlight(),
this.draggedConn=null),this.fadedBlock&&(this.fadedBlock.fadeForReplacement(!1),this.fadedBlock=null),this.shouldUseFastInsertionMarkers()?this.insertionMarker.hide():this.markerConn&&(this.hideInsertionMarker(this.markerConn),this.draggedConn=this.markerConn=null)}finally{$.Ub--}}hideInsertionMarker(a){var b=a.getSourceBlock(),c=b.outputConnection,d;if(((d=b.previousConnection)==null?0:d.targetConnection)||(c==null?0:c.targetConnection))b.unplug(!0);else{let e;(e=a.targetBlock())==null||e.unplug(!1)}b.dispose()}dispose(){this.hidePreview()}shouldUseFastInsertionMarkers(){var a=
this.workspace.getRenderer();return a.constructor===mq||a.constructor===kq||a.constructor===wq||xq.useFastInsertionMarkers}};xq.useFastInsertionMarkers=!1;A(y.CONNECTION_PREVIEWER,"default",xq);var yq={};yq.Align=$.Xn;yq.DummyInput=co;yq.EndRowInput=eo;yq.Input=bo;yq.StatementInput=fo;yq.ValueInput=$.go;yq.inputTypes=$.je;var ck=!1;$.zq=class{constructor(a){this.forBlock=Object.create(null);this.FUNCTION_NAME_PLACEHOLDER_="{leCUI8hutHZI4480Dc}";this.STATEMENT_SUFFIX=this.STATEMENT_PREFIX=this.INFINITE_LOOP_TRAP=null;this.INDENT="  ";this.COMMENT_WRAP=60;this.ORDER_OVERRIDES=[];this.isInitialized=null;this.RESERVED_WORDS_="";this.definitions_=Object.create(null);this.functionNames_=Object.create(null);this.nameDB_=void 0;this.name_=a;this.FUNCTION_NAME_PLACEHOLDER_REGEXP_=new RegExp(this.FUNCTION_NAME_PLACEHOLDER_,"g")}workspaceToCode(a){a||
(console.warn("No workspace specified in workspaceToCode call.  Guessing."),a=lb);var b=[];this.init(a);a=a.getTopBlocks(!0);for(let c=0,d;d=a[c];c++){let e=this.blockToCode(d);Array.isArray(e)&&(e=e[0]);e&&(d.outputConnection&&(e=this.scrubNakedValue(e),this.STATEMENT_PREFIX&&!d.suppressPrefixSuffix&&(e=this.injectId(this.STATEMENT_PREFIX,d)+e),this.STATEMENT_SUFFIX&&!d.suppressPrefixSuffix&&(e+=this.injectId(this.STATEMENT_SUFFIX,d))),b.push(e))}b=b.join("\n");b=this.finish(b);b=b.replace(/^\s+\n/,
"");b=b.replace(/\n\s+$/,"\n");return b=b.replace(/[ \t]+\n/g,"\n")}prefixLines(a,b){return b+a.replace(/(?!\n$)\n/g,"\n"+b)}allNestedComments(a){var b=[];a=a.getDescendants(!0);for(let c=0;c<a.length;c++){let d=a[c].getCommentText();d&&b.push(d)}b.length&&b.push("");return b.join("\n")}blockToCode(a,b){this.isInitialized===!1&&console.warn("CodeGenerator init was not called before blockToCode was called.");if(!a)return"";if(!a.isEnabled())return b?"":this.blockToCode(a.getNextBlock());if(a.isInsertionMarker())return b?
"":this.blockToCode(a.getChildren(!1)[0]);var c=this.forBlock[a.type];if(typeof c!=="function")throw Error(`${this.name_} generator does not know how to generate code for block type "${a.type}".`);c=c.call(a,a,this);if(Array.isArray(c)){if(!a.outputConnection)throw TypeError("Expecting string from statement block: "+a.type);return[this.scrub_(a,c[0],b),c[1]]}if(typeof c==="string")return this.STATEMENT_PREFIX&&!a.suppressPrefixSuffix&&(c=this.injectId(this.STATEMENT_PREFIX,a)+c),this.STATEMENT_SUFFIX&&
!a.suppressPrefixSuffix&&(c+=this.injectId(this.STATEMENT_SUFFIX,a)),this.scrub_(a,c,b);if(c===null)return"";throw SyntaxError("Invalid code generated: "+c);}valueToCode(a,b,c){if(isNaN(c))throw TypeError("Expecting valid order from block: "+a.type);var d=a.getInputTargetBlock(b);if(!d&&!a.getInput(b))throw ReferenceError(`Input "${b}" doesn't exist on "${a.type}"`);if(!d)return"";b=this.blockToCode(d);if(b==="")return"";if(!Array.isArray(b))throw TypeError(`Expecting tuple from value block: ${d.type} See docs.blockly.com/guides/create-custom-blocks/code-generation/overview/ for more information`);
a=b[0];b=b[1];if(isNaN(b))throw TypeError("Expecting valid order from value block: "+d.type);if(!a)return"";d=!1;var e=Math.floor(c),f=Math.floor(b);if(e<=f&&(e!==f||e!==0&&e!==99))for(d=!0,e=0;e<this.ORDER_OVERRIDES.length;e++)if(this.ORDER_OVERRIDES[e][0]===c&&this.ORDER_OVERRIDES[e][1]===b){d=!1;break}d&&(a="("+a+")");return a}statementToCode(a,b){var c=a.getInputTargetBlock(b);if(!c&&!a.getInput(b))throw ReferenceError(`Input "${b}" doesn't exist on "${a.type}"`);a=this.blockToCode(c);if(typeof a!==
"string")throw TypeError("Expecting code from statement block: "+(c&&c.type));a&&(a=this.prefixLines(a,this.INDENT));return a}addLoopTrap(a,b){this.INFINITE_LOOP_TRAP&&(a=this.prefixLines(this.injectId(this.INFINITE_LOOP_TRAP,b),this.INDENT)+a);this.STATEMENT_SUFFIX&&!b.suppressPrefixSuffix&&(a=this.prefixLines(this.injectId(this.STATEMENT_SUFFIX,b),this.INDENT)+a);this.STATEMENT_PREFIX&&!b.suppressPrefixSuffix&&(a+=this.prefixLines(this.injectId(this.STATEMENT_PREFIX,b),this.INDENT));return a}injectId(a,
b){b=b.id.replace(/\$/g,"$$$$");return a.replace(/%1/g,"'"+b+"'")}addReservedWords(a){this.RESERVED_WORDS_+=a+","}provideFunction_(a,b){if(!this.definitions_[a]){let c=this.nameDB_.getDistinctName(a,$.P.PROCEDURE);this.functionNames_[a]=c;Array.isArray(b)&&(b=b.join("\n"));b=b.trim().replace(this.FUNCTION_NAME_PLACEHOLDER_REGEXP_,c);let d;for(;d!==b;)d=b,b=b.replace(/^(( {2})*) {2}/gm,"$1\x00");b=b.replace(/\0/g,this.INDENT);this.definitions_[a]=b}return this.functionNames_[a]}getVariableName(a){return this.getName(a,
$.P.VARIABLE)}getProcedureName(a){return this.getName(a,$.P.PROCEDURE)}getName(a,b){if(!this.nameDB_)throw Error("Name database is not defined. You must initialize `nameDB_` in your generator class and call `init` first.");return this.nameDB_.getName(a,b)}init(){this.definitions_=Object.create(null);this.functionNames_=Object.create(null)}scrub_(a,b){return b}finish(a){this.definitions_=Object.create(null);this.functionNames_=Object.create(null);return a}scrubNakedValue(a){return a}};var Aq=class extends Zo{constructor(a){super(a)}setMetrics_(a){if(this.isVisible()){var b=this.workspace_.getMetricsManager(),c=b.getScrollMetrics(),d=b.getViewMetrics();b=b.getAbsoluteMetrics();typeof a.y==="number"&&(this.workspace_.scrollY=-(c.top+(c.height-d.height)*a.y));this.workspace_.translate(this.workspace_.scrollX+b.left,this.workspace_.scrollY+b.top)}}getX(){if(!this.isVisible())return 0;var a=this.targetWorkspace.getMetricsManager(),b=a.getAbsoluteMetrics(),c=a.getViewMetrics();a=a.getToolboxMetrics();
return this.targetWorkspace.toolboxPosition===this.toolboxPosition_?this.targetWorkspace.getToolbox()?this.toolboxPosition_===E.LEFT?a.width:c.width-this.getWidth():this.toolboxPosition_===E.LEFT?0:c.width:this.toolboxPosition_===E.LEFT?0:c.width+b.left-this.getWidth()}getY(){return 0}position(){if(this.isVisible()&&this.targetWorkspace.isVisible()){var a=this.targetWorkspace.getMetricsManager().getViewMetrics();this.height_=a.height;var b=this.getWidth()-this.CORNER_RADIUS;this.setBackgroundPath(b,
a.height-2*this.CORNER_RADIUS);a=this.getX();b=this.getY();this.positionAt_(this.getWidth(),this.getHeight(),a,b)}}setBackgroundPath(a,b){var c=this.toolboxPosition_===E.RIGHT,d=a+this.CORNER_RADIUS;d=["M "+(c?d:0)+",0"];d.push("h",c?-a:a);d.push("a",this.CORNER_RADIUS,this.CORNER_RADIUS,0,0,c?0:1,c?-this.CORNER_RADIUS:this.CORNER_RADIUS,this.CORNER_RADIUS);d.push("v",Math.max(0,b));d.push("a",this.CORNER_RADIUS,this.CORNER_RADIUS,0,0,c?0:1,c?this.CORNER_RADIUS:-this.CORNER_RADIUS,this.CORNER_RADIUS);
d.push("h",c?a:-a);d.push("z");this.svgBackground_.setAttribute("d",d.join(" "))}scrollToStart(){var a;(a=this.workspace_.scrollbar)==null||a.setY(0)}wheel_(a){var b=qa(a);if(b.y){let c=this.workspace_.getMetricsManager(),d=c.getScrollMetrics();b=c.getViewMetrics().top-d.top+b.y;let e;(e=this.workspace_.scrollbar)==null||e.setY(b);wg(this.workspace_);of()}a.preventDefault();a.stopPropagation()}layout_(a){this.workspace_.scale=this.targetWorkspace.scale;var b=this.MARGIN,c=this.RTL?b:b+this.tabWidth_;
for(let d of a)d.getElement().moveBy(c,b),b+=d.getElement().getBoundingRectangle().getHeight()}getClientRect(){if(!this.svgGroup_||this.autoClose||!this.isVisible())return null;var a=this.svgGroup_.getBoundingClientRect(),b=a.left;return this.toolboxPosition_===E.LEFT?new cc(-1E9,1E9,-1E9,b+a.width):new cc(-1E9,1E9,b,1E9)}reflowInternal_(){this.workspace_.scale=this.getFlyoutScale();var a=this.getContents().reduce((b,c)=>Math.max(b,c.getElement().getBoundingRectangle().getWidth()),0);a+=this.MARGIN*
1.5+this.tabWidth_;a*=this.workspace_.scale;a+=Ic.scrollbarThickness;if(this.getWidth()!==a){if(this.RTL)for(let b of this.getContents()){let c=b.getElement().getBoundingRectangle().left,d=a/this.workspace_.scale-b.getElement().getBoundingRectangle().getWidth()-this.MARGIN-this.tabWidth_;b.getElement().moveBy(d-c,0)}this.targetWorkspace.scrollbar||this.autoClose||this.targetWorkspace.getFlyout()!==this||this.toolboxPosition_!==E.LEFT||this.targetWorkspace.translate(this.targetWorkspace.scrollX+a,
this.targetWorkspace.scrollY);this.width_=a;this.position();this.targetWorkspace.resizeContents();this.targetWorkspace.recordDragTargets()}}};Aq.registryName="verticalFlyout";A(y.FLYOUTS_VERTICAL_TOOLBOX,"default",Aq);var Bq=class extends Zo{constructor(a){super(a);this.horizontalLayout=!0}setMetrics_(a){if(this.isVisible()){var b=this.workspace_.getMetricsManager(),c=b.getScrollMetrics(),d=b.getViewMetrics();b=b.getAbsoluteMetrics();typeof a.x==="number"&&(this.workspace_.scrollX=-(c.left+(c.width-d.width)*a.x));this.workspace_.translate(this.workspace_.scrollX+b.left,this.workspace_.scrollY+b.top)}}getX(){return 0}getY(){if(!this.isVisible())return 0;var a=this.targetWorkspace.getMetricsManager(),b=a.getAbsoluteMetrics(),
c=a.getViewMetrics();a=a.getToolboxMetrics();var d=this.toolboxPosition_===E.TOP;return this.targetWorkspace.toolboxPosition===this.toolboxPosition_?this.targetWorkspace.getToolbox()?d?a.height:c.height-this.getHeight():d?0:c.height:d?0:c.height+b.top-this.getHeight()}position(){if(this.isVisible()&&this.targetWorkspace.isVisible()){var a=this.targetWorkspace.getMetricsManager().getViewMetrics();this.width_=a.width;a=a.width-2*this.CORNER_RADIUS;var b=this.getHeight()-this.CORNER_RADIUS;this.setBackgroundPath(a,
b);a=this.getX();b=this.getY();this.positionAt_(this.getWidth(),this.getHeight(),a,b)}}setBackgroundPath(a,b){var c=this.toolboxPosition_===E.TOP,d=["M 0,"+(c?0:this.CORNER_RADIUS)];c?(d.push("h",a+2*this.CORNER_RADIUS),d.push("v",b),d.push("a",this.CORNER_RADIUS,this.CORNER_RADIUS,0,0,1,-this.CORNER_RADIUS,this.CORNER_RADIUS),d.push("h",-a),d.push("a",this.CORNER_RADIUS,this.CORNER_RADIUS,0,0,1,-this.CORNER_RADIUS,-this.CORNER_RADIUS)):(d.push("a",this.CORNER_RADIUS,this.CORNER_RADIUS,0,0,1,this.CORNER_RADIUS,
-this.CORNER_RADIUS),d.push("h",a),d.push("a",this.CORNER_RADIUS,this.CORNER_RADIUS,0,0,1,this.CORNER_RADIUS,this.CORNER_RADIUS),d.push("v",b),d.push("h",-a-2*this.CORNER_RADIUS));d.push("z");this.svgBackground_.setAttribute("d",d.join(" "))}scrollToStart(){var a;(a=this.workspace_.scrollbar)==null||a.setX(this.RTL?Infinity:0)}wheel_(a){var b=qa(a);if(b=b.x||b.y){let c=this.workspace_.getMetricsManager(),d=c.getScrollMetrics();b=c.getViewMetrics().left-d.left+b;let e;(e=this.workspace_.scrollbar)==
null||e.setX(b);wg(this.workspace_);of()}a.preventDefault();a.stopPropagation()}layout_(a){this.workspace_.scale=this.targetWorkspace.scale;var b=this.MARGIN,c=b+this.tabWidth_;this.RTL&&(a=a.reverse());for(let d of a)a=d.getElement().getBoundingRectangle(),a=this.RTL?c+a.getWidth():c,d.getElement().moveBy(a,b),c+=d.getElement().getBoundingRectangle().getWidth()}getClientRect(){if(!this.svgGroup_||this.autoClose||!this.isVisible())return null;var a=this.svgGroup_.getBoundingClientRect(),b=a.top;return this.toolboxPosition_===
E.TOP?new cc(-1E9,b+a.height,-1E9,1E9):new cc(b,1E9,-1E9,1E9)}reflowInternal_(){this.workspace_.scale=this.getFlyoutScale();var a=this.getContents().reduce((b,c)=>Math.max(b,c.getElement().getBoundingRectangle().getHeight()),0);a+=this.MARGIN*1.5;a*=this.workspace_.scale;a+=Ic.scrollbarThickness;this.getHeight()!==a&&(this.targetWorkspace.scrollbar||this.autoClose||this.targetWorkspace.getFlyout()!==this||this.toolboxPosition_!==E.TOP||this.targetWorkspace.translate(this.targetWorkspace.scrollX,this.targetWorkspace.scrollY+
a),this.height_=a,this.position(),this.targetWorkspace.resizeContents(),this.targetWorkspace.recordDragTargets())}};A(y.FLYOUTS_HORIZONTAL_TOOLBOX,"default",Bq);var Cq=class extends zh{constructor(a,b,c,d,e){super(rg.SKIP_SETUP);this.defaultType="";this.variableTypes=[];this.variable=null;this.SERIALIZABLE=!0;this.menuGenerator_=Cq.dropdownCreate;this.defaultVariableName=typeof a==="string"?a:"";this.size_=new ic(0,0);a!==rg.SKIP_SETUP&&(e?this.configure_(e):this.setTypes(c,d),b&&this.setValidator(b))}configure_(a){super.configure_(a);this.setTypes(a.variableTypes,a.defaultType)}initModel(){var a=this.getSourceBlock();if(!a)throw new Dj;this.variable||(a=
$.Wd(a.workspace,null,this.defaultVariableName,this.defaultType),this.doValueUpdate_(a.getId()))}initView(){super.initView();n(this.fieldGroup_,"blocklyVariableField")}shouldAddBorderRect_(){var a=this.getSourceBlock();if(!a)throw new Dj;return super.shouldAddBorderRect_()&&(!this.getConstants().FIELD_DROPDOWN_NO_BORDER_RECT_SHADOW||a.type!=="variables_get")}fromXml(a){var b=this.getSourceBlock();if(!b)throw new Dj;var c=a.getAttribute("id"),d=a.textContent,e=a.getAttribute("variabletype")||a.getAttribute("variableType")||
"";b=$.Wd(b.workspace,c,d,e);if(e!==null&&e!==b.getType())throw Error("Serialized variable type with id '"+b.getId()+"' had type "+b.getType()+", and does not match variable field that references it: "+ae(a)+".");this.setValue(b.getId())}toXml(a){this.initModel();a.id=this.variable.getId();a.textContent=this.variable.getName();this.variable.getType()&&a.setAttribute("variabletype",this.variable.getType());return a}saveState(a){var b=this.saveLegacyState(Cq);if(b!==null)return b;this.initModel();b=
{id:this.variable.getId()};a&&(b.name=this.variable.getName(),b.type=this.variable.getType());return b}loadState(a){var b=this.getSourceBlock();if(!b)throw new Dj;this.loadLegacyState(Cq,a)||(a=$.Wd(b.workspace,a.id||null,a.name,a.type||""),this.setValue(a.getId()))}setSourceBlock(a){if(a.isShadow())throw Error("Variable fields are not allowed to exist on shadow blocks.");super.setSourceBlock(a)}getValue(){return this.variable?this.variable.getId():null}getText(){return this.variable?this.variable.getName():
""}getVariable(){return this.variable}getDefaultType(){return this.defaultType}getValidator(){return this.variable?this.validator_:null}doClassValidation_(a){if(a===null)return null;var b=this.getSourceBlock();if(!b)throw new Dj;b=$.Vd(b.workspace,a);if(!b)return console.warn("Variable id doesn't point to a real variable! ID was "+a),null;b=b.getType();return this.typeIsAllowed(b)?a:(console.warn("Variable type doesn't match this field!  Type was "+b),null)}doValueUpdate_(a){var b=this.getSourceBlock();
if(!b)throw new Dj;this.variable=$.Vd(b.workspace,a);super.doValueUpdate_(a)}typeIsAllowed(a){var b=this.getVariableTypes();if(!b)return!0;for(let c=0;c<b.length;c++)if(a===b[c])return!0;return!1}getVariableTypes(){if(this.variableTypes)return this.variableTypes;if(!this.sourceBlock_||this.sourceBlock_.isDeadOrDying())return[""];var a=this.sourceBlock_.workspace.getVariableMap().getTypes();if(this.sourceBlock_.isInFlyout){let b=this.sourceBlock_.workspace.getPotentialVariableMap();if(!b)return a;
a=Array.from(new Set([...a,...b.getTypes()]))}return a}setTypes(a=null,b=""){var c=this.getText();if(Array.isArray(a)){if(a.length===0)throw Error(`'variableTypes' of field variable ${c} was an empty list. If you want to include all variable types, pass 'null' instead.`);c=!1;for(let d=0;d<a.length;d++)a[d]===b&&(c=!0);if(!c)throw Error("Invalid default type '"+b+"' in the definition of a FieldVariable");}else if(a!==null)throw Error(`'variableTypes' was not an array or null in the definition of FieldVariable ${c}`);
this.defaultType=b;this.variableTypes=a}refreshVariableName(){this.forceRerender()}onItemSelected_(a,b){a=b.getValue();if(this.sourceBlock_&&!this.sourceBlock_.isDeadOrDying()){if(a==="RENAME_VARIABLE_ID"&&this.variable){$.Rd(this.sourceBlock_.workspace,this.variable);return}if(a==="DELETE_VARIABLE_ID"&&this.variable){a=this.variable.getWorkspace();$.$d(a,this.variable,this.sourceBlock_);return}}this.setValue(a)}referencesVariables(){return!0}static fromJson(a){return new this(hg(a.variable),void 0,
void 0,void 0,a)}static dropdownCreate(){if(!this.variable)throw Error("Tried to call dropdownCreate on a variable field with no variable selected.");var a=this.getText(),b=[],c=this.getSourceBlock();if(c&&!c.isDeadOrDying()){c=c.workspace;let f=this.getVariableTypes();for(let g=0;g<f.length;g++){let h=f[g],m=c.getVariableMap().getVariablesOfType(h);b=b.concat(m);if(c.isFlyout){var d=void 0,e=void 0;b=b.concat((e=(d=c.getPotentialVariableMap())==null?void 0:d.getVariablesOfType(h))!=null?e:[])}}}b.sort(Hd);
d=[];for(e=0;e<b.length;e++)d[e]=[b[e].getName(),b[e].getId()];d.push([$.C.RENAME_VARIABLE.replace("%1",a),"RENAME_VARIABLE_ID"]);$.C.DELETE_VARIABLE&&d.push([$.C.DELETE_VARIABLE.replace("%1",a),"DELETE_VARIABLE_ID"]);return d}getAriaValue(){return $.C.FIELD_LABEL_VARIABLE.replace("%1",super.getAriaValue())}};jh("field_variable",Cq);$.Dq=class extends qq{constructor(a,b,c){super(a,b,c)}initView(){super.initView();this.fieldGroup_&&n(this.fieldGroup_,"blocklyTextInputField")}doClassValidation_(a){return a===void 0?null:`${a}`}static fromJson(a){return new this(hg(a.text),void 0,a)}getAriaTypeName(){return this.ariaTypeName||$.C.ARIA_TYPE_FIELD_TEXT_INPUT}};jh("field_input",$.Dq);$.Dq.prototype.DEFAULT_VALUE="";var Eq=class extends qq{constructor(a,b,c,d,e,f){super(rg.SKIP_SETUP);this.min_=-Infinity;this.max_=Infinity;this.precision_=0;this.decimalPlaces=null;this.spellcheck_=!1;a!==rg.SKIP_SETUP&&(f?this.configure_(f):this.setConstraints(b,c,d),this.setValue(a),e&&this.setValidator(e))}configure_(a){super.configure_(a);this.setMinInternal(a.min);this.setMaxInternal(a.max);this.setPrecisionInternal(a.precision)}setConstraints(a,b,c){this.setMinInternal(a);this.setMaxInternal(b);this.setPrecisionInternal(c);
this.setValue(this.getValue())}setMin(a){this.setMinInternal(a);this.setValue(this.getValue())}setMinInternal(a){a==null?this.min_=-Infinity:(a=Number(a),isNaN(a)||(this.min_=a))}getMin(){return this.min_}setMax(a){this.setMaxInternal(a);this.setValue(this.getValue())}setMaxInternal(a){a==null?this.max_=Infinity:(a=Number(a),isNaN(a)||(this.max_=a))}getMax(){return this.max_}setPrecision(a){this.setPrecisionInternal(a);this.setValue(this.getValue())}setPrecisionInternal(a){this.precision_=Number(a)||
0;var b=String(this.precision_);b.includes("e")&&(b=this.precision_.toLocaleString("en-US",{maximumFractionDigits:20}));var c=b.indexOf(".");this.decimalPlaces=c===-1?a?0:null:b.length-c-1}getPrecision(){return this.precision_}doClassValidation_(a){if(a===null)return null;a=`${a}`.replace(/O/gi,"0");a=a.replace(/,/g,"");a=a.replace(/infinity/i,"Infinity");a=Number(a||0);if(isNaN(a))return null;a=Math.min(Math.max(a,this.min_),this.max_);this.precision_&&isFinite(a)&&(a=Math.round(a/this.precision_)*
this.precision_);this.decimalPlaces!==null&&(a=Number(a.toFixed(this.decimalPlaces)));return a}widgetCreate_(){var a=super.widgetCreate_();this.min_>-Infinity&&(a.min=`${this.min_}`);this.max_<Infinity&&(a.max=`${this.max_}`);return a}initView(){super.initView();this.fieldGroup_&&n(this.fieldGroup_,"blocklyNumberField")}static fromJson(a){return new this(a.value,void 0,void 0,void 0,void 0,a)}getAriaTypeName(){return this.ariaTypeName||$.C.ARIA_TYPE_FIELD_NUMBER}};jh("field_number",Eq);
Eq.prototype.DEFAULT_VALUE=0;var Fq=class extends xo{constructor(a,b,c){super(String(a!=null?a:""),b,c);this.EDITABLE=!1;this.SERIALIZABLE=!0}static fromJson(a){return new this(hg(a.text),void 0,a)}};jh("field_label_serializable",Fq);var Gq=class extends rg{constructor(a,b,c){super(rg.SKIP_SETUP);this.SERIALIZABLE=!0;this.value_=this.value_;this.checkChar=Gq.CHECK_CHAR;a!==rg.SKIP_SETUP&&(c&&this.configure_(c),this.setValue(a),b&&this.setValidator(b))}configure_(a){super.configure_(a);a.checkCharacter&&(this.checkChar=a.checkCharacter)}saveState(){var a=this.saveLegacyState(Gq);return a!==null?a:this.getValueBoolean()}initView(){super.initView();var a=this.getTextElement();n(this.fieldGroup_,"blocklyCheckboxField");a.style.display=
this.value_?"block":"none";this.recomputeAriaContext()}render_(){this.textContent_&&(this.textContent_.nodeValue=this.getDisplayText_());this.updateSize_(this.getConstants().FIELD_CHECKBOX_X_OFFSET)}getDisplayText_(){return this.checkChar}setCheckCharacter(a){this.checkChar=a||Gq.CHECK_CHAR;this.forceRerender()}showEditor_(){this.setValue(!this.value_)}doClassValidation_(a){return a===!0||a==="TRUE"?"TRUE":a===!1||a==="FALSE"?"FALSE":null}doValueUpdate_(a){this.value_=this.convertValueToBool(a);this.textElement_&&
(this.textElement_.style.display=this.value_?"block":"none");this.recomputeAriaContext()}getValue(){return this.value_?"TRUE":"FALSE"}getValueBoolean(){return this.value_}getText(){return String(this.convertValueToBool(this.value_))}convertValueToBool(a){return typeof a==="string"?a==="TRUE":!!a}getAriaTypeName(){return this.ariaTypeName||$.C.ARIA_TYPE_FIELD_CHECKBOX}getAriaValue(){return this.convertValueToBool(this.value_)?$.C.FIELD_LABEL_CHECKBOX_CHECKED:$.C.FIELD_LABEL_CHECKBOX_UNCHECKED}static fromJson(a){return new this(a.checked,
void 0,a)}recomputeAriaContext(){if(!super.recomputeAriaContext())return!1;var a=this.getFocusableElement();l(a,p.HIDDEN,!1);ya(a,Ka.CHECKBOX);var b=this.convertValueToBool(this.value_);l(a,p.CHECKED,b);b=this.getAriaTypeName();l(a,p.LABEL,b);return!0}};Gq.CHECK_CHAR="\u2713";jh("field_checkbox",Gq);Gq.prototype.DEFAULT_VALUE=!1;var Hq=class{constructor(a){this.draggable=a;this.dragTarget=null;this.revertShouldDelete=!1;a instanceof ji&&a.workspace.isFlyout&&(this.revertShouldDelete=!0);this.startLoc=a.getRelativeToSurfaceXY()}onDragStart(a){$.gd||$.B(!0);this.draggable=this.draggable.startDrag(a);this.startLoc=this.draggable.getRelativeToSurfaceXY();return this.draggable}onDrag(a,b){this.moveDraggable(a,b);if(a=a instanceof PointerEvent?a:null)a=new D(a.clientX,a.clientY),gi(this.draggable)&&this.draggable.setDeleteStyle(this.wouldDeleteDraggable(a,
this.draggable)),this.updateDragTarget(a)}updateDragTarget(a){a=this.draggable.workspace.getDragTarget(a);if(this.dragTarget!==a){let b;(b=this.dragTarget)==null||b.onDragExit(this.draggable);a==null||a.onDragEnter(this.draggable)}a==null||a.onDragOver(this.draggable);this.dragTarget=a}moveDraggable(a,b){b=this.pixelsToWorkspaceUnits(b);b=D.sum(this.startLoc,b);this.draggable.drag(b,a)}wouldDeleteDraggable(a,b){return(a=this.draggable.workspace.getDragTarget(a))&&this.draggable.workspace.getComponentManager().hasCapability(a.id,
Wk.Capability.DELETE_AREA)?a.wouldDelete(b):!1}onDragEnd(a){var b=$.gd,c=a instanceof PointerEvent?a:null;if(c){c=new D(c.clientX,c.clientY);if(this.draggable.workspace.getDragTarget(c)){var d;(d=this.dragTarget)==null||d.onDrop(this.draggable)}d=!1;this.shouldReturnToStart(c,this.draggable)&&(d=!0,this.draggable.revertDrag());(c=gi(this.draggable)&&this.wouldDeleteDraggable(c,this.draggable))&&gi(this.draggable)?(this.draggable.endDrag(a,no.DELETE),$.B(b),this.draggable.dispose()):this.draggable.endDrag(a,
d?no.REVERT:no.COMMIT);$.B(!1);!c&&ab(this.draggable)&&$.t().focusNode(this.draggable)}else this.draggable.endDrag(a,no.COMMIT),ab(this.draggable)&&$.t().focusNode(this.draggable)}onDragRevert(a){this.revertShouldDelete&&gi(this.draggable)?(this.draggable.endDrag(a,no.DELETE),this.draggable.dispose()):(this.draggable.revertDrag(),ab(this.draggable)&&$.t().focusNode(this.draggable))}shouldReturnToStart(a,b){return(a=this.draggable.workspace.getDragTarget(a))?a.shouldPreventMove(b):!1}pixelsToWorkspaceUnits(a){a=
new D(a.x/this.draggable.workspace.scale,a.y/this.draggable.workspace.scale);this.draggable.workspace.isMutator&&a.scale(1/this.draggable.workspace.options.parentWorkspace.scale);return a}};A(y.BLOCK_DRAGGER,"default",Hq);var Iq={};Iq.BlockDragStrategy=wo;Iq.BubbleDragStrategy=Jn;Iq.CommentDragStrategy=wn;Iq.Dragger=Hq;var Jq={};Jq.BottomRow=rq;Jq.ConstantProvider=nq;Jq.Drawer=oq;Jq.PathObject=vq;Jq.RenderInfo=uq;Jq.Renderer=wq;Jq.RightConnectionShape=sq;Jq.StatementInput=sk;Jq.TopRow=tq;Bk();var Kq={};Kq.registerCleanup=gk;Kq.registerCollapse=jk;Kq.registerCollapseExpandBlock=uk;Kq.registerComment=rk;Kq.registerCommentCreate=Ak;Kq.registerCommentDelete=yk;Kq.registerCommentDuplicate=zk;Kq.registerCommentOptions=function(){zk();yk();Ak()};Kq.registerDefaultOptions=Bk;Kq.registerDelete=wk;Kq.registerDeleteAll=ok;Kq.registerDisable=vk;Kq.registerDuplicate=pk;Kq.registerExpand=kk;Kq.registerHelp=xk;Kq.registerInline=tk;Kq.registerRedo=fk;Kq.registerUndo=ek;var Lq=class{canConnect(a,b,c,d){return this.canConnectWithReason(a,b,c,d)===Un.CAN_CONNECT}canConnectWithReason(a,b,c,d){var e=this.doSafetyChecks(a,b);return e!==Un.CAN_CONNECT?e:this.doTypeChecks(a,b)?c&&!this.doDragChecks(a,b,d||0)?Un.REASON_DRAG_CHECKS_FAILED:Un.CAN_CONNECT:Un.REASON_CHECKS_FAILED}getErrorMessage(a,b,c){switch(a){case Un.REASON_SELF_CONNECTION:return"Attempted to connect a block to itself.";case Un.REASON_DIFFERENT_WORKSPACES:return"Blocks not on same workspace.";case Un.REASON_WRONG_TYPE:return"Attempt to connect incompatible types.";
case Un.REASON_TARGET_NULL:return"Target connection is null.";case Un.REASON_CHECKS_FAILED:return"Connection checks failed. "+(b+" expected "+b.getCheck()+", found "+c.getCheck());case Un.REASON_SHADOW_PARENT:return"Connecting non-shadow to shadow block.";case Un.REASON_DRAG_CHECKS_FAILED:return"Drag checks failed.";case Un.REASON_PREVIOUS_AND_OUTPUT:return"Block would have an output and a previous connection.";default:return"Unknown connection failure: this should never happen!"}}doSafetyChecks(a,
b){if(!a||!b)return Un.REASON_TARGET_NULL;if(a.isSuperior()){var c=a.getSourceBlock();var d=b.getSourceBlock();var e=b}else d=a.getSourceBlock(),c=b.getSourceBlock(),e=a,a=b;return c===d?Un.REASON_SELF_CONNECTION:e.type!==Zn[a.type]?Un.REASON_WRONG_TYPE:c.workspace!==d.workspace?Un.REASON_DIFFERENT_WORKSPACES:c.isShadow()&&!d.isShadow()?Un.REASON_SHADOW_PARENT:e.type===G.OUTPUT_VALUE&&d.previousConnection&&d.previousConnection.isConnected()||e.type===G.PREVIOUS_STATEMENT&&d.outputConnection&&d.outputConnection.isConnected()?
Un.REASON_PREVIOUS_AND_OUTPUT:Un.CAN_CONNECT}doTypeChecks(a,b){a=a.getCheck();b=b.getCheck();if(!a||!b)return!0;for(let c=0;c<a.length;c++)if(b.includes(a[c]))return!0;return!1}doDragChecks(a,b,c){if(a.distanceFrom(b)>c||b.getSourceBlock().isInsertionMarker())return!1;switch(b.type){case G.PREVIOUS_STATEMENT:return this.canConnectToPrevious_(a,b);case G.OUTPUT_VALUE:if(b.isConnected()&&!b.targetBlock().isInsertionMarker()||a.isConnected())return!1;break;case G.INPUT_VALUE:if(b.isConnected()&&!b.targetBlock().isMovable()&&
!b.targetBlock().isShadow())return!1;break;case G.NEXT_STATEMENT:if(b.isConnected()&&!a.getSourceBlock().nextConnection&&!b.targetBlock().isShadow()&&b.targetBlock().nextConnection||b.targetBlock()&&!b.targetBlock().isMovable()&&!b.targetBlock().isShadow())return!1;break;default:return!1}return nl.includes(b)?!1:!0}canConnectToPrevious_(a,b){if(a.targetConnection||nl.includes(b))return!1;if(!b.targetConnection)return!0;a=b.targetBlock();return a.isInsertionMarker()?!a.getPreviousBlock():!1}};
A(y.CONNECTION_CHECKER,"default",Lq);var Mq=class{load(a,b){a=new Ii(b.getWorkspace(),b.targetWorkspace,a,!1);a.show();return new Co(a,"button")}gapForItem(a,b){return b}disposeItem(a){a=a.getElement();a instanceof Ii&&a.dispose()}getType(){return"button"}};A(y.FLYOUT_INFLATER,"button",Mq);var Nq={};Nq.Bubble=Ln;Nq.MiniWorkspaceBubble=Mn;Nq.TextBubble=yo;Nq.TextInputBubble=Sn;var Oq=class{constructor(){this.permanentlyDisabledBlocks=new Set;this.listeners=new Map;this.capacityWrapper=this.filterFlyoutBasedOnCapacity.bind(this)}load(a,b){this.setFlyout(b);var c=this.createBlock(a,b.getWorkspace());c.isEnabled()?this.updateStateBasedOnCapacity(c):this.permanentlyDisabledBlocks.add(c);c.getDescendants(!1).forEach(e=>{e.isInFlyout=!0;var f=e.getFocusableElement(),g=e.pathObject.svgPath;g!==f&&(l(g,p.HIDDEN,!0),ya(g,Ka.NONE));e===c?ya(f,Ka.OPTION):(l(f,p.HIDDEN,!0),ya(f,Ka.NONE))});
a=c.getIcons().filter(e=>{var f;return(f=e.isClickableInFlyout)==null?void 0:f.call(e,b.autoClose)}).map(e=>e.getFocusableElement().id).filter(e=>!!e);var d=c.getConnections_(!0).map(e=>e.id);a=[...a,...d];a.length&&l(c.getFocusableElement(),p.OWNS,a);this.addBlockListeners(c);return new Co(c,"block")}createBlock(a,b){a.blockxml?(a=typeof a.blockxml==="string"?$.vc(a.blockxml):a.blockxml,b=Ng(a,b)):(a.enabled===void 0&&(a.enabled=a.disabled!=="true"&&a.disabled!==!0),a.disabledReasons===void 0&&a.enabled===
!1&&(a.disabledReasons=["MANUALLY_DISABLED"]),"x"in a&&delete a.x,"y"in a&&delete a.y,b=de(a,b));return b}gapForItem(a,b){if(a.gap)var c=parseInt(String(a.gap));else a.blockxml&&(a=typeof a.blockxml==="string"?$.vc(a.blockxml):a.blockxml,c=parseInt(a.getAttribute("gap")));return!c||isNaN(c)?b:c}disposeItem(a){a=a.getElement();a instanceof ji&&(this.removeListeners(a.id),this.permanentlyDisabledBlocks.delete(a),a.dispose(!1,!1))}removeListeners(a){var b;((b=this.listeners.get(a))!=null?b:[]).forEach(c=>
la(c));this.listeners.delete(a)}setFlyout(a){if(this.flyout!==a){if(this.flyout){let c;(c=this.flyout.targetWorkspace)==null||c.removeChangeListener(this.capacityWrapper)}this.flyout=a;var b;(b=this.flyout.targetWorkspace)==null||b.addChangeListener(this.capacityWrapper)}}updateStateBasedOnCapacity(a){for(var b,c,d=(b=this.flyout)==null?void 0:(c=b.targetWorkspace)==null?void 0:c.isCapacityAvailable(ub(a));a;)a.setDisabledReason(!d,"WORKSPACE_AT_BLOCK_CAPACITY"),a=a.getNextBlock()}addBlockListeners(a){var b=
[];b.push(k(a.getSvgRoot(),"pointerdown",a,c=>{var d,e,f=(d=this.flyout)==null?void 0:(e=d.targetWorkspace)==null?void 0:e.getGesture(c);f&&this.flyout&&(f.setStartBlock(a),f.handleFlyoutStart(c,this.flyout))}));b.push(ka(a.getSvgRoot(),"pointermove",null,()=>{var c,d;((c=this.flyout)==null?0:(d=c.targetWorkspace)==null?0:d.isDragging())||a.addSelect()}));b.push(ka(a.getSvgRoot(),"pointerleave",null,()=>{var c,d;((c=this.flyout)==null?0:(d=c.targetWorkspace)==null?0:d.isDragging())||a.removeSelect()}));
this.listeners.set(a.id,b)}filterFlyoutBasedOnCapacity(a){!this.flyout||a&&a.type!==v.BLOCK_CREATE&&a.type!==v.BLOCK_DELETE||this.flyout.getWorkspace().getTopBlocks(!1).forEach(b=>{this.permanentlyDisabledBlocks.has(b)||this.updateStateBasedOnCapacity(b)})}getType(){return"block"}};A(y.FLYOUT_INFLATER,"block",Oq);var Pq={};Pq.ConstantProvider=cq;Pq.Drawer=eq;Pq.HighlightConstantProvider=fq;Pq.Highlighter=dq;Pq.InlineInput=gq;Pq.PathObject=jq;Pq.RenderInfo=iq;Pq.Renderer=kq;Pq.StatementInput=hq;var Qq={};Qq.RenderInfo=lq;Qq.Renderer=mq;var Rq=new Gn("zelos",{colour_blocks:{colourPrimary:"#CF63CF",colourSecondary:"#C94FC9",colourTertiary:"#BD42BD"},list_blocks:{colourPrimary:"#9966FF",colourSecondary:"#855CD6",colourTertiary:"#774DCB"},logic_blocks:{colourPrimary:"#4C97FF",colourSecondary:"#4280D7",colourTertiary:"#3373CC"},loop_blocks:{colourPrimary:"#0fBD8C",colourSecondary:"#0DA57A",colourTertiary:"#0B8E69"},math_blocks:{colourPrimary:"#59C059",colourSecondary:"#46B946",colourTertiary:"#389438"},procedure_blocks:{colourPrimary:"#FF6680",
colourSecondary:"#FF4D6A",colourTertiary:"#FF3355"},text_blocks:{colourPrimary:"#FFBF00",colourSecondary:"#E6AC00",colourTertiary:"#CC9900"},variable_blocks:{colourPrimary:"#FF8C1A",colourSecondary:"#FF8000",colourTertiary:"#DB6E00"},variable_dynamic_blocks:{colourPrimary:"#FF8C1A",colourSecondary:"#FF8000",colourTertiary:"#DB6E00"},hat_blocks:{colourPrimary:"#4C97FF",colourSecondary:"#4280D7",colourTertiary:"#3373CC",hat:"cap"}},{colour_category:{colour:"#CF63CF"},list_category:{colour:"#9966FF"},
logic_category:{colour:"#4C97FF"},loop_category:{colour:"#0fBD8C"},math_category:{colour:"#59C059"},procedure_category:{colour:"#FF6680"},text_category:{colour:"#FFBF00"},variable_category:{colour:"#FF8C1A"},variable_dynamic_category:{colour:"#FF8C1A"}});var Sq={Classic:Hn,Zelos:Rq};var Tq=class{constructor(a,b,c){this.id_=a.toolboxitemid||Lb();this.level_=(this.parent_=c||null)?this.parent_.getLevel()+1:0;this.toolboxItemDef_=a;this.parentToolbox_=b;this.workspace_=this.parentToolbox_.getWorkspace()}init(){}getDiv(){return null}getClickTarget(){return null}getId(){return this.id_}getParent(){return null}getLevel(){return this.level_}isSelectable(){return!1}isCollapsible(){return!1}dispose(){}setVisible_(){}getFocusableElement(){var a=this.getDiv();if(!a)throw Error("Trying to access toolbox item before DOM is initialized.");
if(!(a instanceof HTMLElement))throw Error("Toolbox item div is unexpectedly not an HTML element.");return a}getFocusableTree(){return this.parentToolbox_}onNodeFocus(){this.getFocusableElement().scrollIntoView({block:"nearest",inline:"nearest"})}onNodeBlur(){}canBeFocused(){return!0}getParentToolbox(){return this.parentToolbox_}};var Uq=class extends Tq{constructor(a,b,c){super(a,b,c);this.colour_=this.name_="";this.labelDom_=this.iconDom_=this.rowContents_=this.rowDiv_=this.htmlDiv_=null;this.isDisabled_=this.isHidden_=!1;this.flyoutItems_=[];this.cssConfig_=this.makeDefaultCssConfig_()}init(){this.parseCategoryDef_(this.toolboxItemDef_);this.parseContents_(this.toolboxItemDef_);this.createDom_();this.toolboxItemDef_.hidden==="true"&&this.hide()}makeDefaultCssConfig_(){return{container:"blocklyToolboxCategoryContainer",row:"blocklyToolboxCategory",
rowcontentcontainer:"blocklyTreeRowContentContainer",icon:"blocklyToolboxCategoryIcon",label:"blocklyToolboxCategoryLabel",contents:"blocklyToolboxCategoryGroup",selected:"blocklyToolboxSelected",openicon:"blocklyToolboxCategoryIconOpen",closedicon:"blocklyToolboxCategoryIconClosed"}}parseContents_(a){if("custom"in a)this.flyoutItems_=a.custom;else if(a=a.contents)for(let b=0;b<a.length;b++){let c=a[b];Array.isArray(this.flyoutItems_)&&this.flyoutItems_.push(c)}}parseCategoryDef_(a){this.name_="name"in
a?hg(a.name):"";this.colour_=this.getColour_(a);Object.assign(this.cssConfig_,a.cssconfig||a.cssConfig)}createDom_(){this.htmlDiv_=this.createContainer_();ya(this.htmlDiv_,Ka.TREEITEM);l(this.htmlDiv_,p.SELECTED,!1);l(this.htmlDiv_,p.LEVEL,this.level_+1);this.rowDiv_=this.createRowContainer_();this.rowDiv_.style.pointerEvents="auto";this.htmlDiv_.appendChild(this.rowDiv_);this.rowContents_=this.createRowContentsContainer_();this.rowContents_.style.pointerEvents="none";this.rowDiv_.appendChild(this.rowContents_);
this.iconDom_=this.createIconDom_();ya(this.iconDom_,Ka.NONE);this.rowContents_.appendChild(this.iconDom_);this.labelDom_=this.createLabelDom_(this.name_);this.rowContents_.appendChild(this.labelDom_);var a=this.labelDom_.getAttribute("id");a&&l(this.htmlDiv_,p.LABELLEDBY,a);this.addColourBorder_(this.colour_);return this.htmlDiv_}createContainer_(){var a=document.createElement("div");a.tabIndex=-1;a.id=this.getId();var b=this.cssConfig_.container;b&&n(a,b);return a}createRowContainer_(){var a=document.createElement("div"),
b=this.cssConfig_.row;b&&n(a,b);b=`${Uq.nestedPadding*this.getLevel()}px`;this.workspace_.RTL?a.style.paddingRight=b:a.style.paddingLeft=b;return a}createRowContentsContainer_(){var a=document.createElement("div"),b=this.cssConfig_.rowcontentcontainer;b&&n(a,b);return a}createIconDom_(){var a=document.createElement("span");if(!this.parentToolbox_.isHorizontal()){let b=this.cssConfig_.icon;b&&n(a,b)}a.style.display="inline-block";return a}createLabelDom_(a){var b=document.createElement("span");b.setAttribute("id",
this.getId()+".label");b.textContent=a;(a=this.cssConfig_.label)&&n(b,a);return b}refreshTheme(){this.colour_=this.getColour_(this.toolboxItemDef_);this.addColourBorder_(this.colour_)}addColourBorder_(a){a&&(a=Uq.borderWidth+"px solid "+(a||"#ddd"),this.workspace_.RTL?this.rowDiv_.style.borderRight=a:this.rowDiv_.style.borderLeft=a)}getColour_(a){var b=a.categorystyle||a.categoryStyle;if((a=a.colour)&&b)console.warn('Toolbox category "'+this.name_+'" must not have both a style and a colour');else{if(b)return this.getColourfromStyle(b);
if(a)return this.parseColour(a)}return""}getColour(){return this.colour_}getColourfromStyle(a){var b=this.workspace_.getTheme();if(a&&b){if((b=b.categoryStyles[a])&&b.colour)return this.parseColour(b.colour);console.warn('Style "'+a+'" must exist and contain a colour value')}return""}getClickTarget(){return this.rowDiv_}parseColour(a){a=hg(a);if(a==null||a==="")return"";var b=Number(a);if(isNaN(b)){if(b=Zf(a))return b;console.warn('Toolbox category "'+this.name_+'" has unrecognized colour attribute: '+
a);return""}return eg(b)}openIcon_(a){if(a){var b=this.cssConfig_.closedicon;b&&La(a,b);(b=this.cssConfig_.openicon)&&n(a,b)}}closeIcon_(a){if(a){var b=this.cssConfig_.openicon;b&&La(a,b);(b=this.cssConfig_.closedicon)&&n(a,b)}}setVisible_(a){this.htmlDiv_.style.display=a?"block":"none";this.isHidden_=!a;this.parentToolbox_.getSelectedItem()===this&&this.parentToolbox_.clearSelection()}hide(){this.setVisible_(!1)}show(){this.setVisible_(!0)}isVisible(){return!this.isHidden_&&this.allAncestorsExpanded_()}allAncestorsExpanded_(){for(var a=
this;a.getParent();)if(a=a.getParent(),!a.isExpanded())return!1;return!0}isSelectable(){return this.isVisible()&&!this.isDisabled_}onClick(){}setSelected(a){if(this.rowDiv_){var b=this.cssConfig_.selected;if(a){let c=this.parseColour(Uq.defaultBackgroundColour);this.rowDiv_.style.backgroundColor=this.colour_||c;b&&n(this.rowDiv_,b)}else this.rowDiv_.style.backgroundColor="",b&&Ma(this.rowDiv_,b);l(this.htmlDiv_,p.SELECTED,a)}}setDisabled(a){this.isDisabled_=a;this.getDiv().setAttribute("disabled",
`${a}`);a?this.getDiv().setAttribute("disabled","true"):this.getDiv().removeAttribute("disabled")}getName(){return this.name_}getParent(){return this.parent_}getDiv(){return this.htmlDiv_}onNodeFocus(){super.onNodeFocus();this.getParentToolbox().getSelectedItem()!==this&&this.getParentToolbox().setSelectedItem(this)}getContents(){return this.flyoutItems_}updateFlyoutContents(a){this.flyoutItems_=[];this.toolboxItemDef_=typeof a==="string"?{kind:this.toolboxItemDef_.kind,custom:a,id:this.toolboxItemDef_.id,
categorystyle:this.toolboxItemDef_.categorystyle,colour:this.toolboxItemDef_.colour,cssconfig:this.toolboxItemDef_.cssconfig,hidden:this.toolboxItemDef_.hidden}:{kind:this.toolboxItemDef_.kind,name:"name"in this.toolboxItemDef_?this.toolboxItemDef_.name:"",contents:Ec(a),id:this.toolboxItemDef_.id,categorystyle:this.toolboxItemDef_.categorystyle,colour:this.toolboxItemDef_.colour,cssconfig:this.toolboxItemDef_.cssconfig,hidden:this.toolboxItemDef_.hidden};this.parseContents_(this.toolboxItemDef_)}dispose(){Oa(this.htmlDiv_)}};
Uq.registrationName="category";Uq.nestedPadding=19;Uq.borderWidth=8;Uq.defaultBackgroundColour="#57e";ta('\n.blocklyToolboxCategory:not(.blocklyToolboxSelected):hover {\n  background-color: rgba(255, 255, 255, .2);\n}\n\n.blocklyToolbox[layout="h"] .blocklyToolboxCategoryContainer {\n  margin: 1px 5px 1px 0;\n}\n\n.blocklyToolbox[dir="RTL"][layout="h"] .blocklyToolboxCategoryContainer {\n  margin: 1px 0 1px 5px;\n}\n\n.blocklyToolboxCategory {\n  height: 22px;\n  line-height: 22px;\n  margin-bottom: 3px;\n  padding-right: 8px;\n  white-space: nowrap;\n}\n\n.blocklyToolbox[dir="RTL"] .blocklyToolboxCategory {\n  margin-left: 8px;\n  padding-right: 0;\n}\n\n.blocklyToolboxCategoryIcon {\n  background-image: url(<<<PATH>>>/sprites.svg);\n  height: 16px;\n  vertical-align: middle;\n  visibility: hidden;\n  width: 16px;\n}\n\n.blocklyToolboxCategoryIconClosed {\n  background-position: -32px -1px;\n}\n\n.blocklyToolbox[dir="RTL"] .blocklyToolboxCategoryIconClosed {\n  background-position: 0 -1px;\n}\n\n.blocklyToolboxSelected>.blocklyToolboxCategoryIconClosed {\n  background-position: -32px -17px;\n}\n\n.blocklyToolbox[dir="RTL"] .blocklyToolboxSelected>.blocklyToolboxCategoryIconClosed {\n  background-position: 0 -17px;\n}\n\n.blocklyToolboxCategoryIconOpen {\n  background-position: -16px -1px;\n}\n\n.blocklyToolboxSelected>.blocklyToolboxCategoryIconOpen {\n  background-position: -16px -17px;\n}\n\n.blocklyToolboxCategoryLabel {\n  cursor: default;\n  font: 16px sans-serif;\n  padding: 0 3px;\n  vertical-align: middle;\n}\n\n.blocklyToolboxDelete .blocklyToolboxCategoryLabel {\n  cursor: url("<<<PATH>>>/handdelete.cur"), auto;\n}\n\n.blocklyToolboxSelected .blocklyToolboxCategoryLabel {\n  color: #fff;\n}\n');
A(y.TOOLBOX_ITEM,Uq.registrationName,Uq);var Vq=class extends Tq{constructor(a,b){super(a,b);this.cssConfig_={container:"blocklyTreeSeparator"};this.htmlDiv=null;Object.assign(this.cssConfig_,a.cssconfig||a.cssConfig)}init(){this.createDom_()}createDom_(){var a=document.createElement("div");a.id=this.getId();var b=this.cssConfig_.container;b&&n(a,b);ya(a,Ka.NONE);return this.htmlDiv=a}getDiv(){return this.htmlDiv}dispose(){Oa(this.htmlDiv)}canBeFocused(){return!1}};Vq.registrationName="sep";ta('\n.blocklyTreeSeparator {\n  border-bottom: solid #e5e5e5 1px;\n  height: 0;\n  margin: 5px 0;\n}\n\n.blocklyToolbox[layout="h"] .blocklyTreeSeparator {\n  border-right: solid #e5e5e5 1px;\n  border-bottom: none;\n  height: auto;\n  margin: 0 5px 0 5px;\n  padding: 5px 0;\n  width: 0;\n}\n');
A(y.TOOLBOX_ITEM,Vq.registrationName,Vq);var Wq=class extends Uq{constructor(a,b,c){super(a,b,c);this.subcategoriesDiv_=null;this.expanded_=!1;this.toolboxItems_=[]}makeDefaultCssConfig_(){var a=super.makeDefaultCssConfig_();a.contents="blocklyToolboxCategoryGroup";return a}parseContents_(a){if("custom"in a)this.flyoutItems_=a.custom;else{let b=a.contents;if(b){this.flyoutItems_=[];a=!0;for(let c=0;c<b.length;c++){let d=b[c];!Gb(y.TOOLBOX_ITEM,d.kind)||d.kind.toLowerCase()===Vq.registrationName&&a?(this.flyoutItems_.push(d),a=!0):(this.createToolboxItem(d),
a=!1)}}}}createToolboxItem(a){var b=a.kind;b.toUpperCase()==="CATEGORY"&&Gc(a)&&(b=Wq.registrationName);a=new (Fb(y.TOOLBOX_ITEM,b,void 0))(a,this.parentToolbox_,this);this.toolboxItems_.push(a)}init(){super.init();this.setExpanded(this.toolboxItemDef_.expanded==="true"||this.toolboxItemDef_.expanded===!0)}createDom_(){super.createDom_();var a=this.getChildToolboxItems();this.subcategoriesDiv_=this.createSubCategoriesDom_(a);ya(this.subcategoriesDiv_,Ka.GROUP);this.htmlDiv_.appendChild(this.subcategoriesDiv_);
this.closeIcon_(this.iconDom_);l(this.htmlDiv_,p.EXPANDED,!1);return this.htmlDiv_}createIconDom_(){var a=document.createElement("span");if(!this.parentToolbox_.isHorizontal()){let b=this.cssConfig_.icon;b&&n(a,b);a.style.visibility="visible"}a.style.display="inline-block";return a}createSubCategoriesDom_(a){var b=document.createElement("div");b.style.display="none";var c=this.cssConfig_.contents;c&&n(b,c);for(c=0;c<a.length;c++){let d=a[c];d.init();let e=d.getDiv();b.appendChild(e);if(d.getClickTarget){let f;
(f=d.getClickTarget())==null||f.setAttribute("id",d.getId())}}return b}setExpanded(a){this.expanded_!==a&&((this.expanded_=a)?(this.subcategoriesDiv_.style.display="block",this.openIcon_(this.iconDom_)):(this.setFlyoutVisible(!1),this.subcategoriesDiv_.style.display="none",this.closeIcon_(this.iconDom_)),l(this.htmlDiv_,p.EXPANDED,a),this.parentToolbox_.handleToolboxItemResize())}setVisible_(a){this.htmlDiv_.style.display=a?"block":"none";var b=this.getChildToolboxItems();for(let c=0;c<b.length;c++)b[c].setVisible_(a);
this.isHidden_=!a;this.parentToolbox_.getSelectedItem()===this&&this.parentToolbox_.clearSelection()}isExpanded(){return this.expanded_}isCollapsible(){return!0}onClick(){if(this.flyoutItems_.length>0){var a=this.getParentToolbox();let b;a=a.getSelectedItem()===this&&((b=a.getFlyout())==null?void 0:b.isVisible());if(this.expanded_&&!a){this.setFlyoutVisible(!0);return}}this.toggleExpanded()}setFlyoutVisible(a){var b;(b=this.parentToolbox_.getFlyout())==null||b.setVisible(a)}toggleExpanded(){this.setExpanded(!this.expanded_)}getDiv(){return this.htmlDiv_}getChildToolboxItems(){return this.toolboxItems_}};
Wq.registrationName="collapsibleCategory";A(y.TOOLBOX_ITEM,Wq.registrationName,Wq);var Xq=class extends Bo{constructor(a){super();this.id="toolbox";this.contentsDiv_=this.HtmlDiv=null;this.isVisible_=!1;this.height_=this.width_=0;this.flyout=null;this.contents=new Map;this.previouslySelectedItem_=this.selectedItem_=null;this.boundEvents_=[];this.mouseDown=!1;this.navigator=new Wo(this);this.workspace_=a;this.toolboxDef_=a.options.languageTree||{contents:[]};this.horizontalLayout=a.options.horizontalLayout;this.RTL=a.options.RTL;this.toolboxPosition=a.options.toolboxPosition}onShortcut(){return!1}init(){var a=
this.workspace_,b=a.getParentSvg();this.flyout=this.createFlyout_();this.HtmlDiv=this.createDom_(this.workspace_);var c=this.flyout.createDom("svg");a.getInjectionDiv().insertBefore(c,b);n(c,"blocklyToolboxFlyout");this.setVisible(!0);this.flyout.init(a);this.render(this.toolboxDef_);a=a.getThemeManager();a.subscribe(this.HtmlDiv,"toolboxBackgroundColour","background-color");a.subscribe(this.HtmlDiv,"toolboxForegroundColour","color");this.workspace_.getComponentManager().addComponent({component:this,
weight:Wk.ComponentWeight.TOOLBOX_WEIGHT,capabilities:[Wk.Capability.AUTOHIDEABLE,Wk.Capability.DELETE_AREA,Wk.Capability.DRAG_TARGET]});$.t().registerTree(this,!0)}createDom_(a){a=a.getParentSvg();var b=this.createContainer_();b.id=Lb();this.contentsDiv_=this.createContentsContainer_();ya(this.contentsDiv_,Ka.TREE);b.appendChild(this.contentsDiv_);var c;(c=a.parentNode)==null||c.insertBefore(b,a);this.attachEvents_(b,this.contentsDiv_);return b}createContainer_(){var a=document.createElement("div");
a.setAttribute("layout",this.isHorizontal()?"h":"v");n(a,"blocklyToolbox");a.setAttribute("dir",this.RTL?"RTL":"LTR");return a}createContentsContainer_(){var a=document.createElement("div");n(a,"blocklyToolboxCategoryGroup");this.isHorizontal()&&(a.style.flexDirection="row");return a}attachEvents_(a,b){var c=k(a,"pointerdown",this,this.onClick_,!1);this.boundEvents_.push(c);a=ka(a,"pointerup",this,()=>{this.mouseDown=!1});this.boundEvents_.push(a);b=k(b,"keydown",this,this.onKeyDown_,!1);this.boundEvents_.push(b)}onClick_(a){var b=
()=>{$.t().focusNode(this);this.clearSelection();lb.hideChaff(!1);a.preventDefault()};this.mouseDown=!0;if(oa(a)||a.target===this.HtmlDiv)b();else{var c=a.target.getAttribute("id");c&&(c=this.getToolboxItemById(c),c==null?0:c.isSelectable())&&(c.onClick(a),c===this.getSelectedItem()?b():(this.setSelectedItem(c),lb.hideChaff(!0)))}ha=null}onKeyDown_(a){var b=!1;switch(a.key){case "ArrowLeft":b=this.toggleSelectedItem(!1);break;case "ArrowRight":b=this.toggleSelectedItem(!0);break;case "Escape":$.t().focusTree(this.getWorkspace()),
b=!0}b&&(a.preventDefault(),a.stopPropagation())}createFlyout_(){var a=this.workspace_,b=a.copyOptionsForFlyout();b.toolboxPosition=a.options.toolboxPosition;return new (a.horizontalLayout?Jb(y.FLYOUTS_HORIZONTAL_TOOLBOX,a.options,!0):Jb(y.FLYOUTS_VERTICAL_TOOLBOX,a.options,!0))(b)}render(a){this.toolboxDef_=a;this.contents.forEach(b=>b.dispose());this.contents.clear();this.renderContents_(a.contents);this.position();this.handleToolboxItemResize()}renderContents_(a){var b=document.createDocumentFragment();
for(let d=0;d<a.length;d++)this.createToolboxItem(a[d],b);var c;(c=this.contentsDiv_)==null||c.appendChild(b)}createToolboxItem(a,b){var c=a.kind;c.toUpperCase()==="CATEGORY"&&Gc(a)&&(c=Wq.registrationName);if(c=Hb(y.TOOLBOX_ITEM,c.toLowerCase())){a=new c(a,this);a.init();this.addToolboxItem_(a);(c=a.getDiv())&&b.appendChild(c);let d;(d=a.getClickTarget())==null||d.setAttribute("id",a.getId())}}addToolboxItem_(a){this.contents.set(a.getId(),a);if(a.isCollapsible()){a=a.getChildToolboxItems();for(let b=
0;b<a.length;b++)this.addToolboxItem_(a[b])}}getToolboxItems(){return[...this.contents.values()]}addStyle(a){a&&this.HtmlDiv&&n(this.HtmlDiv,a)}removeStyle(a){a&&this.HtmlDiv&&Ma(this.HtmlDiv,a)}getClientRect(){if(!this.HtmlDiv||!this.isVisible_)return null;var a=this.HtmlDiv.getBoundingClientRect(),b=a.top,c=b+a.height,d=a.left;a=d+a.width;return this.toolboxPosition===E.TOP?new cc(-1E7,c,-1E7,1E7):this.toolboxPosition===E.BOTTOM?new cc(b,1E7,-1E7,1E7):this.toolboxPosition===E.LEFT?new cc(-1E7,1E7,
-1E7,a):new cc(-1E7,1E7,d,1E7)}onDragEnter(){si.mover.isMoving()||this.updateCursorDeleteStyle_(!0)}onDragExit(){si.mover.isMoving()||this.updateCursorDeleteStyle_(!1)}onDrop(){si.mover.isMoving()||this.updateCursorDeleteStyle_(!1)}updateWouldDelete_(a){a!==this.wouldDelete_&&(this.updateCursorDeleteStyle_(!1),this.wouldDelete_=a,this.updateCursorDeleteStyle_(!0))}updateCursorDeleteStyle_(a){var b=this.wouldDelete_?"blocklyToolboxDelete":"blocklyToolboxGrab";a?this.addStyle(b):this.removeStyle(b)}getToolboxItemById(a){return this.contents.get(a)||
null}getWidth(){return this.width_}getHeight(){return this.height_}getFlyout(){return this.flyout}getWorkspace(){return this.workspace_}getSelectedItem(){return this.selectedItem_}getPreviouslySelectedItem(){return this.previouslySelectedItem_}isHorizontal(){return this.horizontalLayout}position(){var a=this.workspace_.getMetrics(),b=this.HtmlDiv;if(b){this.horizontalLayout?(b.style.left="0",b.style.height="auto",b.style.width="100%",this.height_=b.offsetHeight,this.width_=a.viewWidth,this.toolboxPosition===
E.TOP?b.style.top="0":b.style.bottom="0"):(this.toolboxPosition===E.RIGHT?b.style.right="0":b.style.left="0",b.style.height="100%",this.width_=b.offsetWidth,this.height_=a.viewHeight);var c;(c=this.flyout)==null||c.position()}}handleToolboxItemResize(){if(this.HtmlDiv){var a=this.workspace_,b=this.HtmlDiv.getBoundingClientRect(),c=this.getFlyout(),d=this.toolboxPosition===E.LEFT?a.scrollX+b.width+(c&&!c.autoClose?c.getWidth():0):a.scrollX;b=this.toolboxPosition===E.TOP?a.scrollY+b.height+(c&&!c.autoClose?
c.getHeight():0):a.scrollY;a.translate(d,b);tb(a)}}clearSelection(){this.setSelectedItem(null)}refreshTheme(){this.contents.forEach(a=>{a.refreshTheme&&a.refreshTheme()})}refreshSelection(){if(this.selectedItem_&&this.selectedItem_.isSelectable()&&this.selectedItem_.getContents().length){let a;(a=this.flyout)==null||a.show(this.selectedItem_.getContents())}}setVisible(a){this.isVisible_!==a&&(this.HtmlDiv&&(this.HtmlDiv.style.display=a?"block":"none"),this.isVisible_=a,this.workspace_.recordDragTargets())}autoHide(a){!a&&
this.flyout&&this.flyout.autoClose&&this.clearSelection()}setSelectedItem(a){var b=this.selectedItem_;!a&&!b||a&&!ve(a)||(this.shouldDeselectItem_(b,a)&&b!==null&&this.deselectItem_(b),this.shouldSelectItem_(b,a)&&a!==null&&this.selectItem_(b,a),this.updateFlyout_(b,a),this.fireSelectEvent(b,a))}shouldDeselectItem_(a,b){return a!==null&&(!a.isCollapsible()||a!==b)}shouldSelectItem_(a,b){return b!==null&&b!==a}deselectItem_(a){this.selectedItem_=null;this.previouslySelectedItem_=a;a.setSelected(!1);
l(this.contentsDiv_,p.ACTIVEDESCENDANT,"")}selectItem_(a,b){this.selectedItem_=b;this.previouslySelectedItem_=a;b.setSelected(!0);l(this.contentsDiv_,p.ACTIVEDESCENDANT,b.getId())}selectItemByPosition(a){(a=this.getToolboxItems()[a])&&this.setSelectedItem(a)}updateFlyout_(a,b){if(b&&(a!==b||b.isCollapsible())&&b.getContents().length){let c;(c=this.flyout)==null||c.show(b.getContents());let d;(d=this.flyout)==null||d.scrollToStart()}else{let c;(c=this.flyout)==null||c.hide()}}fireSelectEvent(a,b){var c=
a&&a.getName(),d=b&&b.getName();a===b&&(d=null);a=new (u(v.TOOLBOX_ITEM_SELECT))(c,d,this.workspace_.id);w(a)}toggleSelectedItem(a){var b,c;return tj(this.selectedItem_)&&((b=this.selectedItem_)==null?0:b.isCollapsible())&&((c=this.selectedItem_)==null?void 0:c.isExpanded())!==a?(this.selectedItem_.toggleExpanded(),!0):!1}dispose(){this.workspace_.getComponentManager().removeComponent("toolbox");var a;(a=this.flyout)==null||a.dispose();this.contents.forEach(b=>b.dispose());for(a=0;a<this.boundEvents_.length;a++)la(this.boundEvents_[a]);
this.boundEvents_=[];this.contents.clear();this.HtmlDiv&&(this.workspace_.getThemeManager().unsubscribe(this.HtmlDiv),Oa(this.HtmlDiv));$.t().unregisterTree(this)}getFocusableElement(){if(!this.HtmlDiv)throw Error("Toolbox DOM has not yet been created.");return this.HtmlDiv}getFocusableTree(){return this}onNodeFocus(){}onNodeBlur(){}canBeFocused(){return!0}getRootFocusableNode(){return this}getRestoredFocusableNode(a){if(!a||a===this){let b;return(b=this.getToolboxItems().find(c=>c.isSelectable()))!=
null?b:null}return null}getNestedTrees(){return[]}lookUpFocusableNode(a){return this.getToolboxItemById(a)}onTreeFocus(a){a!==this?this.getSelectedItem()===a||this.mouseDown||this.setSelectedItem(a):this.clearSelection()}onTreeBlur(a){var b;a&&a===((b=this.flyout)==null?void 0:b.getWorkspace())||this.autoHide(!1)}getNavigator(){return this.navigator}};ta('\n.blocklyToolboxDelete {\n  cursor: url("<<<PATH>>>/handdelete.cur"), auto;\n}\n\n.blocklyToolboxGrab {\n  cursor: url("<<<PATH>>>/handclosed.cur"), auto;\n  cursor: grabbing;\n  cursor: -webkit-grabbing;\n}\n\n/* Category tree in Toolbox. */\n.blocklyToolbox {\n  box-sizing: border-box;\n  user-select: none;\n  -ms-user-select: none;\n  -webkit-user-select: none;\n  background-color: #ddd;\n  overflow-x: visible;\n  overflow-y: auto;\n  padding: 4px 0 4px 0;\n  position: absolute;\n  z-index: 70;  /* so blocks go under toolbox when dragging */\n  -webkit-tap-highlight-color: transparent;  /* issue #1345 */\n}\n\n.blocklyToolboxCategoryGroup {\n  display: flex;\n  flex-wrap: wrap;\n  flex-direction: column;\n}\n\n.blocklyToolboxCategoryGroup:focus {\n  outline: none;\n}\n');
A(y.TOOLBOX,"default",Xq);var Yq=G.INPUT_VALUE,Zq=G.OUTPUT_VALUE,$q=G.NEXT_STATEMENT,ar=G.PREVIOUS_STATEMENT,br=E.TOP,cr=E.BOTTOM,dr=E.LEFT,er=E.RIGHT;Qp.prototype.newBlock=function(a,b){return new ho(this,a,b)};$h.prototype.newBlock=function(a,b){return new ji(this,a,b)};Qp.prototype.newComment=function(a){return new eh(this,a)};$h.prototype.newComment=function(a){return new dh(this,a)};$h.newTrashcan=function(a){return new Vp(a)};Mn.prototype.newWorkspaceSvg=function(a){return new $h(a)};
$.Cj.prototype.populateProcedures=function(a){a=zj(a);a=a[0].concat(a[1]);for(let b=0;b<a.length;b++)this.getName(a[b][0],$.Cj.NameType.PROCEDURE)};var R={};R.Block=ho;R.BlockFlyoutInflater=Oq;R.BlockNavigationPolicy=Io;R.BlockSvg=ji;R.Blocks=zb;R.BubbleNavigationPolicy=Jo;R.ButtonFlyoutInflater=Mq;R.COLLAPSED_FIELD_NAME="_TEMP_COLLAPSED_FIELD";R.COLLAPSED_INPUT_NAME="_TEMP_COLLAPSED_INPUT";R.COLLAPSE_CHARS=30;R.CodeGenerator=$.zq;R.CollapsibleToolboxCategory=Wq;
R.CommentBarButtonNavigationPolicy=Ko;R.CommentEditorNavigationPolicy=Lo;R.ComponentManager=Wk;R.Connection=Un;R.ConnectionChecker=Lq;R.ConnectionDB=Tn;R.ConnectionNavigationPolicy=Mo;R.ConnectionType=G;R.ContextMenu=sn;R.ContextMenuItems=Kq;R.ContextMenuRegistry=dk;R.Css=Zk;R.DELETE_VARIABLE_ID="DELETE_VARIABLE_ID";R.DeleteArea=Bo;R.Direction=ti;R.DragDisposition=no;R.DragTarget=Ao;R.DropDownDiv=mn;R.Events=N;R.Extensions=Pn;R.Field=rg;R.FieldCheckbox=Gq;R.FieldDropdown=zh;R.FieldImage=pq;
R.FieldLabel=xo;R.FieldLabelSerializable=Fq;R.FieldNavigationPolicy=No;R.FieldNumber=Eq;R.FieldTextInput=$.Dq;R.FieldVariable=Cq;R.Flyout=Zo;R.FlyoutButton=Ii;R.FlyoutButtonNavigationPolicy=Go;R.FlyoutItem=Co;R.FlyoutMetricsManager=Eo;R.FlyoutNavigator=Xo;R.FlyoutSeparator=Fo;R.FlyoutSeparatorNavigationPolicy=Ho;R.FocusManager=$a;R.FocusableTreeTraverser=hl;R.Generator=$.zq;R.Gesture=ap;R.Grid=Vj;R.HorizontalFlyout=Bq;R.INPUT_VALUE=Yq;R.IconNavigationPolicy=Oo;R.Input=bo;
R.InsertionMarkerPreviewer=xq;R.KeyboardMover=si;R.KeyboardNavigationController=dn;R.LabelFlyoutInflater=aq;R.Menu=Ig;R.MenuItem=Kg;R.MetricsManager=Do;R.MoveIndicator=En;R.Msg=$.C;R.NEXT_STATEMENT=$q;R.Names=$.Cj;R.NavigationDirection=Ro;R.Navigator=Uo;R.OPPOSITE_TYPE=Zn;R.OUTPUT_VALUE=Zq;R.Options=In;R.PREVIOUS_STATEMENT=ar;R.PROCEDURE_CATEGORY_NAME="PROCEDURE";R.Procedures=hp;R.RENAME_VARIABLE_ID="RENAME_VARIABLE_ID";R.RenderedConnection=Ri;R.Scrollbar=Ic;R.ScrollbarPair=Zj;
R.SeparatorFlyoutInflater=Yo;R.ShortcutItems=to;R.ShortcutRegistry=x;R.TOOLBOX_AT_BOTTOM=cr;R.TOOLBOX_AT_LEFT=dr;R.TOOLBOX_AT_RIGHT=er;R.TOOLBOX_AT_TOP=br;R.Theme=Gn;R.ThemeManager=Op;R.Themes=Sq;R.Toast=mi;R.Toolbox=Xq;R.ToolboxCategory=Uq;R.ToolboxItem=Tq;R.ToolboxItemNavigationPolicy=Vo;R.ToolboxNavigator=Wo;R.ToolboxSeparator=Vq;R.Tooltip=on;R.Touch=Ek;R.Trashcan=Vp;R.UnattachedFieldError=Dj;R.VARIABLE_CATEGORY_NAME="VARIABLE";R.VARIABLE_DYNAMIC_CATEGORY_NAME="VARIABLE_DYNAMIC";R.VERSION="13.4.0";
R.VariableMap=Up;R.VariableModel=Tp;R.Variables=en;R.VariablesDynamic=Pp;R.VerticalFlyout=Aq;R.WidgetDiv=rn;R.Workspace=Qp;R.WorkspaceAudio=Rp;R.WorkspaceCommentNavigationPolicy=Po;R.WorkspaceDragger=$o;R.WorkspaceNavigationPolicy=Qo;R.WorkspaceSvg=$h;R.Xml=Cn;R.ZoomControls=Jl;R.blockAnimations=io;R.blockRendering=Np;R.browserEvents=Tk;R.bubbles=Nq;R.bumpObjects=ko;R.clipboard=lo;R.comments=mo;R.common=ol;R.config=$.Og;
R.constants={COLLAPSED_FIELD_NAME:"_TEMP_COLLAPSED_FIELD",COLLAPSED_INPUT_NAME:"_TEMP_COLLAPSED_INPUT",MANUALLY_DISABLED:"MANUALLY_DISABLED"};R.defineBlocksWithJsonArray=xb;R.dialog=Ul;R.dragging=Iq;R.fieldRegistry=Dn;R.geras=Pq;R.getFocusManager=$.t;R.getMainWorkspace=mb;R.getSelected=ob;R.hasBubble=xd;R.hideChaff=function(a){lb.hideChaff(a)};R.icons=dp;
R.inject=function(a,b){var c=null;c=typeof a==="string"?document.getElementById(a)||document.querySelector(a):a;var d;if(!document.contains(c)&&document!==((d=c)==null?void 0:d.ownerDocument))throw Error("Error: container is not in current document");a=new In(b||{});d=document.createElement("div");n(d,"injectionDiv");(b==null?0:b.rtl)&&n(d,"blocklyRTL");ya(d,Ka.APPLICATION);c.appendChild(d);b=Wj(d,a);var e=Xj(d,b,a);bk(e);nb(e);tb(e);d.addEventListener("focusin",function(){nb(e)});k(d,"keydown",null,
Bb);Ea(d);return e};R.inputs=yq;R.isBoundedElement=ei;R.isCopyable=fi;R.isDeletable=gi;R.isDraggable=hi;R.isIcon=Ih;R.isObservable=xj;R.isPaster=function(a){return a&&typeof a.paste==="function"};R.isRenderedElement=function(a){return a&&typeof a.getSvgRoot==="function"};R.isSelectable=bb;R.isSerializable=Vc;R.isVariableBackedParameterModel=Ad;R.keyboardNavigationController=Nd;R.layers={BLOCK:50,BUBBLE:100};R.navigateBlock=sj;R.procedures=hp;R.registry=ql;R.renderManagement=Ql;R.serialization=$p;
R.setLocale=Xb;R.setParentContainer=sb;R.svgResize=tb;R.thrasos=Qq;R.uiPosition=Dl;R.utils=Rn;R.zelos=Jq;$.__chunk_blockly=R;
$.__chunk_blockly.__namespace__=$;
return $.__chunk_blockly;
}));


//# sourceMappingURL=blockly_compressed.js.map

;
/* ===== Buch: app/codeventure/static/vendor/blockly/msg/de.js ===== */
/* eslint-disable */
;(function(root, factory) {
  if (typeof define === 'function' && define.amd) { // AMD
    define([], factory);
  } else if (typeof exports === 'object') { // Node.js
    module.exports = factory();
  } else { // Browser
    var messages = factory();
    for (var key in messages) {
      root.Blockly.Msg[key] = messages[key];
    }
  }
}(this, function() {
// This file was automatically generated.  Do not modify.

'use strict';

var Blockly = Blockly || { Msg: Object.create(null) };

Blockly.Msg["ADD_COMMENT"] = "Kommentar hinzufügen";
Blockly.Msg["ALT_KEY"] = "Alt";  // untranslated
Blockly.Msg["ANNOUNCE_CANT_SCROLL_FURTHER"] = "Can't scroll further.";  // untranslated
Blockly.Msg["ANNOUNCE_MOVE_AFTER"] = "Moving %1 after %2.";  // untranslated
Blockly.Msg["ANNOUNCE_MOVE_AROUND"] = "Moving %1 around %2.";  // untranslated
Blockly.Msg["ANNOUNCE_MOVE_BEFORE"] = "Moving %1 before %2.";  // untranslated
Blockly.Msg["ANNOUNCE_MOVE_CANCELED"] = "Canceled movement.";  // untranslated
Blockly.Msg["ANNOUNCE_MOVE_INSIDE"] = "Moving %1 inside %2.";  // untranslated
Blockly.Msg["ANNOUNCE_MOVE_OF"] = "%1 of %2";  // untranslated
Blockly.Msg["ANNOUNCE_MOVE_TO"] = "Moving %1 to %2.";  // untranslated
Blockly.Msg["ANNOUNCE_MOVE_WORKSPACE"] = "Moving %1 on workspace.";  // untranslated
Blockly.Msg["ANNOUNCE_SCROLLED_DOWN"] = "Scrolled down.";  // untranslated
Blockly.Msg["ANNOUNCE_SCROLLED_LEFT"] = "Scrolled left.";  // untranslated
Blockly.Msg["ANNOUNCE_SCROLLED_RIGHT"] = "Scrolled right.";  // untranslated
Blockly.Msg["ANNOUNCE_SCROLLED_UP"] = "Scrolled up.";  // untranslated
Blockly.Msg["ARIA_LABEL_ADD_ELSE_IF"] = "Add else if";  // untranslated
Blockly.Msg["ARIA_LABEL_ADD_INPUT"] = "Add input";  // untranslated
Blockly.Msg["ARIA_LABEL_ADD_LIST_ITEM"] = "Add list item";  // untranslated
Blockly.Msg["ARIA_LABEL_ADD_TEXT"] = "Add text";  // untranslated
Blockly.Msg["ARIA_LABEL_BUTTON"] = "button";  // untranslated
Blockly.Msg["ARIA_LABEL_COMMENT"] = "Comment";  // untranslated
Blockly.Msg["ARIA_LABEL_COMMENT_COLLAPSE"] = "Collapse Comment";  // untranslated
Blockly.Msg["ARIA_LABEL_COMMENT_EXPAND"] = "Expand Comment";  // untranslated
Blockly.Msg["ARIA_LABEL_FIELD_ANGLE"] = "%1 degrees";  // untranslated
Blockly.Msg["ARIA_LABEL_HEADING"] = "heading";  // untranslated
Blockly.Msg["ARIA_LABEL_REMOVE_ELSE_IF"] = "Remove else if";  // untranslated
Blockly.Msg["ARIA_LABEL_REMOVE_INPUT"] = "Remove input";  // untranslated
Blockly.Msg["ARIA_LABEL_REMOVE_LIST_ITEM"] = "Remove list item";  // untranslated
Blockly.Msg["ARIA_LABEL_REMOVE_TEXT"] = "Remove text";  // untranslated
Blockly.Msg["ARIA_LABEL_TRASH_EMPTY"] = "Trash, currently empty";  // untranslated
Blockly.Msg["ARIA_TYPE_FIELD_ANGLE"] = "angle";  // untranslated
Blockly.Msg["ARIA_TYPE_FIELD_BITMAP"] = "pixel image";  // untranslated
Blockly.Msg["ARIA_TYPE_FIELD_CHECKBOX"] = "checkbox";  // untranslated
Blockly.Msg["ARIA_TYPE_FIELD_COLOUR"] = "color";  // untranslated
Blockly.Msg["ARIA_TYPE_FIELD_DATE"] = "date";  // untranslated
Blockly.Msg["ARIA_TYPE_FIELD_DROPDOWN"] = "dropdown";  // untranslated
Blockly.Msg["ARIA_TYPE_FIELD_GRID"] = "grid dropdown";  // untranslated
Blockly.Msg["ARIA_TYPE_FIELD_IMAGE"] = "image";  // untranslated
Blockly.Msg["ARIA_TYPE_FIELD_INPUT"] = "input";  // untranslated
Blockly.Msg["ARIA_TYPE_FIELD_NUMBER"] = "number";  // untranslated
Blockly.Msg["ARIA_TYPE_FIELD_TEXT_INPUT"] = "text";  // untranslated
Blockly.Msg["ARIA_TYPE_FIELD_TEXT_INPUT_ARGUMENT"] = "input name";  // untranslated
Blockly.Msg["ARIA_TYPE_FIELD_TEXT_INPUT_PROCEDURE"] = "function name";  // untranslated
Blockly.Msg["BACKSPACE_KEY"] = "Backspace";  // untranslated
Blockly.Msg["BLOCK_LABEL_BEGIN_PREFIX"] = "Begin %1";  // untranslated
Blockly.Msg["BLOCK_LABEL_BEGIN_STACK"] = "Begin stack";  // untranslated
Blockly.Msg["BLOCK_LABEL_COLLAPSED"] = "collapsed";  // untranslated
Blockly.Msg["BLOCK_LABEL_CONTAINER"] = "container";  // untranslated
Blockly.Msg["BLOCK_LABEL_DISABLED"] = "disabled";  // untranslated
Blockly.Msg["BLOCK_LABEL_HAS_BRANCHES"] = "has %1 branches";  // untranslated
Blockly.Msg["BLOCK_LABEL_HAS_INPUT"] = "has input";  // untranslated
Blockly.Msg["BLOCK_LABEL_HAS_INPUTS"] = "has inputs";  // untranslated
Blockly.Msg["BLOCK_LABEL_REPLACEABLE"] = "replaceable";  // untranslated
Blockly.Msg["BLOCK_LABEL_STACK_BLOCKS"] = "%1 stack blocks";  // untranslated
Blockly.Msg["BLOCK_LABEL_STATEMENT"] = "statement";  // untranslated
Blockly.Msg["BLOCK_LABEL_TOOLBOX_CATEGORY"] = "%1 category";  // untranslated
Blockly.Msg["BLOCK_LABEL_VALUE"] = "value";  // untranslated
Blockly.Msg["BUBBLE_LABEL_COMMENT"] = "Comment: %1";  // untranslated
Blockly.Msg["BUBBLE_LABEL_DEFAULT"] = "Bubble";  // untranslated
Blockly.Msg["BUBBLE_LABEL_WARNING"] = "Warning: %1";  // untranslated
Blockly.Msg["CANNOT_DELETE_VARIABLE_PROCEDURE"] = "Die Variable „%1“ kann nicht gelöscht werden, da sie Teil der Definition der Funktion „%2“ ist.";
Blockly.Msg["CAPS_LOCK_KEY"] = "Caps Lock";  // untranslated
Blockly.Msg["CHANGE_VALUE_TITLE"] = "Wert ändern:";
Blockly.Msg["CHROME_OS"] = "ChromeOS";  // untranslated
Blockly.Msg["CLEAN_UP"] = "Bausteine aufräumen";
Blockly.Msg["CLOSE"] = "Close";  // untranslated
Blockly.Msg["CLOSE_BACKPACK"] = "Close backpack";  // untranslated
Blockly.Msg["COLLAPSED_WARNINGS_WARNING"] = "Eingeklappte Blöcke enthalten Warnungen.";
Blockly.Msg["COLLAPSE_ALL"] = "Alle Bausteine zusammenfalten";
Blockly.Msg["COLLAPSE_BLOCK"] = "Baustein zusammenfalten";
Blockly.Msg["COLOUR_BLEND_COLOUR1"] = "Farbe 1";
Blockly.Msg["COLOUR_BLEND_COLOUR2"] = "und Farbe 2";
Blockly.Msg["COLOUR_BLEND_HELPURL"] = "https://meyerweb.com/eric/tools/color-blend/#:::rgbp";  // untranslated
Blockly.Msg["COLOUR_BLEND_RATIO"] = "im Verhältnis";
Blockly.Msg["COLOUR_BLEND_TITLE"] = "mische";
Blockly.Msg["COLOUR_BLEND_TOOLTIP"] = "Vermischt 2 Farben mit konfigurierbarem Farbverhältnis (0.0 - 1.0).";
Blockly.Msg["COLOUR_PICKER_HELPURL"] = "https://de.wikipedia.org/wiki/Farbe";
Blockly.Msg["COLOUR_PICKER_TOOLTIP"] = "Wähle eine Farbe aus der Palette.";
Blockly.Msg["COLOUR_RANDOM_HELPURL"] = "http://randomcolour.com";  // untranslated
Blockly.Msg["COLOUR_RANDOM_TITLE"] = "zufällige Farbe";
Blockly.Msg["COLOUR_RANDOM_TOOLTIP"] = "Erzeugt eine Farbe nach dem Zufallsprinzip.";
Blockly.Msg["COLOUR_RGB_BLUE"] = "blau";
Blockly.Msg["COLOUR_RGB_GREEN"] = "grün";
Blockly.Msg["COLOUR_RGB_HELPURL"] = "https://www.december.com/html/spec/colorpercompact.html";  // untranslated
Blockly.Msg["COLOUR_RGB_RED"] = "rot";
Blockly.Msg["COLOUR_RGB_TITLE"] = "Farbe aus";
Blockly.Msg["COLOUR_RGB_TOOLTIP"] = "Erzeugt eine Farbe mit selbst definierten Rot-, Grün- und Blauwerten. Alle Werte müssen zwischen 0 und 100 liegen.";
Blockly.Msg["COMMAND_KEY"] = "Command";  // untranslated
Blockly.Msg["CONTEXT_MENU_KEY"] = "≣ Menu";  // untranslated
Blockly.Msg["CONTROLS_FLOW_STATEMENTS_HELPURL"] = "https://de.wikipedia.org/wiki/Kontrollstruktur";
Blockly.Msg["CONTROLS_FLOW_STATEMENTS_OPERATOR_BREAK"] = "die Schleife abbrechen";
Blockly.Msg["CONTROLS_FLOW_STATEMENTS_OPERATOR_CONTINUE"] = "sofort mit nächstem Schleifendurchlauf fortfahren";
Blockly.Msg["CONTROLS_FLOW_STATEMENTS_TOOLTIP_BREAK"] = "Die umgebende Schleife beenden.";
Blockly.Msg["CONTROLS_FLOW_STATEMENTS_TOOLTIP_CONTINUE"] = "Diese Anweisung abbrechen und mit dem nächsten Schleifendurchlauf fortfahren.";
Blockly.Msg["CONTROLS_FLOW_STATEMENTS_WARNING"] = "Warnung: Dieser Baustein kann nur in einer Schleife verwendet werden.";
Blockly.Msg["CONTROLS_FOREACH_HELPURL"] = "https://de.wikipedia.org/wiki/For-Schleife";
Blockly.Msg["CONTROLS_FOREACH_TITLE"] = "für jeden Wert %1 aus der Liste %2";
Blockly.Msg["CONTROLS_FOREACH_TOOLTIP"] = "Führt eine Anweisung für jeden Wert in der Liste aus und setzt dabei die Variable \"%1\" auf den aktuellen Listenwert.";
Blockly.Msg["CONTROLS_FOR_HELPURL"] = "https://de.wikipedia.org/wiki/For-Schleife";
Blockly.Msg["CONTROLS_FOR_TITLE"] = "zähle %1 von %2 bis %3 in Schritten von %4";
Blockly.Msg["CONTROLS_FOR_TOOLTIP"] = "Zählt die Variable \"%1\" von einem Startwert bis zu einem Endwert und führt für jeden Wert eine Anweisung aus.";
Blockly.Msg["CONTROLS_IF_ELSEIF_TOOLTIP"] = "Eine weitere Bedingung hinzufügen.";
Blockly.Msg["CONTROLS_IF_ELSE_TOOLTIP"] = "Eine sonst-Bedingung hinzufügen. Führt eine Anweisung aus, falls keine Bedingung zutrifft.";
Blockly.Msg["CONTROLS_IF_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/IfElse";  // untranslated
Blockly.Msg["CONTROLS_IF_IF_TOOLTIP"] = "Hinzufügen, entfernen oder sortieren von Sektionen";
Blockly.Msg["CONTROLS_IF_MSG_ELSE"] = "sonst";
Blockly.Msg["CONTROLS_IF_MSG_ELSEIF"] = "sonst falls";
Blockly.Msg["CONTROLS_IF_MSG_IF"] = "falls";
Blockly.Msg["CONTROLS_IF_TOOLTIP_1"] = "Führt eine Anweisung aus, falls eine Bedingung wahr ist.";
Blockly.Msg["CONTROLS_IF_TOOLTIP_2"] = "Führt die erste Anweisung aus, falls eine Bedingung wahr ist. Führt ansonsten die zweite Anweisung aus.";
Blockly.Msg["CONTROLS_IF_TOOLTIP_3"] = "Führt die erste Anweisung aus, falls die erste Bedingung wahr ist. Führt ansonsten die zweite Anweisung aus, falls die zweite Bedingung wahr ist.";
Blockly.Msg["CONTROLS_IF_TOOLTIP_4"] = "Führe die erste Anweisung aus, falls die erste Bedingung wahr ist.  Führt ansonsten die zweite Anweisung aus, falls die zweite Bedingung wahr ist. Führt die dritte Anweisung aus, falls keine der beiden Bedingungen wahr ist.";
Blockly.Msg["CONTROLS_REPEAT_HELPURL"] = "https://de.wikipedia.org/wiki/For-Schleife";
Blockly.Msg["CONTROLS_REPEAT_INPUT_DO"] = "mache";
Blockly.Msg["CONTROLS_REPEAT_TITLE"] = "wiederhole %1-mal:";
Blockly.Msg["CONTROLS_REPEAT_TOOLTIP"] = "Eine Anweisung mehrfach ausführen.";
Blockly.Msg["CONTROLS_WHILEUNTIL_HELPURL"] = "https://de.wikipedia.org/wiki/Schleife_(Programmierung)#Kopfgesteuerte_Schleife";
Blockly.Msg["CONTROLS_WHILEUNTIL_OPERATOR_UNTIL"] = "wiederhole bis";
Blockly.Msg["CONTROLS_WHILEUNTIL_OPERATOR_WHILE"] = "wiederhole solange";
Blockly.Msg["CONTROLS_WHILEUNTIL_TOOLTIP_UNTIL"] = "Führt Anweisungen aus, solange die Bedingung unwahr ist.";
Blockly.Msg["CONTROLS_WHILEUNTIL_TOOLTIP_WHILE"] = "Führt Anweisungen aus, solange die Bedingung wahr ist.";
Blockly.Msg["CONTROL_KEY"] = "Control";  // untranslated
Blockly.Msg["COPY_ALL_TO_BACKPACK"] = "Copy All Blocks to Backpack";  // untranslated
Blockly.Msg["COPY_SHORTCUT"] = "Copy";  // untranslated
Blockly.Msg["COPY_TO_BACKPACK"] = "Copy to Backpack";  // untranslated
Blockly.Msg["CURRENT_BLOCK_ANNOUNCEMENT"] = "Current block: %1";  // untranslated
Blockly.Msg["CUT_SHORTCUT"] = "Cut";  // untranslated
Blockly.Msg["DELETE_ALL_BLOCKS"] = "Alle %1 Bausteine löschen?";
Blockly.Msg["DELETE_BLOCK"] = "Baustein löschen";
Blockly.Msg["DELETE_KEY"] = "Delete";  // untranslated
Blockly.Msg["DELETE_VARIABLE"] = "Die Variable „%1“ löschen";
Blockly.Msg["DELETE_VARIABLE_CONFIRMATION"] = "%1 Verwendungen der Variable „%2“ löschen?";
Blockly.Msg["DELETE_X_BLOCKS"] = "%1 Bausteine löschen";
Blockly.Msg["DIALOG_CANCEL"] = "Abbrechen";
Blockly.Msg["DIALOG_OK"] = "Okay";
Blockly.Msg["DISABLE_BLOCK"] = "Baustein deaktivieren";
Blockly.Msg["DUPLICATE_BLOCK"] = "Kopieren";
Blockly.Msg["DUPLICATE_COMMENT"] = "Kommentar duplizieren";
Blockly.Msg["EDIT_BLOCK_CONTENTS"] = "Edit Block contents";  // untranslated
Blockly.Msg["EMPTY_BACKPACK"] = "Empty Backpack";  // untranslated
Blockly.Msg["ENABLE_BLOCK"] = "Baustein aktivieren";
Blockly.Msg["END_KEY"] = "End";  // untranslated
Blockly.Msg["ENTER_KEY"] = "Enter";  // untranslated
Blockly.Msg["ESCAPE"] = "Escape";  // untranslated
Blockly.Msg["EXPAND_ALL"] = "Alle Bausteine entfalten";
Blockly.Msg["EXPAND_BLOCK"] = "Baustein entfalten";
Blockly.Msg["EXTERNAL_INPUTS"] = "externe Eingänge";
Blockly.Msg["FIELD_BITMAP_ARIA_VALUE"] = "%1 by %2, %3 pixels on";  // untranslated
Blockly.Msg["FIELD_BITMAP_BUTTON_LABEL_CLEAR"] = "Clear";  // untranslated
Blockly.Msg["FIELD_BITMAP_BUTTON_LABEL_RANDOMIZE"] = "Randomize";  // untranslated
Blockly.Msg["FIELD_BITMAP_PIXEL_LABEL"] = "%1, row %2, column %3";  // untranslated
Blockly.Msg["FIELD_BITMAP_PIXEL_OFF"] = "off";  // untranslated
Blockly.Msg["FIELD_BITMAP_PIXEL_ON"] = "on";  // untranslated
Blockly.Msg["FIELD_LABEL_CHECKBOX_CHECKED"] = "Checked";  // untranslated
Blockly.Msg["FIELD_LABEL_CHECKBOX_UNCHECKED"] = "Not checked";  // untranslated
Blockly.Msg["FIELD_LABEL_EDIT_PREFIX"] = "Edit %1";  // untranslated
Blockly.Msg["FIELD_LABEL_EMPTY"] = "empty";  // untranslated
Blockly.Msg["FIELD_LABEL_OPTION_INDEX"] = "Option %1";  // untranslated
Blockly.Msg["FIELD_LABEL_VARIABLE"] = "Variable '%1'";  // untranslated
Blockly.Msg["FIELD_MULTILINEINPUT_FINISH_EDITING"] = "Finish editing";  // untranslated
Blockly.Msg["FIELD_MULTILINEINPUT_NEW_LINE"] = "New line";  // untranslated
Blockly.Msg["HELP"] = "Hilfe";
Blockly.Msg["HELP_PROMPT"] = "Press %1 for help on keyboard controls.";  // untranslated
Blockly.Msg["HOME_KEY"] = "Home";  // untranslated
Blockly.Msg["ICON_LABEL_COMMENT_CLOSED"] = "Open Comment";  // untranslated
Blockly.Msg["ICON_LABEL_COMMENT_OPEN"] = "Close Comment";  // untranslated
Blockly.Msg["ICON_LABEL_DEFAULT"] = "Icon";  // untranslated
Blockly.Msg["ICON_LABEL_MUTATOR_CLOSED"] = "Edit this block";  // untranslated
Blockly.Msg["ICON_LABEL_MUTATOR_OPEN"] = "Close block editor";  // untranslated
Blockly.Msg["ICON_LABEL_WARNING_CLOSED"] = "Open Warning";  // untranslated
Blockly.Msg["ICON_LABEL_WARNING_OPEN"] = "Close Warning";  // untranslated
Blockly.Msg["INLINE_INPUTS"] = "interne Eingänge";
Blockly.Msg["INPUT_LABEL_CONDITION"] = "condition";  // untranslated
Blockly.Msg["INPUT_LABEL_CONDITION_A"] = "first condition";  // untranslated
Blockly.Msg["INPUT_LABEL_CONDITION_B"] = "second condition";  // untranslated
Blockly.Msg["INPUT_LABEL_EMPTY"] = "Empty";  // untranslated
Blockly.Msg["INPUT_LABEL_END_STATEMENT"] = "End %1";  // untranslated
Blockly.Msg["INPUT_LABEL_INDEX"] = "input %1";  // untranslated
Blockly.Msg["INPUT_LABEL_LISTS_CREATE_WITH_ITEM"] = "value %1";  // untranslated
Blockly.Msg["INPUT_LABEL_LISTS_DELIMITER"] = "delimiter";  // untranslated
Blockly.Msg["INPUT_LABEL_LISTS_END_POSITION"] = "end position";  // untranslated
Blockly.Msg["INPUT_LABEL_LISTS_LIST_FROM_TEXT"] = "text to split";  // untranslated
Blockly.Msg["INPUT_LABEL_LISTS_POSITION"] = "position within list";  // untranslated
Blockly.Msg["INPUT_LABEL_LISTS_REPEAT_ITEM"] = "value to repeat";  // untranslated
Blockly.Msg["INPUT_LABEL_LISTS_REPEAT_NUM"] = "number of times to repeat";  // untranslated
Blockly.Msg["INPUT_LABEL_LISTS_START_POSITION"] = "start position";  // untranslated
Blockly.Msg["INPUT_LABEL_LISTS_TEXT_FROM_LIST"] = "list to join";  // untranslated
Blockly.Msg["INPUT_LABEL_LISTS_TO_CHANGE"] = "list to change";  // untranslated
Blockly.Msg["INPUT_LABEL_LISTS_TO_CHECK"] = "list to check";  // untranslated
Blockly.Msg["INPUT_LABEL_LISTS_VALUE_TO_SET"] = "value to set";  // untranslated
Blockly.Msg["INPUT_LABEL_LOOP_BY"] = "increment";  // untranslated
Blockly.Msg["INPUT_LABEL_LOOP_FROM"] = "starting number";  // untranslated
Blockly.Msg["INPUT_LABEL_LOOP_LIST"] = "list to iterate over";  // untranslated
Blockly.Msg["INPUT_LABEL_LOOP_TIMES"] = "number of times to repeat";  // untranslated
Blockly.Msg["INPUT_LABEL_LOOP_TO"] = "ending number";  // untranslated
Blockly.Msg["INPUT_LABEL_MATH_CHANGE_BY"] = "amount to change by";  // untranslated
Blockly.Msg["INPUT_LABEL_MATH_CONSTRAIN_VALUE"] = "number to constrain";  // untranslated
Blockly.Msg["INPUT_LABEL_MATH_DIVIDEND"] = "dividend";  // untranslated
Blockly.Msg["INPUT_LABEL_MATH_DIVISOR"] = "divisor";  // untranslated
Blockly.Msg["INPUT_LABEL_NUMBER"] = "number";  // untranslated
Blockly.Msg["INPUT_LABEL_NUMBER_A"] = "first number";  // untranslated
Blockly.Msg["INPUT_LABEL_NUMBER_ATAN2_X"] = "x coordinate";  // untranslated
Blockly.Msg["INPUT_LABEL_NUMBER_ATAN2_Y"] = "y coordinate";  // untranslated
Blockly.Msg["INPUT_LABEL_NUMBER_B"] = "second number";  // untranslated
Blockly.Msg["INPUT_LABEL_NUMBER_LIST"] = "list of numbers";  // untranslated
Blockly.Msg["INPUT_LABEL_NUMBER_MAX"] = "maximum";  // untranslated
Blockly.Msg["INPUT_LABEL_NUMBER_MIN"] = "minimum";  // untranslated
Blockly.Msg["INPUT_LABEL_NUMBER_TO_CHECK"] = "number to check";  // untranslated
Blockly.Msg["INPUT_LABEL_STATEMENT"] = "statement position";  // untranslated
Blockly.Msg["INPUT_LABEL_TEXT_APPEND"] = "value to append";  // untranslated
Blockly.Msg["INPUT_LABEL_TEXT_END_POSITION"] = "end position";  // untranslated
Blockly.Msg["INPUT_LABEL_TEXT_JOIN_ITEM"] = "value %1";  // untranslated
Blockly.Msg["INPUT_LABEL_TEXT_POSITION"] = "letter position";  // untranslated
Blockly.Msg["INPUT_LABEL_TEXT_PROMPT_MESSAGE"] = "message";  // untranslated
Blockly.Msg["INPUT_LABEL_TEXT_START_POSITION"] = "start position";  // untranslated
Blockly.Msg["INPUT_LABEL_TEXT_TO_CHANGE"] = "text to change";  // untranslated
Blockly.Msg["INPUT_LABEL_TEXT_TO_CHECK"] = "text to check";  // untranslated
Blockly.Msg["INPUT_LABEL_TEXT_TO_FIND"] = "text to find";  // untranslated
Blockly.Msg["INPUT_LABEL_TEXT_TO_REPLACE"] = "text to replace";  // untranslated
Blockly.Msg["INPUT_LABEL_VALUE"] = "value position";  // untranslated
Blockly.Msg["INPUT_LABEL_VALUE_A"] = "first value";  // untranslated
Blockly.Msg["INPUT_LABEL_VALUE_B"] = "second value";  // untranslated
Blockly.Msg["INPUT_LABEL_VARIABLES_SET"] = "value to set";  // untranslated
Blockly.Msg["INSERT_KEY"] = "Insert";  // untranslated
Blockly.Msg["KEYBOARD_NAV_BLOCK_NAVIGATION_HINT"] = "Use %1 to navigate inside of blocks.";  // untranslated
Blockly.Msg["KEYBOARD_NAV_CONSTRAINED_MOVE_HINT"] = "Use the arrow keys to move, then %1 to accept the position.";  // untranslated
Blockly.Msg["KEYBOARD_NAV_COPIED_HINT"] = "Copied. Press %1 to paste.";  // untranslated
Blockly.Msg["KEYBOARD_NAV_CUT_HINT"] = "Cut. Press %1 to paste.";  // untranslated
Blockly.Msg["KEYBOARD_NAV_FLYOUT_LABEL_HINT"] = "Use the arrow keys to navigate to a block, or press %1 to go to the next heading.";  // untranslated
Blockly.Msg["KEYBOARD_NAV_UNCONSTRAINED_MOVE_HINT"] = "Hold %1 and use arrow keys to move freely, then %2 to accept the position.";  // untranslated
Blockly.Msg["KEYBOARD_NAV_WORKSPACE_NAVIGATION_HINT"] = "Use the arrow keys to navigate.";  // untranslated
Blockly.Msg["LINUX"] = "Linux";  // untranslated
Blockly.Msg["LISTS_CREATE_EMPTY_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Lists#create-empty-list";  // untranslated
Blockly.Msg["LISTS_CREATE_EMPTY_TITLE"] = "erzeuge eine leere Liste";
Blockly.Msg["LISTS_CREATE_EMPTY_TOOLTIP"] = "Erzeugt eine leere Liste ohne Inhalt.";
Blockly.Msg["LISTS_CREATE_WITH_CONTAINER_TITLE_ADD"] = "Liste";
Blockly.Msg["LISTS_CREATE_WITH_CONTAINER_TOOLTIP"] = "Hinzufügen, entfernen und sortieren von Elementen.";
Blockly.Msg["LISTS_CREATE_WITH_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Lists#create-list-with";  // untranslated
Blockly.Msg["LISTS_CREATE_WITH_INPUT_WITH"] = "erzeuge Liste mit";
Blockly.Msg["LISTS_CREATE_WITH_ITEM_TOOLTIP"] = "Ein Element zur Liste hinzufügen.";
Blockly.Msg["LISTS_CREATE_WITH_TOOLTIP"] = "Erzeugt eine Liste aus den angegebenen Elementen.";
Blockly.Msg["LISTS_GET_INDEX_FIRST"] = "das erste";
Blockly.Msg["LISTS_GET_INDEX_FROM_END"] = "von hinten das";
Blockly.Msg["LISTS_GET_INDEX_FROM_START"] = "das";
Blockly.Msg["LISTS_GET_INDEX_GET"] = "nimm";
Blockly.Msg["LISTS_GET_INDEX_GET_REMOVE"] = "nimm und entferne";
Blockly.Msg["LISTS_GET_INDEX_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Lists#getting-items-from-a-list";  // untranslated
Blockly.Msg["LISTS_GET_INDEX_LAST"] = "das letzte";
Blockly.Msg["LISTS_GET_INDEX_RANDOM"] = "ein zufälliges";
Blockly.Msg["LISTS_GET_INDEX_REMOVE"] = "entferne";
Blockly.Msg["LISTS_GET_INDEX_TAIL"] = "Element";
Blockly.Msg["LISTS_GET_INDEX_TOOLTIP_GET_FIRST"] = "Extrahiert das erste Element aus der Liste.";
Blockly.Msg["LISTS_GET_INDEX_TOOLTIP_GET_FROM"] = "Extrahiert das Element an der angegebenen Position in der Liste.";
Blockly.Msg["LISTS_GET_INDEX_TOOLTIP_GET_LAST"] = "Extrahiert das letzte Element aus der Liste.";
Blockly.Msg["LISTS_GET_INDEX_TOOLTIP_GET_RANDOM"] = "Extrahiert ein zufälliges Element aus der Liste.";
Blockly.Msg["LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_FIRST"] = "Extrahiert und entfernt das erste Element aus der Liste.";
Blockly.Msg["LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_FROM"] = "Extrahiert und entfernt das Element an der angegebenen Position aus der Liste.";
Blockly.Msg["LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_LAST"] = "Extrahiert und entfernt das letzte Element aus der Liste.";
Blockly.Msg["LISTS_GET_INDEX_TOOLTIP_GET_REMOVE_RANDOM"] = "Extrahiert und entfernt ein zufälliges Element aus der Liste.";
Blockly.Msg["LISTS_GET_INDEX_TOOLTIP_REMOVE_FIRST"] = "Entfernt das erste Element aus der Liste.";
Blockly.Msg["LISTS_GET_INDEX_TOOLTIP_REMOVE_FROM"] = "Entfernt das Element an der angegebenen Position aus der Liste.";
Blockly.Msg["LISTS_GET_INDEX_TOOLTIP_REMOVE_LAST"] = "Entfernt das letzte Element aus der Liste.";
Blockly.Msg["LISTS_GET_INDEX_TOOLTIP_REMOVE_RANDOM"] = "Entfernt ein zufälliges Element aus der Liste.";
Blockly.Msg["LISTS_GET_SUBLIST_END_FROM_END"] = "bis von hinten";
Blockly.Msg["LISTS_GET_SUBLIST_END_FROM_START"] = "bis";
Blockly.Msg["LISTS_GET_SUBLIST_END_LAST"] = "bis letztes";
Blockly.Msg["LISTS_GET_SUBLIST_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Lists#getting-a-sublist";  // untranslated
Blockly.Msg["LISTS_GET_SUBLIST_START_FIRST"] = "nimm Teilliste ab erstes";
Blockly.Msg["LISTS_GET_SUBLIST_START_FROM_END"] = "nimm Teilliste ab von hinten";
Blockly.Msg["LISTS_GET_SUBLIST_START_FROM_START"] = "nimm Teilliste ab";
Blockly.Msg["LISTS_GET_SUBLIST_TAIL"] = "Element";
Blockly.Msg["LISTS_GET_SUBLIST_TOOLTIP"] = "Erstellt eine Kopie mit dem angegebenen Abschnitt der Liste.";
Blockly.Msg["LISTS_INDEX_FROM_END_TOOLTIP"] = "%1 ist das letzte Element.";
Blockly.Msg["LISTS_INDEX_FROM_START_TOOLTIP"] = "%1 ist das erste Element.";
Blockly.Msg["LISTS_INDEX_OF_FIRST"] = "suche erstes Auftreten von";
Blockly.Msg["LISTS_INDEX_OF_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Lists#finding-items-in-a-list";  // untranslated
Blockly.Msg["LISTS_INDEX_OF_LAST"] = "suche letztes Auftreten von";
Blockly.Msg["LISTS_INDEX_OF_TOOLTIP"] = "Sucht die Position (Index) eines Elementes in der Liste. Gibt %1 zurück, falls kein Element gefunden wurde.";
Blockly.Msg["LISTS_INLIST"] = "in der Liste";
Blockly.Msg["LISTS_ISEMPTY_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Lists#is-empty";  // untranslated
Blockly.Msg["LISTS_ISEMPTY_TITLE"] = "%1 ist leer";
Blockly.Msg["LISTS_ISEMPTY_TOOLTIP"] = "Ist wahr, falls die Liste leer ist.";
Blockly.Msg["LISTS_LENGTH_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Lists#length-of";  // untranslated
Blockly.Msg["LISTS_LENGTH_TITLE"] = "Länge von %1";
Blockly.Msg["LISTS_LENGTH_TOOLTIP"] = "Die Anzahl von Elementen in der Liste.";
Blockly.Msg["LISTS_REPEAT_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Lists#create-list-with";  // untranslated
Blockly.Msg["LISTS_REPEAT_TITLE"] = "erzeuge Liste mit %2-mal dem Element %1";
Blockly.Msg["LISTS_REPEAT_TOOLTIP"] = "Erzeugt eine Liste mit der angegebenen Anzahl an Elementen des angegebenen Wertes.";
Blockly.Msg["LISTS_REVERSE_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Lists#reversing-a-list";  // untranslated
Blockly.Msg["LISTS_REVERSE_MESSAGE0"] = "kehre %1 um";
Blockly.Msg["LISTS_REVERSE_TOOLTIP"] = "Kehre eine Kopie einer Liste um.";
Blockly.Msg["LISTS_SET_INDEX_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Lists#in-list--set";  // untranslated
Blockly.Msg["LISTS_SET_INDEX_INPUT_TO"] = "ein";
Blockly.Msg["LISTS_SET_INDEX_INSERT"] = "füge als";
Blockly.Msg["LISTS_SET_INDEX_SET"] = "setze für";
Blockly.Msg["LISTS_SET_INDEX_TOOLTIP_INSERT_FIRST"] = "Fügt das Element an den Anfang der Liste an.";
Blockly.Msg["LISTS_SET_INDEX_TOOLTIP_INSERT_FROM"] = "Fügt das Element an der angegebenen Position in die Liste ein.";
Blockly.Msg["LISTS_SET_INDEX_TOOLTIP_INSERT_LAST"] = "Fügt das Element an das Ende der Liste an.";
Blockly.Msg["LISTS_SET_INDEX_TOOLTIP_INSERT_RANDOM"] = "Fügt das Element zufällig in die Liste ein.";
Blockly.Msg["LISTS_SET_INDEX_TOOLTIP_SET_FIRST"] = "Setzt das erste Element in der Liste.";
Blockly.Msg["LISTS_SET_INDEX_TOOLTIP_SET_FROM"] = "Setzt das Element an der angegebenen Position in der Liste.";
Blockly.Msg["LISTS_SET_INDEX_TOOLTIP_SET_LAST"] = "Setzt das letzte Element in die Liste.";
Blockly.Msg["LISTS_SET_INDEX_TOOLTIP_SET_RANDOM"] = "Setzt ein zufälliges Element in der Liste.";
Blockly.Msg["LISTS_SORT_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Lists#sorting-a-list";  // untranslated
Blockly.Msg["LISTS_SORT_ORDER_ASCENDING"] = "aufsteigend";
Blockly.Msg["LISTS_SORT_ORDER_DESCENDING"] = "absteigend";
Blockly.Msg["LISTS_SORT_TITLE"] = "%1 %2 %3 sortieren";
Blockly.Msg["LISTS_SORT_TOOLTIP"] = "Eine Kopie einer Liste sortieren.";
Blockly.Msg["LISTS_SORT_TYPE_IGNORECASE"] = "alphabetisch, Großschreibung ignorieren";
Blockly.Msg["LISTS_SORT_TYPE_NUMERIC"] = "numerisch";
Blockly.Msg["LISTS_SORT_TYPE_TEXT"] = "alphabetisch";
Blockly.Msg["LISTS_SPLIT_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Lists#splitting-strings-and-joining-lists";  // untranslated
Blockly.Msg["LISTS_SPLIT_LIST_FROM_TEXT"] = "Liste aus Text erstellen";
Blockly.Msg["LISTS_SPLIT_TEXT_FROM_LIST"] = "Text aus Liste erstellen";
Blockly.Msg["LISTS_SPLIT_TOOLTIP_JOIN"] = "Liste mit Texten in einen Text vereinen, getrennt durch ein Trennzeichen.";
Blockly.Msg["LISTS_SPLIT_TOOLTIP_SPLIT"] = "Text in eine Liste mit Texten aufteilen, unterbrochen bei jedem Trennzeichen.";
Blockly.Msg["LISTS_SPLIT_WITH_DELIMITER"] = "mit Trennzeichen";
Blockly.Msg["LOGIC_BOOLEAN_FALSE"] = "falsch";
Blockly.Msg["LOGIC_BOOLEAN_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Logic#values";  // untranslated
Blockly.Msg["LOGIC_BOOLEAN_TOOLTIP"] = "Ist entweder wahr oder falsch.";
Blockly.Msg["LOGIC_BOOLEAN_TRUE"] = "wahr";
Blockly.Msg["LOGIC_COMPARE_EQ_ARIA"] = "equals";  // untranslated
Blockly.Msg["LOGIC_COMPARE_GTE_ARIA"] = "greater than or equal to";  // untranslated
Blockly.Msg["LOGIC_COMPARE_GT_ARIA"] = "greater than";  // untranslated
Blockly.Msg["LOGIC_COMPARE_HELPURL"] = "https://de.wikipedia.org/wiki/Vergleich_(Zahlen)";
Blockly.Msg["LOGIC_COMPARE_LTE_ARIA"] = "less than or equal to";  // untranslated
Blockly.Msg["LOGIC_COMPARE_LT_ARIA"] = "less than";  // untranslated
Blockly.Msg["LOGIC_COMPARE_NEQ_ARIA"] = "not equals";  // untranslated
Blockly.Msg["LOGIC_COMPARE_TOOLTIP_EQ"] = "Ist wahr, falls beide Werte gleich sind.";
Blockly.Msg["LOGIC_COMPARE_TOOLTIP_GT"] = "Ist wahr, falls der erste Wert größer als der zweite Wert ist.";
Blockly.Msg["LOGIC_COMPARE_TOOLTIP_GTE"] = "Ist wahr, falls der erste Wert größer als oder gleich groß wie der zweite Wert ist.";
Blockly.Msg["LOGIC_COMPARE_TOOLTIP_LT"] = "Ist wahr, falls der erste Wert kleiner als der zweite Wert ist.";
Blockly.Msg["LOGIC_COMPARE_TOOLTIP_LTE"] = "Ist wahr, falls der erste Wert kleiner als oder gleich groß wie der zweite Wert ist.";
Blockly.Msg["LOGIC_COMPARE_TOOLTIP_NEQ"] = "Ist wahr, falls beide Werte unterschiedlich sind.";
Blockly.Msg["LOGIC_NEGATE_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Logic#not";  // untranslated
Blockly.Msg["LOGIC_NEGATE_TITLE"] = "nicht %1";
Blockly.Msg["LOGIC_NEGATE_TOOLTIP"] = "Ist wahr, falls der Eingabewert unwahr ist. Ist unwahr, falls der Eingabewert wahr ist.";
Blockly.Msg["LOGIC_NULL"] = "null";
Blockly.Msg["LOGIC_NULL_HELPURL"] = "https://de.wikipedia.org/wiki/Nullwert";
Blockly.Msg["LOGIC_NULL_TOOLTIP"] = "Ist \"null\".";
Blockly.Msg["LOGIC_OPERATION_AND"] = "und";
Blockly.Msg["LOGIC_OPERATION_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Logic#logical-operations";  // untranslated
Blockly.Msg["LOGIC_OPERATION_OR"] = "oder";
Blockly.Msg["LOGIC_OPERATION_TOOLTIP_AND"] = "Ist wahr, falls beide Werte wahr sind.";
Blockly.Msg["LOGIC_OPERATION_TOOLTIP_OR"] = "Gibt true zurück, wenn mindestens eine der Eingaben wahr ist.";
Blockly.Msg["LOGIC_TERNARY_CONDITION"] = "prüfe";
Blockly.Msg["LOGIC_TERNARY_HELPURL"] = "https://de.wikipedia.org/wiki/%3F:#Auswahloperator";
Blockly.Msg["LOGIC_TERNARY_IF_FALSE"] = "falls falsch";
Blockly.Msg["LOGIC_TERNARY_IF_TRUE"] = "falls wahr";
Blockly.Msg["LOGIC_TERNARY_TOOLTIP"] = "Überprüft eine Bedingung \"prüfe\". Falls die Bedingung wahr ist, wird der \"falls wahr\"-Wert zurückgegeben, andernfalls der \"falls unwahr\"-Wert";
Blockly.Msg["MAC_OS"] = "macOS";  // untranslated
Blockly.Msg["MATH_ADDITION_SYMBOL"] = "+";  // untranslated
Blockly.Msg["MATH_ADDITION_SYMBOL_ARIA"] = "plus";  // untranslated
Blockly.Msg["MATH_ARITHMETIC_HELPURL"] = "https://de.wikipedia.org/wiki/Grundrechenart";
Blockly.Msg["MATH_ARITHMETIC_TOOLTIP_ADD"] = "Ist die Summe zweier Zahlen.";
Blockly.Msg["MATH_ARITHMETIC_TOOLTIP_DIVIDE"] = "Ist der Quotient zweier Zahlen.";
Blockly.Msg["MATH_ARITHMETIC_TOOLTIP_MINUS"] = "Ist die Differenz zweier Zahlen.";
Blockly.Msg["MATH_ARITHMETIC_TOOLTIP_MULTIPLY"] = "Ist das Produkt zweier Zahlen.";
Blockly.Msg["MATH_ARITHMETIC_TOOLTIP_POWER"] = "Ist die erste Zahl potenziert mit der zweiten Zahl.";
Blockly.Msg["MATH_ATAN2_HELPURL"] = "https://de.wikipedia.org/wiki/Arctan2";
Blockly.Msg["MATH_ATAN2_TITLE"] = "atan2 von X:%1 Y:%2";
Blockly.Msg["MATH_ATAN2_TOOLTIP"] = "Gibt den Arkustangens des Punktes (X, Y) in Grad von -180 bis 180 zurück.";
Blockly.Msg["MATH_CHANGE_HELPURL"] = "https://de.wikipedia.org/wiki/Inkrement_und_Dekrement";
Blockly.Msg["MATH_CHANGE_TITLE"] = "erhöhe %1 um %2";
Blockly.Msg["MATH_CHANGE_TOOLTIP"] = "Addiert eine Zahl zur Variable „%1“.";
Blockly.Msg["MATH_CONSTANT_E_ARIA"] = "e";  // untranslated
Blockly.Msg["MATH_CONSTANT_GOLDEN_RATIO_ARIA"] = "golden ratio";  // untranslated
Blockly.Msg["MATH_CONSTANT_HELPURL"] = "https://de.wikipedia.org/wiki/Mathematische_Konstante";
Blockly.Msg["MATH_CONSTANT_INFINITY_ARIA"] = "infinity";  // untranslated
Blockly.Msg["MATH_CONSTANT_PI_ARIA"] = "pi";  // untranslated
Blockly.Msg["MATH_CONSTANT_SQRT1_2_ARIA"] = "square root of 1 over 2";  // untranslated
Blockly.Msg["MATH_CONSTANT_SQRT2_ARIA"] = "square root of 2";  // untranslated
Blockly.Msg["MATH_CONSTANT_TOOLTIP"] = "Mathematische Konstanten wie: π (3.141…), e (2.718…), φ (1.618…), sqrt(2) (1.414…), sqrt(½) (0.707…) oder ∞ (unendlich).";
Blockly.Msg["MATH_CONSTRAIN_HELPURL"] = "https://en.wikipedia.org/wiki/Clamping_(graphics)";  // untranslated
Blockly.Msg["MATH_CONSTRAIN_TITLE"] = "begrenze %1 zwischen %2 und %3";
Blockly.Msg["MATH_CONSTRAIN_TOOLTIP"] = "Begrenzt eine Zahl auf den Wertebereich zwischen zwei anderen Zahlen (inklusiv).";
Blockly.Msg["MATH_DIVISION_SYMBOL"] = "÷";  // untranslated
Blockly.Msg["MATH_DIVISION_SYMBOL_ARIA"] = "divided by";  // untranslated
Blockly.Msg["MATH_IS_DIVISIBLE_BY"] = "ist teilbar durch";
Blockly.Msg["MATH_IS_EVEN"] = "ist gerade";
Blockly.Msg["MATH_IS_NEGATIVE"] = "ist negativ";
Blockly.Msg["MATH_IS_ODD"] = "ist ungerade";
Blockly.Msg["MATH_IS_POSITIVE"] = "ist positiv";
Blockly.Msg["MATH_IS_PRIME"] = "ist eine Primzahl";
Blockly.Msg["MATH_IS_TOOLTIP"] = "Überprüft, ob eine Zahl gerade, ungerade, eine Primzahl, ganzzahlig, positiv, negativ oder durch eine zweite Zahl teilbar ist. Gibt wahr oder falsch zurück.";
Blockly.Msg["MATH_IS_WHOLE"] = "ist eine ganze Zahl";
Blockly.Msg["MATH_MODULO_HELPURL"] = "https://de.wikipedia.org/wiki/Modulo";
Blockly.Msg["MATH_MODULO_TITLE"] = "Rest von %1 ÷ %2";
Blockly.Msg["MATH_MODULO_TOOLTIP"] = "Der Rest nach einer Division.";
Blockly.Msg["MATH_MULTIPLICATION_SYMBOL"] = "×";  // untranslated
Blockly.Msg["MATH_MULTIPLICATION_SYMBOL_ARIA"] = "times";  // untranslated
Blockly.Msg["MATH_NUMBER_HELPURL"] = "https://de.wikipedia.org/wiki/Zahl";
Blockly.Msg["MATH_NUMBER_TOOLTIP"] = "Eine Zahl.";
Blockly.Msg["MATH_ONLIST_HELPURL"] = "";
Blockly.Msg["MATH_ONLIST_OPERATOR_AVERAGE"] = "Mittelwert der Liste";
Blockly.Msg["MATH_ONLIST_OPERATOR_MAX"] = "Maximalwert der Liste";
Blockly.Msg["MATH_ONLIST_OPERATOR_MAX_ARIA"] = "maximum";  // untranslated
Blockly.Msg["MATH_ONLIST_OPERATOR_MEDIAN"] = "Median der Liste";
Blockly.Msg["MATH_ONLIST_OPERATOR_MIN"] = "Minimalwert der Liste";
Blockly.Msg["MATH_ONLIST_OPERATOR_MIN_ARIA"] = "minimum";  // untranslated
Blockly.Msg["MATH_ONLIST_OPERATOR_MODE"] = "am häufigsten in der Liste";
Blockly.Msg["MATH_ONLIST_OPERATOR_RANDOM"] = "Zufallswert aus der Liste";
Blockly.Msg["MATH_ONLIST_OPERATOR_STD_DEV"] = "Standardabweichung der Liste";
Blockly.Msg["MATH_ONLIST_OPERATOR_SUM"] = "Summe über die Liste";
Blockly.Msg["MATH_ONLIST_TOOLTIP_AVERAGE"] = "Ist der Durchschnittswert aller Zahlen in einer Liste.";
Blockly.Msg["MATH_ONLIST_TOOLTIP_MAX"] = "Ist die größte Zahl in einer Liste.";
Blockly.Msg["MATH_ONLIST_TOOLTIP_MEDIAN"] = "Ist der Median aller Zahlen in einer Liste.";
Blockly.Msg["MATH_ONLIST_TOOLTIP_MIN"] = "Ist die kleinste Zahl in einer Liste.";
Blockly.Msg["MATH_ONLIST_TOOLTIP_MODE"] = "Findet die Werte mit dem häufigsten Vorkommen in der Liste.";
Blockly.Msg["MATH_ONLIST_TOOLTIP_RANDOM"] = "Gibt einen zufälligen Wert aus der Liste zurück.";
Blockly.Msg["MATH_ONLIST_TOOLTIP_STD_DEV"] = "Ist die Standardabweichung aller Werte in der Liste.";
Blockly.Msg["MATH_ONLIST_TOOLTIP_SUM"] = "Ist die Summe aller Zahlen in einer Liste.";
Blockly.Msg["MATH_POWER_SYMBOL"] = "^";  // untranslated
Blockly.Msg["MATH_POWER_SYMBOL_ARIA"] = "to the power of";  // untranslated
Blockly.Msg["MATH_RANDOM_FLOAT_HELPURL"] = "https://de.wikipedia.org/wiki/Zufallszahlen";
Blockly.Msg["MATH_RANDOM_FLOAT_TITLE_RANDOM"] = "Zufallszahl (0.0 - 1.0)";
Blockly.Msg["MATH_RANDOM_FLOAT_TOOLTIP"] = "Erzeugt eine Zufallszahl zwischen 0.0 (inklusiv) und 1.0 (exklusiv).";
Blockly.Msg["MATH_RANDOM_INT_HELPURL"] = "https://de.wikipedia.org/wiki/Zufallszahlen";
Blockly.Msg["MATH_RANDOM_INT_TITLE"] = "ganzzahlige Zufallszahl zwischen %1 und %2";
Blockly.Msg["MATH_RANDOM_INT_TOOLTIP"] = "Erzeugt eine ganzzahlige Zufallszahl zwischen zwei Zahlen (inklusiv).";
Blockly.Msg["MATH_ROUND_HELPURL"] = "https://de.wikipedia.org/wiki/Runden";
Blockly.Msg["MATH_ROUND_OPERATOR_ROUND"] = "runde";
Blockly.Msg["MATH_ROUND_OPERATOR_ROUNDDOWN"] = "runde ab";
Blockly.Msg["MATH_ROUND_OPERATOR_ROUNDUP"] = "runde auf";
Blockly.Msg["MATH_ROUND_TOOLTIP"] = "Eine Zahl auf- oder abrunden.";
Blockly.Msg["MATH_SINGLE_HELPURL"] = "https://de.wikipedia.org/wiki/Quadratwurzel";
Blockly.Msg["MATH_SINGLE_OP_ABSOLUTE"] = "Absolutbetrag";
Blockly.Msg["MATH_SINGLE_OP_ABSOLUTE_ARIA"] = "absolute value";  // untranslated
Blockly.Msg["MATH_SINGLE_OP_EXP_ARIA"] = "e to the power of";  // untranslated
Blockly.Msg["MATH_SINGLE_OP_LN_ARIA"] = "natural logarithm";  // untranslated
Blockly.Msg["MATH_SINGLE_OP_LOG10_ARIA"] = "base 10 logarithm";  // untranslated
Blockly.Msg["MATH_SINGLE_OP_NEG_ARIA"] = "negative";  // untranslated
Blockly.Msg["MATH_SINGLE_OP_POW10_ARIA"] = "10 to the power of";  // untranslated
Blockly.Msg["MATH_SINGLE_OP_ROOT"] = "Quadratwurzel";
Blockly.Msg["MATH_SINGLE_TOOLTIP_ABS"] = "Ist der Absolutbetrag einer Zahl.";
Blockly.Msg["MATH_SINGLE_TOOLTIP_EXP"] = "Ist Wert der Exponentialfunktion einer Zahl.";
Blockly.Msg["MATH_SINGLE_TOOLTIP_LN"] = "Ist der natürliche Logarithmus einer Zahl.";
Blockly.Msg["MATH_SINGLE_TOOLTIP_LOG10"] = "Ist der dekadische Logarithmus einer Zahl.";
Blockly.Msg["MATH_SINGLE_TOOLTIP_NEG"] = "Negiert eine Zahl.";
Blockly.Msg["MATH_SINGLE_TOOLTIP_POW10"] = "Rechnet 10 hoch eine Zahl.";
Blockly.Msg["MATH_SINGLE_TOOLTIP_ROOT"] = "Ist die Quadratwurzel einer Zahl.";
Blockly.Msg["MATH_SUBTRACTION_SYMBOL"] = "-";  // untranslated
Blockly.Msg["MATH_SUBTRACTION_SYMBOL_ARIA"] = "minus";  // untranslated
Blockly.Msg["MATH_TRIG_ACOS"] = "acos";
Blockly.Msg["MATH_TRIG_ACOS_ARIA"] = "inverse cosine";  // untranslated
Blockly.Msg["MATH_TRIG_ASIN"] = "asin";
Blockly.Msg["MATH_TRIG_ASIN_ARIA"] = "inverse sine";  // untranslated
Blockly.Msg["MATH_TRIG_ATAN"] = "atan";
Blockly.Msg["MATH_TRIG_ATAN_ARIA"] = "inverse tangent";  // untranslated
Blockly.Msg["MATH_TRIG_COS"] = "cos";
Blockly.Msg["MATH_TRIG_COS_ARIA"] = "cosine";  // untranslated
Blockly.Msg["MATH_TRIG_HELPURL"] = "https://de.wikipedia.org/wiki/Trigonometrie";
Blockly.Msg["MATH_TRIG_SIN"] = "sin";
Blockly.Msg["MATH_TRIG_SIN_ARIA"] = "sine";  // untranslated
Blockly.Msg["MATH_TRIG_TAN"] = "tan";
Blockly.Msg["MATH_TRIG_TAN_ARIA"] = "tangent";  // untranslated
Blockly.Msg["MATH_TRIG_TOOLTIP_ACOS"] = "Ist der Arkuskosinus des Eingabewertes.";
Blockly.Msg["MATH_TRIG_TOOLTIP_ASIN"] = "Ist der Arkussinus des Eingabewertes.";
Blockly.Msg["MATH_TRIG_TOOLTIP_ATAN"] = "Ist der Arkustangens des Eingabewertes.";
Blockly.Msg["MATH_TRIG_TOOLTIP_COS"] = "Ist der Kosinus des Winkels (nicht Radiant).";
Blockly.Msg["MATH_TRIG_TOOLTIP_SIN"] = "Ist der Sinus des Winkels (nicht Radiant).";
Blockly.Msg["MATH_TRIG_TOOLTIP_TAN"] = "Ist der Tangens des Winkels (nicht Radiant).";
Blockly.Msg["MINIMAP_ARIA_LABEL"] = "Workspace minimap. Use the arrow keys to pan the workspace.";  // untranslated
Blockly.Msg["MOVE_BLOCK"] = "Move Block";  // untranslated
Blockly.Msg["NEW_COLOUR_VARIABLE"] = "Farbvariable erstellen …";
Blockly.Msg["NEW_NUMBER_VARIABLE"] = "Zahlenvariable erstellen …";
Blockly.Msg["NEW_STRING_VARIABLE"] = "Zeichenfolgenvariable erstellen …";
Blockly.Msg["NEW_VARIABLE"] = "Variable erstellen …";
Blockly.Msg["NEW_VARIABLE_TITLE"] = "Name der neuen Variable:";
Blockly.Msg["NEW_VARIABLE_TYPE_TITLE"] = "Neuer Variablentyp:";
Blockly.Msg["NO_PARENT_ANNOUNCEMENT"] = "Current block has no parent";  // untranslated
Blockly.Msg["OPEN_BACKPACK"] = "Open backpack";  // untranslated
Blockly.Msg["OPEN_TRASH"] = "Open trash";  // untranslated
Blockly.Msg["OPTION_KEY"] = "Option";  // untranslated
Blockly.Msg["ORDINAL_NUMBER_SUFFIX"] = ".";
Blockly.Msg["PAGE_DOWN_KEY"] = "Page Down";  // untranslated
Blockly.Msg["PAGE_UP_KEY"] = "Page Up";  // untranslated
Blockly.Msg["PARENT_BLOCKS_ANNOUNCEMENT"] = "Parent blocks: %1";  // untranslated
Blockly.Msg["PASTE_ALL_FROM_BACKPACK"] = "Paste All Blocks from Backpack";  // untranslated
Blockly.Msg["PASTE_SHORTCUT"] = "Paste";  // untranslated
Blockly.Msg["PAUSE_KEY"] = "Pause";  // untranslated
Blockly.Msg["PROCEDURES_ALLOW_STATEMENTS"] = "Anweisungen erlauben";
Blockly.Msg["PROCEDURES_BEFORE_PARAMS"] = "mit:";
Blockly.Msg["PROCEDURES_CALLNORETURN_HELPURL"] = "https://de.wikipedia.org/wiki/Unterprogramm";
Blockly.Msg["PROCEDURES_CALLNORETURN_TOOLTIP"] = "Ruft die benutzerdefinierte Funktion „%1“ auf.";
Blockly.Msg["PROCEDURES_CALLRETURN_HELPURL"] = "https://de.wikipedia.org/wiki/Unterprogramm";
Blockly.Msg["PROCEDURES_CALLRETURN_TOOLTIP"] = "Ruft die benutzerdefinierte Funktion „%1“ auf und verwendet ihre Ausgabe.";
Blockly.Msg["PROCEDURES_CALL_BEFORE_PARAMS"] = "mit:";
Blockly.Msg["PROCEDURES_CALL_DISABLED_DEF_WARNING"] = "Die benutzerdefinierte Funktion '%1' kann nicht ausgeführt werden, weil der Definitionsblock deaktiviert ist.";
Blockly.Msg["PROCEDURES_CREATE_DO"] = "Erzeuge \"Aufruf %1\"";
Blockly.Msg["PROCEDURES_DEFNORETURN_COMMENT"] = "Beschreibe diese Funktion …";
Blockly.Msg["PROCEDURES_DEFNORETURN_DO"] = "";  // untranslated
Blockly.Msg["PROCEDURES_DEFNORETURN_HELPURL"] = "https://en.wikipedia.org/wiki/Subroutine";  // untranslated
Blockly.Msg["PROCEDURES_DEFNORETURN_PROCEDURE"] = "etwas tun";
Blockly.Msg["PROCEDURES_DEFNORETURN_TITLE"] = "um";
Blockly.Msg["PROCEDURES_DEFNORETURN_TOOLTIP"] = "Ein Funktionsblock ohne Rückgabewert.";
Blockly.Msg["PROCEDURES_DEFRETURN_HELPURL"] = "https://de.wikipedia.org/wiki/Prozedur_(Programmierung)";
Blockly.Msg["PROCEDURES_DEFRETURN_RETURN"] = "gib zurück";
Blockly.Msg["PROCEDURES_DEFRETURN_TOOLTIP"] = "Ein Funktionsblock mit Rückgabewert.";
Blockly.Msg["PROCEDURES_DEF_DUPLICATE_WARNING"] = "Warnung: Dieser Funktionsblock hat zwei gleich benannte Parameter.";
Blockly.Msg["PROCEDURES_HIGHLIGHT_DEF"] = "Markiere Funktionsblock";
Blockly.Msg["PROCEDURES_IFRETURN_HELPURL"] = "https://c2.com/cgi/wiki?GuardClause";  // untranslated
Blockly.Msg["PROCEDURES_IFRETURN_TOOLTIP"] = "Gibt den zweiten Wert zurück und verlässt die Funktion, falls der erste Wert wahr ist.";
Blockly.Msg["PROCEDURES_IFRETURN_WARNING"] = "Warnung: Dieser Block darf nur innerhalb eines Funktionsblocks genutzt werden.";
Blockly.Msg["PROCEDURES_MUTATORARG_TITLE"] = "Variable:";
Blockly.Msg["PROCEDURES_MUTATORARG_TOOLTIP"] = "Eine Eingabe zur Funktion hinzufügen.";
Blockly.Msg["PROCEDURES_MUTATORCONTAINER_TITLE"] = "Parameter";
Blockly.Msg["PROCEDURES_MUTATORCONTAINER_TOOLTIP"] = "Die Eingaben zu dieser Funktion hinzufügen, entfernen oder neu anordnen.";
Blockly.Msg["REDO"] = "Wiederholen";
Blockly.Msg["REMOVE_COMMENT"] = "Kommentar entfernen";
Blockly.Msg["REMOVE_FROM_BACKPACK"] = "Remove from Backpack";  // untranslated
Blockly.Msg["RENAME_VARIABLE"] = "Variable umbenennen …";
Blockly.Msg["RENAME_VARIABLE_TITLE"] = "Alle „%1“-Variablen umbenennen in:";
Blockly.Msg["RESET_ZOOM"] = "Reset zoom";  // untranslated
Blockly.Msg["SCREENREADER_HINT"] = "Use the arrow keys to navigate. Press %1 to toggle screenreader accessibility mode.";  // untranslated
Blockly.Msg["SCREENREADER_MODE_DISABLED"] = "Screenreader mode is off, press %1 to turn it on";  // untranslated
Blockly.Msg["SCREENREADER_MODE_ENABLED"] = "Screenreader mode is on, press %1 to turn it off";  // untranslated
Blockly.Msg["SHIFT_KEY"] = "Shift";  // untranslated
Blockly.Msg["SHORTCUTS_ABORT_MOVE"] = "Abort move";  // untranslated
Blockly.Msg["SHORTCUTS_CLEANUP"] = "Clean up workspace";  // untranslated
Blockly.Msg["SHORTCUTS_CODE_NAVIGATION"] = "Code navigation";  // untranslated
Blockly.Msg["SHORTCUTS_DELETE"] = "Delete";  // untranslated
Blockly.Msg["SHORTCUTS_DISCONNECT"] = "Disconnect block";  // untranslated
Blockly.Msg["SHORTCUTS_DUPLICATE"] = "Duplicate";  // untranslated
Blockly.Msg["SHORTCUTS_EDITING"] = "Editing";  // untranslated
Blockly.Msg["SHORTCUTS_ESCAPE"] = "Exit";  // untranslated
Blockly.Msg["SHORTCUTS_EXTENDED_INFORMATION"] = "Announce detailed information";  // untranslated
Blockly.Msg["SHORTCUTS_FINISH_MOVE"] = "Finish move";  // untranslated
Blockly.Msg["SHORTCUTS_FOCUS_TOOLBOX"] = "Focus toolbox";  // untranslated
Blockly.Msg["SHORTCUTS_FOCUS_WORKSPACE"] = "Focus workspace";  // untranslated
Blockly.Msg["SHORTCUTS_GENERAL"] = "General";  // untranslated
Blockly.Msg["SHORTCUTS_INFORMATION"] = "Announce information";  // untranslated
Blockly.Msg["SHORTCUTS_JUMP_BLOCK_END"] = "Jump to block end";  // untranslated
Blockly.Msg["SHORTCUTS_JUMP_BLOCK_START"] = "Jump to block start";  // untranslated
Blockly.Msg["SHORTCUTS_JUMP_BOTTOM_STACK"] = "Jump to bottom of stack";  // untranslated
Blockly.Msg["SHORTCUTS_JUMP_FIRST_BLOCK"] = "Jump to first block";  // untranslated
Blockly.Msg["SHORTCUTS_JUMP_LAST_BLOCK"] = "Jump to last block";  // untranslated
Blockly.Msg["SHORTCUTS_JUMP_NEXT_PAGE"] = "Jump to next page";  // untranslated
Blockly.Msg["SHORTCUTS_JUMP_PREVIOUS_PAGE"] = "Jump to previous page";  // untranslated
Blockly.Msg["SHORTCUTS_JUMP_TOP_STACK"] = "Jump to top of stack";  // untranslated
Blockly.Msg["SHORTCUTS_MOVE_DOWN"] = "Move down";  // untranslated
Blockly.Msg["SHORTCUTS_MOVE_LEFT"] = "Move left";  // untranslated
Blockly.Msg["SHORTCUTS_MOVE_RIGHT"] = "Move right";  // untranslated
Blockly.Msg["SHORTCUTS_MOVE_UP"] = "Move up";  // untranslated
Blockly.Msg["SHORTCUTS_NEXT_HEADING"] = "Next heading";  // untranslated
Blockly.Msg["SHORTCUTS_NEXT_STACK"] = "Next stack";  // untranslated
Blockly.Msg["SHORTCUTS_PERFORM_ACTION"] = "Edit or confirm";  // untranslated
Blockly.Msg["SHORTCUTS_PREVIOUS_HEADING"] = "Previous heading";  // untranslated
Blockly.Msg["SHORTCUTS_PREVIOUS_STACK"] = "Previous stack";  // untranslated
Blockly.Msg["SHORTCUTS_SCROLL_DOWN"] = "Scroll down";  // untranslated
Blockly.Msg["SHORTCUTS_SCROLL_LEFT"] = "Scroll left";  // untranslated
Blockly.Msg["SHORTCUTS_SCROLL_RIGHT"] = "Scroll right";  // untranslated
Blockly.Msg["SHORTCUTS_SCROLL_UP"] = "Scroll up";  // untranslated
Blockly.Msg["SHORTCUTS_SHOW_CONTEXT_MENU"] = "Show menu";  // untranslated
Blockly.Msg["SHORTCUTS_SHOW_TOOLTIP"] = "Show tooltip";  // untranslated
Blockly.Msg["SHORTCUTS_START_MOVE"] = "Start move";  // untranslated
Blockly.Msg["SHORTCUTS_START_MOVE_STACK"] = "Start move stack";  // untranslated
Blockly.Msg["SHORTCUTS_TOGGLE_SCREENREADER_MODE"] = "Toggle screenreader mode";  // untranslated
Blockly.Msg["SPACE_KEY"] = "Space";  // untranslated
Blockly.Msg["TAB_KEY"] = "Tab";  // untranslated
Blockly.Msg["TEXT_APPEND_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Text#text-modification";  // untranslated
Blockly.Msg["TEXT_APPEND_TITLE"] = "zu %1 Text %2 anhängen";
Blockly.Msg["TEXT_APPEND_TOOLTIP"] = "Text an die Variable \"%1\" anhängen.";
Blockly.Msg["TEXT_CHANGECASE_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Text#adjusting-text-case";  // untranslated
Blockly.Msg["TEXT_CHANGECASE_OPERATOR_LOWERCASE"] = "wandel um in kleinbuchstaben";
Blockly.Msg["TEXT_CHANGECASE_OPERATOR_TITLECASE"] = "wandel um in Substantive";
Blockly.Msg["TEXT_CHANGECASE_OPERATOR_UPPERCASE"] = "wandel um in GROSSBUCHSTABEN";
Blockly.Msg["TEXT_CHANGECASE_TOOLTIP"] = "Wandelt Schreibweise von Texten um, in Großbuchstaben, Kleinbuchstaben oder den ersten Buchstaben jedes Wortes groß und die anderen klein.";
Blockly.Msg["TEXT_CHARAT_FIRST"] = "nimm ersten";
Blockly.Msg["TEXT_CHARAT_FROM_END"] = "nimm von hinten";
Blockly.Msg["TEXT_CHARAT_FROM_START"] = "nimm";
Blockly.Msg["TEXT_CHARAT_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Text#extracting-text";  // untranslated
Blockly.Msg["TEXT_CHARAT_LAST"] = "nimm letzten";
Blockly.Msg["TEXT_CHARAT_RANDOM"] = "nimm zufälligen";
Blockly.Msg["TEXT_CHARAT_TAIL"] = "Buchstaben";
Blockly.Msg["TEXT_CHARAT_TITLE"] = "im Text %1 %2";
Blockly.Msg["TEXT_CHARAT_TOOLTIP"] = "Extrahiert einen Buchstaben von einer bestimmten Position.";
Blockly.Msg["TEXT_COUNT_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Text#counting-substrings";  // untranslated
Blockly.Msg["TEXT_COUNT_MESSAGE0"] = "zähle %1 in %2";
Blockly.Msg["TEXT_COUNT_TOOLTIP"] = "Zähle, wie oft ein Text innerhalb eines anderen Textes vorkommt.";
Blockly.Msg["TEXT_CREATE_JOIN_ITEM_TOOLTIP"] = "Ein Element zum Text hinzufügen.";
Blockly.Msg["TEXT_CREATE_JOIN_TITLE_JOIN"] = "verbinden";
Blockly.Msg["TEXT_CREATE_JOIN_TOOLTIP"] = "Hinzufügen, entfernen und sortieren von Elementen.";
Blockly.Msg["TEXT_FROM_END_ARIA"] = "letter number from end";  // untranslated
Blockly.Msg["TEXT_FROM_START_ARIA"] = "letter number";  // untranslated
Blockly.Msg["TEXT_GET_SUBSTRING_END_FROM_END"] = "bis von hinten";
Blockly.Msg["TEXT_GET_SUBSTRING_END_FROM_START"] = "bis";
Blockly.Msg["TEXT_GET_SUBSTRING_END_LAST"] = "bis letzter";
Blockly.Msg["TEXT_GET_SUBSTRING_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Text#extracting-a-region-of-text";  // untranslated
Blockly.Msg["TEXT_GET_SUBSTRING_INPUT_IN_TEXT"] = "im Text";
Blockly.Msg["TEXT_GET_SUBSTRING_START_FIRST"] = "nimm Teil ab erster";
Blockly.Msg["TEXT_GET_SUBSTRING_START_FROM_END"] = "nimm Teil ab von hinten";
Blockly.Msg["TEXT_GET_SUBSTRING_START_FROM_START"] = "nimm Teil ab";
Blockly.Msg["TEXT_GET_SUBSTRING_TAIL"] = "Buchstabe";
Blockly.Msg["TEXT_GET_SUBSTRING_TOOLTIP"] = "Gibt den angegebenen Textabschnitt zurück.";
Blockly.Msg["TEXT_INDEXOF_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Text#finding-text";  // untranslated
Blockly.Msg["TEXT_INDEXOF_OPERATOR_FIRST"] = "suche erstes Auftreten des Begriffs";
Blockly.Msg["TEXT_INDEXOF_OPERATOR_LAST"] = "suche letztes Auftreten des Begriffs";
Blockly.Msg["TEXT_INDEXOF_TITLE"] = "im Text %1 %2 %3";
Blockly.Msg["TEXT_INDEXOF_TOOLTIP"] = "Findet das erste / letzte Auftreten eines Suchbegriffs in einem Text. Gibt die Position des Begriffs zurück oder %1, falls der Suchbegriff nicht gefunden wurde.";
Blockly.Msg["TEXT_ISEMPTY_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Text#checking-for-empty-text";  // untranslated
Blockly.Msg["TEXT_ISEMPTY_TITLE"] = "%1 ist leer";
Blockly.Msg["TEXT_ISEMPTY_TOOLTIP"] = "Ist wahr, falls der Text keine Zeichen enthält.";
Blockly.Msg["TEXT_JOIN_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Text#text-creation";  // untranslated
Blockly.Msg["TEXT_JOIN_TITLE_CREATEWITH"] = "erstelle Text aus";
Blockly.Msg["TEXT_JOIN_TOOLTIP"] = "Erstellt einen Text durch das Verbinden von mehreren Textelementen.";
Blockly.Msg["TEXT_LENGTH_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Text#text-modification";  // untranslated
Blockly.Msg["TEXT_LENGTH_TITLE"] = "Länge von %1";
Blockly.Msg["TEXT_LENGTH_TOOLTIP"] = "Die Anzahl von Zeichen in einem Text (inkl. Leerzeichen).";
Blockly.Msg["TEXT_PRINT_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Text#printing-text";  // untranslated
Blockly.Msg["TEXT_PRINT_TITLE"] = "gib aus %1";
Blockly.Msg["TEXT_PRINT_TOOLTIP"] = "Gibt den Text aus.";
Blockly.Msg["TEXT_PROMPT_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Text#getting-input-from-the-user";  // untranslated
Blockly.Msg["TEXT_PROMPT_TOOLTIP_NUMBER"] = "Fragt den Benutzer nach einer Zahl.";
Blockly.Msg["TEXT_PROMPT_TOOLTIP_TEXT"] = "Fragt den Benutzer nach einem Text.";
Blockly.Msg["TEXT_PROMPT_TYPE_NUMBER"] = "frage nach Zahl mit Hinweis";
Blockly.Msg["TEXT_PROMPT_TYPE_TEXT"] = "frage nach Text mit Hinweis";
Blockly.Msg["TEXT_REPLACE_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Text#replacing-substrings";  // untranslated
Blockly.Msg["TEXT_REPLACE_MESSAGE0"] = "ersetze %1 durch %2 in %3";
Blockly.Msg["TEXT_REPLACE_TOOLTIP"] = "Ersetze alle Vorkommen eines Textes innerhalb eines anderen Textes.";
Blockly.Msg["TEXT_REVERSE_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Text#reversing-text";  // untranslated
Blockly.Msg["TEXT_REVERSE_MESSAGE0"] = "kehre %1 um";
Blockly.Msg["TEXT_REVERSE_TOOLTIP"] = "Kehre die Reihenfolge der Zeichen im Text um.";
Blockly.Msg["TEXT_TEXT_HELPURL"] = "https://de.wikipedia.org/wiki/Zeichenkette";
Blockly.Msg["TEXT_TEXT_TOOLTIP"] = "Ein Buchstabe, Text oder Satz.";
Blockly.Msg["TEXT_TRIM_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Text#trimming-removing-spaces";  // untranslated
Blockly.Msg["TEXT_TRIM_OPERATOR_BOTH"] = "entferne Leerzeichen vom Anfang und vom Ende (links und rechts)";
Blockly.Msg["TEXT_TRIM_OPERATOR_LEFT"] = "entferne Leerzeichen vom Anfang (links)";
Blockly.Msg["TEXT_TRIM_OPERATOR_RIGHT"] = "entferne Leerzeichen vom Ende (rechts)";
Blockly.Msg["TEXT_TRIM_TOOLTIP"] = "Entfernt Leerzeichen vom Anfang und / oder Ende eines Textes.";
Blockly.Msg["TODAY"] = "Heute";
Blockly.Msg["TOOLBOX_SEARCH_NO_RESULTS"] = "No matching blocks found";  // untranslated
Blockly.Msg["TOOLBOX_SEARCH_PLACEHOLDER"] = "Search for blocks";  // untranslated
Blockly.Msg["TOOLBOX_SEARCH_PROMPT"] = "Type to search for blocks";  // untranslated
Blockly.Msg["TOOLBOX_SEARCH_RESULT_COUNT"] = "%1 matching blocks";  // untranslated
Blockly.Msg["TOOLBOX_SEARCH_RESULT_COUNT_ONE"] = "1 matching block";  // untranslated
Blockly.Msg["UNDO"] = "Rückgängig";
Blockly.Msg["UNKNOWN"] = "Unknown";  // untranslated
Blockly.Msg["UNNAMED_KEY"] = "unbenannt";
Blockly.Msg["VARIABLES_DEFAULT_NAME"] = "Element";
Blockly.Msg["VARIABLES_GET_CREATE_SET"] = "Erzeuge \"Schreibe %1\"";
Blockly.Msg["VARIABLES_GET_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Variables#get";  // untranslated
Blockly.Msg["VARIABLES_GET_TOOLTIP"] = "Gibt den Wert der Variable zurück.";
Blockly.Msg["VARIABLES_SET"] = "setze %1 auf %2";
Blockly.Msg["VARIABLES_SET_CREATE_GET"] = "Erzeuge \"Lies %1\"";
Blockly.Msg["VARIABLES_SET_HELPURL"] = "https://github.com/RaspberryPiFoundation/blockly/wiki/Variables#set";  // untranslated
Blockly.Msg["VARIABLES_SET_TOOLTIP"] = "Setzt den Wert einer Variable.";
Blockly.Msg["VARIABLE_ALREADY_EXISTS"] = "Eine Variable namens „%1“ ist bereits vorhanden.";
Blockly.Msg["VARIABLE_ALREADY_EXISTS_FOR_ANOTHER_TYPE"] = "Eine Variable namens „%1“ ist bereits für einen anderen Typ vorhanden: „%2“.";
Blockly.Msg["VARIABLE_ALREADY_EXISTS_FOR_A_PARAMETER"] = "Eine Variable mit dem Namen „%1“ ist bereits als Parameter in der Funktion „%2“ vorhanden.";
Blockly.Msg["WINDOWS"] = "Windows";  // untranslated
Blockly.Msg["WORKSPACE_COMMENT_DEFAULT_TEXT"] = "Teile etwas mit…";
Blockly.Msg["WORKSPACE_CONTENTS_BLOCKS_MANY"] = "%1 stacks of blocks%2 in workspace.";  // untranslated
Blockly.Msg["WORKSPACE_CONTENTS_BLOCKS_ONE"] = "One stack of blocks%2 in workspace.";  // untranslated
Blockly.Msg["WORKSPACE_CONTENTS_BLOCKS_ZERO"] = "No blocks%2 in workspace.";  // untranslated
Blockly.Msg["WORKSPACE_CONTENTS_COMMENTS_MANY"] = " and %1 comments";  // untranslated
Blockly.Msg["WORKSPACE_CONTENTS_COMMENTS_ONE"] = " and one comment";  // untranslated
Blockly.Msg["WORKSPACE_LABEL_1_STACK"] = "1 stack of blocks";  // untranslated
Blockly.Msg["WORKSPACE_LABEL_FLYOUT_WORKSPACE"] = "%1 blocks";  // untranslated
Blockly.Msg["WORKSPACE_LABEL_MANY_STACKS"] = "%1 stacks of blocks";  // untranslated
Blockly.Msg["WORKSPACE_LABEL_MUTATOR_WORKSPACE"] = "Block editor workspace";  // untranslated
Blockly.Msg["WORKSPACE_LABEL_PLAIN"] = "Blocks workspace.";  // untranslated
Blockly.Msg["WORKSPACE_ROLEDESCRIPTION"] = "workspace";  // untranslated
Blockly.Msg["WORKSPACE_SEARCH_CLOSE"] = "Close search bar";  // untranslated
Blockly.Msg["WORKSPACE_SEARCH_FIND_NEXT"] = "Find next";  // untranslated
Blockly.Msg["WORKSPACE_SEARCH_FIND_PREVIOUS"] = "Find previous";  // untranslated
Blockly.Msg["WORKSPACE_SEARCH_INPUT_LABEL"] = "Search workspace. Press Enter for the next match, Shift+Enter for the previous match. Press Escape to close search and focus the current match.";  // untranslated
Blockly.Msg["WORKSPACE_SEARCH_MATCH"] = "Match %1 of %2: %3";  // untranslated
Blockly.Msg["WORKSPACE_SEARCH_NO_MATCHES"] = "No matching blocks";  // untranslated
Blockly.Msg["WORKSPACE_SEARCH_PLACEHOLDER"] = "Search";  // untranslated
Blockly.Msg["ZOOM_IN"] = "Zoom in";  // untranslated
Blockly.Msg["ZOOM_OUT"] = "Zoom out";  // untranslated
Blockly.Msg["ZOOM_TO_FIT_ARIA_LABEL"] = "Zoom to fit";  // untranslated
Blockly.Msg["CONTROLS_FOREACH_INPUT_DO"] = Blockly.Msg["CONTROLS_REPEAT_INPUT_DO"];
Blockly.Msg["CONTROLS_FOR_INPUT_DO"] = Blockly.Msg["CONTROLS_REPEAT_INPUT_DO"];
Blockly.Msg["CONTROLS_IF_ELSEIF_TITLE_ELSEIF"] = Blockly.Msg["CONTROLS_IF_MSG_ELSEIF"];
Blockly.Msg["CONTROLS_IF_ELSE_TITLE_ELSE"] = Blockly.Msg["CONTROLS_IF_MSG_ELSE"];
Blockly.Msg["CONTROLS_IF_IF_TITLE_IF"] = Blockly.Msg["CONTROLS_IF_MSG_IF"];
Blockly.Msg["CONTROLS_IF_MSG_THEN"] = Blockly.Msg["CONTROLS_REPEAT_INPUT_DO"];
Blockly.Msg["CONTROLS_WHILEUNTIL_INPUT_DO"] = Blockly.Msg["CONTROLS_REPEAT_INPUT_DO"];
Blockly.Msg["LISTS_CREATE_WITH_ITEM_TITLE"] = Blockly.Msg["VARIABLES_DEFAULT_NAME"];
Blockly.Msg["LISTS_GET_INDEX_INPUT_IN_LIST"] = Blockly.Msg["LISTS_INLIST"];
Blockly.Msg["LISTS_GET_SUBLIST_INPUT_IN_LIST"] = Blockly.Msg["LISTS_INLIST"];
Blockly.Msg["LISTS_INDEX_OF_INPUT_IN_LIST"] = Blockly.Msg["LISTS_INLIST"];
Blockly.Msg["LISTS_SET_INDEX_INPUT_IN_LIST"] = Blockly.Msg["LISTS_INLIST"];
Blockly.Msg["MATH_CHANGE_TITLE_ITEM"] = Blockly.Msg["VARIABLES_DEFAULT_NAME"];
Blockly.Msg["PROCEDURES_DEFRETURN_COMMENT"] = Blockly.Msg["PROCEDURES_DEFNORETURN_COMMENT"];
Blockly.Msg["PROCEDURES_DEFRETURN_DO"] = Blockly.Msg["PROCEDURES_DEFNORETURN_DO"];
Blockly.Msg["PROCEDURES_DEFRETURN_PROCEDURE"] = Blockly.Msg["PROCEDURES_DEFNORETURN_PROCEDURE"];
Blockly.Msg["PROCEDURES_DEFRETURN_TITLE"] = Blockly.Msg["PROCEDURES_DEFNORETURN_TITLE"];
Blockly.Msg["TEXT_APPEND_VARIABLE"] = Blockly.Msg["VARIABLES_DEFAULT_NAME"];
Blockly.Msg["TEXT_CREATE_JOIN_ITEM_TITLE_ITEM"] = Blockly.Msg["VARIABLES_DEFAULT_NAME"];

Blockly.Msg["COLOUR_HUE"] = "20";
Blockly.Msg["LISTS_HUE"] = "260";
Blockly.Msg["LOGIC_HUE"] = "210";
Blockly.Msg["LOOPS_HUE"] = "120";
Blockly.Msg["MATH_HUE"] = "230";
Blockly.Msg["PROCEDURES_HUE"] = "290";
Blockly.Msg["TEXTS_HUE"] = "160";
Blockly.Msg["VARIABLES_DYNAMIC_HUE"] = "310";
Blockly.Msg["VARIABLES_HUE"] = "330";
return Blockly.Msg;
}));

;
/* ===== Buch: app/codeventure/static/js/cv-blockcode-core.js ===== */
/* ProgVenture – Blockmodus: Python-Code <-> Bloecke (Blockly-JSON), ohne DOM und ohne Blockly.
 *
 * Gespeichert, ausgefuehrt und geprueft wird immer Python. Die Bloecke sind nur eine andere Sicht:
 *   nachBloecken(code, ctx)  -> {bloecke} im Format von Blockly.serialization.workspaces, oder {fehler, zeile}
 *   nachPython(bloecke, ctx) -> {code, zeilen, lose}   zeilen[i] = Block-ID der Zeile i + 1
 * Hin und zurueck ergibt denselben Python-AST (auch die Kommentare bleiben); vereinheitlicht werden nur
 * Leerzeilen, Leerzeichen und ueberfluessige Klammern.
 *
 * Alle Anweisungen haengen in einer Kette unter dem Startblock "Programm" - auch def. So bleibt die
 * Reihenfolge erhalten. Lose Bloecke (nicht unter dem Start) und deaktivierte Bloecke zaehlen nicht.
 *
 * ctx: {welt, stil: 'python' | 'natuerlich', namen: {englisch: deutsch}}
 * Druckbilder derselben Bloecke (Leistungsnachweise): blockbild.py - Beschriftungen dort mit aendern (tools/blockbild_faelle.py).
 * Beschriftung: teile(block, ctx) liefert die Teile eines Blocks (Text, Feld, Wert-, Anweisungseingang) -
 * daraus baut cv-blockeditor.js den Blockly-Block und alsHtml die Nur-Lese-Ansicht im Heft.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CvBlockcode = api;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ================================================================== Befehle der Welten
  // p: Parameter (Name = Luecke in der Palette, "…" in Anfuehrungszeichen = Text), natur: Beschriftung
  // in Klartext je Anzahl der Parameter (%1, %2 …), art: anw (Anweisung) oder wert (liefert etwas).
  const TURTLE = {
    forward: { p: ['strecke'], natur: 'gehe vorwärts %1', k: 'turtle' },
    back: { p: ['strecke'], natur: 'gehe rückwärts %1', k: 'turtle' },
    left: { p: ['winkel'], natur: 'drehe links um %1 Grad', k: 'turtle' },
    right: { p: ['winkel'], natur: 'drehe rechts um %1 Grad', k: 'turtle' },
    penup: { p: [], natur: 'Stift hoch', k: 'stift' },
    pendown: { p: [], natur: 'Stift runter', k: 'stift' },
    circle: { p: ['radius'], natur: { 1: 'Kreis mit Radius %1', 2: 'Kreisbogen mit Radius %1 und Winkel %2' }, k: 'turtle' },
    goto: { p: ['x', 'y'], natur: 'gehe zu x %1 y %2', k: 'turtle' },
    setheading: { p: ['winkel'], natur: 'schaue in Richtung %1 Grad', k: 'turtle' },
    home: { p: [], natur: 'zurück zum Start', k: 'turtle' },
    pencolor: { p: ['"farbe"'], natur: 'Stiftfarbe %1', k: 'stift' },
    fillcolor: { p: ['"farbe"'], natur: 'Füllfarbe %1', k: 'stift' },
    color: { p: ['"farbe"'], natur: 'Farbe %1', k: 'stift' },
    pensize: { p: ['breite'], natur: 'Stiftbreite %1', k: 'stift' },
    dot: { p: ['groesse'], natur: { 1: 'Punkt mit Größe %1', 2: 'Punkt mit Größe %1 in Farbe %2' }, k: 'stift' },
    begin_fill: { p: [], natur: 'Fläche beginnen', k: 'stift' },
    end_fill: { p: [], natur: 'Fläche füllen', k: 'stift' },
    hideturtle: { p: [], natur: 'Turtle verstecken', k: 'stift' },
    showturtle: { p: [], natur: 'Turtle zeigen', k: 'stift' },
  };
  // Kurzformen der Turtle: gleiche Beschriftung, der Name im Code bleibt (1:1)
  const TURTLE_KURZ = { fd: 'forward', bk: 'back', backward: 'back', lt: 'left', rt: 'right', pu: 'penup', up: 'penup',
    pd: 'pendown', down: 'pendown', width: 'pensize', setpos: 'goto', setposition: 'goto', seth: 'setheading',
    ht: 'hideturtle', st: 'showturtle' };
  const RASTER = {
    move: { p: [], natur: 'gehe ein Feld', k: 'avatar' },
    turn_left: { p: [], natur: 'drehe dich nach links', k: 'avatar' },
    turn_right: { p: [], natur: 'drehe dich nach rechts', k: 'avatar' },
    take: { p: [], natur: 'nimm den Kristall', k: 'avatar' },
    jump: { p: [], natur: 'hüpfe', k: 'avatar' },
    open_door: { p: [], natur: 'öffne die Tür', k: 'avatar' },
    flip_switch: { p: [], natur: 'lege den Schalter um', k: 'avatar' },
    wall_ahead: { p: [], natur: 'Wand vorn?', k: 'anfragen', art: 'wert' },
    crystal_here: { p: [], natur: 'Kristall hier?', k: 'anfragen', art: 'wert' },
    at_goal: { p: [], natur: 'am Ziel?', k: 'anfragen', art: 'wert' },
    collected: { p: [], natur: 'Anzahl gesammelter Kristalle', k: 'anfragen', art: 'wert' },
    trap_ahead: { p: [], natur: 'Falle vorn?', k: 'anfragen', art: 'wert' },
    door_ahead: { p: [], natur: 'Tür vorn?', k: 'anfragen', art: 'wert' },
    plate_ahead: { p: [], natur: 'Platte vorn?', k: 'anfragen', art: 'wert' },
    switch_here: { p: [], natur: 'Schalter hier?', k: 'anfragen', art: 'wert' },
  };
  const CALLIOPE = {
    show_image: { p: ['bild'], natur: 'zeige Bild %1', k: 'calliope' },
    show_text: { p: ['"text"'], natur: 'zeige Text %1', k: 'calliope' },
    show_number: { p: ['zahl'], natur: 'zeige Zahl %1', k: 'calliope' },
    plot: { p: ['x', 'y'], natur: 'LED an bei x %1 y %2', k: 'calliope' },
    unplot: { p: ['x', 'y'], natur: 'LED aus bei x %1 y %2', k: 'calliope' },
    clear: { p: [], natur: 'alle LEDs aus', k: 'calliope' },
    rgb: { p: ['"farbe"'], natur: 'bunte LED %1', k: 'calliope' },
    wait: { p: ['sekunden'], natur: 'warte %1 Sekunden', k: 'calliope' },
    button_a: { p: [], natur: 'Taste A gedrückt?', k: 'anfragen', art: 'wert' },
    button_b: { p: [], natur: 'Taste B gedrückt?', k: 'anfragen', art: 'wert' },
    temperature: { p: [], natur: 'Temperatur', k: 'anfragen', art: 'wert' },
  };
  const ROBOTER = {
    forward: { p: ['cm'], natur: 'fahre vorwärts %1 cm', k: 'roboter' },
    back: { p: ['cm'], natur: 'fahre rückwärts %1 cm', k: 'roboter' },
    left: { p: ['grad'], natur: 'drehe links um %1 Grad', k: 'roboter' },
    right: { p: ['grad'], natur: 'drehe rechts um %1 Grad', k: 'roboter' },
    wait: { p: ['sekunden'], natur: 'warte %1 Sekunden', k: 'roboter' },
    led: { p: ['"farbe"'], natur: 'LED %1', k: 'roboter' },
    distance: { p: [], natur: 'Abstand zur Wand', k: 'anfragen', art: 'wert' },
    line_left: { p: [], natur: 'Linie links?', k: 'anfragen', art: 'wert' },
    line_right: { p: [], natur: 'Linie rechts?', k: 'anfragen', art: 'wert' },
    color: { p: [], natur: 'Farbe des Bodens', k: 'anfragen', art: 'wert' },
  };
  // In jeder Welt: Ausgabe/Eingabe und eingebaute Funktionen
  const ALLGEMEIN = {
    print: { p: ['wert'], natur: { 0: 'gib eine leere Zeile aus', 1: 'gib aus %1', 2: 'gib aus %1 %2', 3: 'gib aus %1 %2 %3' }, k: 'konsole' },
    input: { p: ['"frage"'], natur: { 0: 'Eingabe', 1: 'Eingabe mit Frage %1' }, k: 'konsole', art: 'wert' },
    int: { p: ['wert'], natur: 'ganze Zahl aus %1', k: 'mathe', art: 'wert' },
    float: { p: ['wert'], natur: 'Kommazahl aus %1', k: 'mathe', art: 'wert' },
    str: { p: ['wert'], natur: 'Text aus %1', k: 'text', art: 'wert' },
    len: { p: ['wert'], natur: 'Länge von %1', k: 'text', art: 'wert' },
    abs: { p: ['zahl'], natur: 'Betrag von %1', k: 'mathe', art: 'wert' },
    round: { p: ['zahl'], natur: { 1: 'runde %1', 2: 'runde %1 auf %2 Stellen' }, k: 'mathe', art: 'wert' },
    randint: { p: ['von', 'bis'], natur: 'Zufallszahl von %1 bis %2', k: 'mathe', art: 'wert' },
    type: { p: ['wert'], natur: 'Datentyp von %1', k: 'text', art: 'wert' },
  };
  const WELTEN = { turtle: TURTLE, raster: RASTER, calliope: CALLIOPE, roboter: ROBOTER, konsole: {} };

  // Farben der Kategorien (angelehnt an Scratch/Open Roberta)
  const FARBEN = {
    start: '#c88a12', turtle: '#4c97ff', avatar: '#4c97ff', roboter: '#4c97ff', calliope: '#4c97ff',
    stift: '#9966ff', anfragen: '#5cb1d6', konsole: '#cf63cf', kontrolle: '#ffab19', logik: '#59c059',
    mathe: '#40bf4a', text: '#d65cd6', variablen: '#ff8c1a', eigene: '#ff6680', kommentar: '#9a9a9a',
    luecke: '#b8b8b8', allgemein: '#7a8ca6',
  };
  const KATEGORIE_TITEL = {
    turtle: 'Turtle', stift: 'Stift und Farbe', avatar: 'Avatar', anfragen: 'Anfragen', calliope: 'Calliope',
    roboter: 'Roboter', konsole: 'Ausgabe und Eingabe', kontrolle: 'Kontrolle', logik: 'Logik', mathe: 'Rechnen',
    text: 'Text', variablen: 'Variablen', eigene: 'Eigene Befehle', kommentar: 'Kommentar',
  };

  function befehl(name, ctx) {
    const welt = WELTEN[(ctx && ctx.welt) || 'turtle'] || {};
    if (welt[name]) return welt[name];
    if (welt === TURTLE && TURTLE_KURZ[name]) return TURTLE[TURTLE_KURZ[name]];
    const namen = (ctx && ctx.namen) || {};
    const englisch = Object.keys(namen).find(en => namen[en] === name);
    if (englisch && welt[englisch]) return welt[englisch];
    return ALLGEMEIN[name] || null;
  }

  // ================================================================== Zerlegen in Zeilen und Zeichen
  class Unpassend extends Error {
    constructor(text, zeile) { super(text); this.zeile = zeile; }
  }
  const NICHT_ALS_BLOCK = 'lässt sich nicht als Blöcke darstellen';
  const OPERATOREN = ['**=', '//=', '**', '//', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '->',
    '+', '-', '*', '/', '%', '<', '>', '=', '(', ')', ',', ':', '.', '[', ']', '{', '}', ';', '@', '&', '|', '^', '~'];
  const ESCAPES = { n: '\n', t: '\t', '\\': '\\', "'": "'", '"': '"', r: '\r', '0': '\0' };

  /** Logische Zeilen: [{indent, zeile, tokens, kommentar}] bzw. {indent, zeile, nurKommentar}. */
  function zeilenLesen(code) {
    const text = String(code || '').replace(/\r\n?/g, '\n');
    const zeilen = [];
    let i = 0;
    let nr = 1;
    while (i < text.length) {
      // Einrueckung am Anfang einer logischen Zeile
      let indent = 0;
      while (i < text.length && (text[i] === ' ' || text[i] === '\t' || text[i] === '\f')) {
        indent = text[i] === '\t' ? (Math.floor(indent / 8) + 1) * 8 : indent + (text[i] === ' ' ? 1 : 0);
        i += 1;
      }
      if (i >= text.length) break;
      if (text[i] === '\n') { i += 1; nr += 1; continue; }
      const start = nr;
      if (text[i] === '#') {
        const ende = text.indexOf('\n', i);
        const bis = ende < 0 ? text.length : ende;
        zeilen.push({ indent, zeile: start, nurKommentar: text.slice(i + 1, bis) });
        i = bis;
        continue;
      }
      const tokens = [];
      let kommentar = null;
      let tiefe = 0;
      while (i < text.length) {
        const z = text[i];
        if (z === '\n') {
          if (tiefe > 0) { i += 1; nr += 1; continue; }
          break;
        }
        if (z === ' ' || z === '\t' || z === '\f') { i += 1; continue; }
        if (z === '\\' && text[i + 1] === '\n') { i += 2; nr += 1; continue; }
        if (z === '#') {
          const ende = text.indexOf('\n', i);
          const bis = ende < 0 ? text.length : ende;
          kommentar = (kommentar === null ? '' : kommentar + ' ') + text.slice(i + 1, bis);
          i = bis;
          continue;
        }
        const rest = text.slice(i, i + 200);
        let m;
        if ((m = /^⟨[^⟩\n]*⟩/.exec(rest))) {
          tokens.push({ t: 'luecke', v: m[0], zeile: nr });
          i += m[0].length;
        } else if (z === '…') {
          tokens.push({ t: 'luecke', v: '…', zeile: nr });
          i += 1;
        } else if ((m = /^(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d+)?/.exec(rest))) {
          if (/^[\p{L}_]/u.test(text.slice(i + m[0].length))) throw new Unpassend(`Zeile ${nr} ${NICHT_ALS_BLOCK}.`, nr);
          tokens.push({ t: 'zahl', v: m[0], zeile: nr });
          i += m[0].length;
        } else if ((m = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(rest))) {
          if (/^["']/.test(text.slice(i + m[0].length)) && /^[rbfuRBFU]{1,2}$/.test(m[0])) {
            throw new Unpassend(`Zeile ${nr} ${NICHT_ALS_BLOCK}.`, nr);
          }
          tokens.push({ t: 'name', v: m[0], zeile: nr });
          i += m[0].length;
        } else if (z === '"' || z === "'") {
          if (text.slice(i, i + 3) === z.repeat(3)) throw new Unpassend(`Zeile ${nr} ${NICHT_ALS_BLOCK}.`, nr);
          let j = i + 1;
          let wert = '';
          while (j < text.length && text[j] !== z) {
            if (text[j] === '\n') throw new Unpassend(`Zeile ${nr}: Der Text ist nicht geschlossen.`, nr);
            if (text[j] === '\\' && j + 1 < text.length) {
              const e = text[j + 1];
              wert += Object.prototype.hasOwnProperty.call(ESCAPES, e) ? ESCAPES[e] : '\\' + e;
              j += 2;
            } else {
              wert += text[j];
              j += 1;
            }
          }
          if (j >= text.length) throw new Unpassend(`Zeile ${nr}: Der Text ist nicht geschlossen.`, nr);
          tokens.push({ t: 'text', v: wert, zeile: nr });
          i = j + 1;
        } else {
          const op = OPERATOREN.find(o => rest.startsWith(o));
          if (!op) throw new Unpassend(`Zeile ${nr} ${NICHT_ALS_BLOCK}.`, nr);
          if ('([{'.includes(op)) tiefe += 1;
          if (')]}'.includes(op)) tiefe = Math.max(0, tiefe - 1);
          tokens.push({ t: 'op', v: op, zeile: nr });
          i += op.length;
        }
      }
      zeilen.push({ indent, zeile: start, tokens, kommentar });
    }
    return zeilen;
  }

  // ================================================================== Bloecke bauen
  const LITERALE = new Set(['cv_zahl', 'cv_text', 'cv_luecke']);
  const KOPF = new Set(['for', 'while', 'if', 'elif', 'else', 'def']);
  const SCHLUESSELWOERTER = new Set(['for', 'while', 'if', 'elif', 'else', 'def', 'return', 'pass', 'break', 'continue',
    'import', 'from', 'in', 'and', 'or', 'not', 'is', 'lambda', 'class', 'try', 'except', 'with', 'global', 'del',
    'yield', 'assert', 'raise', 'finally', 'nonlocal', 'as', 'async', 'await']);
  const VERGLEICHE = ['==', '!=', '<', '<=', '>', '>='];
  const ZUWEISUNG = ['=', '+=', '-=', '*=', '/=', '//=', '%=', '**='];

  function eingang(block) {
    return LITERALE.has(block.type) ? { shadow: block } : { block };
  }

  class Leser {
    constructor(zeile, ids) {
      this.tokens = zeile.tokens;
      this.p = 0;
      this.nr = zeile.zeile;
      this.ids = ids;
    }
    get jetzt() { return this.tokens[this.p]; }
    ist(v, t) { const tk = this.jetzt; return !!tk && tk.v === v && (!t || tk.t === t) && (tk.t === 'op' || tk.t === 'name'); }
    weg() { const tk = this.jetzt; this.p += 1; return tk; }
    fehler(text) { throw new Unpassend(text || `Zeile ${this.nr} ${NICHT_ALS_BLOCK}.`, this.nr); }
    erwarte(v) {
      if (!this.ist(v)) this.fehler(this.jetzt ? null : `Zeile ${this.nr} ist unvollständig.`);
      return this.weg();
    }
    name() {
      const tk = this.jetzt;
      if (!tk || tk.t !== 'name' || SCHLUESSELWOERTER.has(tk.v)) this.fehler();
      return this.weg().v;
    }
    ende() { return this.p >= this.tokens.length; }
    block(type, extra) { return { type, id: this.ids(), ...extra }; }

    // ---- Ausdruecke nach Vorrang: or < and < not < Vergleich < +- < */ < Vorzeichen < ** < Atom
    ausdruck() { return this.oder(); }
    oder() {
      let a = this.und();
      while (this.ist('or', 'name')) { this.weg(); a = this.block('cv_logik', { fields: { OP: 'or' }, inputs: { A: eingang(a), B: eingang(this.und()) } }); }
      return a;
    }
    und() {
      let a = this.nicht();
      while (this.ist('and', 'name')) { this.weg(); a = this.block('cv_logik', { fields: { OP: 'and' }, inputs: { A: eingang(a), B: eingang(this.nicht()) } }); }
      return a;
    }
    nicht() {
      if (this.ist('not', 'name')) { this.weg(); return this.block('cv_nicht', { inputs: { A: eingang(this.nicht()) } }); }
      return this.vergleich();
    }
    vergleich() {
      const a = this.summe();
      const tk = this.jetzt;
      const danach = this.tokens[this.p + 1];
      // "in" / "not in" (Zeichen in einem Text) sind ebenfalls Vergleiche
      let op = null;
      if (tk && tk.t === 'op' && VERGLEICHE.includes(tk.v)) op = this.weg().v;
      else if (this.ist('in', 'name')) op = this.weg().v;
      else if (this.ist('not', 'name') && danach && danach.t === 'name' && danach.v === 'in') { this.p += 2; op = 'not in'; }
      if (op) {
        const b = this.summe();
        const weiter = this.jetzt;
        if (weiter && ((weiter.t === 'op' && VERGLEICHE.includes(weiter.v)) || (weiter.t === 'name' && ['in', 'is', 'not'].includes(weiter.v)))) this.fehler();
        return this.block('cv_vergleich', { fields: { OP: op }, inputs: { A: eingang(a), B: eingang(b) } });
      }
      if (tk && tk.t === 'name' && tk.v === 'is') this.fehler();
      return a;
    }
    summe() {
      let a = this.produkt();
      while (this.ist('+', 'op') || this.ist('-', 'op')) {
        const op = this.weg().v;
        a = this.block('cv_rechnung', { fields: { OP: op }, inputs: { A: eingang(a), B: eingang(this.produkt()) } });
      }
      return a;
    }
    produkt() {
      let a = this.vorzeichen();
      while (['*', '/', '//', '%'].some(o => this.ist(o, 'op'))) {
        const op = this.weg().v;
        a = this.block('cv_rechnung', { fields: { OP: op }, inputs: { A: eingang(a), B: eingang(this.vorzeichen()) } });
      }
      return a;
    }
    vorzeichen() {
      if (this.ist('-', 'op')) {
        this.weg();
        const a = this.vorzeichen();
        // -5 ist ein Zahlenblock (gleicher AST wie -(5))
        if (a.type === 'cv_zahl' && !a.fields.ZAHL.startsWith('-')) { a.fields.ZAHL = '-' + a.fields.ZAHL; return a; }
        return this.block('cv_minus', { inputs: { A: eingang(a) } });
      }
      if (this.ist('+', 'op') || this.ist('~', 'op')) this.fehler();
      return this.potenz();
    }
    potenz() {
      const a = this.atom();
      if (this.ist('**', 'op')) {
        this.weg();
        return this.block('cv_rechnung', { fields: { OP: '**' }, inputs: { A: eingang(a), B: eingang(this.vorzeichen()) } });
      }
      return a;
    }
    atom() {
      const tk = this.jetzt;
      if (!tk) this.fehler(`Zeile ${this.nr} ist unvollständig.`);
      let a;
      if (tk.t === 'zahl') { this.weg(); a = this.block('cv_zahl', { fields: { ZAHL: tk.v } }); }
      else if (tk.t === 'text') {
        this.weg();
        if (this.jetzt && this.jetzt.t === 'text') this.fehler();
        a = this.block('cv_text', { fields: { TEXT: tk.v } });
      } else if (tk.t === 'luecke') { this.weg(); a = this.block('cv_luecke', { fields: { TEXT: tk.v } }); }
      else if (tk.t === 'op' && tk.v === '(') {
        this.weg();
        a = this.ausdruck();
        this.erwarte(')');
      } else if (tk.t === 'name' && (tk.v === 'True' || tk.v === 'False')) { this.weg(); a = this.block('cv_wahr', { fields: { WERT: tk.v } }); }
      else if (tk.t === 'name' && !SCHLUESSELWOERTER.has(tk.v)) {
        const name = this.weg().v;
        if (this.ist('(', 'op')) a = this.aufruf(name, 'cv_wert_aufruf');
        else a = this.block('cv_name', { fields: { NAME: name } });
      } else this.fehler();
      // Methoden, Index, Listen … gibt es (noch) nicht als Block
      if (this.ist('.', 'op') || this.ist('[', 'op') || this.ist('(', 'op')) this.fehler();
      return a;
    }
    aufruf(name, type) {
      this.erwarte('(');
      const inputs = {};
      let n = 0;
      while (!this.ist(')', 'op')) {
        if (this.jetzt && this.jetzt.t === 'name' && this.tokens[this.p + 1] && this.tokens[this.p + 1].v === '=') this.fehler();
        inputs[`ARG${n}`] = eingang(this.ausdruck());
        n += 1;
        if (this.ist(',', 'op')) this.weg();
        else if (!this.ist(')', 'op')) this.fehler();
      }
      this.erwarte(')');
      return this.block(type, { extraState: { name, n }, inputs });
    }

    // ---- Anweisungen: {block, kopf, art} - kopf: Block mit eingeruecktem Rumpf (Eingang rumpf)
    anweisung() {
      const tk = this.jetzt;
      const wort = tk.t === 'name' ? tk.v : null;
      let block;
      let rumpf = null;
      if (wort === 'for') {
        this.weg();
        const variable = this.name();
        this.erwarte('in');
        if (!this.ist('range')) this.fehler(`Zeile ${this.nr}: Als Block gibt es nur Schleifen mit range(…).`);
        this.weg();
        const r = this.aufruf('range', 'cv_wert_aufruf');
        const n = r.extraState.n;
        if (n < 1 || n > 3) this.fehler();
        const inputs = {};
        ['A', 'B', 'C'].slice(0, n).forEach((k, i) => { inputs[k] = r.inputs[`ARG${i}`]; });
        block = this.block('cv_for', { extraState: { n, var: variable }, inputs });
        rumpf = 'DO';
      } else if (wort === 'while') {
        this.weg();
        block = this.block('cv_while', { inputs: { BED: eingang(this.ausdruck()) } });
        rumpf = 'DO';
      } else if (wort === 'if' || wort === 'elif') {
        this.weg();
        block = this.block('cv_if', { extraState: { elif: 0, else: false }, inputs: { IF0: eingang(this.ausdruck()) } });
        rumpf = 'DO0';
        if (wort === 'elif') return this.kopfEnde({ art: 'elif', bedingung: block.inputs.IF0, block: null });
      } else if (wort === 'else') {
        this.weg();
        return this.kopfEnde({ art: 'else', block: null });
      } else if (wort === 'def') {
        this.weg();
        const name = this.name();
        this.erwarte('(');
        const params = [];
        while (!this.ist(')', 'op')) {
          params.push(this.name());
          if (this.ist(',', 'op')) this.weg();
          else if (!this.ist(')', 'op')) this.fehler();
        }
        this.erwarte(')');
        block = this.block('cv_def', { fields: { NAME: name, PARAMS: params.join(', ') } });
        rumpf = 'DO';
      } else if (wort === 'return') {
        this.weg();
        if (this.ende()) block = this.block('cv_return', { extraState: { wert: false } });
        else block = this.block('cv_return', { extraState: { wert: true }, inputs: { WERT: eingang(this.ausdruck()) } });
      } else if (wort === 'pass' || wort === 'break' || wort === 'continue') {
        this.weg();
        block = this.block(`cv_${wort}`);
      } else if (wort === 'import' || wort === 'from') {
        block = this.block('cv_import', { fields: { TEXT: this.importText() } });
      } else if (tk.t === 'luecke' && this.tokens.length === 1) {
        this.weg();
        block = this.block('cv_luecke_anw', { fields: { TEXT: tk.v } });
      } else {
        const a = this.ausdruck();
        const op = this.jetzt;
        if (op && op.t === 'op' && ZUWEISUNG.includes(op.v)) {
          if (a.type !== 'cv_name') this.fehler();
          this.weg();
          block = this.block('cv_zuweisung', { fields: { NAME: a.fields.NAME, OP: op.v }, inputs: { WERT: eingang(this.ausdruck()) } });
        } else if (a.type === 'cv_wert_aufruf') {
          block = { ...a, type: 'cv_aufruf' };
        } else this.fehler();
      }
      if (rumpf) return this.kopfEnde({ art: 'kopf', block, rumpf });
      if (!this.ende()) this.fehler();
      return { art: 'einfach', block };
    }
    kopfEnde(ergebnis) {
      this.erwarte(':');
      if (!this.ende()) this.fehler(`Zeile ${this.nr}: Was in den Block gehört, muss als Block in eine eigene Zeile.`);
      return ergebnis;
    }
    importText() {
      const teile = [];
      while (!this.ende()) {
        const tk = this.weg();
        if (tk.t === 'name' || (tk.t === 'op' && [',', '*', '.'].includes(tk.v))) teile.push(tk.v);
        else this.fehler();
      }
      return teile.join(' ').replace(/ ,/g, ',').replace(/ \. /g, '.');
    }
  }

  function kette(liste) {
    for (let i = liste.length - 2; i >= 0; i -= 1) liste[i].next = { block: liste[i + 1] };
    return liste[0];
  }

  function kommentarBlock(text, ids) {
    return { type: 'cv_kommentar', id: ids(), fields: { TEXT: text.trim() } };
  }

  function mitKommentar(block, kommentar) {
    if (kommentar !== null && kommentar !== undefined && kommentar.trim()) {
      block.icons = { comment: { text: kommentar.trim(), pinned: false, height: 60, width: 180 } };
    }
    return block;
  }

  /** Python -> {bloecke} oder {fehler, zeile}. */
  function nachBloecken(code, ctx) {
    let zaehler = 0;
    const ids = () => `k${(zaehler += 1)}`;
    try {
      const zeilen = zeilenLesen(code);
      const oben = { indent: 0, liste: [] };
      const stapel = [oben];
      let puffer = [];

      const schliessen = indent => {
        // Rumpf-Ebenen schliessen, bis die Einrueckung passt. Gepufferte Kommentarzeilen landen in der
        // tiefsten geschlossenen Ebene, deren Einrueckung sie haben - sonst vor der neuen Anweisung.
        const zu = [];
        while (stapel.length > 1) {
          const top = stapel[stapel.length - 1];
          const passt = top.indent === null ? indent > top.kopfIndent : indent >= top.indent;
          if (passt) break;
          if (top.indent === null) throw new Unpassend(`Zeile ${top.zeile}: Unter dem Doppelpunkt fehlt der eingerückte Teil.`, top.zeile);
          zu.push(stapel.pop());
        }
        const top = stapel[stapel.length - 1];
        for (const k of puffer) {
          const ziel = zu.find(e => k.indent >= e.indent);
          (ziel || top).liste.push(k.block);
        }
        puffer = [];
        zu.forEach(einhaengen);
        return top;
      };
      // Ein Rumpf nur aus "pass" ist im Blockmodus ein leerer Rumpf (nachPython schreibt das pass wieder)
      const einhaengen = e => {
        const liste = e.liste.length === 1 && e.liste[0].type === 'cv_pass' && !e.liste[0].icons ? [] : e.liste;
        if (liste.length) {
          e.block.inputs = e.block.inputs || {};
          e.block.inputs[e.rumpf] = { block: kette(liste) };
        }
      };

      for (const z of zeilen) {
        if ('nurKommentar' in z) {
          puffer.push({ indent: z.indent, block: kommentarBlock(z.nurKommentar, ids) });
          continue;
        }
        let top = stapel[stapel.length - 1];
        if (top.indent === null && z.indent > top.kopfIndent) {
          top.indent = z.indent;
          top.liste.push(...puffer.map(k => k.block));
          puffer = [];
        } else {
          top = schliessen(z.indent);
          if (top.indent === null) throw new Unpassend(`Zeile ${top.zeile}: Unter dem Doppelpunkt fehlt der eingerückte Teil.`, top.zeile);
          if (z.indent !== top.indent) throw new Unpassend(`Zeile ${z.zeile}: Die Einrückung passt nicht.`, z.zeile);
        }
        const leser = new Leser(z, ids);
        const a = leser.anweisung();
        if (a.art === 'elif' || a.art === 'else') {
          const vorher = top.liste[top.liste.length - 1];
          if (!vorher || vorher.type !== 'cv_if' || vorher.extraState.else) {
            throw new Unpassend(`Zeile ${z.zeile}: ${a.art} passt zu keinem if davor.`, z.zeile);
          }
          let name;
          if (a.art === 'elif') {
            vorher.extraState.elif += 1;
            const k = vorher.extraState.elif;
            vorher.inputs[`IF${k}`] = a.bedingung;
            name = `DO${k}`;
          } else {
            vorher.extraState.else = true;
            name = 'ELSE';
          }
          // Ein Kommentar hinter elif/else wird die erste Zeile des Zweigs
          const liste = z.kommentar && z.kommentar.trim() ? [kommentarBlock(z.kommentar, ids)] : [];
          stapel.push({ indent: null, kopfIndent: z.indent, zeile: z.zeile, liste, block: vorher, rumpf: name });
          continue;
        }
        top.liste.push(mitKommentar(a.block, z.kommentar));
        if (a.art === 'kopf') stapel.push({ indent: null, kopfIndent: z.indent, zeile: z.zeile, liste: [], block: a.block, rumpf: a.rumpf });
      }
      schliessen(0);
      return { bloecke: { blocks: { languageVersion: 0, blocks: [startBlock(oben.liste)] } } };
    } catch (e) {
      if (e instanceof Unpassend) return { fehler: e.message, zeile: e.zeile };
      throw e;
    }
  }

  function startBlock(liste) {
    const start = { type: 'cv_start', id: 'start', x: 16, y: 16, deletable: false };
    if (liste.length) start.inputs = { DO: { block: kette(liste) } };
    return start;
  }

  // ================================================================== Python erzeugen
  const VORRANG = { or: 1, and: 2, not: 3, vergleich: 4, '+': 5, '-': 5, '*': 6, '/': 6, '//': 6, '%': 6, minus: 7, '**': 8, atom: 10 };

  function textLiteral(wert) {
    const s = String(wert);
    const q = s.includes('"') && !s.includes("'") ? "'" : '"';
    let aus = '';
    for (const z of s) {
      if (z === '\\') aus += '\\\\';
      else if (z === '\n') aus += '\\n';
      else if (z === '\t') aus += '\\t';
      else if (z === '\r') aus += '\\r';
      else if (z === '\0') aus += '\\0';
      else if (z === q) aus += '\\' + q;
      else aus += z;
    }
    return q + aus + q;
  }

  const aktiv = b => b && b.enabled !== false && !(b.disabledReasons && b.disabledReasons.length);
  const kind = (b, name) => (b.inputs && b.inputs[name] && (b.inputs[name].block || b.inputs[name].shadow)) || null;
  const LUECKE = '⟨…⟩';

  function ausdruck(b) {
    if (!b || !aktiv(b)) return [LUECKE, VORRANG.atom];
    const f = b.fields || {};
    const klammern = ([t, v], grenze) => (v < grenze ? `(${t})` : t);
    switch (b.type) {
      case 'cv_zahl': {
        const z = String(f.ZAHL == null ? '' : f.ZAHL).trim() || LUECKE;
        return [z, z.startsWith('-') ? VORRANG.minus : VORRANG.atom];
      }
      case 'cv_text': return [textLiteral(f.TEXT == null ? '' : f.TEXT), VORRANG.atom];
      case 'cv_wahr': return [f.WERT === 'False' ? 'False' : 'True', VORRANG.atom];
      case 'cv_name': return [String(f.NAME || '').trim() || LUECKE, VORRANG.atom];
      case 'cv_luecke': return [String(f.TEXT || '').trim() || LUECKE, VORRANG.atom];
      case 'cv_wert_aufruf': case 'cv_aufruf': return [aufrufText(b), VORRANG.atom];
      case 'cv_rechnung': {
        const op = f.OP || '+';
        const v = VORRANG[op];
        const a = ausdruck(kind(b, 'A'));
        const c = ausdruck(kind(b, 'B'));
        // ** bindet von rechts: links Klammern schon bei gleichem Rang, rechts nur bei kleinerem (ausser Vorzeichen)
        const links = op === '**' ? klammern(a, v + 1) : klammern(a, v);
        const rechts = op === '**' ? (c[1] === VORRANG.minus ? c[0] : klammern(c, v)) : klammern(c, v + 1);
        return [`${links} ${op} ${rechts}`, v];
      }
      case 'cv_vergleich': {
        const v = VORRANG.vergleich;
        return [`${klammern(ausdruck(kind(b, 'A')), v + 1)} ${f.OP || '=='} ${klammern(ausdruck(kind(b, 'B')), v + 1)}`, v];
      }
      case 'cv_logik': {
        const op = f.OP === 'or' ? 'or' : 'and';
        const v = VORRANG[op];
        return [`${klammern(ausdruck(kind(b, 'A')), v)} ${op} ${klammern(ausdruck(kind(b, 'B')), v + 1)}`, v];
      }
      case 'cv_nicht': return [`not ${klammern(ausdruck(kind(b, 'A')), VORRANG.not)}`, VORRANG.not];
      case 'cv_minus': return [`-${klammern(ausdruck(kind(b, 'A')), VORRANG.minus)}`, VORRANG.minus];
      default: return [LUECKE, VORRANG.atom];
    }
  }

  function aufrufText(b) {
    const st = b.extraState || {};
    const args = [];
    for (let i = 0; i < (st.n || 0); i += 1) args.push(ausdruck(kind(b, `ARG${i}`))[0]);
    return `${st.name || LUECKE}(${args.join(', ')})`;
  }

  function kopfText(b) {
    const f = b.fields || {};
    const st = b.extraState || {};
    switch (b.type) {
      case 'cv_for': {
        const n = Math.min(3, Math.max(1, st.n || 1));
        const args = ['A', 'B', 'C'].slice(0, n).map(k => ausdruck(kind(b, k))[0]);
        return `for ${String(st.var || 'i').trim() || 'i'} in range(${args.join(', ')}):`;
      }
      case 'cv_while': return `while ${ausdruck(kind(b, 'BED'))[0]}:`;
      case 'cv_def': {
        const params = String(f.PARAMS || '').split(',').map(p => p.trim()).filter(Boolean).join(', ');
        return `def ${String(f.NAME || '').trim() || '⟨name⟩'}(${params}):`;
      }
      default: return '';
    }
  }

  function einfachText(b) {
    const f = b.fields || {};
    const st = b.extraState || {};
    switch (b.type) {
      case 'cv_aufruf': return aufrufText(b);
      case 'cv_zuweisung': return `${String(f.NAME || '').trim() || LUECKE} ${ZUWEISUNG.includes(f.OP) ? f.OP : '='} ${ausdruck(kind(b, 'WERT'))[0]}`;
      case 'cv_return': return st.wert === false ? 'return' : `return ${ausdruck(kind(b, 'WERT'))[0]}`;
      case 'cv_pass': return 'pass';
      case 'cv_break': return 'break';
      case 'cv_continue': return 'continue';
      case 'cv_import': return String(f.TEXT || '').trim().replace(/\s+/g, ' ').replace(/\s*,\s*/g, ', ');
      case 'cv_kommentar': return `# ${String(f.TEXT || '').trim()}`.trimEnd();
      case 'cv_luecke_anw': return String(f.TEXT || '').trim() || '⟨anweisung⟩';
      default: return null;
    }
  }

  function kommentarVon(b) {
    const c = b.icons && b.icons.comment;
    const t = c && typeof c.text === 'string' ? c.text.replace(/\s+/g, ' ').trim() : '';
    return t ? `  # ${t}` : '';
  }

  /** Bloecke (Blockly-JSON) -> {code, zeilen, lose}. */
  function nachPython(zustand) {
    const alle = (zustand && zustand.blocks && zustand.blocks.blocks) || [];
    const start = alle.find(b => b.type === 'cv_start');
    const zeilen = [];
    const ausgabe = [];
    const zeile = (text, id) => { ausgabe.push(text); zeilen.push(id || null); };

    function folge(b, tiefe) {
      let n = 0;
      for (let x = b; x; x = x.next && x.next.block) {
        if (!aktiv(x)) continue;
        n += 1;
        anweisung(x, tiefe, n);
      }
      return n;
    }
    function rumpf(b, name, tiefe) {
      const erster = kind(b, name);
      const n = erster ? folge(erster, tiefe) : 0;
      if (!n) zeile(`${'    '.repeat(tiefe)}pass`, b.id);
    }
    function anweisung(b, tiefe, n) {
      const einzug = '    '.repeat(tiefe);
      if (b.type === 'cv_def' && tiefe === 0 && ausgabe.length && ausgabe[ausgabe.length - 1] !== '') zeile('', null);
      if (b.type === 'cv_if') {
        const st = b.extraState || {};
        zeile(`${einzug}if ${ausdruck(kind(b, 'IF0'))[0]}:${kommentarVon(b)}`, b.id);
        rumpf(b, 'DO0', tiefe + 1);
        for (let k = 1; k <= (st.elif || 0); k += 1) {
          zeile(`${einzug}elif ${ausdruck(kind(b, `IF${k}`))[0]}:`, b.id);
          rumpf(b, `DO${k}`, tiefe + 1);
        }
        if (st.else) {
          zeile(`${einzug}else:`, b.id);
          rumpf(b, 'ELSE', tiefe + 1);
        }
        return;
      }
      const kopf = kopfText(b);
      if (kopf) {
        zeile(`${einzug}${kopf}${kommentarVon(b)}`, b.id);
        rumpf(b, 'DO', tiefe + 1);
        if (b.type === 'cv_def' && tiefe === 0) zeile('', null);
        return;
      }
      const text = einfachText(b);
      if (text !== null) zeile(`${einzug}${text}${b.type === 'cv_kommentar' ? '' : kommentarVon(b)}`, b.id);
    }

    const erster = start && kind(start, 'DO');
    if (erster) folge(erster, 0);
    while (ausgabe.length && ausgabe[ausgabe.length - 1] === '') { ausgabe.pop(); zeilen.pop(); }
    const lose = alle.filter(b => b !== start && aktiv(b)).length;
    return { code: ausgabe.length ? ausgabe.join('\n') + '\n' : '', zeilen, lose };
  }

  // ================================================================== Beschriftung
  const OPS_PYTHON = {
    rechnung: [['+', '+'], ['-', '-'], ['*', '*'], ['/', '/'], ['//', '//'], ['%', '%'], ['**', '**']],
    vergleich: [...VERGLEICHE, 'in', 'not in'].map(o => [o, o]),
    logik: [['and', 'and'], ['or', 'or']],
    zuweisung: ZUWEISUNG.map(o => [o, o]),
    wahr: [['True', 'True'], ['False', 'False']],
  };
  const OPS_NATUR = {
    rechnung: [['+', '+'], ['−', '-'], ['·', '*'], [':', '/'], ['ganzzahlig :', '//'], ['Rest von :', '%'], ['hoch', '**']],
    vergleich: [['=', '=='], ['≠', '!='], ['<', '<'], ['≤', '<='], ['>', '>'], ['≥', '>='], ['ist in', 'in'], ['ist nicht in', 'not in']],
    logik: [['und', 'and'], ['oder', 'or']],
    zuweisung: [['setze', '='], ['erhöhe', '+='], ['verringere', '-='], ['vervielfache', '*='], ['teile', '/='],
      ['teile ganzzahlig', '//='], ['setze auf Rest von', '%='], ['potenziere', '**=']],
    wahr: [['wahr', 'True'], ['falsch', 'False']],
  };
  const BINDEWORT = { '=': 'auf', '+=': 'um', '-=': 'um', '*=': 'mit', '/=': 'durch', '//=': 'durch', '%=': 'durch', '**=': 'mit' };

  function vorlage(def, n) {
    if (!def || !def.natur) return null;
    if (typeof def.natur === 'string') return (def.natur.match(/%\d/g) || []).length === n ? def.natur : null;
    return def.natur[n] || null;
  }

  function ausVorlage(text, eingaenge) {
    const teile = [];
    text.split(/(%\d)/).forEach(s => {
      const m = /^%(\d)$/.exec(s);
      if (m) teile.push({ wert: eingaenge[Number(m[1]) - 1] });
      else if (s.trim()) teile.push({ text: s.trim() });
    });
    return teile;
  }

  function pythonAufruf(name, n) {
    if (!n) return [{ text: `${name}()` }];
    const teile = [{ text: `${name}(` }];
    for (let i = 0; i < n; i += 1) {
      if (i) teile.push({ text: ',' });
      teile.push({ wert: `ARG${i}` });
    }
    teile.push({ text: ')' });
    return teile;
  }

  /** Teile eines Blocks fuer die Anzeige: {text} | {feld, art: eingabe|auswahl, optionen, extra} | {wert} | {anw}. */
  function teile(b, ctx) {
    const natur = !ctx || ctx.stil !== 'python';
    const f = b.fields || {};
    const st = b.extraState || {};
    const ops = natur ? OPS_NATUR : OPS_PYTHON;
    switch (b.type) {
      case 'cv_start': return [{ text: natur ? 'Programmstart' : 'Programm' }, { anw: 'DO' }];
      case 'cv_aufruf': case 'cv_wert_aufruf': {
        const n = st.n || 0;
        const v = natur && vorlage(befehl(st.name, ctx), n);
        return v ? ausVorlage(v, Array.from({ length: n }, (_, i) => `ARG${i}`)) : pythonAufruf(st.name, n);
      }
      case 'cv_zuweisung':
        return natur
          ? [{ feld: 'OP', art: 'auswahl', optionen: ops.zuweisung }, { feld: 'NAME', art: 'eingabe' },
            { text: BINDEWORT[f.OP] || 'auf', id: 'BIND' }, { wert: 'WERT' }]
          : [{ feld: 'NAME', art: 'eingabe' }, { feld: 'OP', art: 'auswahl', optionen: ops.zuweisung }, { wert: 'WERT' }];
      case 'cv_for': {
        const n = st.n || 1;
        const variable = { feld: 'VAR', art: 'eingabe', extra: 'var' };
        if (natur) {
          if (n === 1) return [{ text: 'wiederhole' }, { wert: 'A' }, { text: 'mal' }, { anw: 'DO' }];
          const t = [{ text: 'zähle' }, variable, { text: 'von' }, { wert: 'A' }, { text: 'bis unter' }, { wert: 'B' }];
          if (n === 3) t.push({ text: 'in Schritten von' }, { wert: 'C' });
          return [...t, { anw: 'DO' }];
        }
        const t = [{ text: 'for' }, variable, { text: 'in range(' }, { wert: 'A' }];
        if (n >= 2) t.push({ text: ',' }, { wert: 'B' });
        if (n === 3) t.push({ text: ',' }, { wert: 'C' });
        return [...t, { text: '):' }, { anw: 'DO' }];
      }
      case 'cv_while':
        return natur ? [{ text: 'wiederhole solange' }, { wert: 'BED' }, { anw: 'DO' }]
          : [{ text: 'while' }, { wert: 'BED' }, { text: ':' }, { anw: 'DO' }];
      case 'cv_if': {
        const t = natur ? [{ text: 'wenn' }, { wert: 'IF0' }, { text: 'dann' }, { anw: 'DO0' }]
          : [{ text: 'if' }, { wert: 'IF0' }, { text: ':' }, { anw: 'DO0' }];
        for (let k = 1; k <= (st.elif || 0); k += 1) {
          t.push(...(natur ? [{ text: 'sonst wenn' }, { wert: `IF${k}` }, { text: 'dann' }]
            : [{ text: 'elif' }, { wert: `IF${k}` }, { text: ':' }]), { anw: `DO${k}` });
        }
        if (st.else) t.push({ text: natur ? 'sonst' : 'else:' }, { anw: 'ELSE' });
        return t;
      }
      case 'cv_def':
        return natur
          ? [{ text: 'neuer Befehl' }, { feld: 'NAME', art: 'eingabe' }, { text: 'mit Parametern' }, { feld: 'PARAMS', art: 'eingabe' }, { anw: 'DO' }]
          : [{ text: 'def' }, { feld: 'NAME', art: 'eingabe' }, { text: '(' }, { feld: 'PARAMS', art: 'eingabe' }, { text: '):' }, { anw: 'DO' }];
      case 'cv_return':
        return st.wert === false ? [{ text: natur ? 'beende den Befehl' : 'return' }]
          : [{ text: natur ? 'gib zurück' : 'return' }, { wert: 'WERT' }];
      case 'cv_pass': return [{ text: natur ? 'tue nichts' : 'pass' }];
      case 'cv_break': return [{ text: natur ? 'brich die Schleife ab' : 'break' }];
      case 'cv_continue': return [{ text: natur ? 'weiter mit dem nächsten Durchlauf' : 'continue' }];
      case 'cv_import': return [{ feld: 'TEXT', art: 'eingabe' }];
      case 'cv_kommentar': return [{ text: '#' }, { feld: 'TEXT', art: 'eingabe' }];
      case 'cv_luecke_anw': return [{ feld: 'TEXT', art: 'fest' }];
      case 'cv_zahl': return [{ feld: 'ZAHL', art: 'eingabe' }];
      case 'cv_text': return [{ text: '"' }, { feld: 'TEXT', art: 'eingabe' }, { text: '"' }];
      case 'cv_wahr': return [{ feld: 'WERT', art: 'auswahl', optionen: ops.wahr }];
      case 'cv_name': return [{ feld: 'NAME', art: 'eingabe' }];
      case 'cv_luecke': return [{ feld: 'TEXT', art: 'eingabe' }];
      case 'cv_rechnung': return [{ wert: 'A' }, { feld: 'OP', art: 'auswahl', optionen: ops.rechnung }, { wert: 'B' }];
      case 'cv_vergleich': return [{ wert: 'A' }, { feld: 'OP', art: 'auswahl', optionen: ops.vergleich }, { wert: 'B' }];
      case 'cv_logik': return [{ wert: 'A' }, { feld: 'OP', art: 'auswahl', optionen: ops.logik }, { wert: 'B' }];
      case 'cv_nicht': return [{ text: natur ? 'nicht' : 'not' }, { wert: 'A' }];
      case 'cv_minus': return [{ text: '−' }, { wert: 'A' }];
      default: return [{ text: b.type }];
    }
  }

  const ANWEISUNGEN = new Set(['cv_aufruf', 'cv_zuweisung', 'cv_for', 'cv_while', 'cv_if', 'cv_def', 'cv_return', 'cv_pass',
    'cv_break', 'cv_continue', 'cv_import', 'cv_kommentar', 'cv_luecke_anw']);
  const ist_anweisung = type => ANWEISUNGEN.has(type);

  function kategorie(b, ctx) {
    switch (b.type) {
      case 'cv_start': return 'start';
      case 'cv_aufruf': case 'cv_wert_aufruf': {
        const def = befehl((b.extraState || {}).name, ctx);
        return def ? def.k : 'eigene';
      }
      case 'cv_zuweisung': case 'cv_name': return 'variablen';
      case 'cv_for': case 'cv_while': case 'cv_if': case 'cv_pass': case 'cv_break': case 'cv_continue': case 'cv_import': return 'kontrolle';
      case 'cv_def': case 'cv_return': return 'eigene';
      case 'cv_zahl': case 'cv_rechnung': case 'cv_minus': return 'mathe';
      case 'cv_vergleich': case 'cv_logik': case 'cv_nicht': case 'cv_wahr': return 'logik';
      case 'cv_text': return 'text';
      case 'cv_kommentar': return 'kommentar';
      default: return 'luecke';
    }
  }
  const farbe = (b, ctx) => FARBEN[kategorie(b, ctx)] || FARBEN.allgemein;

  // ================================================================== Paletten
  let paletteId = 0;
  const pid = () => `p${(paletteId += 1)}`;

  function parameterEingang(p) {
    if (/^".*"$/.test(p)) return { shadow: { type: 'cv_text', id: pid(), fields: { TEXT: `⟨${p.slice(1, -1)}⟩` } } };
    return { shadow: { type: 'cv_luecke', id: pid(), fields: { TEXT: `⟨${p}⟩` } } };
  }

  function befehlsBlock(name, def, ctx) {
    const namen = (ctx && ctx.namen) || {};
    const anzeige = (ctx && ctx.sprache === 'de' && namen[name]) || name;
    const inputs = {};
    def.p.forEach((p, i) => { inputs[`ARG${i}`] = parameterEingang(p); });
    return { type: def.art === 'wert' ? 'cv_wert_aufruf' : 'cv_aufruf', id: pid(), extraState: { name: anzeige, n: def.p.length }, inputs };
  }

  const leer = n => ({ shadow: { type: 'cv_luecke', id: pid(), fields: { TEXT: `⟨${n}⟩` } } });
  const BAUSTEIN_BLOECKE = {
    for: () => ({ type: 'cv_for', id: pid(), extraState: { n: 1, var: 'i' }, inputs: { A: leer('anzahl') } }),
    while: () => ({ type: 'cv_while', id: pid() }),
    if: () => ({ type: 'cv_if', id: pid(), extraState: { elif: 0, else: false } }),
    else: () => ({ type: 'cv_if', id: pid(), extraState: { elif: 0, else: true } }),
    elif: () => ({ type: 'cv_if', id: pid(), extraState: { elif: 1, else: true } }),
    def: () => ({ type: 'cv_def', id: pid(), fields: { NAME: '⟨name⟩', PARAMS: '' } }),
    return: () => ({ type: 'cv_return', id: pid(), extraState: { wert: true } }),
    kommentar: () => ({ type: 'cv_kommentar', id: pid(), fields: { TEXT: 'Kommentar' } }),
  };
  const WERT_BLOECKE = {
    zahl: () => ({ type: 'cv_zahl', id: pid(), fields: { ZAHL: '0' } }),
    text: () => ({ type: 'cv_text', id: pid(), fields: { TEXT: '' } }),
    rechnung: () => ({ type: 'cv_rechnung', id: pid(), fields: { OP: '+' } }),
    minus: () => ({ type: 'cv_minus', id: pid() }),
    vergleich: () => ({ type: 'cv_vergleich', id: pid(), fields: { OP: '==' } }),
    logik: () => ({ type: 'cv_logik', id: pid(), fields: { OP: 'and' } }),
    nicht: () => ({ type: 'cv_nicht', id: pid() }),
    wahr: () => ({ type: 'cv_wahr', id: pid(), fields: { WERT: 'True' } }),
    zuweisung: () => ({ type: 'cv_zuweisung', id: pid(), fields: { NAME: 'x', OP: '=' } }),
    name: () => ({ type: 'cv_name', id: pid(), fields: { NAME: 'x' } }),
    pass: () => ({ type: 'cv_pass', id: pid() }),
    break: () => ({ type: 'cv_break', id: pid() }),
  };

  function weltBefehle(welt) {
    return Object.entries(WELTEN[welt] || {}).concat(
      Object.entries(ALLGEMEIN).filter(([n]) => ['print', 'input'].includes(n) || welt === 'konsole'));
  }

  /** Aufgaben-Palette wie beim JwInf: nur die Bloecke der Aufgabe. Liefert eine Liste von Blockzustaenden. */
  function palette(p, ctx, modul) {
    const welt = (ctx && ctx.welt) || 'turtle';
    const liste = [];
    for (const name of (p && p.funktionen) || []) {
      const def = (WELTEN[welt] || {})[name] || ALLGEMEIN[name];
      if (def) liste.push(befehlsBlock(name, def, ctx));
    }
    for (const bild of (p && p.bilder) || []) {
      const anzeige = (ctx && ctx.sprache === 'de' && ctx.bilder && ctx.bilder[bild]) || bild;
      liste.push({ type: 'cv_name', id: pid(), fields: { NAME: anzeige } });
    }
    for (const b of (p && p.bausteine) || []) if (BAUSTEIN_BLOECKE[b]) liste.push(BAUSTEIN_BLOECKE[b]());
    // Rechnen ab Modul 3, Variablen ab Modul 7, Bedingungen ab Modul 11 - wie die Rechenzeichen im Textmodus
    if (modul >= 3) liste.push(WERT_BLOECKE.rechnung());
    if (modul >= 7) liste.push(WERT_BLOECKE.zuweisung(), WERT_BLOECKE.name());
    if (modul >= 11) liste.push(WERT_BLOECKE.vergleich(), WERT_BLOECKE.logik(), WERT_BLOECKE.nicht());
    return liste;
  }

  /** Volle Palette wie bei Open Roberta: Kategorien zum Aufklappen. [{name, farbe, bloecke}] */
  function kategorien(ctx) {
    const welt = (ctx && ctx.welt) || 'turtle';
    const gruppen = {};
    for (const [name, def] of weltBefehle(welt)) (gruppen[def.k] = gruppen[def.k] || []).push(befehlsBlock(name, def, ctx));
    for (const bild of (ctx && ctx.alleBilder) || []) {
      (gruppen.calliope = gruppen.calliope || []).push({ type: 'cv_name', id: pid(), fields: { NAME: bild } });
    }
    gruppen.kontrolle = ['for', 'while', 'if', 'else', 'elif'].map(b => BAUSTEIN_BLOECKE[b]())
      .concat([WERT_BLOECKE.break(), WERT_BLOECKE.pass()]);
    gruppen.logik = [WERT_BLOECKE.vergleich(), WERT_BLOECKE.logik(), WERT_BLOECKE.nicht(), WERT_BLOECKE.wahr()];
    gruppen.mathe = [WERT_BLOECKE.zahl(), WERT_BLOECKE.rechnung(), WERT_BLOECKE.minus()]
      .concat(['int', 'float', 'abs', 'round', 'randint'].map(n => befehlsBlock(n, ALLGEMEIN[n], ctx)));
    gruppen.text = [WERT_BLOECKE.text()].concat(['str', 'len'].map(n => befehlsBlock(n, ALLGEMEIN[n], ctx)));
    gruppen.variablen = [WERT_BLOECKE.zuweisung(), WERT_BLOECKE.name()];
    gruppen.eigene = [BAUSTEIN_BLOECKE.def(), BAUSTEIN_BLOECKE.return(),
      { type: 'cv_aufruf', id: pid(), extraState: { name: '⟨name⟩', n: 0 } }];
    gruppen.kommentar = [BAUSTEIN_BLOECKE.kommentar()];
    const reihenfolge = ['turtle', 'stift', 'avatar', 'roboter', 'calliope', 'anfragen', 'konsole', 'kontrolle', 'logik',
      'mathe', 'text', 'variablen', 'eigene', 'kommentar'];
    return reihenfolge.filter(k => gruppen[k] && gruppen[k].length)
      .map(k => ({ name: KATEGORIE_TITEL[k], farbe: FARBEN[k], bloecke: gruppen[k] }));
  }

  // ================================================================== Nur-Lese-Ansicht (Heft)
  const esc = s => String(s).replace(/[&<>"]/g, z => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]));

  function feldWert(b, t) {
    if (t.extra) return (b.extraState || {})[t.extra];
    const wert = (b.fields || {})[t.feld];
    if (t.art === 'auswahl') {
      const o = (t.optionen || []).find(([, v]) => v === wert);
      return o ? o[0] : wert;
    }
    return wert == null ? '' : wert;
  }

  function wertHtml(b, ctx) {
    if (!b) return '<span class="cvb-wert cvb-leer"></span>';
    const literal = LITERALE.has(b.type);
    const inhalt = teile(b, ctx).map(t => teilHtml(b, t, ctx)).join(' ');
    return `<span class="cvb-wert${literal ? ' cvb-literal' : ''}" style="--cvb-farbe:${farbe(b, ctx)}">${inhalt}</span>`;
  }

  function teilHtml(b, t, ctx) {
    if (t.text !== undefined) return `<span class="cvb-text">${esc(t.text)}</span>`;
    if (t.feld) return `<span class="cvb-feld">${esc(feldWert(b, t))}</span>`;
    if (t.wert) return wertHtml(kind(b, t.wert), ctx);
    return '';
  }

  function anweisungHtml(b, ctx) {
    let html = '';
    for (let x = b; x; x = x.next && x.next.block) {
      if (!aktiv(x)) continue;
      const zeilenTeile = [];
      let aktuell = [];
      for (const t of teile(x, ctx)) {
        if (t.anw) {
          zeilenTeile.push({ kopf: aktuell, rumpf: kind(x, t.anw) });
          aktuell = [];
        } else aktuell.push(t);
      }
      const notiz = x.icons && x.icons.comment && x.icons.comment.text
        ? `<span class="cvb-notiz" title="Kommentar">💬 ${esc(x.icons.comment.text)}</span>` : '';
      const kopf = ts => ts.map(t => teilHtml(x, t, ctx)).join(' ');
      let inhalt = '';
      if (!zeilenTeile.length) inhalt = `<div class="cvb-kopf">${kopf(aktuell)}${notiz}</div>`;
      else {
        zeilenTeile.forEach((z, i) => {
          inhalt += `<div class="cvb-kopf">${kopf(z.kopf)}${i === 0 ? notiz : ''}</div>`
            + `<div class="cvb-rumpf">${z.rumpf ? anweisungHtml(z.rumpf, ctx) : ''}</div>`;
        });
        if (aktuell.length) inhalt += `<div class="cvb-kopf">${kopf(aktuell)}</div>`;
        inhalt += '<div class="cvb-fuss"></div>';
      }
      const klasse = zeilenTeile.length ? ' cvb-c' : '';
      html += `<div class="cvb-block${klasse} cvb-${x.type.slice(3)}" style="--cvb-farbe:${farbe(x, ctx)}">${inhalt}</div>`;
    }
    return html;
  }

  /** Code als Bloecke (HTML), oder null, wenn er sich nicht darstellen laesst. */
  function codeAlsHtml(code, ctx) {
    const r = nachBloecken(code, ctx);
    if (r.fehler) return null;
    const start = r.bloecke.blocks.blocks[0];
    const erster = kind(start, 'DO');
    return `<div class="cvb-programm">${erster ? anweisungHtml(erster, ctx) : ''}</div>`;
  }

  /** Eine einzelne Zeile (Parsons-Puzzle) als Block; Koepfe wie "for …:" als offener Block. */
  function zeileAlsHtml(zeile, ctx) {
    const text = String(zeile).trim();
    if (!text) return null;
    if (/^else\s*:$/.test(text)) return `<div class="cvb-block cvb-c cvb-offen" style="--cvb-farbe:${FARBEN.kontrolle}"><div class="cvb-kopf"><span class="cvb-text">${ctx && ctx.stil === 'python' ? 'else:' : 'sonst'}</span></div></div>`;
    const elif = /^elif\b/.test(text);
    const quelle = elif ? text.replace(/^elif/, 'if') : text;
    const kopf = /:\s*(#.*)?$/.test(quelle);
    const r = nachBloecken(kopf ? `${quelle}\n    pass\n` : quelle, ctx);
    if (r.fehler) return null;
    const b = kind(r.bloecke.blocks.blocks[0], 'DO');
    if (!b || b.next) return null;
    if (!kopf) return anweisungHtml(b, ctx);
    let ts = teile(b, ctx);
    ts = ts.slice(0, ts.findIndex(t => t.anw));
    if (elif) ts[0] = { text: ctx && ctx.stil === 'python' ? 'elif' : 'sonst wenn' };
    return `<div class="cvb-block cvb-c cvb-offen" style="--cvb-farbe:${farbe(b, ctx)}"><div class="cvb-kopf">${ts.map(t => teilHtml(b, t, ctx)).join(' ')}</div></div>`;
  }

  /** Inline-Code wie `pencolor("red")` als kleiner Block - nur fuer einen einzelnen Aufruf, sonst null. */
  function inlineAlsHtml(code, ctx) {
    const text = String(code).trim();
    if (!/^[\p{L}_][\p{L}\p{N}_]*\s*\(.*\)$/u.test(text)) return null;
    const r = nachBloecken(text, ctx);
    if (r.fehler) return null;
    const b = kind(r.bloecke.blocks.blocks[0], 'DO');
    if (!b || b.next || b.type !== 'cv_aufruf') return null;
    const def = befehl(b.extraState.name, ctx);
    const wert = def && def.art === 'wert';
    const inhalt = teile(b, ctx).map(t => teilHtml(b, t, ctx)).join(' ');
    return `<span class="cvb-inline${wert ? ' cvb-wert' : ''}" style="--cvb-farbe:${farbe(b, ctx)}">${inhalt}</span>`;
  }

  return {
    nachBloecken, nachPython, teile, kategorie, farbe, befehl, palette, kategorien,
    codeAlsHtml, zeileAlsHtml, inlineAlsHtml, ist_anweisung, FARBEN, LITERALE: [...LITERALE], NICHT_ALS_BLOCK,
  };
}));

;
/* ===== Buch: app/codeventure/static/js/cv-blockeditor.js ===== */
/* ProgVenture – Blockeditor (Blockly) mit derselben Schnittstelle wie der Texteditor (python-editor.js):
 * getCode, setCode, markLine, markRunLine. Gespeichert und ausgefuehrt wird Python: Die Bloecke kommen aus dem
 * Code und werden zu Code (cv-blockcode-core.js). Darum baut jeder Wechsel (Beschriftung, Palette, Sprache)
 * den Arbeitsbereich einfach aus dem Code neu auf.
 *
 * Palette wie beim Jugendwettbewerb Informatik: nur die Bloecke der Aufgabe. "Alle Blöcke" zeigt die volle
 * Palette mit Kategorien zum Aufklappen wie bei Open Roberta (ausser die Aufgabe sperrt das).
 * Lose Bloecke (nicht unter "Programm") sind grau und zaehlen nicht.
 */
(function () {
  'use strict';
  const K = window.CvBlockcode;
  let ctx = { welt: 'turtle', stil: 'natuerlich', namen: {}, sprache: 'en', bilder: {} };
  let hilfe = {};

  // ---------------------------------------------------------------- Pruefen der Eingabefelder
  const LUECKE = /^(⟨[^⟩]*⟩|…)$/;
  const ZAHL = /^-?(\d[\d_]*(\.[\d_]*)?|\.\d+)([eE][+-]?\d+)?$/;
  const NAME = /^[\p{L}_][\p{L}\p{N}_]*$/u;
  const PRUEFER = {
    ZAHL: w => (ZAHL.test(w.trim()) || LUECKE.test(w.trim()) ? w.trim() : null),
    NAME: w => (NAME.test(w.trim()) || LUECKE.test(w.trim()) ? w.trim() : null),
    VAR: w => (NAME.test(w.trim()) ? w.trim() : null),
    PARAMS: w => (w.split(',').map(p => p.trim()).filter(Boolean).every(p => NAME.test(p)) ? w : null),
  };
  // Eine Luecke nimmt eine Zahl, einen Namen (z. B. ein Bild wie HEART) oder bleibt Luecke
  const lueckePruefer = w => (ZAHL.test(w.trim()) || NAME.test(w.trim()) || LUECKE.test(w.trim()) ? w.trim() : null);

  // ---------------------------------------------------------------- Blockdefinitionen
  /** Baut Felder und Eingaenge eines Blocks aus den Teilen der Beschriftung (CvBlockcode.teile). */
  function aufbauen(block) {
    const zustand = { type: block.type, fields: {}, extraState: block.cvExtra || {} };
    for (const input of block.inputList) for (const f of input.fieldRow) if (f.name) zustand.fields[f.name] = f.getValue();
    const alt = zustand.fields;
    [...block.inputList].forEach(i => block.removeInput(i.name));
    let offen = [];
    const fluss = () => {
      if (!offen.length) return;
      const input = block.appendDummyInput();
      offen.forEach(([f, n]) => input.appendField(f, n));
      offen = [];
    };
    for (const t of K.teile({ ...zustand, fields: alt }, ctx)) {
      if (t.text !== undefined) {
        offen.push([t.id ? new Blockly.FieldLabel(t.text) : new Blockly.FieldLabel(t.text), t.id]);
      } else if (t.feld) {
        let feld;
        const wert = t.extra ? (block.cvExtra || {})[t.extra] : alt[t.feld];
        if (t.art === 'auswahl') {
          feld = new Blockly.FieldDropdown(t.optionen);
          if (wert !== undefined) feld.setValue(wert);
        } else if (t.art === 'fest') {
          feld = new Blockly.FieldLabelSerializable(wert || '⟨anweisung⟩');
        } else {
          const pruefer = block.type === 'cv_luecke' ? lueckePruefer : t.extra ? (w => {
            const ok = PRUEFER.VAR(w);
            if (ok !== null) block.cvExtra = { ...block.cvExtra, [t.extra]: ok };
            return ok;
          }) : PRUEFER[t.feld] || null;
          feld = new Blockly.FieldTextInput(wert !== undefined ? wert : '', pruefer);
        }
        if (block.type === 'cv_zuweisung' && t.feld === 'OP') {
          // Klartext: "setze x auf …" / "erhoehe x um …" - das Bindewort folgt der Auswahl
          feld.setValidator(op => {
            const bind = block.getField('BIND');
            if (bind) bind.setValue({ '=': 'auf', '*=': 'mit', '**=': 'mit', '/=': 'durch', '//=': 'durch', '%=': 'durch' }[op] || 'um');
            return op;
          });
        }
        offen.push([feld, t.extra ? t.feld : t.feld]);
      } else if (t.wert) {
        const input = block.appendValueInput(t.wert);
        offen.forEach(([f, n]) => input.appendField(f, n));
        offen = [];
      } else if (t.anw) {
        fluss();
        block.appendStatementInput(t.anw);
      }
    }
    fluss();
    block.setColour(K.farbe({ type: block.type, extraState: block.cvExtra || {} }, ctx));
    const name = (block.cvExtra || {}).name;
    const englisch = Object.keys(ctx.namen || {}).find(en => ctx.namen[en] === name) || name;
    block.setTooltip(name ? (hilfe[englisch] || '') : '');
  }

  const WERTE = new Set(['cv_wert_aufruf', 'cv_zahl', 'cv_text', 'cv_wahr', 'cv_name', 'cv_luecke', 'cv_rechnung',
    'cv_vergleich', 'cv_logik', 'cv_nicht', 'cv_minus']);
  const ALLE = ['cv_start', 'cv_aufruf', 'cv_zuweisung', 'cv_for', 'cv_while', 'cv_if', 'cv_def', 'cv_return', 'cv_pass',
    'cv_break', 'cv_continue', 'cv_import', 'cv_kommentar', 'cv_luecke_anw', ...WERTE];
  const MIT_ZUSTAND = { cv_aufruf: { name: '⟨name⟩', n: 0 }, cv_wert_aufruf: { name: '⟨name⟩', n: 0 }, cv_for: { n: 1, var: 'i' },
    cv_if: { elif: 0, else: false }, cv_return: { wert: true } };

  function definiere() {
    for (const type of ALLE) {
      Blockly.Blocks[type] = {
        init() {
          if (MIT_ZUSTAND[type]) this.cvExtra = { ...MIT_ZUSTAND[type] };
          if (type === 'cv_start') {
            this.setDeletable(false);
          } else if (WERTE.has(type)) {
            this.setOutput(true);
          } else {
            this.setPreviousStatement(true);
            this.setNextStatement(true);
          }
          this.setInputsInline(true);
          aufbauen(this);
        },
        ...(MIT_ZUSTAND[type] ? {
          saveExtraState() { return { ...this.cvExtra }; },
          loadExtraState(st) { this.cvExtra = { ...MIT_ZUSTAND[type], ...st }; aufbauen(this); },
        } : {}),
        customContextMenu(optionen) { kontextmenue(this, optionen); },
      };
    }
  }

  // ---------------------------------------------------------------- Kontextmenue: Parameter, elif/else, range
  function kontextmenue(block, optionen) {
    const ex = block.cvExtra || {};
    const aendern = (text, f) => optionen.push({ text, enabled: true, callback: () => umbauen(block.id, f) });
    if (block.type === 'cv_aufruf' || block.type === 'cv_wert_aufruf') {
      aendern('Parameter hinzufügen', st => {
        st.inputs = st.inputs || {};
        st.inputs[`ARG${st.extraState.n}`] = { shadow: { type: 'cv_luecke', fields: { TEXT: '⟨wert⟩' } } };
        st.extraState.n += 1;
      });
      if (ex.n > 0) {
        aendern('Letzten Parameter entfernen', st => {
          st.extraState.n -= 1;
          delete (st.inputs || {})[`ARG${st.extraState.n}`];
        });
      }
    } else if (block.type === 'cv_if') {
      aendern('Weitere Bedingung (elif) hinzufügen', st => { st.extraState.elif += 1; });
      if (ex.elif > 0) {
        aendern('Letzte weitere Bedingung entfernen', st => {
          delete (st.inputs || {})[`IF${st.extraState.elif}`];
          delete (st.inputs || {})[`DO${st.extraState.elif}`];
          st.extraState.elif -= 1;
        });
      }
      aendern(ex.else ? 'Sonst-Zweig (else) entfernen' : 'Sonst-Zweig (else) hinzufügen', st => {
        if (st.extraState.else) delete (st.inputs || {}).ELSE;
        st.extraState.else = !st.extraState.else;
      });
    } else if (block.type === 'cv_for') {
      for (const n of [1, 2, 3].filter(x => x !== ex.n)) {
        aendern(['', 'Nur die Anzahl angeben', 'Start und Ende angeben', 'Start, Ende und Schrittweite angeben'][n], st => {
          st.extraState.n = n;
          ['A', 'B', 'C'].forEach((k, i) => {
            if (i >= n) delete (st.inputs || {})[k];
            else if (!(st.inputs || {})[k]) st.inputs = { ...st.inputs, [k]: { shadow: { type: 'cv_luecke', fields: { TEXT: '⟨wert⟩' } } } };
          });
        });
      }
    }
  }

  let aktiv = null;   // der aktuelle Editor (fuer das Kontextmenue)

  function umbauen(id, aenderung) {
    if (!aktiv) return;
    const st = Blockly.serialization.workspaces.save(aktiv.ws);
    const suche = b => {
      if (!b) return null;
      if (b.id === id) return b;
      for (const i of Object.values(b.inputs || {})) {
        const t = suche(i.block) || suche(i.shadow);
        if (t) return t;
      }
      return suche(b.next && b.next.block);
    };
    const ziel = (st.blocks.blocks || []).map(suche).find(Boolean);
    if (!ziel) return;
    ziel.extraState = { ...(MIT_ZUSTAND[ziel.type] || {}), ...ziel.extraState };
    aenderung(ziel);
    aktiv.laden(st);
  }

  // ---------------------------------------------------------------- Paletten
  // Ohne IDs: Blockly vergibt beim Herausziehen jedes Mal neue
  const ohneIds = b => JSON.parse(JSON.stringify(b, (k, v) => (k === 'id' ? undefined : v)));
  const alsEintrag = b => ({ kind: 'block', ...ohneIds(b) });
  function werkzeugkasten(voll, aufgabe) {
    if (!voll) return { kind: 'flyoutToolbox', contents: K.palette(aufgabe.palette, ctx, aufgabe.modul).map(alsEintrag) };
    return {
      kind: 'categoryToolbox',
      contents: K.kategorien(ctx).map(k => ({ kind: 'category', name: k.name, colour: k.farbe, contents: k.bloecke.map(alsEintrag) })),
    };
  }

  // ---------------------------------------------------------------- Editor
  let definiert = false;
  let thema = null;

  // Graue Blockleiste, weisse Arbeitsflaeche - wie beim Jugendwettbewerb Informatik
  function cvThema() {
    if (!thema) {
      thema = Blockly.Theme.defineTheme('codeventure', {
        base: Blockly.Themes.Classic,
        componentStyles: {
          workspaceBackgroundColour: '#ffffff', toolboxBackgroundColour: '#e5e7eb', toolboxForegroundColour: '#1f2937',
          flyoutBackgroundColour: '#e5e7eb', flyoutForegroundColour: '#1f2937', flyoutOpacity: 1,
          scrollbarColour: '#cbd5e1', insertionMarkerColour: '#1f2937', insertionMarkerOpacity: 0.3,
        },
        fontStyle: { family: 'system-ui, sans-serif', weight: '600', size: 12 },
      });
    }
    return thema;
  }

  /**
   * optionen: {welt, stil, namen, sprache, bilder, alleBilder, palette, modul, media, hilfe}
   * Liefert {getCode, setCode, markLine, markRunLine, setze({stil, sprache, voll, palette}), lose, groesse, fokus}.
   */
  function setup(container, optionen) {
    if (!definiert) { definiere(); definiert = true; }
    const aufgabe = { palette: optionen.palette || {}, modul: optionen.modul || 0 };
    let voll = false;
    let zeilen = [];
    let code = '';
    let ws = null;
    const api = {};

    function setzeCtx() {
      ctx = { welt: optionen.welt, stil: optionen.stil, namen: optionen.namen || {}, sprache: optionen.sprache,
        bilder: optionen.bilder || {}, alleBilder: optionen.alleBilder || [] };
      hilfe = optionen.hilfe || {};
    }

    function neu(zustand) {
      setzeCtx();
      if (ws) ws.dispose();
      container.innerHTML = '';
      ws = Blockly.inject(container, {
        toolbox: werkzeugkasten(voll, aufgabe),
        renderer: 'zelos',
        theme: cvThema(),
        media: optionen.media,
        sounds: false,
        trashcan: true,
        // Schmaler Editor (iPad quer): etwas kleinere Bloecke, damit Programm und Leiste Platz haben
        zoom: { controls: true, wheel: false, startScale: container.clientWidth < 720 ? 0.68 : 0.8, maxScale: 2, minScale: 0.4 },
        move: { scrollbars: true, drag: true, wheel: true },
      });
      api.ws = ws;
      ws.addChangeListener(Blockly.Events.disableOrphans);
      Blockly.serialization.workspaces.load(zustand, ws);
      if (!ws.getTopBlocks(false).some(b => b.type === 'cv_start')) {
        Blockly.serialization.blocks.append({ type: 'cv_start', id: 'start', x: 16, y: 16, deletable: false }, ws);
      }
      ws.addChangeListener(e => { if (!e.isUiEvent) code = null; });
      code = null;
      if (optionen.beiAenderung) optionen.beiAenderung();
    }

    api.laden = zustand => neu(zustand);

    api.getCode = () => {
      if (!ws) return '';
      if (code === null) {
        const r = K.nachPython(Blockly.serialization.workspaces.save(ws));
        code = r.code;
        zeilen = r.zeilen;
        api.anzahlLose = r.lose;
      }
      return code;
    };

    /** Code -> Bloecke. Liefert null oder {fehler, zeile}, wenn er sich nicht darstellen laesst (dann bleibt alles). */
    api.setCode = text => {
      setzeCtx();
      const r = K.nachBloecken(text || '', ctx);
      if (r.fehler) return r;
      aktiv = api;
      neu(r.bloecke);
      return null;
    };

    const blockDerZeile = z => (z ? ws && zeilen[z - 1] && ws.getBlockById(zeilen[z - 1]) : null);
    api.markRunLine = z => {
      api.getCode();
      if (ws) ws.highlightBlock(blockDerZeile(z) ? zeilen[z - 1] : null);
    };
    api.markLine = z => {
      api.getCode();
      const b = blockDerZeile(z);
      if (!ws) return;
      ws.highlightBlock(b ? b.id : null);
      if (b) { b.select(); ws.centerOnBlock(b.id); }
    };
    api.lose = () => { api.getCode(); return api.anzahlLose || 0; };

    /** Beschriftung, Sprache, volle Palette oder Palette der Aufgabe aendern - der Code bleibt. */
    api.setze = neues => {
      const jetzt = api.getCode();
      Object.assign(optionen, neues);
      if ('voll' in neues) voll = !!neues.voll;
      if ('palette' in neues) aufgabe.palette = neues.palette || {};
      if ('modul' in neues) aufgabe.modul = neues.modul;
      api.setCode(jetzt);
    };
    api.groesse = () => { if (ws) Blockly.svgResize(ws); };
    /** Breite der Blockleiste (Palette der Aufgabe) bzw. der Kategorien (volle Palette) in Pixeln. */
    api.paletteBreite = () => {
      if (!ws) return 0;
      const leiste = ws.getToolbox() || ws.getFlyout();
      return leiste ? leiste.getWidth() : 0;
    };
    api.fokus = () => { if (ws) ws.markFocused(); };
    aktiv = api;
    window.addEventListener('resize', () => api.groesse());
    return api;
  }

  window.CvBlockeditor = { setup };
}());
