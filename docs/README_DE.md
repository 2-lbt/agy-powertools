<div align="center">
  <img src="../assets/logo.svg" width="72" height="72" alt="Agy Powertools Logo" />
  <h1>Agy Powertools</h1>
  <p><strong>Lokales Erweiterungs-Plugin für Antigravity 2.0</strong></p>
  <p>13 Oberflächensprachen, Kontext- und Nutzungsstatistiken, Multi-Konto-Wechsel, Kontingentschätzung, Proxy ohne TUN, geräteübergreifende Synchronisierung, SSH- und WSL2-Unterstützung, Subagenten mit Drittanbietermodellen</p>
  <!-- plugin-badges:start -->
  <p>
    <a href="https://github.com/WhiteBr1ck/agy-powertools/releases"><img src="https://img.shields.io/github/v/release/WhiteBr1ck/agy-powertools?label=Release&color=2563eb" height="20" alt="Release" /></a>
    <a href="https://github.com/WhiteBr1ck/agy-powertools/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/WhiteBr1ck/agy-powertools/ci.yml?label=CI" height="20" alt="CI" /></a>
    <a href="../LICENSE"><img src="https://img.shields.io/github/license/WhiteBr1ck/agy-powertools?label=License&color=16a34a" height="20" alt="MIT-Lizenz" /></a>
    <img src="https://img.shields.io/badge/Antigravity-2.33--2.38%2B-0f172a" height="20" alt="Antigravity 2.33-2.38+" />
    <img src="https://img.shields.io/badge/Node.js-%3E%3D22.13-339933" height="20" alt="Node.js >= 22.13" />
    <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux%20%7C%20WSL2-475569" height="20" alt="Plattform" />
  </p>
  <!-- plugin-badges:end -->
  <p><a href="../README.md">简体中文</a> | <a href="README_ZH_TW.md">繁體中文</a> | <a href="../README_EN.md">English</a> | <a href="README_FR.md">Français</a> | <a href="README_JA.md">日本語</a> | <a href="README_KO.md">한국어</a> | <strong>Deutsch</strong> | <a href="README_ES.md">Español</a> | <a href="README_RU.md">Русский</a> | <a href="README_VI.md">Tiếng Việt</a> | <a href="README_PT_BR.md">Português (BR)</a> | <a href="README_TR.md">Türkçe</a> | <a href="README_TH.md">ไทย</a></p>
  <p>
    <a href="#screenshots">Screenshots</a> |
    <a href="#funktionen">Funktionen</a> |
    <a href="#stabil-vs-beta">Stabil vs. Beta</a> |
    <a href="#installation">Installation</a> |
    <a href="#konfiguration">Konfiguration</a> |
    <a href="#changelog">Changelog</a>
  </p>
</div>

<p align="center">
  <img src="./images/hero-workspace.png" alt="Agy Powertools Arbeitsbereich" width="100%" />
</p>

> Verbindet sich über die lokale Debugging-Schnittstelle mit Antigravity 2.0 und liest lokale Sitzungsdatenbanken sowie Protokolle im Schreibschutzmodus. Es verändert keine Installationsdateien des Clients und öffnet keine externen Webseiten.

---

## Screenshots

