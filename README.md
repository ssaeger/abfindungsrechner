# Abfindungs-Optimierer

Kostenloser Rechner für die Zeit nach einer Abfindung: Abfindung und
Fünftelregelung, Einkommensteuer, Solidaritätszuschlag, Arbeitslosengeld,
Kranken- und Pflegeversicherung, Rente sowie Alternativen wie Gründungszuschuss
oder Midijob – in einem Modell, direkt im Browser.

Alle Berechnungen laufen lokal im Browser. Es gibt keinen Server, keine
Anmeldung, kein Tracking und keine Übertragung von Eingaben.

## Live-Adresse

Nach dem Veröffentlichen (siehe unten) ist der Rechner erreichbar unter:

```
https://<dein-github-name>.github.io/<repo-name>/
```

Beispiel: `https://ssaeger.github.io/abfindungsrechner/`

## Dateien

| Datei | Zweck |
| --- | --- |
| `index.html` | Der Rechner (Einstiegspunkt für GitHub Pages). Enthält Oberfläche, Rechenkern und Erklärungen. |
| `abfindung-config.js` | Rechengrößen und Steuertarif je Jahr. **Nur hier werden die Zahlen gepflegt.** |
| `Abfindungs-Rechner.html` | Nur eine Weiterleitung auf `index.html`, damit alte Links aus der lokalen Ablage weiter funktionieren. |
| `.nojekyll` | Verhindert, dass GitHub Pages die Dateien durch Jekyll schickt. |
| `.gitignore` | Hält Notizen, Backups und persönliche Eingabedateien aus dem Repository. |

`index.html` heißt bewusst so: GitHub Pages liefert eine Seite nur dann unter
der kurzen Adresse `…/` (ohne Dateinamen) aus, wenn sie `index.html` heißt.

## Lokal ausprobieren

Einfach `index.html` im Browser öffnen – die Konfigurationsdatei wird relativ
geladen und funktioniert auch per Doppelklick (`file://`). Alternativ:

```bash
python3 -m http.server 8000
# dann http://localhost:8000/ öffnen
```

## Auf GitHub veröffentlichen

### Variante A: über die GitHub-Webseite

1. Auf GitHub ein **öffentliches** neues Repository anlegen (z. B.
   `abfindungsrechner`). Öffentlich ist nötig, damit GitHub Pages im
   kostenlosen Tarif verfügbar ist.
2. Die Dateien `index.html`, `abfindung-config.js`,
   `Abfindungs-Rechner.html`, `README.md`, `.gitignore` und `.nojekyll`
   hochladen („Add file → Upload files“). Der Punkt bei `.nojekyll` und
   `.gitignore` ist wichtig; manche Dateiauswahl-Dialoge zeigen versteckte
   Dateien erst nach dem Aktivieren.
3. **Settings → Pages** öffnen, unter „Build and deployment“ als Source
   **Deploy from a branch** wählen, Branch **main**, Ordner **/ (root)**.
4. Speichern und ein bis zwei Minuten warten. Die Adresse steht dann oben auf
   derselben Seite.

### Variante B: über die Kommandozeile (Repo ist bereits vorbereitet)

```bash
# im Ordner dieses Repositories
gh repo create abfindungsrechner --public --source=. --remote=origin --push
```

Ohne `gh` geht es auch klassisch:

```bash
git remote add origin https://github.com/<dein-github-name>/abfindungsrechner.git
git push -u origin main
```

Danach wie oben unter Variante A Schritt 3 GitHub Pages aktivieren.

## Werte aktualisieren

1. In `abfindung-config.js` den Block für das neue Jahr ergänzen oder
   bestehende Werte korrigieren (die Datei erklärt oben das Vorgehen).
2. Änderung committen und pushen:
   ```bash
   git add abfindung-config.js
   git commit -m "Rechengrößen 2028 aktualisiert"
   git push
   ```
3. GitHub Pages baut automatisch neu (ein bis zwei Minuten). Danach im Browser
   mit **Strg + F5** (Mac: **Cmd + Shift + R**) neu laden, weil Browser
   JavaScript-Dateien eine Weile zwischenspeichern.

