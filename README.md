#  Der Seelen Verkäufer – Dashboard App
### Erste JUgendamt (ASD) Micro Simulation: Die Bürokratie des Grauens.

**"Crafted by SHP | System Hölle & Provokation - Alle Seelen gehören uns"**

Eine düstere, browserbasierte **Management-Simulation** (Idle/Clicker) aus der Perspektive eines **Seelenhändlers** (überspitzt dargestellt als korrupte/r Jugendamtsmitarbeiter/in). Das Spiel simuliert den Aufbau eines **Korruptionsnetzwerks** innerhalb sozialer und juristischer Institutionen, um Familien zu infiltrieren, Seelen zu ernten und Macht zu gewinnen.

Das Ziel: Die **666 Seelen** erlangen, indem man Manipulation, Verderbnis und Hinterlist strategisch einsetzt, bis es weh tut.

---

## 💥 Die Haltung: Der Konter
Dieses Spiel ist ein **Tiefschlag mit Flammenwerfer** – eine satirische Überhöhung von Realitäten, die wehtun. Wir behaupten, die Systeme zu lieben, da wir sie nur für Bürokraten übersichtlicher machen wollen. Wer den **SHD-Admin** und seine Geschichte (LGBTQ-freundlicher, muslimischer Migrant mit Kruppstahl-Eiern) kennt, weiß, dass dies der **ultimative Konter** ist.

Wir liefern **deutsche Ingenieurskunst** in der Kodierung, um Sie zum Kotzen zu bringen, wenn Sie ein gutes Herz haben.

---

## Installation & Betrieb (Deutsche Ingenieurskunst)

Da dieses Produkt von **SHP** auf klarer Architektur beruht, ist der Start einfach und ohne Zicken möglich:

1.  **Repository klonen:**
    ```bash
    git clone [IHRE_REPO_URL]
    ```
2.  **Start:** Öffnen Sie die Hauptdatei **`new_logic - ready.html`** direkt in Ihrem Browser. Es wird kein Server benötigt.

---

## 🛠️ Technologie-Stack

Dieses Projekt ist eine klassische **Single-Page Application (SPA)**, die vollständig im Browser läuft und keine Backend-Abhängigkeiten hat.

* **HTML5:** Grundstruktur.
* **CSS3:** Styling (inkl. Critical CSS im `<style>`-Block für sofortiges Dark-Theme-Rendering).
* **Vanilla JavaScript (ES6+):** Die gesamte Spiel- und Geschäftslogik – **deutsche Quallität** in reinster Form.

---

## 📁 Projektstruktur

### Hauptdateien
-   **`new_logic - ready.html`** - Die zentrale, monolithische Anwendungsdatei, die das Dashboard-Layout, alle Styles und die gesamte JavaScript-Logik enthält.
-   **`asd.css`** - Externe Stylesheets (für nicht-kritische oder erweiterte Styles).
-   **`*.webp`** - Platzhalter/Assets für Pfad-Bilder (z.B. der `manipulator`).



📁 Architektur, Dokumentation und Doppelmoral

Die folgende Architektur-Übersicht und die Dokumentation entsprechen der deutschen Wertarbeit im besten Sinne: Sie sind technisch sauber, strukturell klar – und dienen primär dazu, die eigentlichen Handlungen zu verschleiern.

Denn die wahre Logik liegt nicht im Code, sondern in der Doppelmoral der Akteure: Integrität, Dunkelheit und das Arschloch-Sein sind die eigentlichen Treiber des Systems – ganz gleich, welcher neue Hype oder welches Stereotyp gerade opportun ist.

#### Architektur-Übersicht (Single-Page Application)
````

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
| | `updateCaseDeadlines()` | Reduziert Fallfristen; bei Verpassen droht **hohe Geldstrafe** und **Integritätsverlust** (der gewohnte Bürokraten-Horror). |

-----

## 🔒 Cheat-System (Konami-Code)

Als Easter Egg ist ein Konami-Code implementiert, der sofortige **maximale Verderbnis, Schatten** und **Credits** gewährt, im Austausch für den **kompletten Verlust der Integrität (0%)**.

```javascript
// Tastenfolge: ↑ ↑ ↓ ↓ ← → ← → B A
document.addEventListener('keydown', (e) => { /* ... Konami-Code Logik ... */ });
```

-----

## 📄 Lizenz & Copyright

Dieses Werk steht unter der **GNU General Public License v3.0 (GPLv3)**. Wir erzwingen damit das Prinzip der **freien Arbeit** – jeder, der den Code nutzt oder modifiziert, muss seine Änderungen ebenfalls offenlegen.

-----

Erstellt mit Liebe von **Volkan Kücükbudak** (SHD, Admin von JADE), getestet mit eingebauten Standard-Bugs bis zum Kotzen\! (Ich habe nie mehr geschafft als 23 Leben zu vernichten.)

```
```
