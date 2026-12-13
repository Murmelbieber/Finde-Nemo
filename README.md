# 🐠 Fischingo – Fische der Makadi Bay

Eine Schnorchel-Checkliste fürs Handy: **124 Meeresbewohner** (Fische plus Delfine, Dugong, Schildkröten, Kraken, Nacktschnecken, Korallen und mehr). Alle 80 Arten von der Fischtafel am Cleopatra-Strand stehen in ihrer Kategorie oben und sind mit „Auf der Tafel“ markiert, die man an der Makadi Bay (Rotes Meer, Ägypten) beim Schnorcheln sehen kann – mit Fotos, Steckbrief und Warnhinweisen. Tippe auf **„Gesehen“**, wenn du einen Fisch entdeckt hast, und sieh, wie dein Fortschritt wächst.

### 👉 App öffnen: **https://murmelbieber.github.io/Fischbingo/**

<img src="qr-teilen.png" alt="QR-Code zur App Fischingo" width="320">

Einfach den QR-Code mit der Handykamera scannen.

## 📲 Als App auf dem Handy installieren

Die App muss nicht aus einem App Store geladen werden. Sie wird direkt aus dem Browser auf den Startbildschirm gelegt und verhält sich dann wie eine normale App (eigenes Symbol, Vollbild, funktioniert offline).

### iPhone / iPad (Safari)
1. Link oben in **Safari** öffnen (nicht in Chrome oder der Instagram/WhatsApp-Vorschau).
2. Unten auf **Teilen** tippen (Quadrat mit Pfeil nach oben).
3. **„Zum Home-Bildschirm“** wählen und auf **Hinzufügen** tippen.

### Android (Chrome)
1. Link oben in **Chrome** öffnen.
2. Auf **„App installieren“** in der App tippen, oder im Menü **⋮** auf **„Zum Startbildschirm hinzufügen“** bzw. **„App installieren“**.

### Offline am Strand
Beim ersten Öffnen mit Internet lädt die App **alle Fotos** (ca. 8 MB) auf das Handy. Wenn oben „✓ Offline bereit“ steht, funktioniert sie auch ohne Netz am Riff. Am besten also schon im Hotel-WLAN einmal öffnen.

### Wo werden meine Häkchen gespeichert?
Nur auf deinem Gerät (im Browser-Speicher). Es gibt kein Konto und keine Datenübertragung. Jeder, der die App öffnet, hat seine eigene Liste. Wichtig: Auf dem iPhone sind Safari und die installierte App getrennt – hake am besten nur in der installierten App ab.

## ✨ Funktionen
- Fotos aller Arten, bei Fischen mit verschiedenen Farbkleidern (Männchen, Weibchen, Jungtier) mehrere Bilder zum Wischen
- Suche und Filter nach Familie sowie „Offen“ / „Gesehen“
- Steckbrief mit Größe, Lebensraum, Nahrung, Verhalten und Warnhinweisen (giftig, beißt …)
- Datum, an dem du einen Fisch zuerst gesehen hast
- 📤 Teilen-Knopf oben neben den Flaggen: zeigt einen QR-Code mit dem App-Link zum Weitergeben
- 🇩🇪 🇬🇧 🇪🇬 🇷🇺 Vier Sprachen: Deutsch, Englisch, Arabisch und Russisch, umschaltbar über die Flaggen ganz oben (Deutsch ist voreingestellt, die Wahl wird gemerkt)
- Hell- und Dunkelmodus, funktioniert komplett offline

## 🛠 Technik
Reine statische Web-App (HTML, CSS, JavaScript) ohne Build-Schritt, als **Progressive Web App (PWA)**:

| Datei | Zweck |
|---|---|
| `index.html`, `style.css`, `app.js` | Die App |
| `data.js` | Alle Fische mit Texten und Fotonachweisen – hier neue Arten ergänzen |
| `i18n/` | Übersetzungen: `ui.js` (Oberfläche, Kategorien) und je eine Datei pro Sprache mit den Steckbriefen (`en.js`, `ar.js`, `ru.js`) |
| `img/` | Fotos (500 px breit) |
| `sw.js` | Service Worker: speichert App und Fotos für die Offline-Nutzung |
| `manifest.webmanifest`, `icons/` | Name, Symbol und Farben der installierten App |
| `.github/workflows/pages.yml` | Veröffentlicht bei jedem Push auf `main` automatisch auf GitHub Pages |
| `.github/workflows/release.yml` | Erstellt bei einem Tag `v…` ein Release mit ZIP zum Selbst-Hosten |

**Lokal testen:** `python3 -m http.server` im Ordner starten und http://localhost:8000 öffnen (direkt als Datei geöffnet funktioniert der Offline-Modus nicht).

**Einmalig einrichten:** Unter *Settings → Pages → Build and deployment → Source* „**GitHub Actions**“ auswählen.

## 📷 Bildnachweis
Alle Fotos stammen von [Wikimedia Commons](https://commons.wikimedia.org/) und stehen unter freien Lizenzen (CC BY, CC BY-SA oder gemeinfrei). Fotograf, Lizenz und Link zur Originaldatei stehen in der App unter jedem Bild und in `data.js`. Nicht alle Fotos wurden im Roten Meer aufgenommen. Schriften: siehe [fonts/LIZENZ.md](fonts/LIZENZ.md).

## 🐟 Bitte beim Schnorcheln
Fische nie anfassen oder füttern, nicht auf Korallen stehen und Abstand zu Drückerfischen in der Brutzeit halten. Riffschonende Sonnencreme benutzen.
