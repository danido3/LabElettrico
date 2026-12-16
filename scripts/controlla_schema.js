// ==QETScript==
// @name Controlla lo schema
// @tooltip Controlla lo schema prima della consegna: simboli scollegati o collegati a metà, contatti senza bobina, bobine senza contatti, sigle mancanti o doppie, fili senza numero.
// @context canvas
// ==/QETScript==
// LabElettrico_IT - autoverifica per gli studenti. Non modifica nulla.

(function () {
    var nF = qet.folioCount();
    var err = [], warn = [];
    var SKIP_LT = { next_report: 1, previous_report: 1, junction: 1, unknown: 1, thumbnail: 1 };
    var NO_LABEL_OK = /sorgente|alimentazione|rete|terra|massa|freccia|rinvio|nodo|cartiglio|testo|cassetta|scatola|centralino|fronte|ingresso digitale|uscita digitale|morsett|canalina|guida din/i;
    var NO_FILI_OK = /morsett|fronte|cassetta|scatola|centralino|canalina|guida din|cartiglio/i;   // viste di montaggio e fronte quadro
    var PARTIAL_OK = /modulo logico|modulo di espansione|plc|morsett|sorgente|alimentazione|rete|cassetta|scatola|motore|dahlander|trasformatore|shelly|inverter|contatore/i;
    var labels = {};   // sigla -> elenco posizioni (solo master e simboli semplici)
    var wiresNoNum = 0, wiresTot = 0;

    function where(f) { var t = qet.folioTitle(f); return 'foglio ' + (f + 1) + (t ? ' (' + t + ')' : ''); }

    for (var f = 0; f < nF; f++) {
        var ids = qet.elementUuids(f);
        for (var i = 0; i < ids.length; i++) {
            var id = ids[i];
            var lt = qet.elementLinkType(f, id);
            if (SKIP_LT[lt]) continue;
            var name = qet.elementName(f, id) || 'simbolo';
            var lab = (qet.elementLabel(f, id) || '').trim();
            var who = (lab ? lab + ' ' : '') + '«' + name + '», ' + where(f);

            // morsetti collegati
            var terms = qet.elementTerminals(f, id), used = 0;
            for (var t = 0; t < terms.length; t++) {
                var m = /\((\d+) conductor/.exec(terms[t]);
                if (m && parseInt(m[1], 10) > 0) used++;
            }
            if (terms.length && used === 0 && !NO_FILI_OK.test(name)) warn.push('Non collegato: ' + who);
            else if (terms.length && used < terms.length && !PARTIAL_OK.test(name) && lt !== 'terminal')
                warn.push('Collegato a metà (' + used + ' morsetti su ' + terms.length + '): ' + who);

            // collegamenti bobina-contatti
            var linked = qet.linkedElements(f, id) || [];
            if (lt === 'slave' && linked.length === 0)
                err.push('Contatto non collegato alla sua bobina: ' + who + '  (Proprietà della selezione > Riferimento incrociato)');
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
            var num = (qet.conductorPropertyByUuid(f, cs[c], 'num') || '').trim();
            if (!num) wiresNoNum++;
        }
    }
    // sigle doppie: due bobine con la stessa sigla sono un errore, altri casi da verificare
    Object.keys(labels).forEach(function (l) {
        var L = labels[l]; if (L.length < 2 || /^X/.test(l)) return;
        var masters = L.filter(function (x) { return x.lt === 'master'; });
        if (masters.length > 1) err.push('Sigla ' + l + ' usata per ' + masters.length + ' bobine/protezioni diverse (' + masters.map(function (x) { return x.w; }).join(', ') + ')');
        else warn.push('Sigla ' + l + ' su ' + L.length + ' simboli: controlla che siano lo stesso componente (' + L.map(function (x) { return x.n; }).join(', ') + ')');
    });
    if (wiresNoNum) warn.push(wiresNoNum + ' fili su ' + wiresTot + ' senza numero');

    var msg;
    if (!err.length && !warn.length) msg = 'Nessun problema trovato. Schema pronto per la consegna.';
    else {
        msg = (err.length ? 'ERRORI (' + err.length + '):\n- ' + err.slice(0, 15).join('\n- ') + (err.length > 15 ? '\n- ...' : '') + '\n\n' : 'Nessun errore.\n\n') +
              (warn.length ? 'DA CONTROLLARE (' + warn.length + '):\n- ' + warn.slice(0, 15).join('\n- ') + (warn.length > 15 ? '\n- ...' : '') : '');
    }
    qet.showMessage('Controllo dello schema\n\n' + msg);
})();