<table>
  <tr>
    <th width="50%">Eingabefeld-Anzeigen, Doppelring-Kontingent &amp; Git-Leiste</th>
    <th width="50%">Fortschritt, Kontingent &amp; Subagenten in der Übersicht</th>
  </tr>
  <tr>
    <td>
      <img src="./images/card-composer.png" alt="Popovers für Kontext, Geschwindigkeit, Kontingent und Git-Leiste am Eingabefeld" width="100%" />
      <p>Prüfen Sie Kontextaufschlüsselung, Doppelkurven für aktuelle Geschwindigkeit und Cache-Trefferrate sowie 5-Stunden- und Wochenkontingente (mit 7-Tage-Tempolinie in der Beta) neben dem Eingabefeld, optional mit einer Git-Branch-Leiste über der Eingabe (Beta).</p>
    </td>
    <td>
      <img src="./images/card-overview-panel.png" alt="Aufgabenfortschritt, Kontingent und Subagenten in der Übersicht" width="100%" />
      <p>Zeigt Live-Schrittfortschrittsbalken, Aufgaben-Checklisten, Tool-Aufrufzahlen, Kontingente des aktiven Kontos und verknüpfte Subagenten im rechten Übersichtspanel, inklusive Anheften bei schmalen Fenstern.</p>
    </td>
  </tr>
  <tr>
    <th>Nutzungsübersicht (Hell)</th>
    <th>Nutzungsübersicht (Dunkel)</th>
  </tr>
  <tr>
    <td>
      <img src="./images/card-dashboard-light.png" alt="Nutzungsübersicht im hellen Design" width="100%" />
      <p>Fasst Anfragen, Tokens, Cache-Trefferrate, geschätzte Kosten, Aktivitäts-Heatmap und Modellzustand für den aktuellen Wochenkontingent-Zyklus zusammen, mit Konto- und Quellenfiltern.</p>
    </td>
    <td>
      <img src="./images/card-dashboard-dark.png" alt="Nutzungsübersicht im dunklen Design" width="100%" />
      <p>Folgt automatisch dem hellen und dunklen Design des Clients und vergleicht Token-Anteil, Kostenanteil, Cache-Trefferrate und Zeit bis zum ersten Token über alle Modelle hinweg.</p>
    </td>
  </tr>
  <tr>
    <th>Anfrageereignisse &amp; Quellenfilter</th>
    <th>Multi-Konto-Wechsel, Countdowns &amp; Verbrauchskurven (Standardmäßig aus)</th>
  </tr>
  <tr>
    <td>
      <img src="./images/card-requests.png" alt="Anfrageereignisse und Quellenfilter" width="100%" />
      <p>Filtern Sie einzelne Anfragen nach Konto, Quelle, Modell, Unterhaltung und Ergebnis und markieren Sie kurzfristige Cache-Einbrüche, Komprimierungen sowie das tatsächliche Routing des Antwortmodells (Beta).</p>
    </td>
    <td>
      <img src="./images/card-accounts.png" alt="Multi-Konto-Wechsel und Kontingent-Verbrauchskurven" width="100%" />
      <p>Speichern und wechseln Sie mehrere Google-Konten lokal über die Schlüsselbünde des Betriebssystems, mit 5-Stunden- und Wochenkontingenten, Reset-Countdowns und lokalen Verbrauchskurven (Beta).</p>
    </td>
  </tr>
  <tr>
    <th>Kategorisierte Einstellungen, 13 Sprachen &amp; eigene Designs</th>
    <th>Kontooptionen, Proxy ohne TUN &amp; Update-Steuerung</th>
  </tr>
  <tr>
    <td>
      <img src="./images/card-settings.png" alt="Kategorisierte Einstellungen und benutzerdefinierte CSS-Designs" width="100%" />
      <p>Sechs kategorisierte Tabs mit tabübergreifender Suche, 13 Oberflächensprachen, lokalen Schriftarten und Schriftschnitten, kompaktem Layout, Benutzerblasen-Tönung und benutzerdefiniertem CSS mit mehreren Designs.</p>
    </td>
    <td>
      <img src="./images/card-proxy.png" alt="Konto-Schalter und Proxy-Einstellungen ohne TUN" width="100%" />
      <p>Leiten Sie Antigravity über einen HTTP- oder SOCKS5-Proxy ohne systemweites TUN weiter, mit automatischer Erkennung lokaler Proxys, Verbindungstest und Direktstart-Verknüpfungen unter Windows.</p>
    </td>
  </tr>
  <tr>
    <th>Erweiterte KI &amp; externe Subagenten (Beta, standardmäßig aus)</th>
    <th>Geräteübergreifende Synchronisierung, WebDAV &amp; Update-Kanäle</th>
  </tr>
  <tr>
    <td>
      <img src="./images/card-ai-assist.png" alt="Erweiterte KI-Funktionen und mehrspaltige Modellauswahl" width="100%" />
      <p>Umfasst Denkprozess-Übersetzung, automatische Titelübersetzung, Eingabe-Absichtsvorhersage, Prompt-Verbesserung und MCP-basierte Subagenten auf Basis von lokalem Codex, Claude Code CLI oder benutzerdefinierten Modellen.</p>
    </td>
    <td>
      <img src="./images/card-channels.png" alt="Systemsynchronisierung und Update-Kanal-Umschalter" width="100%" />
      <p>Führen Sie Nutzungsdaten über einen freigegebenen Ordner oder SSH geräteübergreifend zusammen, synchronisieren Sie nicht vertrauliche Einstellungen per WebDAV (Beta) und wechseln Sie unter Über zwischen Stabil und Beta.</p>
    </td>
  </tr>
</table>

---

## Funktionen

- **13 Oberflächensprachen**: Unterstützt vereinfachtes und traditionelles Chinesisch, Englisch, Französisch, Japanisch, Koreanisch, Deutsch, Spanisch, Russisch, Vietnamesisch, brasilianisches Portugiesisch, Türkisch und Thailändisch in Menüs, Dialogen, Einstellungen und Swarm-Panels, ohne Chat-Texte oder Codeblöcke zu verändern; unterstützt das Neuladen von `custom-i18n.json` im laufenden Betrieb.
- **Kontext-, Geschwindigkeits- und Kontingentanzeigen**: Zeigt die Kontextaufschlüsselung nach Kategorien, Cache-Wiederverwendung und Komprimierungsanzahl neben dem Eingabefeld sowie Doppelkurven für Durchsatz und Cache-Trefferrate, Zeit bis zum ersten Token und optional konzentrische `5h + Woche`-Kontingentringe samt umlaufendem Halo.
- **Lokales Nutzungs-Dashboard und geräteübergreifende Synchronisierung**: Fügt eine `Powertools`-Seite in der Seitenleiste (und optional ein Schnell-Popover in der Titelleiste) hinzu, die Desktop- und `agy`-CLI-Nutzung zusammenführt, mit 16 Anzeigewährungen zu aktuellen Wechselkursen und optionaler Zusammenführung über freigegebene Ordner oder SSH (Chat-Inhalte werden niemals synchronisiert).
- **Layout, Volltextsuche und Übersicht**: Bietet kompakte Abstände, Tönung für Benutzernachrichtenblasen, lokale Schriftartensteuerung und benutzerdefiniertes CSS; erweitert die native Suche auf Nachrichtentexte, Codeblöcke und Terminalbefehle; zeigt Aufgabenfortschritt, Subagenten-Status und Kontingente in der Übersicht sowie Ungelesen-Zähler in der Taskleiste bei abgeschlossenen Hintergrund-Chats.
- **Sitzungsaktionen und Eingabehilfen**: Verzweigen Sie aus jeder Antwort einen neuen Chat, bearbeiten Sie gesendete Nachrichten direkt an Ort und Stelle, exportieren Sie Unterhaltungen als Markdown, öffnen Sie Dateien über **Öffnen mit >** mit Zeilensprung in externen Editoren, ziehen Sie Ordner zum Erstellen von Projekten in die Seitenleiste, wandeln Sie lokale Dateien über 20 MB in native Erwähnungen um und hängen Sie lange eingefügte Texte optional als `.txt`-Dateien an.
- **Multi-Konto-Wechsel und Proxy ohne TUN (standardmäßig aus)**: Isoliert mehrere Google-Konten über die Windows-Anmeldeinformationsverwaltung, den macOS-Schlüsselbund oder Linux Secret Service, optional mit automatischem Wechsel bei Erschöpfung und einer reinen Gemini-Doppelansicht; leitet Antigravity über HTTP oder SOCKS5 weiter, inklusive lokaler Proxy-Erkennung, Verbindungstests und HTTP/1.1-Erzwingung.
- **SSH-Remote- und WSL2-Unterstützung**: Liest Remote-Sitzungen und Nutzungstelemetrie in Desktop-SSH-Fenstern ohne Installation auf dem Server; unterstützt die Windows-+-WSL2-Systembrücke, isolierte Anmeldedaten und Neustarts.
- **Experimentelle KI-Funktionen (standardmäßig aus)**: Bietet Denkprozess-Übersetzung (integrierte anmeldefreie Engine oder eigenes KI-Modell), automatische Übersetzung neuer Chat-Titel, Inline-Absichtsvorhersage per `Tab`, benutzerdefinierte Anbieter über 4 Protokolle (OpenAI, OpenAI Responses, Anthropic, Gemini) sowie externe MCP-Subagenten auf Basis von lokalem Codex oder eigenen Modellen.

