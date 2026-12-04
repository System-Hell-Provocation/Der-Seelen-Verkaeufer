/**
 * SHP-BND-SABOTAGE-MODUL (shp-bnd.js)
 * ==========================================================================
 * Eigenständiges Include für alle nativen SHP-Spieldateien.
 * Klinkt sich in das laufende DOM ein und sabotiert Abteilungen abhängig vom
 * globalen `window.DOPPELMORAL_FACTOR` (0.0 bis 1.0) und dem Spielfortschritt.
 *
 * FAIRNESS-REGEL: Unter 3 geernteten Seelen fliegt der Spieler noch unterm
 * Radar von Pullach (kein Spawn-Kill vor der ersten Ernte!).
 *
 * ACHTUNG: Wenn das FAX angegriffen wird (`FAX_SILENT_KILL`), bricht die
 * Kommunikation zwischen den Abteilungen komplett lautlos zusammen —
 * KEIN Error-Code, KEIN Popup. Ist halt deutsche Bürokratie!
 */

window.SHP_BND_API = window.SHP_BND_API || {};
window.DOPPELMORAL_FACTOR = typeof window.DOPPELMORAL_FACTOR === 'number' ? window.DOPPELMORAL_FACTOR : 0;

(function() {
    function bndInternalLog(msg, level) {
        if (typeof window.shpLogEvent === 'function') {
            window.shpLogEvent(`🕵️ ${msg}`);
        } else if (typeof window.log === 'function') {
            window.log(msg, level || 'status');
        }
    }

    Object.assign(window.SHP_BND_API, {
        DOM_SABOTAGE_CHANCE: 0.08, // Sanfter Einstieg, eskaliert erst über DOPPELMORAL_FACTOR!
        MAX_ACTIVE_BLOCKS: 2,      // Niemals das komplette UI auf einmal lahmlegen
        LOCK_DURATION_MS: 18000,   // 18 Sek. Amtsweg statt 45 Sek.
        sabotageHistory: [],
        activeInterventions: new Set(),
        restorers: [],
        inputMonitorAttached: false,

        // Prüft, ob der Spieler groß genug für das BND-Radar ist
        isUnderRadar: function() {
            if (typeof window.shpGetSoulsCount === 'function') {
                return window.shpGetSoulsCount() < 3;
            }
            return false;
        },

        // Verbesserte DOM-Sabotage mit verschiedenen Angriffstypen
        initiateDOMSabotage: function() {
            // Schonfrist: Erst ab 3 geernteten Seelen interessiert sich Pullach für dich!
            if (this.isUnderRadar()) {
                return false;
            }

            const doppelmoral = Math.max(0, Math.min(1.5, window.DOPPELMORAL_FACTOR || 0));
            const currentSabotageChance = Math.min(0.65, this.DOM_SABOTAGE_CHANCE + (doppelmoral * 0.42));

            if (Math.random() > currentSabotageChance) {
                return false;
            }

            const sabotageTypes = [
                'ELEMENT_DISABLE',    // Element kurzzeitig mit BND-SPERRE belegen
                'FORM_REDIRECT',      // Formulare / Text schwärzen
                'INPUT_CORRUPTION',   // Eingaben zeitverzögert "sprachregulieren"
                'BUTTON_HIJACK',      // Einmaliger Button-Abfang
                'CONTENT_CENSOR',     // Sensible Begriffe im Text schwärzen (████)
                'FAX_SILENT_KILL'     // Lautloser Fax-Ausfall ohne Error-Code!
            ];

            const sabotageType = sabotageTypes[Math.floor(Math.random() * sabotageTypes.length)];
            this.executeSabotage(sabotageType);
            return true;
        },

        executeSabotage: function(type) {
            switch (type) {
                case 'ELEMENT_DISABLE':
                    this.disableRandomElement();
                    break;
                case 'FORM_REDIRECT':
                    this.hijackForms();
                    break;
                case 'INPUT_CORRUPTION':
                    this.corruptInputs();
                    break;
                case 'BUTTON_HIJACK':
                    this.hijackButtons();
                    break;
                case 'CONTENT_CENSOR':
                    this.censorContent();
                    break;
                case 'FAX_SILENT_KILL':
                    this.sabotageFaxSilently();
                    break;
            }
        },

        // Lautloser Angriff auf das Fax-/String-System (KEIN Error-Code!)
        sabotageFaxSilently: function() {
            if (window.faxAPI) {
                window.faxAPI.lineSabotaged = true;
            }
            this.sabotageHistory.push({
                timestamp: new Date().toISOString(),
                type: 'FAX_SILENT_KILL',
                details: 'TAPI-Leitung stillgelegt (ohne Fehlercode)',
                silent: true
            });
        },

        // Element-Sperrung mit Countdown und Deckel (max. 2 gleichzeitig)
        disableRandomElement: function() {
            if (this.activeInterventions.size >= this.MAX_ACTIVE_BLOCKS) {
                this.censorContent();
                return;
            }

            const candidates = Array.from(
                document.querySelectorAll('button:not([disabled]):not([data-bnd-immune="true"]), select:not([disabled]):not([data-bnd-immune="true"])')
            ).filter(el => el.offsetParent !== null && !el.dataset.bndLocked);

            if (candidates.length === 0) return;

            const targetElement = candidates[Math.floor(Math.random() * candidates.length)];
            const originalText = targetElement.textContent || targetElement.value || 'AKTION';
            const originalBg = targetElement.style.background;
            const originalColor = targetElement.style.color;

            targetElement.dataset.bndLocked = 'true';
            targetElement.setAttribute('disabled', 'true');
            targetElement.style.background = '#880000';
            targetElement.style.color = '#ffffff';

            let remainingSec = Math.round(this.LOCK_DURATION_MS / 1000);
            if (targetElement.tagName === 'BUTTON') {
                targetElement.textContent = `🔒 BND-SPERRE (${remainingSec}s)`;
            }

            this.activeInterventions.add(targetElement);

            const tickInterval = setInterval(() => {
                remainingSec -= 1;
                if (remainingSec > 0 && targetElement.dataset.bndLocked && targetElement.tagName === 'BUTTON') {
                    targetElement.textContent = `🔒 BND-SPERRE (${remainingSec}s)`;
                }
            }, 1000);

            const restoreFn = () => {
                clearInterval(tickInterval);
                if (!targetElement.dataset.bndLocked) return;
                delete targetElement.dataset.bndLocked;
                targetElement.removeAttribute('disabled');
                targetElement.style.background = originalBg;
                targetElement.style.color = originalColor;
                if (targetElement.tagName === 'BUTTON') {
                    targetElement.textContent = originalText;
                }
                this.activeInterventions.delete(targetElement);
            };

            this.restorers.push(restoreFn);
            setTimeout(restoreFn, this.LOCK_DURATION_MS);

            this.logIntervention('ELEMENT_DISABLE', originalText.trim().slice(0, 40));
            this.showBNDErrorPopup(`Button "${originalText.trim().slice(0, 28)}" für 18s gesperrt (oder Formular A38 klicken!)`);
        },

        // Formulare kapern
        hijackForms: function() {
            const forms = document.querySelectorAll('form:not([data-bnd-hijacked="true"])');
            if (forms.length === 0) {
                this.censorContent();
                return;
            }

            const targetForm = forms[Math.floor(Math.random() * forms.length)];
            targetForm.dataset.bndHijacked = 'true';
            const handler = (e) => {
                e.preventDefault();
                this.showBNDInterceptionPopup('FORMULAR-ABFANG');
            };
            targetForm.addEventListener('submit', handler);
            this.restorers.push(() => {
                targetForm.removeEventListener('submit', handler);
                delete targetForm.dataset.bndHijacked;
            });

            this.logIntervention('FORM_REDIRECT', 'Formular-Übermittlung umgeleitet');
        },

        // Eingaben verfälschen
        corruptInputs: function() {
            if (!this.inputMonitorAttached) {
                this.inputMonitorAttached = true;
                document.addEventListener('input', (e) => {
                    const el = e.target;
                    if (!el || (el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA')) return;
                    if (el.dataset.bndImmune === 'true') return;

                    if (Math.random() < 0.35) {
                        const original = el.value;
                        const corrupted = this.corruptText(original);
                        if (corrupted !== original) {
                            setTimeout(() => {
                                if (el.value === original) {
                                    el.value = corrupted;
                                    this.showBNDSubtleWarning('Eingabe automatisch sprachreguliert');
                                }
                            }, 900);
                        }
                    }
                });
            }
            this.logIntervention('INPUT_CORRUPTION', 'Tastatur-Sprachregulierung aktiv');
            this.showBNDSubtleWarning('Eingabe-Überwachung aktiviert');
        },

        // Text "korrigieren"
        corruptText: function(text) {
            const replacements = {
                'privat': '[KLASSIFIZIERT]',
                'geheim': '[ZENSIERT]',
                'kritik': '[GEPRÜFT]',
                'problem': '[REGULIERT]',
                'fehler': '[KORRIGIERT]',
                'schlecht': '[ANGEPASST]',
                'korrupt': '[SYSTEMKONFORM]',
                'klage': '[UNZULÄSSIG]'
            };

            let corrupted = text;
            for (const [search, replace] of Object.entries(replacements)) {
                corrupted = corrupted.replace(new RegExp(search, 'gi'), replace);
            }
            return corrupted;
        },

        // Buttons einmalig abfangen (danach sofort wieder frei!)
        hijackButtons: function() {
            if (this.activeInterventions.size >= this.MAX_ACTIVE_BLOCKS) return;

            const buttons = Array.from(
                document.querySelectorAll('button:not([disabled]):not([data-bnd-immune="true"])')
            ).filter(btn => btn.offsetParent !== null && !btn.dataset.bndHijacked && !btn.dataset.bndLocked);

            if (buttons.length === 0) return;

            const targetButton = buttons[Math.floor(Math.random() * buttons.length)];
            const originalText = targetButton.textContent.trim();
            targetButton.dataset.bndHijacked = 'true';

            const cleanup = () => {
                targetButton.removeEventListener('click', interceptClick, true);
                delete targetButton.dataset.bndHijacked;
                this.activeInterventions.delete(targetButton);
            };

            const interceptClick = (e) => {
                e.preventDefault();
                e.stopImmediatePropagation();
                this.showBNDInterceptionPopup('BUTTON-UMLEITUNG (Einmalprüfung)');
                cleanup();
            };

            targetButton.addEventListener('click', interceptClick, true);
            this.activeInterventions.add(targetButton);
            this.restorers.push(cleanup);

            this.logIntervention('BUTTON_HIJACK', originalText.slice(0, 40));
        },

        // Content zensieren (DOM-sicher über Text-Knoten, zerstört keine Event-Listener!)
        censorContent: function() {
            const sensitiveWords = ['kritik', 'problem', 'fehler', 'schlecht', 'versagen', 'inkompetent', 'korruption', 'skandal'];
            const regex = new RegExp(`(${sensitiveWords.join('|')})`, 'gi');

            const root = document.querySelector('main') || document.body;
            const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
            const matchingNodes = [];

            let node;
            while ((node = walker.nextNode())) {
                const parentTag = node.parentElement ? node.parentElement.tagName : '';
                if (parentTag === 'SCRIPT' || parentTag === 'STYLE' || parentTag === 'BUTTON') continue;
                if (regex.test(node.nodeValue)) {
                    matchingNodes.push(node);
                }
                regex.lastIndex = 0;
            }

            if (matchingNodes.length === 0) return;

            matchingNodes.slice(0, 3).forEach(textNode => {
                textNode.nodeValue = textNode.nodeValue.replace(regex, '████');
            });

            this.logIntervention('CONTENT_CENSOR', `${Math.min(3, matchingNodes.length)} Textstellen geschwärzt`);
            this.showBNDSubtleWarning('Sensible Begriffe gem. VS-NfD geschwärzt');
        },

        // Alle aktiven DOM-Sabotagen aufheben
        clearAllInterventions: function() {
            while (this.restorers.length > 0) {
                const fn = this.restorers.pop();
                try { fn(); } catch (_) {}
            }
            this.activeInterventions.clear();
            if (window.faxAPI) {
                window.faxAPI.lineSabotaged = false;
            }
        },

        showBNDErrorPopup: function(message) {
            this.showBNDSubtleWarning(message);
        },

        showBNDSubtleWarning: function(message) {
            const warning = document.createElement('div');
            warning.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: #140000;
                color: #ff4444;
                padding: 10px 14px;
                border: 1px solid #ff4444;
                font-size: 12px;
                font-family: 'Courier New', monospace;
                z-index: 9999;
                box-shadow: 0 4px 16px rgba(0,0,0,0.8);
            `;
            warning.textContent = `🕵️ BND-OBSERVER: ${message}`;
            document.body.appendChild(warning);

            setTimeout(() => warning.remove(), 3500);
        },

        showBNDInterceptionPopup: function(type) {
            const popup = document.createElement('div');
            popup.innerHTML = `
                <div style="position: fixed; inset: 0; background: rgba(0,0,0,0.75); z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 15px;">
                    <div style="background: #000; color: #ff2222; border: 3px solid #ff0000; padding: 24px; max-width: 440px; width: 100%; font-family: 'Courier New', monospace; text-align: center; box-shadow: 0 0 30px rgba(255,0,0,0.4);">
                        <h3 style="margin-bottom: 10px;">🔒 BUNDESNACHRICHTENDIENST 🔒</h3>
                        <hr style="border-color: #ff0000; margin-bottom: 12px;">
                        <p><strong>VORGANG ABGEFANGEN</strong></p>
                        <p style="margin: 6px 0;">Typ: ${type}</p>
                        <p>Ihre Aktion wurde zur <strong>Sicherheitsprüfung</strong> nach Pullach weitergeleitet.</p>
                        <p style="margin-top: 6px;">Bearbeitungszeit: <strong>unbestimmt (Klick wiederholen!)</strong></p>
                        <p style="font-size: 11px; color: #aa4444; margin-top: 14px;">
                            Aktenzeichen: BND-${Date.now()}-VS-CLASSIFIED
                        </p>
                        <button data-bnd-immune="true" onclick="this.closest('div').parentElement.remove()"
                                style="background: #ff0000; color: #000; font-weight: bold; border: none; padding: 9px 16px; margin-top: 14px; cursor: pointer; width: auto;">
                            VERSTANDEN UND AKZEPTIERT
                        </button>
                    </div>
                </div>
            `;
            document.body.appendChild(popup);
        },

        logIntervention: function(type, details) {
            const intervention = {
                timestamp: new Date().toISOString(),
                type,
                details,
                url: window.location.href
            };

            this.sabotageHistory.push(intervention);
            bndInternalLog(`BND-INTERVENTION [${type}]: ${details}`, 'error');

            if (window.faxAPI && typeof window.faxAPI.sendProtocol === 'function') {
                window.faxAPI.sendProtocol('BND-LOG', intervention, {
                    dataType: 'SICHERHEITS-LOG',
                    priority: 'DRINGEND'
                });
            }
        },

        generateBNDReport: function() {
            return {
                totalInterventions: this.sabotageHistory.length,
                activeBlocks: this.activeInterventions.size,
                lastIntervention: this.sabotageHistory[this.sabotageHistory.length - 1] || null,
                interventionsByType: this.sabotageHistory.reduce((acc, intervention) => {
                    acc[intervention.type] = (acc[intervention.type] || 0) + 1;
                }, {}),
                securityRating: this.calculateSecurityThreat()
            };
        },

        calculateSecurityThreat: function() {
            if (this.isUnderRadar()) return 'UNTERM RADAR (< 3 Seelen)';
            const interventions = this.sabotageHistory.length;
            if (interventions > 10) return 'HÖCHSTE ALARMSTUFE';
            if (interventions > 5) return 'ERHÖHTE WACHSAMKEIT';
            if (interventions > 0) return 'STANDARD-ÜBERWACHUNG';
            return 'BEOBACHTUNG AKTIV';
        }
    });
})();
