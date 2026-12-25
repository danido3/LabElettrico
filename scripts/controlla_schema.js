// ==QETScript==
// @name Controlla lo schema
// @tooltip Controlla lo schema prima della consegna: simboli scollegati o collegati a metà, contatti senza bobina, bobine senza contatti, sigle mancanti o doppie, fili senza numero.
// @context canvas
// ==/QETScript==
// LabElettrico_IT - autoverifica per gli studenti. Non modifica nulla.

(function () {
    var nF = qet.folioCount();
    // ---- controllo (uguale in «Controlla lo schema» e «Consegna elaborato») ----
    var err = [], warn = [], info = [];
    var SKIP_LT = { next_report: 1, previous_report: 1, junction: 1, unknown: 1, thumbnail: 1 };
    // simboli senza sigla: alimentazioni, rinvii, viste di montaggio e fronte quadro
    var NO_LABEL_OK = /sorgente|alimentazione|rete|terra|massa|freccia|rinvio|nodo|cartiglio|testo|cassetta|scatola|centralino|fronte|ingresso digitale|uscita digitale|^morsett|canalina|guida din/i;
    // simboli che possono restare senza fili (viste di montaggio e fronte quadro)
    var NO_FILI_OK = /^morsett|fronte|cassetta|scatola|centralino|canalina|guida din|cartiglio/i;
    // simboli che si usano spesso solo in parte (moduli con molti ingressi/uscite)
    var PARTIAL_OK = /modulo logico|modulo di espansione|plc|cpu|^morsett|sorgente|alimentazione|rete|cassetta|scatola|trasformatore|shelly|inverter|contatore|relè a zoccolo|pulsantiera|trainer|nastro|robot/i;
    // rimandi del foglio «Morsettiere»: ripetono apposta la sigla del componente a cui va il filo
    var RIMANDO = /^dispositivo \(connessione|^etichetta morsettier/i;
    var labels = Object.create(null);   // sigla -> simboli (solo master e simboli semplici)
    var wiresNoNum = 0, wiresTot = 0, componenti = 0;
    var titoli = [];
    for (var f0 = 0; f0 < nF; f0++) titoli.push(qet.folioTitle(f0) || '');
    function where(f) { return 'foglio ' + (f + 1) + (titoli[f] ? ' (' + titoli[f] + ')' : ''); }
    // vista di un simbolo: dal titolo del foglio, ma i simboli «- fronte» e «(unifilare)» decidono da soli.
    // La stessa sigla in viste diverse (funzionale, montaggio, topografico) è normale.
    var NOME_VISTA = { funzionale: 'schema funzionale', montaggio: 'schema di montaggio', topografico: 'schema topografico', unifilare: 'schema unifilare' };
    function vista(f, name) {
        if (/- fronte$|^centralino/i.test(name)) return 'montaggio';
        var t = titoli[f];
        if (/topograf|planimetr|pianta/i.test(t)) return 'topografico';
        if (/montaggio|morsettier|cablaggio|layout|fronte|pannello|disposizione/i.test(t)) return 'montaggio';
        if (/unifilare/i.test(t) || /\(unifilare\)|^sorgente unifilare/i.test(name)) return 'unifilare';
        return 'funzionale';
    }
    // tipo di componente dal nome del simbolo, per capire se la stessa sigla indica la stessa cosa
    var SINONIMI = { sorgente: 'alimentazione', linea: 'alimentazione', arrivo: 'alimentazione', cicalino: 'ronzatore', suoneria: 'ronzatore',
                     campanello: 'ronzatore', campanella: 'ronzatore', scatola: 'cassetta', contatti: 'contatto', punto: 'lampada' };
    function tipo(name) {
        var w = name.toLowerCase().replace(/^bobina\s+/, '').split(/[\s(,-]+/)[0];
        return SINONIMI[w] || w;
    }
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
                if (lab && !RIMANDO.test(name)) (labels[lab] = labels[lab] || []).push({ lt: lt, w: where(f), n: name, v: vista(f, name), t: tipo(name) });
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
    // sigle ripetute: nella stessa vista sono doppioni, tra viste diverse è normale
    var ripetuteOk = [];
    Object.keys(labels).forEach(function (l) {
        var L = labels[l]; if (L.length < 2) return;
        if (L.every(function (x) { return /^morsett/i.test(x.n); })) return;   // morsetti a leva: stessa sigla voluta
        var perVista = {}, problema = false;
        L.forEach(function (x) { (perVista[x.v] = perVista[x.v] || []).push(x); });
        Object.keys(perVista).forEach(function (v) {
            var V = perVista[v]; if (V.length < 2) return;
            var masters = V.filter(function (x) { return x.lt === 'master'; });
            problema = true;
            if (masters.length > 1) err.push('Sigla ' + l + ' usata per ' + masters.length + ' bobine/protezioni diverse nello ' + NOME_VISTA[v] + ' (' + masters.map(function (x) { return x.w; }).join(', ') + ')');
            else warn.push('Sigla ' + l + ' su ' + V.length + ' simboli nello ' + NOME_VISTA[v] + ': controlla che siano lo stesso componente (' + V.map(function (x) { return x.n + ', ' + x.w; }).join('; ') + ')');
        });
        var viste = Object.keys(perVista);
        if (viste.length > 1) {
            var tipi = {}; L.forEach(function (x) { tipi[x.t] = 1; });
            if (Object.keys(tipi).length > 1) {
                problema = true;
                warn.push('Sigla ' + l + ' indica componenti diversi nei vari schemi: ' + L.map(function (x) { return '«' + x.n + '» nello ' + NOME_VISTA[x.v]; }).join(', ') + '. Controlla il simbolo o la sigla.');
            }
            if (!problema) ripetuteOk.push(l);
        }
    });
    if (ripetuteOk.length) info.push('Sigle ripetute tra schemi diversi (funzionale, montaggio, topografico): ' + ripetuteOk.join(', ') + '. È normale: è lo stesso componente disegnato in viste diverse, non va corretto.');
    if (wiresNoNum) warn.push(wiresNoNum + ' fili su ' + wiresTot + ' senza numero');
    // ---- fine controllo ----

    var msg;
    if (!err.length && !warn.length) msg = 'Nessuna anomalia trovata dai controlli automatici.\nControlla comunque che il circuito funzioni come richiesto.';
    else {
        msg = (err.length ? 'ERRORI (' + err.length + '):\n- ' + err.slice(0, 15).join('\n- ') + (err.length > 15 ? '\n- ... e altri ' + (err.length - 15) + ': correggi questi e rilancia il controllo' : '') + '\n\n' : 'Nessun errore.\n\n') +
              (warn.length ? 'DA CONTROLLARE (' + warn.length + '):\n- ' + warn.slice(0, 15).join('\n- ') + (warn.length > 15 ? '\n- ... e altri ' + (warn.length - 15) : '') : '');
    }
    if (info.length) msg += '\n\nINFORMAZIONI (non sono errori):\n- ' + info.join('\n- ');
    qet.showMessage('Controllo dello schema\n\n' + msg);
})();
