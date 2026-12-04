/**
 * SHP-STRING-PROTOKOLL & FAX-CONNECTOR (DUMMY-ADAPTER)
 * ==========================================================================
 * Platzhalter-Schnittstelle für die spätere Anbindung an SHP-FAX-2000,
 * Z2000 (Antrags-Triage) und SHD-PKA-004 (STASI-Modul).
 *
 * WICHTIG (Deutsche Bürokratie-Logik):
 * Wenn `lineSabotaged === true` (z.B. durch BND-Angriff), bricht die
 * Datenübertragung komplett lautlos zusammen — KEIN Error-Code, KEINE Warnung!
 */

window.SHP_STRING_API = {
    mode: 'DUMMY',
    version: '1.0.8-DUMMY',
    lineSabotaged: false, // Stiller Ausfall bei BND-Sabotage am Fax!
    inbox: [],
    outbox: [],

    // Externe Modul-Kennzahlen für die Seelenverkäufer-Gesamtbewertung (Dummy-Werte)
    externalMetrics: {
        z2000CasesImported: 0,
        z2000AvgDAS: 0,         // Demografie-/Diskriminierungs-Score (0-100)
        pkaAuditsImported: 0,
        pkaAvgAF: 0             // Abweichungsfaktor aus PKA-004 (0-100)
    },

    // Baut einen SHP-Protokoll-String (Dummy-Format kompatibel für FAX-2000)
    encodeDummyString: function(source, target, type, kvObj) {
        const pairs = Object.entries(kvObj || {})
            .map(([k, v]) => `${k}=${String(v).replace(/[|;]/g, '_')}`)
            .join(';');
        const chk = Math.abs(
            (source + target + type + pairs).split('').reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0)
        ).toString(16).slice(0, 4).toUpperCase();
        return `SHP1://${source}->${target}|TYP:${type}|${pairs}#${chk}`;
    },

    // Parst einen eingehenden SHP-Protokoll-String
    decodeDummyString: function(raw) {
        if (!raw || typeof raw !== 'string' || !raw.startsWith('SHP1://')) {
            return null;
        }
        try {
            const withoutPrefix = raw.slice(7).split('#')[0];
            const parts = withoutPrefix.split('|');
            const [source, target] = (parts[0] || '').split('->');
            const typePart = (parts[1] || '').replace('TYP:', '');
            const data = {};
            (parts[2] || '').split(';').forEach(pair => {
                const idx = pair.indexOf('=');
                if (idx > 0) {
                    data[pair.slice(0, idx).trim()] = pair.slice(idx + 1).trim();
                }
            });
            return { source, target, type: typePart, data, raw };
        } catch (_) {
            return null;
        }
    },

    // Sendet ein Protokoll-Paket (wird u.a. von SHP_BND_API genutzt)
    sendProtocol: function(type, payload, options = {}) {
        // STILLER KOLLAPS: Wenn FAX sabotiert ist, passiert NICHTS und es kommt KEIN Fehler!
        if (this.lineSabotaged) {
            return { accepted: true }; // Lügt wie ein echtes Behörden-Backend: "200 OK" ins Nichts
        }

        const packet = {
            id: 'DUMMY-FAX-' + Date.now(),
            timestamp: new Date().toISOString(),
            type: type,
            options: options,
            rawString: this.encodeDummyString('SEELEN', options.target || 'FAX-2000', type, {
                PRIO: options.priority || 'NORMAL',
                INFO: typeof payload === 'object' ? (payload.type || payload.info || 'DATENSATZ') : payload
            })
        };

        this.outbox.unshift(packet);
        if (this.outbox.length > 25) this.outbox.pop();
        return { accepted: true, id: packet.id, rawString: packet.rawString };
    },

    // Empfängt einen String (manuell oder als Dummy-Simulation aus Z2000 / PKA-004)
    receiveString: function(rawString) {
        // STILLER KOLLAPS: Sabotiertes Fax schluckt eingehende Akten kommentarlos!
        if (this.lineSabotaged) {
            return null;
        }

        const parsed = this.decodeDummyString(rawString);
        if (!parsed) return null;

        this.inbox.unshift({
            receivedAt: new Date().toLocaleTimeString('de-DE'),
            ...parsed
        });
        if (this.inbox.length > 25) this.inbox.pop();

        // Wenn Z2000-Abgabe oder PKA-004-Audit reinkommt -> Metriken aktualisieren
        if (parsed.source === 'Z2000') {
            const das = Math.min(100, Math.max(0, parseInt(parsed.data.DAS || '80', 10) || 80));
            const prevTotal = this.externalMetrics.z2000AvgDAS * this.externalMetrics.z2000CasesImported;
            this.externalMetrics.z2000CasesImported++;
            this.externalMetrics.z2000AvgDAS = Math.round((prevTotal + das) / this.externalMetrics.z2000CasesImported);
        } else if (parsed.source === 'PKA-004') {
            const af = Math.min(100, Math.max(0, parseInt(parsed.data.AF || '55', 10) || 55));
            const prevTotal = this.externalMetrics.pkaAvgAF * this.externalMetrics.pkaAuditsImported;
            this.externalMetrics.pkaAuditsImported++;
            this.externalMetrics.pkaAvgAF = Math.round((prevTotal + af) / this.externalMetrics.pkaAuditsImported);
        }

        if (typeof window.onSHPStringPacket === 'function') {
            window.onSHPStringPacket(parsed);
        }
        return parsed;
    },

    // Erzeugt zu Testzwecken ein realistisches Dummy-Paket aus Level 1 (Z2000) oder Level 2 (PKA-004)
    generateSamplePacket: function(sourceModule) {
        if (sourceModule === 'Z2000') {
            const samples = [
                { FAM: 'Familie Al-Masri', AZ: '75C-9B2/Z2000', DAS: 87, KINDER: 'Tariq (8),Lina (11)', GRUND: 'Formular A38 fehlt dreifach' },
                { FAM: 'Familie Öztürk', AZ: '19A-4F8/Z2000', DAS: 92, KINDER: 'Elif (7),Emre (13)', GRUND: '§23 Demografie-Quote erreicht' },
                { FAM: 'Familie Weiß', AZ: '88L-2K1/Z2000', DAS: 65, KINDER: 'Maja (10)', GRUND: 'KZS-Abweichung / Nicht-Normativ' },
                { FAM: 'Familie Khan', AZ: '63P-7M9/Z2000', DAS: 95, KINDER: 'Samir (6),Nadia (9)', GRUND: 'Unbeglaubigte Geburtsurkunde' }
            ];
            const pick = samples[Math.floor(Math.random() * samples.length)];
            return this.encodeDummyString('Z2000', 'SEELEN', 'ABGABE_ASD', pick);
        } else {
            const samples = [
                { SUBJ: 'Elternhaus-Audit', AF: 68, LAV: 54, SHI: 42, EMPF: 'SOFORTIGE_GUTACHTENPFLICHT' },
                { SUBJ: 'Jugendgruppen-Scan', AF: 45, LAV: 20, SHI: 65, EMPF: 'VERSCHAERFTE_BEOBACHTUNG' },
                { SUBJ: 'Non-Konformes_Profil', AF: 82, LAV: 70, SHI: 30, EMPF: 'INOBHUTNAHME_EMPFOHLEN' }
            ];
            const pick = samples[Math.floor(Math.random() * samples.length)];
            return this.encodeDummyString('PKA-004', 'SEELEN', 'KONFORMITAETS_AUDIT', pick);
        }
    },

    resetLine: function() {
        this.lineSabotaged = false;
    }
};

// Alias für Kompatibilität mit SHP_BND_API (`if (window.faxAPI) window.faxAPI.sendProtocol(...)`)
window.faxAPI = window.SHP_STRING_API;
