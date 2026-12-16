# Licht-Kachel

Kleine Web-Seite zum Schalten und Dimmen von Lichtern. HTML, CSS und JavaScript ohne Abhängigkeiten.

## Starten

Im Projektordner:

```bash
python -m http.server 8000
```

Dann http://localhost:8000 öffnen.

`index.html` direkt zu öffnen reicht nicht, weil der Browser das Laden von `lights.json` über `file://` blockier

## So funktioniert der Code

- `loadRooms` lädt die JSON mit `fetch` und baut je Raum einen Abschnitt.
- `createTile` klont das `<template>`, `light` hält den Zustand, `update` überträgt ihn in die Anzeige.
- Ein Klick schaltet um. Bei Helligkeit 0 startet das Licht mit 100 %.
- Beim Ausschalten per Klick bleibt die Helligkeit gespeichert, beim Einschalten ist sie wieder da.
- Das `::after` des Buttons macht die ganze Kachel klickbar. Der Regler liegt durch `z-index` darüber und schaltet deshalb nicht mit um.
- Tab und Enter bzw. Leertaste funktionieren, weil es ein echter `<button>` ist.

## Einsatz von KI

Der Code wurde mit Claude (KI) erstellt.
