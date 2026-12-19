// ==QETScript==
// @name Controlla lo schema
// @tooltip Controllo strutturale: collegamenti, riferimenti, sigle e numeri dei fili. Riconosce i quattro schemi civili e la relazione tecnica.
// @context canvas
// ==/QETScript==
// LabElettrico_IT - autoverifica per gli studenti. Non modifica nulla.

(function () {
    var nF = qet.folioCount();
    // ---- controllo (uguale in «Controlla lo schema» e «Consegna elaborato») ----
    var err = [], warn = [];
    var SKIP_LT = { next_report: 1, previous_report: 1, junction: 1, unknown: 1, thumbnail: 1 };
    // simboli senza sigla: alimentazioni, rinvii, viste di montaggio e fronte quadro
    var NO_LABEL_OK = /sorgente|alimentazione|rete|terra|massa|freccia|rinvio|nodo|cartiglio|testo|cassetta|scatola|centralino|fronte|ingresso digitale|uscita digitale|^morsett|canalina|guida din/i;
    // simboli che possono restare senza fili (viste di montaggio e fronte quadro)
    var NO_FILI_OK = /^morsett|fronte|cassetta|scatola|centralino|canalina|guida din|cartiglio/i;
    // simboli che si usano spesso solo in parte (moduli con molti ingressi/uscite)
    var PARTIAL_OK = /modulo logico|modulo di espansione|plc|cpu|^morsett|sorgente|alimentazione|rete|cassetta|scatola|trasformatore|shelly|inverter|contatore|relè a zoccolo|pulsantiera|trainer|nastro|robot/i;
    var labels = Object.create(null);   // sigla -> simboli (solo master e simboli semplici)
    var wiresNoNum = 0, wiresTot = 0, componenti = 0;
    var titoli = [];
    for (var f0 = 0; f0 < nF; f0++) titoli.push(qet.folioTitle(f0) || '');
    function where(f) { return 'foglio ' + (f + 1) + (titoli[f] ? ' (' + titoli[f] + ')' : ''); }
    var FOGLIO_MATERIALI = /^Elenco materiali( \(\d+\))?$/;

    // Riconosce il formato didattico soltanto quando ciascuna delle cinque viste
    // è presente una sola volta; negli altri progetti mantiene il controllo tradizionale.
    var VISTE = ['Schema funzionale', 'Schema di montaggio', 'Schema topografico unifilare',
                 'Schema di montaggio su pannello', 'Relazione tecnica'];
    var conta = Object.create(null);
    titoli.forEach(function (t) { conta[t] = (conta[t] || 0) + 1; });
    var civile = VISTE.every(function (t) { return conta[t] === 1; }) &&
                 titoli.every(function (t) { return VISTE.indexOf(t) >= 0 || FOGLIO_MATERIALI.test(t); });
    for (var f = 0; f < nF; f++) {
        if (FOGLIO_MATERIALI.test(titoli[f]) || titoli[f] === 'Relazione tecnica') continue;
        var ids = qet.elementUuids(f);
        var morsettiAttivi = 0;
        for (var i = 0; i < ids.length; i++) {
            var id = ids[i];
            var lt = qet.elementLinkType(f, id);
            if (SKIP_LT[lt]) continue;
            var name = qet.elementName(f, id) || 'simbolo';
            var lab = (qet.elementLabel(f, id) || '').trim();
            var who = (lab ? lab + ' ' : '') + '«' + name + '», ' + where(f);
            if (!NO_FILI_OK.test(name)) componenti++;

            // morsetti collegati
            var terms = qet.elementTerminals(f, id), used = 0;
            for (var t = 0; t < terms.length; t++) {
                var m = /\((\d+) conductor/.exec(terms[t]);
                if (m && parseInt(m[1], 10) > 0) used++;
            }
            if (terms.length && used === 0 && !NO_FILI_OK.test(name) && lt !== 'terminal') warn.push('Non collegato: ' + who);
            else if (terms.length && used > 0 && used < terms.length && !PARTIAL_OK.test(name) && !(civile && /regolatore(?: di carica| – vista morsetti)/i.test(name)) && lt !== 'terminal')
                warn.push('Collegato a metà (' + used + ' morsetti su ' + terms.length + '): ' + who);

            if (terms.length && !NO_FILI_OK.test(name) && lt !== 'terminal') morsettiAttivi++;

            // riferimento incrociato bobina-contatti
            var linked = qet.linkedElements(f, id) || [];
            if (lt === 'slave' && linked.length === 0)
                err.push('Contatto senza riferimento alla sua bobina: ' + who + '  (Proprietà della selezione > Riferimento incrociato)');
            if (lt === 'master' && linked.length === 0 && /bobina/i.test(name))
                warn.push('Bobina senza contatti collegati: ' + who);

            // sigle
            if (lt === 'master' || lt === 'simple') {
                if (!lab && !NO_LABEL_OK.test(name)) err.push('Manca la sigla: «' + name + '», ' + where(f));
                if (lab) (labels[lab] = labels[lab] || []).push({ lt: lt, w: where(f), n: name, f: f });
            }
        }
        // fili
        var cs = qet.conductorUuids(f);
        if (civile && morsettiAttivi && !cs.length) err.push('Mancano tutti i collegamenti nel ' + where(f) + '.');
        for (var c = 0; c < cs.length; c++) {
            wiresTot++;
            if (!(qet.conductorPropertyByUuid(f, cs[c], 'num') || '').trim()) wiresNoNum++;
        }
    }
    if (!componenti) err.push('Lo schema è vuoto: non ci sono componenti da controllare.');
    // Famiglie riconoscibili senza attribuire proprietà elettriche al nome.
    function famiglia(n) {
        if (/lampada|punto luce|^spia\b/i.test(n)) return 'lampada';
        if (/sorgente|alimentazione/i.test(n)) return 'alimentazione';
        if (/interruttore (?:unipolare|1P)/i.test(n)) return 'interruttore 1P';
        if (/interruttore (?:bipolare|2P)/i.test(n)) return 'interruttore 2P';
        if (/deviatore/i.test(n)) return 'deviatore';
        if (/invertitore/i.test(n)) return 'invertitore';
        if (/selettore|commutatore unipolare/i.test(n)) return 'selettore';
        if (/pulsante/i.test(n)) return 'pulsante';
        if (/presa 2P/i.test(n)) return 'presa';
        if (/trasformatore/i.test(n)) return 'trasformatore';
        if (/passo-passo/i.test(n)) return 'passo-passo';
        if (/orologio|temporizzat/i.test(n)) return 'temporizzatore';
        if (/crepuscolare/i.test(n)) return 'crepuscolare';
        if (/ronzatore|suoneria|campanello/i.test(n)) return 'segnalazione acustica';
        if (/cassetta/i.test(n)) return 'cassetta';
        if (/regolatore/i.test(n)) return 'regolatore';
        if (/inverter/i.test(n)) return 'inverter';
        if (/fotovoltaic|modulo FV/i.test(n)) return 'fotovoltaico';
        if (/batteria/i.test(n)) return 'batteria';
        return '';
    }
    function orologioSeparato(items) {
        // Orologio e suo contatto, rappresentati separatamente nello schema funzionale.
        return items.length === 2 && items.some(function (x) { return /^Orologio programmatore$/i.test(x.n); }) &&
               items.some(function (x) { return /^Contatto NO comandato da orologio$/i.test(x.n); });
    }
    // sigle doppie: due bobine/protezioni con la stessa sigla sono un errore, gli altri casi da verificare
    Object.keys(labels).forEach(function (l) {
        var L = labels[l]; if (L.length < 2) return;
        if (L.every(function (x) { return /^morsett/i.test(x.n); })) return;   // morsetti a leva: stessa sigla voluta
        var masters = L.filter(function (x) { return x.lt === 'master'; });
        if (masters.length > 1) err.push('Sigla ' + l + ' usata per ' + masters.length + ' bobine/protezioni diverse (' + masters.map(function (x) { return x.w; }).join(', ') + ')');
        else if (civile) {
            var perFoglio = Object.create(null), tipi = Object.create(null);
            L.forEach(function (x) {
                (perFoglio[x.f] = perFoglio[x.f] || []).push(x);
                var t = famiglia(x.n);
                // Nel topografico un dispositivo può essere rappresentato nel suo involucro.
                if (t && titoli[x.f] !== 'Schema topografico unifilare') tipi[t] = true;
            });
            Object.keys(perFoglio).forEach(function (f) {
                var a = perFoglio[f];
                if (a.length > 1 && !(titoli[f] === 'Schema funzionale' && orologioSeparato(a)))
                    warn.push('Sigla ' + l + ' ripetuta nello stesso ' + a[0].w + ': controlla i componenti.');
            });
            if (Object.keys(tipi).length > 1)
                warn.push('Sigla ' + l + ' associata a tipi diversi nelle viste: ' + Object.keys(tipi).join(', ') + '.');
        } else warn.push('Sigla ' + l + ' su ' + L.length + ' simboli: controlla che siano lo stesso componente (' + L.map(function (x) { return x.n; }).join(', ') + ')');
    });
    if (wiresNoNum) warn.push(wiresNoNum + ' fili su ' + wiresTot + ' senza numero');
    // ---- fine controllo ----

    var msg;
    if (!err.length && !warn.length) msg = 'Nessuna anomalia trovata dai controlli automatici.\nControlla comunque che il circuito funzioni come richiesto.';
    else {
        msg = (err.length ? 'ERRORI (' + err.length + '):\n- ' + err.slice(0, 15).join('\n- ') + (err.length > 15 ? '\n- ... e altri ' + (err.length - 15) + ': correggi questi e rilancia il controllo' : '') + '\n\n' : 'Nessun errore.\n\n') +
              (warn.length ? 'DA CONTROLLARE (' + warn.length + '):\n- ' + warn.slice(0, 15).join('\n- ') + (warn.length > 15 ? '\n- ... e altri ' + (warn.length - 15) : '') : '');
    }
    if (civile) msg += '\n\nLe sigle possono ripetersi nelle quattro viste dello stesso componente. La relazione tecnica non viene controllata.';
    qet.showMessage('Controllo dello schema\n\n' + msg + '\nControllo strutturale: non certifica il funzionamento o la sicurezza.');
})();