---

## Stabil vs. Beta

Powertools pflegt zwei Veröffentlichungskanäle, **Stabil** und **Beta**, die dieselben lokalen Einstellungen und Nutzungsdaten teilen.

| Punkt | Stabil | Beta |
| --- | --- | --- |
| Versionslinie | `v2.19.x` | `v2.20.0-beta.x` |
| Standardkanal | Bei Neuinstallation aktiv | Freiwillige Auswahl in den Einstellungen |
| Veröffentlichungsrhythmus | Ruhiger, auf geprüfte Korrekturen und Client-Kompatibilität fokussiert | Häufiger, führt neue Funktionen während der Stabilisierungsphase ein |
| Empfohlen für | Den Alltag, wenn vorhersehbares Verhalten im Vordergrund steht | Das Testen kommender Funktionen und Rückmeldungen |

### Kanal wechseln

1. Öffnen Sie **Powertools -> Einstellungen** und scrollen Sie unten in einem beliebigen Einstellungs-Tab (z. B. **System** oder **Konten & Proxy**) zum Abschnitt **Über**.
2. Ändern Sie **Update-Kanal** auf **Beta** oder **Stabil** und klicken Sie dann auf **Nach Updates suchen**, um zu installieren.
3. Ein Wechsel zurück von Beta auf Stabil **erzwingt kein Downgrade**. Das Plugin bleibt auf dem aktuellen Stand, bis eine neuere stabile Version erscheint. Beim Kanalwechsel bleiben Einstellungen, gespeicherte Konten und der lokale Nutzungsverlauf erhalten.

### Funktionen, die derzeit exklusiv in v2.20 Beta verfügbar sind

Die folgenden Funktionen sind aktuell in `v2.20.0-beta.x` enthalten und wechseln nach der Validierung in den stabilen Kanal:

- **Arbeitsbereich und Offline-Vorschauen**: Git-Status- und Branch-Wechselleiste über dem Eingabefeld (Arbeitsbereichsordner öffnen, lokale Branches suchen und wechseln, Worktree-Checkouts prüfen, standardmäßig aus); Offline-Office-Vorschau für `.xlsx`, `.csv`, `.tsv` und `.docx` (standardmäßig aus); lokale HTML-Vorschau im integrierten Browser (standardmäßig aus).
- **KI-Helfer und externe Subagenten**: Lokales **Claude Code CLI**-Backend für externe Subagenten; vereinheitlichte mehrspaltige Auswahl für Anbieter, Modell und Denkintensität; Eingabefeld-Prompt-Verbesserer (standardmäßig `Alt+Shift+E` mit eigener Tastenkürzel-Aufnahme und Ein-Klick-Wiederherstellung, standardmäßig aus); eigene Zielsprache für Übersetzungen und benutzerdefinierter Prompt für die Titelübersetzung in der Seitenleiste.
- **Kontingentplanung und zusätzliche Quellen**: Lokale 7-Tage-Tempolinie für das Wochenkontingent samt Tagesbudget-Orientierung; Offline-Kontingentschnappschüsse, Kontonotizen und per Klick öffnende Verbrauchskurven; konfigurierbare zusätzliche Nutzungsquellen (`agy`-CLI-Zusammenführung umschaltbar, lokale T3 Code Antigravity ACP-Sitzungen einbeziehen und optional Sicherheits-Vorprüfmodelle erfassen); Anzeige des tatsächlichen Antwortmodells und der Routing-Variante in Statistiken und Anfrageereignissen.
- **Designs, Synchronisierung und UI-Schalter**: Benutzerdefinierter CSS-Manager für mehrere Designs (4 integrierte Vorlagen inklusive `pixel-mascots`, eigene `.css`-Dateien pro Design und Vorlagen-Reset); WebDAV-Synchronisierung für nicht vertrauliche Einstellungen, CSS-Designs, eigene Wörterbücher und Kontonotizen; Bildratenbegrenzung für Animationen unter macOS (15 bis 60 FPS); Erstellungsdatum-Präfixe in der Seitenleiste, automatisches Erweitern von Denkblöcken im Hauptchat, automatisches Einklappen von MCP-Toolkarten; kuratiertes Verzeichnis für Begleiterweiterungen mit lokaler Erkennung.

---

## Nutzlose Funktionen (aber cool)

<p align="center">
  <img src="./images/card-border-beam.webp" alt="Vorschau des aktiven Eingabefeld-Leuchtrahmens" width="100%" />
</p>

<p align="center">
  <img src="./images/card-sidebar-beam.webp" alt="Vorschau des Seitenleisten-Leuchtrahmens für aktive Unterhaltungen" width="100%" />
</p>

<p align="center">
  <img src="./images/card-progress-orb.webp" alt="Vorschau der 3D-Partikelkugel für den Aufgabenfortschritt" width="100%" />
</p>

