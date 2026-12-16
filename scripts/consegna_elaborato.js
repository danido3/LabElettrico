// ==QETScript==
// @name Consegna elaborato
// @tooltip Consegna l'esercizio: controlla lo schema, salva e crea nella cartella delle consegne una copia del progetto e il PDF, con nome «Cognome Nome - titolo - data ora».
// @context canvas
// ==/QETScript==
// LabElettrico_IT - consegna degli elaborati.
//
// ---- IMPOSTAZIONI PER IL DOCENTE -------------------------------------------
// Cartella dove finiscono le consegne (deve esistere). Vuota = la stessa
// cartella del progetto. Usare le barre «/», per esempio:
//   'C:/Consegne'   oppure   '//SERVER/consegne/2A'   oppure   'D:/'  (chiavetta)
var CARTELLA_CONSEGNE = '';
// true = consegna anche se il controllo trova ERRORI (vengono solo elencati)
var CONSEGNA_ANCHE_CON_ERRORI = false;
// nomi da non accettare come autore (il docente, i valori di esempio del
// modello). Ogni docente aggiunge il proprio nome all'inizio, es. /^(rossi mario|docente|...
var AUTORI_NON_VALIDI = /^(docente|autore|studente|nome cognome|cognome nome)(\s*-\s*classe)?$/i;
// -----------------------------------------------------------------------------

