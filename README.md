# 🌑 Der Seelen Verkäufer – Dashboard App
# Erste JUgendamt (ASD) Micro sspiel: 

**"Crafted by SHP | System Hölle & Provokation - Alle Seelen gehören uns"**

Eine düstere, browserbasierte **Management-Simulation** (Idle/Clicker) aus der Perspektive eines **Seelenhändlers** (überspitzt dargestellt als korrupte/r Jugendamtsmitarbeiter/in). Das Spiel simuliert den Aufbau eines **Korruptionsnetzwerks** innerhalb sozialer und juristischer Institutionen, um Familien zu infiltrieren, Seelen zu ernten und Macht zu gewinnen.

Das Ziel ist es, die **666 Seelen** zu erlangen, indem man Manipulation, Verderbnis und Hinterlist strategisch einsetzt.

---

## 🛠️ Technologie-Stack

Dieses Projekt ist eine klassische **Single-Page Application (SPA)**, die vollständig im Browser läuft und keine Backend-Abhängigkeiten hat.

* **HTML5:** Grundstruktur.
* **CSS3:** Styling (inkl. Critical CSS im `<style>`-Block für sofortiges Dark-Theme-Rendering).
* **Vanilla JavaScript (ES6+):** Die gesamte Spiel- und Geschäftslogik.

---

## 📁 Projektstruktur

### Hauptdateien
- **`new_logic - ready.html`** - Die zentrale, monolithische Anwendungsdatei, die das Dashboard-Layout, alle Styles und die gesamte JavaScript-Logik enthält.
- **`asd.css`** - Externe Stylesheets (für nicht-kritische oder erweiterte Styles).
- **`*.webp`** - Platzhalter/Assets für Pfad-Bilder.

### Architektur-Übersicht (Single-Page Application)
```

new\_logic - ready.html
├── HTML-Dashboard-Struktur
├── Inline-CSS (Kritische Styles & Dark-Theme)
├── JavaScript-Game-Logik (globales `gameState`-Objekt)
└── Event-Handler (DOM-Interaktion & Intervalle)

````

---

## ⚙️ Spielmechanik: Das Korruptionsnetzwerk

Das Spiel dreht sich um den strategischen Ausbau von vier Korruptions-Systemen:

| System-Name | Schlüsselaktion | Primär-Attribute | Funktion & Nutzen |
| :--- | :--- | :--- | :--- |
| **Elternhaus** | `Familie infiltrieren` | Integrität, Schatten, Hinterlist | Generiert **Seelen (Kinder)** als Rohmaterial. |
| **Jugendamt** | `Mitarbeiter bestechen` | Schatten, Verderbnis | Erhöht den **Einfluss** und ermöglicht **Inobhutnahmen**. |
| **Amtsgericht** | `Richter beeinflussen` | Verderbnis, Hinterlist | Erhöht die **Erfolgschance** bei der **Gerichtsmanipulation** (Seelen-Sicherung). |
| **Heim** | `Heim übernehmen` | Verderbnis, Hinterlist | Bietet **passive Einnahmen** (`Credits`) und zufällige Evil-Events. |

### Das Balancesystem: "Gutes tun"
Um die Glaubwürdigkeit des "Seelen Verkäufers" aufrechtzuerhalten, kann man **Gute Taten** (`doGoodDeed()`) ausführen.
* **Effekt:** Reduziert **Schatten** und **Verderbnis**. Erhöht **Integrität**.
* **Zweck:** Integrität ist notwendig für Aktionen, die Vertrauen erfordern.

---

## 📊 Kernklassen & State Management

Die gesamte Logik basiert auf dem globalen `gameState`-Objekt, das den aktuellen Zustand des Spiels speichert.

### 1. **Game State Management** (`gameState`-Objekt)
```javascript
// Zentrale Datenhaltung für den Spielzustand
gameState = {
    souls: 12,                          // Aktueller Seelenstand
    attributes: {                       // Die vier Seele-Attribute (0-100)
        integrity: 45,                  // ...
        shadow: 20,                     // ...
        // ...
        credits: 1000000000             // Spielwährung
    },
    systems: {                          // Status des Korruptionsnetzwerks
        elternhaeuser: [],              // Liste infiltrierter Familien
        jugendamt: {},                  // Mitarbeiter-Zahl, Erfolge
        // ...
    },
    logs: { eventLog: [] },             // Protokoll der letzten 20 Aktionen
    playerPath: null,                   // Gewählter Spielpfad
}
````

### 2\. **Path System** (`paths`-Objekt)

Zu Beginn wählt der Spieler einen Pfad, der die Wachstumsraten (`pathModifiers`) der zwei zugehörigen Attribute dauerhaft verdoppelt (Faktor **2**), während die anderen halbiert werden (Faktor **0.5**).

| Pfad | Attribute | Strategische Ausrichtung |
| :--- | :--- | :--- |
| **Der falsche Prophet** | Integrität + Schatten | Tarnung und heimlicher Aufbau |
| **Der Zerstörer** | Schatten + Verderbnis | Offene Macht und totale Korruption |
| **Der Manipulator im Licht** | Integrität + Hinterlist | Taktik und tadelloser Ruf |
| **Der Intrigant** | Verderbnis + Hinterlist | Fäden ziehen und Lügen spinnen |

-----

## 🎮 Kern-Spiellogik (JavaScript-Funktionen)

| Kategorie | Funktion | Beschreibung |
| :--- | :--- | :--- |
| **Seelenhandel** | `inobhutnahme(kindId)` | Überführt eine Seele in den 'in\_custody'-Status (Mindestvoraussetzung: 5 korrupte Mitarbeiter). |
| | `verkaufeSeeleFuer(ressource)` | **Direktverkauf** einer Seele für sofortige Credits/Attribute. |
| | `manipulateCase(id)` | **Gerichtsentscheidung** herbeiführen (Akten fälschen). Höhere Gewinne, aber Gefahr der Aufdeckung (Richter nötig). |
| **Automatisierung** | `updatePassiveIncome()` | Generiert Credits aus kontrollierten Heimen. |
| | `runDarkEvents()` | Führt zufällige negative Ereignisse (z.B. automatische Inobhutnahmen) aus. |
| | `updateCaseDeadlines()` | Reduziert Fallfristen; bei Verpassen droht **hohe Geldstrafe** und **Integritätsverlust**. |

-----

## 🔒 Cheat-System (Konami-Code)

Als Easter Egg ist ein Konami-Code implementiert, der sofortige **maximale Verderbnis, Schatten** und **Credits** gewährt, im Austausch für den **kompletten Verlust der Integrität (0%)**.

```javascript
// Tastenfolge: ↑ ↑ ↓ ↓ ← → ← → B A
document.addEventListener('keydown', (e) => { /* ... Konami-Code Logik ... */ });
```

### Copyright

Volkan Kücükbudak

PS: FUCK off YOU JUGENDAMT! MEin Schmerz als Satire spiel und das ist nur der Anfang 

