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
// (la classe scritta dopo il nome, es. «Studente 2A», non conta: viene tolta prima del controllo)
var AUTORI_NON_VALIDI = /^(docente|autore|studente|nome cognome|cognome nome|nome|cognome)$/i;
// -----------------------------------------------------------------------------

(function () {
    var nF = qet.folioCount();
    var percorso = qet.filePath();
    if (!percorso) {
        qet.showMessage('Consegna: prima salva il progetto (File > Salva sotto), poi rilancia «Consegna elaborato».');
        return;
    }

    // ---- 1. chi consegna --------------------------------------------------
    function pulito(s) { return s.replace(/[\x00-\x1F\\\/:*?"<>|#&']/g, ' ').replace(/\s+/g, ' ').trim().substring(0, 60); }
    var autore = pulito(qet.folioProperty(0, 'author') || '');
    // senza la classe in fondo (2A, 4 B, - classe 3C...) e senza trattini
    var soloNome = autore.replace(/[\s\-,]*(classe\s*)?\d+\s*[A-Za-z]{0,2}$/i, '').replace(/\s*-?\s*classe$/i, '').trim();
    var parole = soloNome.split(/[\s\-]+/).filter(function (p) { return /[A-Za-zÀ-ÿ]{2,}/.test(p); });
    if (!autore || AUTORI_NON_VALIDI.test(soloNome) || parole.length < 2) {
        qet.showMessage('Consegna: nel cartiglio manca il tuo nome.\n\n' +
            'Fai doppio clic sul cartiglio del foglio 1 e scrivi in «Autore» Cognome e Nome (anche la classe, es. «Rossi Mario 2A»), poi rilancia «Consegna elaborato».' +
            (autore ? '\n\nOra c\'è scritto: «' + autore + '»' : ''));
        return;
    }

    // ---- 2. controllo dello schema --------------------------------------
    // ---- controllo (uguale in «Controlla lo schema» e «Consegna elaborato») ----
    var err = [], warn = [], info = [];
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
    // vista di un simbolo: dal titolo del foglio, ma i simboli «- fronte» e «(unifilare)» decidono da soli.
    // La stessa sigla in viste diverse (funzionale, montaggio, topografico) è normale.
    var NOME_VISTA = { funzionale: 'schema funzionale', montaggio: 'schema di montaggio', topografico: 'schema topografico', unifilare: 'schema unifilare' };
    function vista(f, name) {
        if (/- fronte$|^centralino/i.test(name)) return 'montaggio';
        var t = titoli[f];
        if (/topograf|planimetr|pianta/i.test(t)) return 'topografico';
        if (/montaggio|cablaggio|layout|fronte|pannello|disposizione/i.test(t)) return 'montaggio';
        if (/unifilare/i.test(t) || /\(unifilare\)|^sorgente unifilare/i.test(name)) return 'unifilare';
        return 'funzionale';
    }
    // tipo di componente dal nome del simbolo, per capire se la stessa sigla indica la stessa cosa
    var SINONIMI = { sorgente: 'alimentazione', linea: 'alimentazione', arrivo: 'alimentazione', cicalino: 'ronzatore', suoneria: 'ronzatore',
                     campanello: 'ronzatore', campanella: 'ronzatore', scatola: 'cassetta', contatti: 'contatto' };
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
                if (lab) (labels[lab] = labels[lab] || []).push({ lt: lt, w: where(f), n: name, v: vista(f, name), t: tipo(name) });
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
    var titolo = pulito(qet.projectTitle() || qet.folioTitle(0) || '') || pulito(percorso.replace(/^.*[\\\/]/, '').replace(/\.qetz?$/i, '')) || 'schema';
    var base = autore + ' - ' + titolo + ' - ' + d.getFullYear() + '-' + due(d.getMonth() + 1) + '-' + due(d.getDate()) +
        ' ' + due(d.getHours()) + '.' + due(d.getMinutes()) + '.' + due(d.getSeconds());
    var est = /\.qetz$/i.test(percorso) ? '.qetz' : '.qet';
    // la copia consegnata porta nel cartiglio la data di consegna
    var copia = cartella + '/' + base + est;
    var okQ = qet.setTitleBlock(copia, ['date=' + isoData]) || qet.save(copia);
    var okP = qet.exportPdf(cartella + '/' + base + '.pdf');

    if (!okQ && !okP) {
        qet.showMessage('Consegna NON fatta: non riesco a scrivere nella cartella\n' + cartella +
            '\n\nControlla che la cartella esista e che la rete sia collegata (o chiedi al docente).');
        return;
    }
    qet.showMessage((okQ && okP ? 'Consegna fatta.\n\n' : 'CONSEGNA INCOMPLETA: avvisa il docente e rilancia «Consegna elaborato».\n\n') +
        (okQ ? 'Progetto: ' + base + est + '\n' : 'ATTENZIONE: la copia del progetto non è stata scritta.\n') +
        (okP ? 'PDF: ' + base + '.pdf\n' : 'ATTENZIONE: il PDF non è stato creato.\n') +
        'Cartella: ' + cartella +
        (err.length ? '\n\nConsegnato CON ' + err.length + ' errori:\n' + elenco(err) : '') +
        (warn.length ? '\n\nDa controllare:\n' + elenco(warn) : ''));
})();
