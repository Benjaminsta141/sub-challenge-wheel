# SUB CHALLENGE WHEEL

## Starten
1. `index.html` in einem aktuellen Browser öffnen.
2. Zwischen SCUM und Arena Breakout wechseln.
3. Im Adminbereich Challenges hinzufügen, bearbeiten oder löschen.
4. Sub-zu-Drehungen-Stufen bearbeiten.
5. „DEMO-DREHEN“ ausprobieren.

## Wichtig: Noch kein Twitch-Livebetrieb
Diese Version ist ein lokal nutzbarer Frontend-Prototyp. Sie prüft keine echten Gift-Subs und darf nicht als Zahlung-/Sub-Verifikation eingesetzt werden. Für den Livebetrieb fehlen:
- Twitch Developer App (Client ID und OAuth Redirect URL)
- OAuth-Login und sichere Token-Verwaltung auf einem Backend
- EventSub-WebSocket oder Webhook für `channel.subscription.gift`
- Serverseitige Zuordnung von Gift-Subs zu Zuschauern und Drehguthaben
- Hosting mit HTTPS sowie getrennte Admin- und Zuschaueransichten
- OBS-Browser-Quelle mit der gehosteten Zuschauer-URL

Keine Twitch-Client-Secrets in `index.html` eintragen oder veröffentlichen.
