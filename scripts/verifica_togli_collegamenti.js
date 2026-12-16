// ==QETScript==
// @name Verifica: togli i collegamenti
// @tooltip Salva la soluzione, poi crea una copia _VERIFICA_collegamenti (con data e ora nel nome) con tutti i simboli al loro posto ma senza fili, da far collegare agli studenti. Dopo, premi Ctrl+Z per riavere la soluzione.
// @context canvas
// ==/QETScript==
// LabElettrico_IT - crea la versione "da collegare" per verifiche e compiti.
//
// Come funziona: lo script salva prima la soluzione sul suo file, poi toglie i
// fili dal progetto aperto e scrive la copia con un nome nuovo. Il progetto
// aperto resta collegato al file della soluzione: tutto lo script è un solo
// passo di annullamento, quindi Ctrl+Z lo riporta com'era. Non salvare prima
// di aver premuto Ctrl+Z.

(function () {
    var path = qet.filePath();
    if (!path) { qet.showMessage('Salva prima il progetto (la soluzione), poi rilancia lo script.'); return; }
    if (!qet.save('')) { qet.showMessage('Non riesco a salvare la soluzione: nessuna modifica fatta.\nControlla con File > Salva e rilancia lo script.'); return; }

    var d = new Date();
    function due(n) { return (n < 10 ? '0' : '') + n; }
    var stamp = d.getFullYear() + '-' + due(d.getMonth() + 1) + '-' + due(d.getDate()) + ' ' + due(d.getHours()) + '.' + due(d.getMinutes()) + '.' + due(d.getSeconds());
    var out = path.replace(/\.qetz?$/i, '') + '_VERIFICA_collegamenti ' + stamp + '.qet';

    // un filo si toglie da un morsetto che ha un solo filo: si ripete finché
    // si riesce a togliere qualcosa
    var nF = qet.folioCount(), n = 0, restano = 0;
    for (var f = 0; f < nF; f++) {
        var ids = qet.elementUuids(f), giro = 0, tolti;
        do {
            tolti = 0;
            for (var i = 0; i < ids.length; i++) {
                var terms = qet.elementTerminals(f, ids[i]);
                for (var t = 0; t < terms.length; t++) {
                    if (qet.deleteConductor(f, ids[i], t)) { tolti++; n++; }
                }
            }
        } while (tolti > 0 && ++giro < 50);
        restano += qet.conductorUuids(f).length;
    }
    var ok = qet.save(out);
    qet.showMessage((ok ? 'Versione verifica salvata in:\n' + out : 'ATTENZIONE: la verifica NON è stata salvata in\n' + out) +
        '\n\nTolti ' + n + ' fili.' +
        (restano ? '\nATTENZIONE: ' + restano + ' fili non si sono potuti togliere (fili chiusi ad anello tra morsetti con più fili): toglili a mano nella copia.' : '') +
        '\n\nORA PREMI Ctrl+Z per riportare questo progetto alla soluzione.\nNon salvare prima: la soluzione su disco è intatta finché non salvi.');
})();