- **Aktiver Eingabefeld-Leuchtrahmen (standardmäßig aus)**: Nutzt einen schlanken WebGL-Shader zur Animation rund um das Eingabefeld während der Arbeit des Agenten und stoppt das Rendering im Leerlauf, mit 6 Farbpaletten und Geschwindigkeitsregler von `0.25x - 2.0x`.
- **Seitenleisten-Leuchtrahmen für aktive Chats (standardmäßig aus)**: Hebt aktive Unterhaltungen in der Seitenleiste mit den Stilen **Unterer Lichtlauf**, **Innenpuls** oder **Außenpuls** hervor und wechselt beim Warten auf eine Freigabe zu Bernstein.
- **3D-Aufgabenfortschrittskugel (einzeln umschaltbar)**: Zeichnet eine 3D-Partikelkugel in der Karte Aufgabenfortschritt im rechten Übersichtspanel, die zwischen 5 Live-Zuständen wechselt (Analysiert, Sucht, Arbeitet, Verfasst Antwort und Verbindet) und automatisch pausiert, wenn das Fenster nicht fokussiert oder ausgeblendet ist; lässt sich unter **Einstellungen -> Statistik & Chat** separat deaktivieren, um nur Checkliste und Punktebalken zu behalten.

---

## Installation

> Voraussetzungen: Antigravity ist installiert und wurde mindestens einmal gestartet. Nutzt lokales Node.js `>= 22.13` oder greift auf das mit Antigravity gebündelte `agy-node` zurück. Kein `npm install` und keine Administratorrechte erforderlich.

### Option 1: Installation durch einen Agenten (empfohlen)

Senden Sie diesen Prompt an Antigravity oder einen anderen lokalen Coding-Agenten:

> Bitte installiere Agy Powertools von https://github.com/WhiteBr1ck/agy-powertools . Lies zuerst README_EN.md und docs/INSTALL_AGENT.md und führe den einheitlichen Installer des Projekts mit lokalem Node.js oder der gebündelten Laufzeitumgebung von Antigravity aus. Behalte alle anderen Plugins, Kontoeinstellungen und Chat-Verläufe unverändert bei und schließe den laufenden Client nicht zwangsweise. Prüfe anschließend die installierte Version und gib mir Bescheid, falls ein Neustart des Clients erforderlich ist.

Details finden Sie in der [Agent-Installationsanleitung](INSTALL_AGENT.md).

### Option 2: Befehlszeile

