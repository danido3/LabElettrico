// ==QETScript==
// @name Verifica: togli i collegamenti
// @tooltip Salva una copia _VERIFICA_collegamenti del progetto con tutti i simboli al loro posto ma senza fili, da far collegare agli studenti. La soluzione resta com'e'.
// @context canvas
// ==/QETScript==
// LabElettrico_IT - crea la versione "da collegare" per verifiche e compiti.

(function () {
    var path = qet.filePath();
    if (!path) { qet.showMessage('Salva prima il progetto (la soluzione), poi rilancia lo script.'); return; }
    var out = path.replace(/\.qetz?$/i, '') + '_VERIFICA_collegamenti.qet';
    var nF = qet.folioCount(), n = 0;

    for (var f = 0; f < nF; f++) {
        var ids = qet.elementUuids(f);
        for (var i = 0; i < ids.length; i++) {
            var terms = qet.elementTerminals(f, ids[i]);
            for (var t = 0; t < terms.length; t++) {
                var guard = 0;
                while (qet.deleteConductor(f, ids[i], t) && guard++ < 20) n++;
            }
        }
    }
    var ok = qet.save(out);
    qet.showMessage((ok ? 'Versione verifica salvata in:\n' + out : 'ATTENZIONE: non sono riuscito a salvare ' + out) +
        '\n\nTolti ' + n + ' fili.' +
        '\n\nORA PREMI Ctrl+Z per riportare questo progetto alla soluzione (e non salvarlo prima).');
})();
