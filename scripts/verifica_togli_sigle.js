// ==QETScript==
// @name Verifica: togli sigle e numeri
// @tooltip Salva la soluzione, poi crea una copia _VERIFICA_sigle (con data e ora nel nome) senza sigle dei componenti, numeri dei morsetti (della libreria LabElettrico) e numeri dei fili. Dopo, premi Ctrl+Z per riavere la soluzione.
// @context canvas
// ==/QETScript==
// LabElettrico_IT - crea la versione "da completare" per verifiche e compiti.

(function () {
    var path = qet.filePath();
    if (!path) { qet.showMessage('Salva prima il progetto (la soluzione), poi rilancia lo script.'); return; }
    if (!qet.save('')) { qet.showMessage('Non riesco a salvare la soluzione: nessuna modifica fatta.\nControlla con File > Salva e rilancia lo script.'); return; }
    var d = new Date();
    function due(n) { return (n < 10 ? '0' : '') + n; }
    var stamp = d.getFullYear() + '-' + due(d.getMonth() + 1) + '-' + due(d.getDate()) + ' ' + due(d.getHours()) + '.' + due(d.getMinutes()) + '.' + due(d.getSeconds());
    var out = path.replace(/\.qetz?$/i, '') + '_VERIFICA_sigle ' + stamp + '.qet';

    // numeri dei morsetti: nei simboli LabElettrico sono testi modificabili
    // (13, 14, A1, A2, X1, 95...). Lo script tocca solo i testi modificabili:
    // i testi fissi del disegno (U1-V1-W1 dei motori, BN/BU/BK dei sensori,
    // morsetti dei PLC) restano visibili.
    var TNUM = /^(A[12]|X[12]|B[12]|\d{1,3}|[+-]|L[123]?|N|PE|T[123]|U[12]?|V[12]?|W[12]?|C|[1-6]\s*[LT][123]|[12][UVW]|[−–]|BA[12]|BD[12])$/;
    var nF = qet.folioCount(), nl = 0, nt = 0, nc = 0;

    for (var f = 0; f < nF; f++) {
        var ids = qet.elementUuids(f);
        for (var i = 0; i < ids.length; i++) {
            if (qet.elementLabel(f, ids[i])) { qet.setElementInfo(f, ids[i], 'formula', ''); qet.setElementLabel(f, ids[i], ''); nl++; }
            var texts = qet.elementTexts(f, ids[i]);
            for (var t = 0; t < texts.length; t++) {
                if (qet.elementTextProperty(f, ids[i], t, 'source') !== 'text') continue;
                var s = (qet.elementTextProperty(f, ids[i], t, 'text') || '').trim();
                if (TNUM.test(s)) { qet.setElementTextProperty(f, ids[i], t, 'text', ''); nt++; }
            }
        }
        var cs = qet.conductorUuids(f);
        for (var c = 0; c < cs.length; c++) {
            qet.setConductorPropertyByUuid(f, cs[c], 'formula', '');
            qet.setConductorPropertyByUuid(f, cs[c], 'num', '');
            nc++;
        }
    }
    var ok = qet.save(out);
    qet.showMessage((ok ? 'Versione verifica salvata in:\n' + out : 'ATTENZIONE: la verifica NON è stata salvata in\n' + out) +
        '\n\nTolte ' + nl + ' sigle, ' + nt + ' numeri di morsetto, numeri su ' + nc + ' fili.' +
        '\n\nORA PREMI Ctrl+Z per riportare questo progetto alla soluzione.\nNon salvare prima: la soluzione su disco è intatta finché non salvi.');
})();