Laden Sie das aktuelle ZIP-Archiv unter [Releases](https://github.com/WhiteBr1ck/agy-powertools/releases) herunter und entpacken Sie es (oder klonen Sie dieses Repository), und führen Sie anschließend aus:

```powershell
# Windows (PowerShell)
powershell -NoProfile -ExecutionPolicy Bypass -File .\install.ps1
```

```sh
# macOS / Linux / WSL2
sh ./install.sh
```

Eine erneute Installation behält gespeicherte Einstellungen bei und schließt Antigravity nicht zwangsweise. Starten Sie Antigravity nach Abschluss Ihrer Aufgabe neu; **Powertools** erscheint in der linken Seitenleiste. Unter macOS startet das Öffnen der Original-App bei Bedarf automatisch einmal mit dem Debug-Flag neu, oder Sie erstellen über die Einstellungen eine Direktstart-App unter `~/Applications/Antigravity (Powertools).app` (wenn diese im Dock angeheftet ist, öffnet sich die original signierte App aufgrund der macOS-Bundle-ID-Zuordnung als eigenes Dock-Symbol; entfernen Sie die Starter-App jederzeit über **Einstellungen -> System** oder durch Verschieben in den Papierkorb).

### Updates und Deinstallation

- **Updates in der App**: Öffnen Sie **Powertools -> Einstellungen -> Über -> Nach Updates suchen** und klicken Sie auf **Update installieren**. Pakete werden per SHA-256 verifiziert und bei einem Startfehler automatisch zurückgerollt.
- **Deinstallation**: Führen Sie `powershell -NoProfile -ExecutionPolicy Bypass -File .\uninstall.ps1` (Windows) oder `sh ./uninstall.sh` (macOS / Linux / WSL2) aus. Hängen Sie `--keep-settings` an, um Einstellungen zu behalten. Native Chat-Verläufe, Konten und andere Plugins bleiben unberührt.

---

## Konfiguration

Alle Optionen greifen direkt in den 6 kategorisierten Tabs unter **Powertools -> Einstellungen**, mit tabübergreifender Suche, Zurücksetzen je Abschnitt, JSON-Export/Import und vollständigem Zurücksetzen.

<details>
<summary><strong>Alle Einstellungen, Umgebungsvariablen und Pfade anzeigen</strong></summary>

### Allgemein

| Einstellung | Standard | Beschreibung |
| --- | --- | --- |
| Powertools aktivieren | Ein | Hauptschalter; pausiert UI-Erweiterungen unter Beibehaltung gespeicherter Einstellungen |
| Sprache | Systemsprache | Auswahl aus 13 Oberflächensprachen |
| Lokale Schriftart und Schriftschnitt | Client-Standard | Lokale Schriftarten suchen und Schriftart sowie Schriftschnitt für Oberfläche/Code festlegen (Terminal behält Standard) |
| Kompaktes Layout | Ein | Strafft Zeilenhöhe, Blockabstände und Tool-Zeilen bei unveränderter Client-Schriftgröße |
| Benutzer-Nachrichtenblasen einfärben | Aus | Fügt Benutzernachrichten Hintergrundtönung und Rahmen mit Vorlagen, eigener Farbe und Stärke hinzu |
| Benutzerdefiniertes CSS | Aus | Im Betrieb neu ladende lokale `custom.css`; Beta ergänzt einen Mehrfach-Design-Manager mit 4 integrierten Vorlagen |
| Titelleisten-Schnellübersicht | Aus | Fügt oben rechts einen Auslöser hinzu, um das Powertools-Popover über dem aktiven Chat zu öffnen |

### Bewegung & Seitenleiste

| Einstellung | Standard | Beschreibung |
| --- | --- | --- |
| Bildrate für Animationen (Beta) | An Bildschirm anpassen | Begrenzt Statusanzeigen und 3D-Kugel unter macOS auf 15, 24, 30, 45 oder 60 FPS |
| Aktiver Eingabefeld-Leuchtrahmen | Aus | Animierter Rahmenstrahl während der Arbeit mit 6 Paletten und Geschwindigkeitsregler |
| Kontingent-Halo am Eingabefeld | Aus | Zeichnet das verbleibende Kontingent entlang des Eingabefeldrands mit Fenster- und Farbtonoptionen |
| Seitenleisten-Leuchtrahmen für aktive Chats | Aus | Lichtlauf- oder Pulsrahmen um aktive Seitenleisten-Chats (Bernstein beim Warten auf Freigabe) |
| Erstellungsdatum in Seitenleistentiteln anzeigen (Beta) | Aus | Ergänzt ein dezentes `MM-DD`-Präfix ohne Änderung gespeicherter Titel |
| Gruppe aktiver Unterhaltungen in der Seitenleiste | Aus | Heftet aktive Chats, Subagenten und Freigabeanfragen oben in der Seitenleiste an |
| Unterhaltungen pro Projekt | `Standard (6)` | Steuert sichtbare Chats je Projekt (`Standard (6)`, `1-10` oder `Alle anzeigen`) |
| Ungelesen-Anzeige in der Taskleiste | Ein | Zeigt die Ungelesen-Anzahl `(N)` im Fenstertitel an, wenn Hintergrund-Chats abschließen |
| Dauerhafte Gliederung / Übersicht offen halten | Ein | Hält die Runden-Navigation sichtbar und bewahrt den Zustand des Übersichtspanels über Chats hinweg |
| Übersicht in schmalen Fenstern anheften | Aus | Hält die Übersicht bei geringer Fensterbreite angedockt (auch über die Stecknadel in der Übersicht umschaltbar) |
| Worktree- und Branch-Leiste am Eingabefeld (Beta) | Aus | Zeigt Arbeitsbereichspfad und durchsuchbare lokale Git-Branch-Auswahl über dem Eingabefeld |

### Statistik & Chat

| Einstellung | Standard | Beschreibung |
| --- | --- | --- |
| Externe Nutzungsquellen zusammenführen | CLI ein / übrige aus | Führt `agy`-CLI-Nutzung zusammen; Beta ergänzt separaten CLI-Schalter, lokales T3 Code ACP und Sicherheits-Vorprüfmodelle |
| Kostenbasis / Token-Einheit / Währung | Standard / `K/M/B` / `USD` | Wahl zwischen Standard-/Aktionspreisen, kompakten/chinesischen Einheiten und 16 Währungen mit aktuellen Wechselkursen |
| Kontextring / Geschwindigkeit & Statistiken | Ein | Kontextaufschlüsselung und Geschwindigkeitsanzeige im semantischen, dezenten oder Nur-Symbol-Stil |
| Kontingentanzeige am Eingabefeld | Aus | Zeigt `Automatisch`, `5h`, `Woche` oder konzentrische `5h + Woche`-Kontingente neben dem Kontextring |
| Aufgabenfortschritt / Kontingent in der Übersicht | Ein / Aus | 3D-Kugel (einzeln schaltbar), 20-Punkte-Fortschrittsbalken, Schrittliste und Konto-/Codex-Kontingente |
| Subagenten-Statistik / Rundendauer / Fußzeile | Ein / Ein / Aus | Nutzung je Subagent, Rundendauer-Kopfzeilen (Klick für Tools) und Antwort-Fußzeilenstatistiken |
| Zwischenberichte / Parallele Suche & Lesevorgänge | Aus / Aus | Kurze Fortschrittsmeldungen, nach Abschluss eingeklappt; optionale Anleitung zum Bündeln von Dateilesevorgängen |
| Denkblöcke automatisch erweitern (Beta) | Aus | Hält Denkblöcke im Hauptchat aufgeklappt und respektiert manuelles Einklappen |
| MCP-Toolkarten automatisch einklappen (Beta) | Aus | Klappt abgeschlossene (oder standardmäßige) MCP-Toolkarten ein, ohne aktive, ausstehende oder fehlgeschlagene auszublenden |
| Volltextsuche in der nativen Auswahl | Ein | Durchsucht Nachrichtentexte, Codeblöcke und Terminalbefehle innerhalb der nativen Suche |
| Verzweigung / Bearbeiten / Export / Dateimenü | Ein | Sitzungsverzweigung, direkte Bearbeitung, Markdown-Export, **Öffnen mit >** und Erkennung eingefügter `ssh`-Befehle |
| Lange eingefügte Texte automatisch anhängen | Aus | Wandelt Klartext oberhalb des Schwellenwerts (`1K-8K` Zeichen) in private `.txt`-Anhänge um |
| Office-Vorschau (Beta) | Aus | Offline-Vorschau für `.xlsx`, `.csv`, `.tsv` und `.docx` mit Suche, Tabellenblättern und Gliederung |
| Lokale HTML-Vorschau (Beta) | Aus | Öffnet lokale `.html`- / `.htm`-Dateien über ein zufälliges Loopback-Token im integrierten Browser |
| Ordner auf Seitenleiste ziehen | Ein | Lokale Ordner auf die Seitenleiste ziehen, um Projekte zu erstellen oder zu öffnen |

### Konten & Proxy

| Einstellung | Standard | Beschreibung |
| --- | --- | --- |
| Multi-Konto-Wechsel aktivieren | Aus | Freiwillig mit Risikohinweis; Seitenleisten-Wechsler, Option zum Ausblenden von Claude-/GPT-Kontingent und automatischer Wechsel |
| App-Proxy (ohne TUN) | Aus | HTTP- / SOCKS5- / HTTPS-Proxy mit automatischer Erkennung, Verbindungstest, HTTP/1.1 erzwingen und Direktverknüpfung |

### System

| Einstellung | Standard | Beschreibung |
| --- | --- | --- |
| macOS Auto-Neustart / Direktstart-App | Ein / Freiwillig | Startet beim Kaltstart automatisch einmal mit Debug-Flag neu oder erstellt eine Starter-App in `~/Applications` |
| Kontextziel (Experimentell) | `Standard` | Auswahl von `Standard`, `256K`, `500K` oder `1M` (`Standard` belässt das Client-Verhalten unverändert) |
| Geräteübergreifende Nutzungssynchronisierung | Aus | Führt Nutzung über freigegebenen Ordner oder SSH zusammen (ohne Chat-Inhalte) mit datenschutzfreundlichem Export |
| WebDAV-Synchronisierung (Beta) | Aus | Synchronisiert nicht vertrauliche Einstellungen, CSS-Designs, eigene Wörterbücher und Kontonotizen ohne Upload von Zugangsdaten |
| Einstellungen sichern & zurücksetzen | - | Portable JSON-Einstellungen exportieren/importieren (ohne Geheimnisse) oder Standards wiederherstellen |
| Update-Kanal | `Stabil` | Wechsel zwischen Stabil und Beta unter Über ohne erzwungenes Downgrade |

### Erweitert (Beta)

| Einstellung | Standard | Beschreibung |
| --- | --- | --- |
| Denkprozess- / Aktivitätsübersetzung | Aus | Übersetzt Denkblöcke und Schrittzusammenfassungen per integrierter Gratis-Engine oder eigenem KI-Modell; Beta ergänzt unabhängige Zielsprache |
| Neue Unterhaltungstitel automatisch übersetzen | Aus | Übersetzt automatisch erzeugte Titel in anderen Sprachen direkt an Ort und Stelle; Beta ergänzt eigenen Prompt |
| Eingabe-Absichtsvorhersage | Aus | Inline-Folgevorschläge per `Tab` in leeren, inaktiven Eingabefeldern |
| Eingabefeld-Prompt-Verbesserer (Beta) | Aus | Direkte Entwurfsüberarbeitung per `Alt+Shift+E` (anpassbares Kürzel) mit Arbeitsbereichskontext und Ein-Klick-Wiederherstellung |
| Subagenten (Powertools) | Aus | Delegiert lokale Repository-Aufgaben per MCP an lokales Codex, Claude Code CLI (Beta) oder benutzerdefinierte Modelle |
| Benutzerdefinierte Anbieter & Modellauswahl | - | Anbieter für OpenAI, OpenAI Responses, Anthropic und Gemini mit vereinheitlichter mehrspaltiger Auswahl konfigurieren |

### Umgebungsvariablen & Pfade

| Name / Pfad | Beschreibung |
| --- | --- |
| `ANTIGRAVITY_USER_DATA_DIR` | Benutzerdefiniertes Antigravity-Benutzerdatenverzeichnis für isolierte Profile |
| `ANTIGRAVITY_CLI_DATA_DIR` | Benutzerdefiniertes `agy`-CLI-Datenverzeichnis (Standard: `~/.gemini/antigravity-cli`) |
| `ANTIGRAVITY_CDP_PORT_FILE` | Expliziter Pfad zu `DevToolsActivePort` (berücksichtigt auch `AGY_BROWSER_ACTIVE_PORT_FILE`) |
| `~/.gemini/config/plugins/agy-powertools/` | Installierte Plugin-Dateien und Laufzeitskripte |
| `~/.gemini/antigravity/plugin_data/agy-powertools/` | Gespeicherte Einstellungen, Kontometadaten, Kontingentverlauf und Preis-Cache |

</details>

---

## Community-Erweiterungen

Die folgenden Erweiterungen werden unabhängig von Community-Autoren gepflegt und veröffentlicht und sind nicht Bestandteil offizieller Powertools-Releases. Sie laufen über dokumentierte Schnittstellen neben Powertools; Installation, Kompatibilität und Fehlermeldungen gehören in das jeweilige Projekt-Repository. Prüfen Sie Fremdcode vor der Installation.

- **[agy-supplier-models](https://github.com/holoiallo/agy-supplier-models)** (von [`@holoiallo`](https://github.com/holoiallo), [Releases](https://github.com/holoiallo/agy-supplier-models/releases)): Nutzt benutzerdefinierte Powertools-Anbietereinstellungen weiter, um Drittanbietermodelle in der nativen Modellauswahl für Hauptchat und Tool-Aufrufe bereitzustellen.
- **[agy-colab-panel](https://github.com/cyscjl/agy-colab-panel)** (von [`@cyscjl`](https://github.com/cyscjl), [Releases](https://github.com/cyscjl/agy-colab-panel/releases)): Zeigt Google-Colab-CU-Guthaben sowie RAM-/GPU-Auslastung in Antigravity mit Keep-Alive und automatischer Warteschlange an.

**Begleiterweiterung erstellen**: Siehe den [Leitfaden zur Entwicklung von Begleit-Plugins](COMPANION_PLUGINS.md). Neue Erweiterungen sollten der Verzeichnis- und ID-Namenskonvention `agy-powertools-mods-<slug>` folgen, sich parallel unter `~/.gemini/config/plugins/` installieren ohne Powertools-Dateien zu verändern, eingefügte DOM-Wurzeln mit `data-agy-ext-root` kennzeichnen sowie gemeinsame Theme-CSS-Variablen und Anbietermetadaten schreibgeschützt lesen. Erstellen Sie eine Pull Request mit Ihrem Eintrag in `plugins/registry.json`, um im Verzeichnis in den Einstellungen zu erscheinen.

---

## Changelog

### v2.19.21

**Fehlerbehebungen und Härtung**
- **macos** Kontowechsel und Neustart unter macOS 15.2 arm64 mit portablen BSD-`ps -axww`-Aufrufen und Double-Fork-Relaunch behoben (#432)
- **ui** React-Fehler #310 durch `useId` nach frühem Return in `GeminiSparkleIcon` behoben (#436), schwebende Banner aus dem `/onboarding`-Drag-Bereich herausgenommen (#441) und Seitenleisten-Anker für Koexistenz mit Drittanbieter-Erweiterungen wie `antigravity-pulse` gehärtet (#434)
- **conversations** Positionale RPC-Parameter für `updateConversationAnnotations` und Gesprächslöschung korrigiert (#440) sowie vorläufiges Überspringen und Summary-zu-Titel-Wettläufe bei der Titelübersetzung behoben (#438 / PR #439)
- **sidebar** `/btw`-Unterzeilen an die Einstellung zum Behalten gelesener Einträge, Einzelentfernung und „Gelesene leeren“ angebunden (#442)
- **updates** Tokenfreier Fallback auf `releases.atom`, wenn Beta-Updateprüfungen auf GitHub-API-Limits (`403 / 429`) treffen (#430)
- **subagents** CRLF/LF-Zeilenenden bei Direct-API-`edit_file` unter Windows erhalten (#435)

### v2.19.20

**Fehlerbehebungen und Härtung**
- **windows** Windows-In-App-Updater gehärtet: schließt das schwarze `cmd.exe`-Fenster sofort durch Entkopplung, übersteht Antigravity-2.38+ `taskkill /T` per Double-Fork-Supervision, prüft Node >= 22.13 und fällt bei fehlgeschlagenen Kandidaten sauber zurück (PR #418)
- **subagents** Endlosschleife durch Selbstverdrängung des Signatur-Caches und Cache-Überlastung in langen Swarm-Gesprächen (>400 Subagents) behoben (PR #411)
- **accounts** Vermischte Anmeldedaten-Slots nach verzögertem Wechsel werden automatisch isoliert, E-Mail/JWT-Konflikte abgelehnt und die Aktion klar als **Aktuelles Konto verwenden** bezeichnet (#405)
- **progress** Veraltete `running`-Zustände nach einem Neustart bereinigt und abgeschlossene blockierende `notify_user`-Schritte auf der Festplatte als abgeschlossen markiert (#389)
- **i18n** `custom-i18n.json` überschreibt nun auch eingebaute chinesische Einträge; Git-Begriffe (`Local Checkout`, `Worktree`, `Diff`) wurden verfeinert (#409)
- **overview** `useState`-Hooks in `ProjectUsage` vor das frühe Return verschoben, um React-Hooks-Reihenfolgefehler zu verhindern (PR #419)

### v2.19.19

**Fehlerbehebungen**
- **proxy** Problem behoben, bei dem der eigenständige Proxy ohne TUN unter Windows nach dem Update auf Antigravity v2.38 ausfiel (#399)
- **ssh** Anhaltend hohen SSH-Datenverkehr beim Streaming großer Chats sowie unvollständige Zeitfenster für Remote-Kontingente behoben (#398, PR #407)

### v2.19.18

**Lokalisierung & Menüunterscheidung**
- Native Verzweigen-Untermenüeinträge aus Antigravity v2.38 (`Fork in Current Folder`, `Fork in New Git Worktree` sowie Tooltips) in allen 13 Oberflächensprachen lokalisiert.
- Eigene Verzweigen-Aktionen von Powertools im Kontextmenü der Seitenleiste und in der Antwort-Fußzeile als **Unterhaltung verzweigen (Powertools)** und **In neuen Chat verzweigen (Powertools)** gekennzeichnet, um sie von nativen Einträgen zu unterscheiden, und die Einstellungsbeschreibung um Hinweise zur Subagenten-Kompatibilität und automatischen Titelnummerierung ergänzt.

**Dokumentation & In-App-Hinweise**
- Lokalisierte Update-Hinweise auf Thailändisch (`docs/README_TH.md`) unter **Einstellungen -> Über** ergänzt, echte Client-Screenshots in allen 13 Sprachversionen aktualisiert sowie Hinweise zu Stabil vs. Beta und einen Link zum Leitfaden für Begleit-Plugins hinzugefügt.

### v2.19.17

**Zuverlässigkeit & Korrekturen**
- Startverfahren des Hintergrund-Workers im Windows-In-App-Updater geändert, um Antiviren-Fehlalarme zu reduzieren (#382, #396).
- Fehler bei der Windows-Deinstallation behoben, wenn ein Terminal oder Prozess den Plugin-Ordner sperrt: Der Deinstaller wechselt zuerst aus dem Ordner heraus, entfernt Registrierungen vor dem Löschen von Dateien und listet verbleibende gesperrte Reste klar auf.
- Behoben, dass **Öffnen mit >** unter Windows beim Starten von VS Code oder anderen Electron-Editoren still fehlschlug (#394).
- Periodisches Polling in der automatischen Titelübersetzung der Seitenleiste durch Datei- und Sitzungsereignisse ersetzt, um hohe CPU-Last im Leerlauf zu beheben (#388); blockweise Übertragungen und das Überspringen unveränderter Daten ergänzt, damit das Nutzungs-Dashboard bei sehr großen Verläufen reaktionsfähig bleibt (#387, PR #386).
- Hover-Tooltips an der nativen Gesprächsgliederungsleiste wiederhergestellt, wenn schmale Layouts oder eine geöffnete Übersicht die integrierten Hover-Karten ausblenden (#390).

**Funktionen & Verbesserungen**
- Kompakte Reset-Countdowns unter jedem Balken im Schnell-Kontowechsler der Seitenleiste ergänzt und Offline-Zeitstempel an der E-Mail-Zeile ausgerichtet (#393); Schalter **Claude-/GPT-Kontingent ausblenden** samt Schnell-Symbolschaltfläche hinzugefügt, damit Multi-Konto-Ansichten Gemini-5-Stunden- und Wochenkontingent nebeneinander anzeigen.

<details>
<summary>Frühere stabile Versionen (v2.19.0 - v2.19.16)</summary>

- **v2.19.16**: Fortschrittsberichte, parallele Suche und Kontextlimits bei Neuinstallationen standardmäßig deaktiviert; Markdown-Export (#282, PR #363) und Dateipfad kopieren (#361) ergänzt sowie 13-Sprachen-Abdeckung für v2.37/v2.38 und Symlink-Upgrades behoben (#336, PR #343, #367, #373).
- **v2.19.15**: An die geänderte Seitenleistenstruktur von Antigravity v2.38.0 angepasst (#338, #341, #360), Sidecar-Wiederherstellungsschaltfläche ergänzt (#351), Windows-Kontoanlage (#369), gekürzte Tool-Protokolle (#325), Überlappung der Absichtsvorhersage (#366) und direkte Bearbeitung während Aktivität (#326) behoben; Startseitenbegrüßung in 13 Sprachen lokalisiert (PR #333) sowie Theme- und GitLens-Kompatibilität korrigiert (PR #328, #330, #339).
- **v2.19.12 - v2.19.14**: Prozessisolation beim Windows-Hot-Update mit automatischem Rollback verbessert (#319); Windows-Anmeldedatenprüfungen vom Hauptthread verlagert (#318) und Leerlauf-SSH-Sync-Verkehr reduziert (#324); Prüfung des aktiven Kontos gehärtet, macOS-Wechsel verzögert und Abweichungswarnungen ergänzt (PR #296, #300); schreibgeschützte Stream-Stillstandserkennung und 90-Sekunden-Stillehinweise ergänzt (#297); Abschneiden von Popovers unter Linux X11 behoben (PR #236); optionale Codex-Kontingent-Badges in der Übersicht (#316) und native Kontextmenüs in der Seitenleisten-Überwachungsgruppe ergänzt (PR #302).
- **v2.19.9 - v2.19.11**: Native Gesprächsgliederung in schmalen Fenstern erhalten (#280); Codex-Geschwindigkeitsstufen für externe Subagenten ergänzt (PR #295); Kontext- und Geschwindigkeits-Popovers am Eingabefeld erweitert (#264) sowie Kreuzfilterung und Drilldown-Links in der Übersicht ergänzt (#275); Proxy-Routing und Prüfungen von Update-Paketen verbessert (#283, #291).
- **v2.19.6 - v2.19.8**: Umwandlung großer Zwischenablage-Texte (1-32 MiB) beim Einfügen ergänzt (PR #265); Kontingentgruppen-Auswahl für automatischen Wechsel ergänzt (#250); Spalte Ø TTFT in der Übersicht (PR #234) und optionalen Schalter für gemeinsamen Kontingentpool (#237) ergänzt; Leistung bei großen Verläufen und Hintergrund-`/btw`-Verfolgung verbessert.
- **v2.19.3 - v2.19.5**: Thailändisch als 13. Oberflächensprache ergänzt und Live-Wechselkursanzeige auf 16 globale Währungen erweitert (PR #232); Hintergrund-Kontingentabfrage gedrosselt (#231); Installation unter PowerShell ConstrainedLanguage und Windows-Update-Verifizierung korrigiert (#210, PR #213); asynchrone Subagenten-Starts und Erfassung unbepreister Modelle verbessert (#182, #183).
- **v2.19.0 - v2.19.2**: Stabil/Beta-Kanalwechsel, Editor für benutzerdefiniertes CSS (#184), automatische Titelübersetzung (PR #175), Nutzungsverteilung nach Projekt, Linux-SSH-Multi-Konto-Unterstützung (#170), Seitenleisten-Überwachungsgruppe und Windows-Direktstart-Verknüpfungen (#168) ergänzt.

</details>

<details>
<summary>Historische Versionen (v2.10.0 - v2.18.0)</summary>

- **v2.18.0**: Externe Subagenten (Powertools) eingeführt, die lokale Repository-Aufgaben per MCP an lokales OpenAI Codex oder eigene Anbieter mit angedocktem Panel und vollständigem Arbeitsbereich delegieren.
- **v2.17.0 - v2.17.3**: Denkprozess-Übersetzung, Eingabe-Absichtsvorhersage, benutzerdefinierte Anbieter für 4 Protokolle, geräteübergreifende Nutzungssynchronisierung, automatische lokale Proxy-Erkennung, `.txt`-Anhänge bei langem Einfügen, Doppelring-Kontingentanzeige, 3D-Fortschrittskugel und Komprimierungszählung ergänzt.
- **v2.15.0 - v2.16.14**: Einstellungen in durchsuchbare Tabs neu gegliedert; `agy`-CLI-Nutzung zusammengeführt; Rahmenstrahlen für Eingabefeld und Seitenleiste, Titelleisten-Schnellübersicht, Volltextsuche in der nativen Auswahl, dynamisches **Öffnen mit >** und 9 weitere Oberflächensprachen ergänzt.
- **v2.10.0 - v2.14.3**: Kompatibilität mit Antigravity 2.32 - 2.35, Multi-Konto-Wechsel, Proxy ohne TUN, Remote-SSH-Statistiken, WSL2-Unterstützung, verifizierte In-App-Updates, Sitzungsverzweigung und direkte Nachrichtenbearbeitung ergänzt.

</details>

---

## Lizenz & Links

- **Lizenz**: [MIT-Lizenz](../LICENSE)
- **Probleme**: [GitHub Issues](https://github.com/WhiteBr1ck/agy-powertools/issues) (bitte Betriebssystem, Antigravity-Version und Plugin-Version angeben)
- **Community**: [LINUX DO](https://linux.do/)