Die Seite zeigt den geladenen Rechtsstand oben im Kopf an. Fehlt
`abfindung-config.js`, rechnet der Rechner mit den eingebauten Werten 2026.

## Was es zu beachten gibt

### Datenschutz

- **Keine Datenübertragung:** Alle Eingaben bleiben im Browser
  (`localStorage` auf dem Gerät der Nutzer). Es gibt keine Formulare, die etwas
  versenden.
- **Keine externen Ressourcen:** Schriften, Styles und Skripte liegen alle im
  Projekt; es werden keine Schriftarten, CDNs oder Analyse-Dienste von Dritten
  geladen. Die Seite ist damit auch offline vollständig nutzbar.
- **Cookies/Tracking:** keine vorhanden, daher ist kein Cookie-Banner nötig.
- **Impressum/Datenschutzerklärung:** Bei einer rein privaten, nicht
  kommerziellen Seite ohne Einnahmen ist ein Impressum in der Regel nicht
  zwingend, eine kurze Datenschutz-Notiz ist aber empfehlenswert. Sobald Werbung,
  Spenden, Affiliate-Links oder eine Firmenangabe dazukommen, wird ein
  Impressum Pflicht.

### Inhaltliche Hinweise

- Der Rechner ist ein **Modell**, keine Steuer- oder Rechtsberatung. Der
  Hinweis steht schon auf der Seite (Kopfzeile und Fußnotiz).
- Ergebnisse hängen stark von den Annahmen ab (Zuflusszeitpunkt,
  Steuerklasse, Krankenkasse). Der Disclaimer sollte sichtbar bleiben.
- Bei Gesetzesänderungen: `abfindung-config.js` pflegen und den Rechtsstand
  (`stand`) aktualisieren.

### Repository

- `.gitignore` ist eine Whitelist: Nur die oben genannten Dateien dürfen ins
  Repository. Persönliche Dateien wie `abfindung-eingaben-*.json`, die Notizen
  (`*.md` außer `README.md`), `_backups/`, `_crawl/` und `.claude/` bleiben
  dadurch außen vor. **Vor dem ersten Push kurz `git status` prüfen.**
- Wer weitere Dateien veröffentlichen will (Bilder, Favicon, PDF), muss sie in
  `.gitignore` freigeben.
- Repo-Name = Teil der Adresse. Ein Umbenennen später ändert die URL.
- Wer die Seite unter `https://<name>.github.io/` (ohne Repo-Namen) will, legt
  ein Repository namens `<name>.github.io` an.
- Eigene Domain: unter **Settings → Pages → Custom domain** möglich, danach
  DNS-Eintrag setzen und „Enforce HTTPS“ aktivieren.
- Grenzen des kostenlosen Tarifs: Repository öffentlich, Website bis 1 GB,
  etwa 100 GB Traffic pro Monat, max. 10 Builds pro Stunde. Für diese Seite
  mehr als ausreichend.

### Lizenz

Es ist noch keine Lizenz gesetzt. Ohne Lizenz darf niemand den Code
weiterverwenden, auch wenn er öffentlich sichtbar ist („All rights reserved“).

Empfehlung für dieses Projekt:

- **Code (`index.html`, `abfindung-config.js`): MIT.** Kurz, allseits
  verstanden, erlaubt Nutzung, Veränderung und Weitergabe – auch kommerziell –
  verlangt nur Namensnennung und schließt Gewährleistung aus. Datei `LICENSE`
  anlegen.
- **Texte/Erklärungen (Inhalte der Seite): CC BY 4.0.** Erlaubt Zitieren und
  Weiterverwenden mit Quellenangabe. Wer Bearbeitungen ebenfalls offen halten
  will, nimmt CC BY-SA 4.0.
- Einfachste Variante: nur MIT für das ganze Repository, mit dem Hinweis im
  README, dass die Erklärungen zusätzlich unter CC BY 4.0 stehen. Nicht
  empfehlenswert für Code ist CC BY-NC („nicht kommerziell“): Das ist keine
  Open-Source-Lizenz und macht die Weiterverwendung unnötig kompliziert.

Gesetzestexte selbst sind keine geschützten Werke (§ 5 UrhG) und können
unabhängig davon zitiert werden.
