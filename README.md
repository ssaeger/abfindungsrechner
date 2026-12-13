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

### Quellen und fremde Inhalte

- Die Website **verlinkt** Gesetze, amtliche Veröffentlichungen und
  Fachbeiträge (u. a. Der Privatier). Verlinken ist urheberrechtlich
  unproblematisch; die Erklärungen im Rechner sind eigene Formulierungen.
- **Keine wörtlichen Übernahmen:** Stichproben (Vergleich der Texte mit den
  verlinkten Artikeln) zeigen keine gemeinsamen Wortfolgen. Rechengrößen,
  Fristen und Verfahrensabläufe sind Tatsachen und nicht geschützt;
  Gesetzestexte sind nach § 5 UrhG gemeinfrei.
- Wenn künftig Passagen übernommen werden: nur als kurzes Zitat mit
  Quellenangabe (§ 51 UrhG) und nicht als Ersatz für eigene Darstellung.
- Keine Logos oder Grafiken Dritter verwenden, die eine Partnerschaft
  suggerieren. Namensnennung als Quelle ist zulässig.
- Der Hinweis im Rechner („Alle Quellen“) stellt klar, dass verlinkte Seiten
  Angebote Dritter sind.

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

Dieses Projekt ist zweifach lizenziert:

- **Code** (`index.html`, `abfindung-config.js`): **MIT** – siehe
  [`LICENSE`](LICENSE). Erlaubt Nutzung, Veränderung und Weitergabe, auch
  kommerziell, verlangt nur den Copyright-Hinweis und schließt die
  Gewährleistung aus.
- **Inhaltliche Texte, Erklärungen und Tabellen**: **CC BY 4.0** – erlaubt
  Zitieren und Weiterverwenden mit Quellenangabe
  (<https://creativecommons.org/licenses/by/4.0/deed.de>).

Der Lizenzhinweis steht auch am Ende der Website. Wer die Inhalte übernimmt,
sollte als Quelle diese Seite bzw. das Repository nennen. Gesetzestexte und
amtliche Bekanntmachungen sind nach § 5 UrhG ohnehin gemeinfrei.

Wenn du den Copyright-Namen in `LICENSE` ändern willst (derzeit `ssaeger`),
einfach die erste Zeile anpassen.
