# Lernseite Prüfungen Fachinformatiker Systemintegration

Diese Webseite hilft beim Lernen für die Abschlussprüfung (Teil 2) im Bereich Fachinformatiker Systemintegration.

## Projektstruktur

- `frontend/`: Statische Lernseite (HTML, CSS, JavaScript)
- `backend/`: REST-API mit Fragen und Antwortprüfung (Node.js + Express)

## Voraussetzungen

- Node.js 18 oder neuer

## Backend starten

```bash
cd backend
npm install
npm run dev
```

Das Backend läuft dann auf `http://localhost:3001`.

## Frontend starten

Öffne `frontend/index.html` direkt im Browser oder nutze den VS-Code Live Server.

Das Frontend spricht mit dem Backend unter `http://localhost:3001/api`.

## Nächste sinnvolle Ausbauschritte

- Weitere Fragen aus allen Prüfungsbereichen ergänzen
- Benutzer-Login und Lernfortschritt speichern
- Timer-Modus für realistische Prüfungssimulation
