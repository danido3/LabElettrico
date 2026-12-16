// ==QETScript==
// @name Rinumera sigle per tipo
// @tooltip Rinumera le sigle per tipo di componente (Q1, Q2... KA1, KA2... S1, S2...) seguendo l'ordine dei fogli e, in ogni foglio, per colonne da sinistra a destra e dall'alto in basso. Si ferma se due bobine o protezioni hanno la stessa sigla. I frontali con la stessa sigla vengono aggiornati insieme.
// @context canvas
// ==/QETScript==
// LabElettrico_IT - rinumerazione delle sigle per prefisso.
// Un solo passo di annullamento: Ctrl+Z riporta tutto come prima.

(function () {
    var RE = /^([A-Z]{1,3})(\d+)$/;          // es. Q12, KA3, QF1, X2
    var SKIP = { slave: 1, next_report: 1, previous_report: 1, junction: 1 };
    var hasGeom = typeof qet.elementGeometry === 'function';
    var nF = qet.folioCount();
    var occ = [];                              // tutte le sigle trovate
    var thumbs = 0;

    for (var f = 0; f < nF; f++) {
        var ids = qet.elementUuids(f);
        for (var i = 0; i < ids.length; i++) {
            var lt = qet.elementLinkType(f, ids[i]);
            if (SKIP[lt]) continue;
            var lab = (qet.elementLabel(f, ids[i]) || '').trim();
            var m = RE.exec(lab);
            if (!m) continue;
            var x = i, y = 0;
            if (hasGeom) { var g = qet.elementGeometry(f, ids[i]); x = g.left; y = g.top; }
            // i frontali (miniature) non decidono l'ordine, seguono lo schema
            var isThumb = (lt === 'unknown' || lt === 'thumbnail');
            if (isThumb) thumbs++;
            occ.push({ f: f, id: ids[i], lab: lab, pre: m[1], x: x, y: y, thumb: isThumb, lt: lt });
        }
    }
    if (!occ.length) { qet.showMessage('Nessuna sigla del tipo Q1, KA2, S3... trovata nel progetto.'); return; }

    // due bobine/protezioni (master) con la stessa sigla: non si sa se sono lo
    // stesso componente o due diversi, quindi prima vanno sistemate a mano
    var masters = {}, doppie = [];
    occ.forEach(function (o) {
        if (o.lt !== 'master') return;
        masters[o.lab] = (masters[o.lab] || 0) + 1;
        if (masters[o.lab] === 2) doppie.push(o.lab);
    });
    if (doppie.length) {
        qet.showMessage('Rinumerazione NON fatta: queste sigle sono usate da più bobine o protezioni diverse:\n\n' +
            doppie.join(', ') + '\n\nDai a ognuna una sigla diversa (o elimina i doppioni), poi rilancia lo script.');
        return;
    }

    // prima comparsa di ogni sigla: foglio, poi colonna (60 px), poi altezza
    var first = {};
    occ.forEach(function (o) {
        var k = [o.thumb ? 1 : 0, o.f, Math.floor(o.x / 60), o.y, o.x, o.lab];
        var old = first[o.lab];
        if (!old || cmp(k, old.k) < 0) first[o.lab] = { k: k, pre: o.pre };
    });
    function cmp(a, b) { for (var i = 0; i < a.length; i++) { if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1; } return 0; }

    var labels = Object.keys(first).sort(function (a, b) { return cmp(first[a].k, first[b].k); });
    var count = {}, map = {}, changes = [];
    labels.forEach(function (l) {
        var p = first[l].pre;
        count[p] = (count[p] || 0) + 1;
        map[l] = p + count[p];
        if (map[l] !== l) changes.push(l + ' > ' + map[l]);
    });
    if (!changes.length) { qet.showMessage('Le sigle sono già in ordine: nessuna modifica.'); return; }

    // la sigla mostrata viene dalla "formula" della numerazione automatica:
    // la si stacca (formula vuota) e si scrive la sigla nuova
    occ.forEach(function (o) {
        if (map[o.lab] === o.lab) return;
        qet.setElementInfo(o.f, o.id, 'formula', '');
        qet.setElementLabel(o.f, o.id, map[o.lab]);
    });

    var riepilogo = Object.keys(count).sort().map(function (p) { return p + ': ' + count[p]; }).join(', ');
    qet.showMessage('Sigle rinumerate (' + changes.length + ' modifiche).\n\n' +
        changes.slice(0, 40).join('\n') + (changes.length > 40 ? '\n...' : '') +
        '\n\nComponenti per tipo: ' + riepilogo +
        '\n\nSe qualcosa non va, premi Ctrl+Z: torna tutto com\'era.');
})();
