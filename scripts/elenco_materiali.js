// ==QETScript==
// @name Elenco materiali
// @tooltip Crea (o aggiorna) il foglio «Elenco materiali» con una tabella: sigle, quantità, descrizione, marca e codice di ogni componente dello schema. Marca e codice si compilano nelle proprietà del simbolo (scheda Informazioni: Costruttore, Riferimento costruttore).
// @context canvas
// ==/QETScript==
// LabElettrico_IT - elenco materiali dallo schema.
// Un solo passo di annullamento: Ctrl+Z toglie il foglio e le descrizioni aggiunte.

(function () {
    var TITOLO = 'Elenco materiali';
    var FOGLIO_MATERIALI = /^Elenco materiali( \(\d+\))?$/;   // solo i fogli creati da questo script
    var SALTA = /sorgente|alimentazione trifase|alimentazione monofase|rete|terra|massa|freccia|rinvio|nodo|punto di unione|giunzione|cartiglio|ingresso digitale|uscita digitale|linea/i;

    var nF = qet.folioCount();
    // dal nome del simbolo alla descrizione del componente
    function descrizione(n) {
        return n.replace(/\s*\((marcia|arresto)\)\s*$/i, '')
                .replace(/^Bobina (del )?contattore/i, 'Contattore')
                .replace(/^Bobina (del )?relè ausiliario/i, 'Relè ausiliario')
                .replace(/^Bobina (del )?temporizzatore/i, 'Temporizzatore')
                .replace(/^Temporizzatore ritardato/i, 'Temporizzatore ritardato');
    }

    // 1) descrizione: se il simbolo non ne ha una, si usa il suo nome (es. «Pulsante NA (marcia)»)
    var aggiunte = 0;
    for (var f = 0; f < nF; f++) {
        if (FOGLIO_MATERIALI.test(qet.folioTitle(f))) continue;
        var ids = qet.elementUuids(f);
        for (var i = 0; i < ids.length; i++) {
            var lt = qet.elementLinkType(f, ids[i]);
            if (lt !== 'simple' && lt !== 'master' && lt !== 'terminal') continue;
            var nome = qet.elementName(f, ids[i]) || '';
            if (lt === 'terminal' || SALTA.test(nome)) continue;
            if (!(qet.elementInfo(f, ids[i], 'designation') || '').trim()) {
                qet.setElementInfo(f, ids[i], 'designation', descrizione(nome));
                aggiunte++;
            }
        }
    }

    // 2) la query: un componente = una sigla (lo stesso componente disegnato su più fogli conta una volta);
    //    i morsetti si contano per morsettiera
    var V = 'element_nomenclature_view';
    var q =
        "SELECT sigle AS \"Sigla\", qta AS \"Q.tà\", descrizione AS \"Descrizione\", marca AS \"Marca\", codice AS \"Codice\" FROM (" +
        " SELECT GROUP_CONCAT(label, ', ') AS sigle, COUNT(*) AS qta, designation AS descrizione," +
        "  manufacturer AS marca, manufacturer_reference AS codice, MIN(ord) AS ord FROM (" +
        "   SELECT label, MAX(COALESCE(designation,'')) AS designation, MAX(COALESCE(manufacturer,'')) AS manufacturer," +
        "    MAX(COALESCE(manufacturer_reference,'')) AS manufacturer_reference, MIN(diagram_position * 100000 + 0) AS ord" +
        "   FROM " + V + " WHERE element_type IN ('simple','master') AND label GLOB '[A-Z]*[0-9]' AND label NOT LIKE '% %'" +
        "   GROUP BY label)" +
        " GROUP BY designation, manufacturer, manufacturer_reference" +
        " UNION ALL" +
        // morsetti: X1:1, X1:2... contati una volta sola anche se ripetuti su più fogli;
        // morsetti senza numero (solo X1): il numero più alto trovato su un foglio
        " SELECT strip, MAX((SELECT COUNT(DISTINCT v2.label) FROM " + V + " v2 WHERE v2.element_type = 'terminal'" +
        "    AND INSTR(v2.label, ':') > 0 AND SUBSTR(v2.label, 1, INSTR(v2.label, ':') - 1) = t.strip), MAX(t.n))," +
        "  'Morsetti (morsettiera ' || strip || ')', '', '', 999999999 FROM (" +
        "   SELECT SUBSTR(label, 1, INSTR(label || ':', ':') - 1) AS strip, diagram_position, COUNT(*) AS n" +
        "   FROM " + V + " WHERE element_type = 'terminal' AND TRIM(COALESCE(label,'')) <> ''" +
        "   GROUP BY strip, diagram_position) t" +
        " GROUP BY strip" +
        ") ORDER BY ord, sigle";

    var prova = qet.query(q);
    var errQ = qet.queryError();
    if (errQ) { qet.showMessage('Elenco materiali: la tabella non si può creare.\n\n' + errQ); return; }

    // 3) fogli «Elenco materiali» già creati da questo script: si svuotano
    var fogli = [];
    for (f = 0; f < qet.folioCount(); f++) if (FOGLIO_MATERIALI.test(qet.folioTitle(f))) fogli.push(f);
    function nuovoFoglio(n) {
        var nf = qet.addFolio();
        qet.setFolioTitle(nf, TITOLO + (n > 1 ? ' (' + n + ')' : ''));
        var tpl = qet.folioProperty(0, 'template');
        if (tpl) qet.setFolioProperty(nf, 'template', tpl);
        ['author', 'plant', 'locmach', 'indexrev'].forEach(function (k) {
            var v = qet.folioProperty(0, k); if (v) qet.setFolioProperty(nf, k, v);
        });
        return nf;
    }
    function svuota(ff) {
        var t = qet.texts(ff); for (var k = t.length - 1; k >= 0; k--) qet.deleteText(ff, k);
        var s = qet.shapes(ff); for (k = s.length - 1; k >= 0; k--) qet.deleteShape(ff, k);
    }
    fogli.forEach(svuota);
    if (!prova || !prova.length) {
        qet.showMessage('Elenco materiali: nello schema non ci sono componenti con la sigla.' +
            (fogli.length ? '\n\nIl vecchio elenco materiali è stato svuotato (Ctrl+Z per riaverlo).' : ''));
        return;
    }

    // stessa sigla con descrizione, marca o codice diversi: probabilmente due componenti diversi
    var conflitti = qet.query("SELECT label FROM " + V + " WHERE element_type IN ('simple','master') AND TRIM(COALESCE(label,'')) <> ''" +
        " GROUP BY label HAVING COUNT(DISTINCT COALESCE(designation,'')) > 1 OR COUNT(DISTINCT COALESCE(manufacturer,'')) > 1" +
        " OR COUNT(DISTINCT COALESCE(manufacturer_reference,'')) > 1") || [];
    conflitti = conflitti.map(function (r) { return r.label; });

    // 4) la tabella, disegnata con testi e linee
    var COL = [{ t: 'Sigla', k: 'Sigla', w: 150, max: 26 }, { t: 'Q.tà', k: 'Q.tà', w: 45, max: 5 },
               { t: 'Descrizione', k: 'Descrizione', w: 330, max: 58 }, { t: 'Marca', k: 'Marca', w: 130, max: 22 },
               { t: 'Codice', k: 'Codice', w: 230, max: 40 }];
    var X0 = 30, Y0 = 30, H = 20, RIGHE = 22;
    var larg = COL.reduce(function (a, c) { return a + c.w; }, 0);
    function cella(v, max) { v = (v === null || v === undefined) ? '' : ('' + v); return v.length > max ? v.substring(0, max - 1) + '…' : v; }
    function disegna(ff, righe, primo) {
        var y = Y0, x;
        qet.addShape(ff, 'rectangle', X0, y, X0 + larg, y + H * (righe.length + 1));
        qet.addShape(ff, 'line', X0, y + H, X0 + larg, y + H);
        x = X0;
        COL.forEach(function (c, i) {
            if (i) qet.addShape(ff, 'line', x, y, x, y + H * (righe.length + 1));
            qet.addText(ff, c.t, x + 4, y - 1);
            x += c.w;
        });
        righe.forEach(function (r, j) {
            var yy = y + H * (j + 1);
            if (j) qet.addShape(ff, 'line', X0, yy, X0 + larg, yy);
            x = X0;
            COL.forEach(function (c) { var v = cella(r[c.k], c.max); if (v) qet.addText(ff, v, x + 4, yy - 1); x += c.w; });
        });
    }
    var pagine = Math.ceil(prova.length / RIGHE);
    for (var p = 0; p < pagine; p++) {
        var ff = p < fogli.length ? fogli[p] : nuovoFoglio(p + 1);
        disegna(ff, prova.slice(p * RIGHE, (p + 1) * RIGHE), p === 0);
        if (p === 0) var primoFoglio = ff;
    }
    // fogli in più rimasti da un elenco precedente più lungo: si tolgono (dall'ultimo)
    for (var k2 = fogli.length - 1; k2 >= pagine; k2--) qet.removeFolio(fogli[k2]);

    var senzaCodice = prova.filter(function (r) { return !/^Morsetti \(/.test(r['Descrizione'] || '') && !((r['Codice'] || '') + '').trim(); }).length;
    qet.showMessage('Elenco materiali creato nel foglio ' + (primoFoglio + 1) + ' «' + TITOLO + '»: ' + prova.length + ' righe.\n\n' +
        (aggiunte ? 'Descrizione presa dal nome del simbolo per ' + aggiunte + ' componenti.\n' : '') +
        (senzaCodice ? senzaCodice + ' righe senza codice: marca e codice si scrivono nelle proprietà del simbolo ' +
            '(doppio clic > Informazioni: «Costruttore» e «Riferimento costruttore»), poi rilancia lo script.\n' : '') +
        (conflitti.length ? '\nATTENZIONE: la sigla ' + conflitti.join(', ') + ' è usata per componenti con descrizione, marca o codice diversi: nell\'elenco conta come un solo componente. Controlla le sigle.\n' : '') +
        '\nCtrl+Z annulla tutto.');
})();
