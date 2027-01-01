SUB CHALLENGE WHEEL – SERVER-GRUNDGERUEST

Dieser erste Backend-Schritt stellt einen kleinen Webserver bereit:
- GET /       Statusantwort
- GET /health Gesundheitspruefung

Noch NICHT enthalten: Twitch-OAuth, Gift-Sub/EventSub, Drehguthaben oder Datenbank.

In GitHub spaeter den Inhalt dieses Pakets in einen Ordner "server" laden.
Render-Einstellungen:
- Root Directory: server
- Build Command: npm install
- Start Command: npm start

Keine Client Secrets in GitHub-Dateien eintragen. Diese spaeter ausschliesslich
unter Render > Environment als geheime Umgebungsvariablen hinterlegen.
