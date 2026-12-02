# Webseiten aus dem Informatikunterricht

Sammlung von Tafelbildern, Simulationen und Programmen, veröffentlicht über GitHub Pages:
**https://t-pohl.github.io/websiten-schule/**

Startseite → Klasse → Reihe → Seite. Jede Seite liegt unter `<klasse>/<reihe>/<id>/index.html`.

## Pflege

Die Übersichtsseiten (`index.html` auf Ebene Start, Klasse und Reihe) werden aus `katalog.json`
erzeugt und nie von Hand geändert.

```bash
python3 werkzeug/seite.py vorschlag PFAD/ZUR/DATEI.html     # Klasse/Reihe/Titel aus dem Pfad ableiten
python3 werkzeug/seite.py eintragen --klasse 10hf --reihe informatisches-problemloesen \
        --id schatzkiste --titel "Die Schatzkiste" [--datei X.html] ...
python3 werkzeug/seite.py veroeffentlichen -m "..." --warte-auf "Merkmal" --url 10hf/.../schatzkiste/
```

Tafelbilder werden mit `tafelbild bau X.tafel.json --oeffentlich -o <klasse>/<reihe>/<id>/index.html`
direkt hierher gebaut (ohne Lehrer-Notizen).

`seite.py bauen` setzt in jede Seite das App-Symbol für „Zum Home-Bildschirm“
(`images/apple-touch-icon.png`, Quelle `images/apple-touch-icon.svg`) und das Favicon für den
Browser-Tab (`images/favicon.svg`, daraus `images/favicon-32.png`) als relative Links ein.

## Offline-Modus (iPad ohne verlässliches WLAN)

Alle Seiten werden auf dem Gerät gespeichert und starten danach immer sofort aus dem Speicher, auch ohne Internet.

- `sw.js` ist der Service Worker. Er speichert alles, was in `offline.json` steht, rechnet beim Laden SHA-256 nach
  (eine abgebrochene Übertragung wird nicht gespeichert) und lädt später nur geänderte Dateien. Ist eine geöffnete
  Seite inzwischen neuer, erscheint unten „Neue Version · Neu laden“; die Folie bleibt dabei erhalten (`#folie-N`).
- `offline.js` steht in jeder Seite. Auf den Übersichten zeigt es „✓ offline“ an den Kacheln und die Statuszeile
  „Offline bereit: …“. In der Home-Bildschirm-App bekommt jede Seite einen ⌂-Knopf zurück zur Übersicht.
- `offline.json` erzeugt `seite.py bauen` (nie von Hand ändern). `bauen` setzt auch das Skript in neue Seiten ein,
  `pruefen` meldet, wenn die Liste veraltet ist.
- `manifest.webmanifest` macht die Startseite zur App „Informatik“. Es ist nur auf den Übersichten verlinkt.

**Einrichtung (einmal pro iPad):** Startseite in Safari öffnen → Teilen → Zum Home-Bildschirm → „Als Web-App öffnen“
→ Hinzufügen. Dann die App „Informatik“ einmal mit Internet öffnen, bis „✓ Offline bereit“ erscheint.
**Vor der Stunde:** die App kurz mit Internet öffnen; geänderte Seiten werden nachgeladen („Stand …“ prüfen).

Grenzen unter iOS:
- Ein Symbol auf dem Home-Bildschirm lässt sich nicht automatisch anlegen.
- Safari und die App speichern getrennt; offline zählt nur, was die App gespeichert hat.
- Die App ist von der 7-Tage-Löschregel von Safari ausgenommen.
- Eingebettete YouTube-Videos brauchen Internet. Videos, die in der Datei stecken (`data:`), laufen offline.

## Grenzen

GitHub empfiehlt höchstens 1 GB pro Repo und lehnt Dateien ab 100 MB ab. `seite.py pruefen`
warnt ab 25 MB pro Datei und ab 500 MB Repo-Größe.

## Lizenzen

- `7/entwurf-und-blockbasierte-implementierung/maehroboter-lab/` basiert auf dem Open Roberta Lab
  (Apache License 2.0, https://github.com/OpenRoberta/openroberta-lab), Hinweise in der Seite.
- Tafelbilder enthalten Darstellung und Simulationen des Interaktiven Lehrbuchs (informatik-buch.info).
