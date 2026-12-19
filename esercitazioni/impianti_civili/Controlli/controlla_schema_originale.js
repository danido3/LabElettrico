// ==QETScript==
// @name Controlla lo schema
// @tooltip Controlla lo schema prima della consegna: simboli scollegati o collegati a metà, contatti senza bobina, bobine senza contatti, sigle mancanti o doppie, fili senza numero.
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

    for (var f = 0; f < nF; f++) {
        if (FOGLIO_MATERIALI.test(titoli[f])) continue;
        var ids = qet.elementUuids(f);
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
            else if (terms.length && used > 0 && used < terms.length && !PARTIAL_OK.test(name) && lt !== 'terminal')
                warn.push('Collegato a metà (' + used + ' morsetti su ' + terms.length + '): ' + who);

            // riferimento incrociato bobina-contatti
            var linked = qet.linkedElements(f, id) || [];
            if (lt === 'slave' && linked.length === 0)
                err.push('Contatto senza riferimento alla sua bobina: ' + who + '  (Proprietà della selezione > Riferimento incrociato)');
            if (lt === 'master' && linked.length === 0 && /bobina/i.test(name))
                warn.push('Bobina senza contatti collegati: ' + who);

            // sigle
            if (lt === 'master' || lt === 'simple') {
                if (!lab && !NO_LABEL_OK.test(name)) err.push('Manca la sigla: «' + name + '», ' + where(f));
                if (lab) (labels[lab] = labels[lab] || []).push({ lt: lt, w: where(f), n: name });
            }
        }
        // fili
        var cs = qet.conductorUuids(f);
        for (var c = 0; c < cs.length; c++) {
            wiresTot++;
            if (!(qet.conductorPropertyByUuid(f, cs[c], 'num') || '').trim()) wiresNoNum++;
        }
    }
    if (!componenti) err.push('Lo schema è vuoto: non ci sono componenti da controllare.');
    // sigle doppie: due bobine/protezioni con la stessa sigla sono un errore, gli altri casi da verificare
    Object.keys(labels).forEach(function (l) {
        var L = labels[l]; if (L.length < 2) return;
        if (L.every(function (x) { return /^morsett/i.test(x.n); })) return;   // morsetti a leva: stessa sigla voluta
        var masters = L.filter(function (x) { return x.lt === 'master'; });
        if (masters.length > 1) err.push('Sigla ' + l + ' usata per ' + masters.length + ' bobine/protezioni diverse (' + masters.map(function (x) { return x.w; }).join(', ') + ')');
        else warn.push('Sigla ' + l + ' su ' + L.length + ' simboli: controlla che siano lo stesso componente (' + L.map(function (x) { return x.n; }).join(', ') + ')');
    });
    if (wiresNoNum) warn.push(wiresNoNum + ' fili su ' + wiresTot + ' senza numero');
    // ---- fine controllo ----

    var msg;
    if (!err.length && !warn.length) msg = 'Nessuna anomalia trovata dai controlli automatici.\nControlla comunque che il circuito funzioni come richiesto.';
    else {
        msg = (err.length ? 'ERRORI (' + err.length + '):\n- ' + err.slice(0, 15).join('\n- ') + (err.length > 15 ? '\n- ... e altri ' + (err.length - 15) + ': correggi questi e rilancia il controllo' : '') + '\n\n' : 'Nessun errore.\n\n') +
              (warn.length ? 'DA CONTROLLARE (' + warn.length + '):\n- ' + warn.slice(0, 15).join('\n- ') + (warn.length > 15 ? '\n- ... e altri ' + (warn.length - 15) : '') : '');
    }
    qet.showMessage('Controllo dello schema\n\n' + msg);
})();
