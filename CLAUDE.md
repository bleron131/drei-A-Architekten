# Kunden-Website

Dieses Projekt ist die Website für einen externen Kunden, nicht für BMWeb selbst.

## Bevor du etwas baust

Wenn noch kein Abschnitt „Kunde“ unten ausgefüllt ist, frag zuerst nach:
- Name des Kunden bzw. der Firma
- Was das Unternehmen macht und wer die Zielgruppe ist
- Welche Seiten die Website braucht (z. B. Start, Leistungen, Über uns, Kontakt)
- Vorhandenes Logo, Farben oder Schriften
- Sprache(n) der Website

Trag die Antworten dann unten unter „Kunde“ ein, damit spätere Chats sie kennen.

## Werkzeuge

- **UI/UX Pro Max** (Skill in `.claude/skills/ui-ux-pro-max`): für Design-Entscheidungen
  wie Farben, Schriften, Layout und Barrierefreiheit verwenden.
- **21st** (MCP-Server in `.mcp.json`): für fertige UI-Bausteine verwenden.
  Der API-Schlüssel wird von der Cloud-Umgebung **BMWeb** mitgeschickt,
  er gehört nie in dieses Repository.
- **find-skills** (Skill in `.claude/skills/find-skills`): **immer zuerst verwenden**, bevor
  du eine neue Aufgabe angehst (z. B. „wie mache ich X“, neue Funktion, neues Werkzeug,
  Deployment, Tests, SEO, Formulare). Prüfe damit, ob es einen passenden, gut bewerteten
  Skill gibt, und schlag ihn dem Nutzer vor, statt alles von Grund auf selbst zu bauen.

## Kunde

- **Name:** drei A Architekten GmbH, Seestrasse 1013, 8706 Meilen (CH), seit 1. Februar 2000
- **Tätigkeit / Zielgruppe:** Architekturbüro für Umbauten, Wohnhäuser, Gewerbe- und Industriebauten; Bauherrschaften am Zürichsee und in Zürich
- **Seiten:** Start (Hero, Intro, Projekte, Büro, Team, Kontakt), `projekte.html` (Archiv nach Obertiteln), 89 Projektseiten in `projekte/` mit Seitenleiste, `buero.html` (Unser Büro, Leistungen, Team), `informationen.html` (Bauvorhaben, Honorar, Baukosten, Altbauerhaltung, Minergie), Impressum, Datenschutz
- **Logo/Farben/Schriften:** Logo-Petrol #0084A8 (Marke), Graphit #191B1A, Kalkweiss #F8F8F4, Petrol #005D77, Sichtbeton #E6E9E5; Space Grotesk (Titel) + DM Sans (Text), lokal in `fonts/`
- **Sprache:** Deutsch (Schweiz, ss statt ß)
- **Status:** Demo-Entwurf von Bleron Mustafa (nicht offiziell, `noindex`). Seite liegt im Repo-Root; Doku in `Projekt.md`. Originalbilder nur 500 px breit, per Real-ESRGAN hochskaliert – für echte Schärfe Originale beim Büro anfragen.