(function () {
    var nF = qet.folioCount();
    var percorso = qet.filePath();
    if (!percorso) {
        qet.showMessage('Consegna: prima salva il progetto (File > Salva sotto), poi rilancia «Consegna elaborato».');
        return;
    }

    // ---- 1. chi consegna --------------------------------------------------
    var autore = (qet.folioProperty(0, 'author') || '').trim();
    if (!autore || AUTORI_NON_VALIDI.test(autore)) {
        qet.showMessage('Consegna: nel cartiglio manca il tuo nome.\n\n' +
            'Fai doppio clic sul cartiglio del foglio 1 e scrivi in «Autore» Cognome e Nome (anche la classe, es. «Rossi Mario 2A»), poi rilancia «Consegna elaborato».');
        return;
    }

    // ---- 2. controllo dello schema (come «Controlla lo schema») -----------
    var err = [], warn = [];
    var SKIP_LT = { next_report: 1, previous_report: 1, junction: 1, unknown: 1, thumbnail: 1 };
    var NO_LABEL_OK = /sorgente|alimentazione|rete|terra|massa|freccia|rinvio|nodo|cartiglio|testo|cassetta|scatola|centralino|fronte|ingresso digitale|uscita digitale|morsett|canalina|guida din/i;
    var NO_FILI_OK = /morsett|fronte|cassetta|scatola|centralino|canalina|guida din|cartiglio/i;   // viste di montaggio e fronte quadro
    var PARTIAL_OK = /modulo logico|modulo di espansione|plc|morsett|sorgente|alimentazione|rete|cassetta|scatola|motore|dahlander|trasformatore|shelly|inverter|contatore/i;
    var labels = {}, wiresNoNum = 0;
    function where(f) { var t = qet.folioTitle(f); return 'foglio ' + (f + 1) + (t ? ' (' + t + ')' : ''); }
    for (var f = 0; f < nF; f++) {
        if (qet.folioTitle(f) === 'Elenco materiali') continue;
        var ids = qet.elementUuids(f);
        for (var i = 0; i < ids.length; i++) {
            var id = ids[i], lt = qet.elementLinkType(f, id);
            if (SKIP_LT[lt]) continue;
            var name = qet.elementName(f, id) || 'simbolo';
            var lab = (qet.elementLabel(f, id) || '').trim();
            var who = (lab ? lab + ' ' : '') + '«' + name + '», ' + where(f);
            var terms = qet.elementTerminals(f, id), used = 0;
            for (var t = 0; t < terms.length; t++) {
                var m = /\((\d+) conductor/.exec(terms[t]);
                if (m && parseInt(m[1], 10) > 0) used++;
            }
            if (terms.length && used === 0 && !NO_FILI_OK.test(name)) warn.push('Non collegato: ' + who);
            else if (terms.length && used < terms.length && !PARTIAL_OK.test(name) && lt !== 'terminal')
                warn.push('Collegato a metà: ' + who);
            var linked = qet.linkedElements(f, id) || [];
            if (lt === 'slave' && linked.length === 0) err.push('Contatto non collegato alla sua bobina: ' + who);
            if (lt === 'master' && linked.length === 0 && /bobina/i.test(name)) warn.push('Bobina senza contatti: ' + who);
            if (lt === 'master' || lt === 'simple') {
                if (!lab && !NO_LABEL_OK.test(name)) err.push('Manca la sigla: «' + name + '», ' + where(f));
                if (lab) (labels[lab] = labels[lab] || []).push({ lt: lt, w: where(f) });
            }
        }
        var cs = qet.conductorUuids(f);
        for (var c = 0; c < cs.length; c++)
            if (!(qet.conductorPropertyByUuid(f, cs[c], 'num') || '').trim()) wiresNoNum++;
    }
    Object.keys(labels).forEach(function (l) {
        var M = labels[l].filter(function (x) { return x.lt === 'master'; });
        if (M.length > 1 && !/^X/.test(l)) err.push('Sigla ' + l + ' usata per ' + M.length + ' bobine/protezioni diverse');
    });
    if (wiresNoNum) warn.push(wiresNoNum + ' fili senza numero');

    function elenco(a) { return '- ' + a.slice(0, 12).join('\n- ') + (a.length > 12 ? '\n- ... (altri ' + (a.length - 12) + ')' : ''); }
    if (err.length && !CONSEGNA_ANCHE_CON_ERRORI) {
        qet.showMessage('Consegna NON fatta: lo schema ha ' + err.length + ' errori da correggere.\n\n' + elenco(err) +
            (warn.length ? '\n\nDa controllare:\n' + elenco(warn) : '') +
            '\n\nCorreggi e rilancia «Consegna elaborato».');
        return;
    }

    // ---- 3. salvataggio --------------------------------------------------
    var d = new Date();
    function due(n) { return (n < 10 ? '0' : '') + n; }
    var isoData = d.getFullYear() + '-' + due(d.getMonth() + 1) + '-' + due(d.getDate());
    if (!qet.save('')) {
        qet.showMessage('Consegna: non riesco a salvare il progetto. Prova con File > Salva e rilancia.');
        return;
    }

    // ---- 4. copia e PDF nella cartella delle consegne ---------------------
    var cartella = CARTELLA_CONSEGNE;
    if (!cartella) cartella = percorso.replace(/[\\\/][^\\\/]*$/, '');
    cartella = cartella.replace(/[\\\/]+$/, '');
    var titolo = (qet.projectTitle() || qet.folioTitle(0) || percorso.replace(/^.*[\\\/]/, '').replace(/\.qetz?$/i, '')).trim();
    function pulito(s) { return s.replace(/[\\\/:*?"<>|#&']/g, ' ').replace(/\s+/g, ' ').trim().substring(0, 60); }
    var base = pulito(autore) + ' - ' + pulito(titolo) + ' - ' + d.getFullYear() + '-' + due(d.getMonth() + 1) + '-' + due(d.getDate()) +
        ' ' + due(d.getHours()) + '.' + due(d.getMinutes());
    var est = /\.qetz$/i.test(percorso) ? '.qetz' : '.qet';
    // la copia consegnata porta nel cartiglio la data di consegna
    var copia = cartella + '/' + base + est;
    var okQ = qet.setTitleBlock(copia, ['date=' + isoData]) || qet.save(copia);
    var okP = qet.exportPdf(cartella + '/' + base + '.pdf');

    if (!okQ && !okP) {
        qet.showMessage('Consegna NON fatta: non riesco a scrivere nella cartella\n' + cartella +
            '\n\nControlla che la cartella esista (o chiedi al docente).');
        return;
    }
    qet.showMessage('Consegna fatta.\n\n' +
        (okQ ? 'Progetto: ' + base + est + '\n' : 'ATTENZIONE: la copia del progetto non è stata scritta.\n') +
        (okP ? 'PDF: ' + base + '.pdf\n' : 'ATTENZIONE: il PDF non è stato creato.\n') +
        'Cartella: ' + cartella +
        (err.length ? '\n\nConsegnato CON ' + err.length + ' errori:\n' + elenco(err) : '') +
        (warn.length ? '\n\nDa controllare:\n' + elenco(warn) : ''));
})();
