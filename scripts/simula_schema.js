// ==QETScript==
// @name Simula lo schema
// @tooltip Prova il funzionamento: logica cablata e impianti civili. Cerca corti, ripartenze da soli, comandi che non funzionano, differenze tra funzionale e montaggio. Non modifica nulla.
// @context canvas
// ==/QETScript==
// LabElettrico_IT - simulatore. Legge i fili dal progetto aperto; non modifica nulla.
// Stesse prove di simula_qet.py e simula_civili.py (skill qelectrotech-labelettrico).

// nome italiano del simbolo: [file, posizione orizzontale dei morsetti nell'ordine di QElectroTech (dall'alto, poi da sinistra)]
var SIMBOLI = {
    "Alimentazione monofase L-N-PE": ["sorgente_F_N_PE",[10,10,10]],
    "Alimentazione trifase L1-L2-L3-N-PE": ["sorgente_3F_N_PE",[10,10,10,10,10]],
    "Batteria (unifilare)": ["batteria_n",[0]],
    "Batteria di accumulo": ["batteria_accumulo",[-10,0]],
    "Bobina contattore": ["bobina_contattore",[0,0]],
    "Bobina relè ausiliario": ["bobina_rele",[0,0]],
    "Contatti di potenza 3 NA": ["contatti_potenza_3NA",[-20,0,20,-20,0,20]],
    "Contatto NA ritardato alla chiusura (ON-delay)": ["contatto_NA_ritardato_chiusura",[0,0]],
    "Contatto NA ritardato alla riapertura (OFF-delay)": ["contatto_NA_ritardato_apertura",[10,10]],
    "Contatto NC ritardato all'apertura (ON-delay)": ["contatto_NC_ritardato_apertura",[0,0]],
    "Contatto NC ritardato alla richiusura (OFF-delay)": ["contatto_NC_ritardato_chiusura",[10,10]],
    "Contatto NO comandato da orologio": ["comm_par_horl_no",[0,0]],
    "Contatto ausiliario NA": ["contatto_NA",[0,0]],
    "Contatto ausiliario NC": ["contatto_NC",[0,0]],
    "Contatto relè passo-passo": ["contatto_rele_passo_passo",[0,0]],
    "Contatto relè termico NA (97-98)": ["contatto_rele_termico_NA_97-98",[0,0]],
    "Contatto relè termico NC (95-96)": ["contatto_rele_termico_NC_95-96",[0,0]],
    "Deviatore": ["deviatore",[-10,0,0]],
    "Deviatore (capovolto)": ["1_deviatore_capovolto",[0,-10,0]],
    "Deviatore (unifilare)": ["deviatore",[0]],
    "Dispositivo (connessione in alto)": ["90-21-0001",[0]],
    "Dispositivo (connessione in basso)": ["90-20-0001",[0]],
    "Elettrovalvola": ["elettrovalvola",[0,0]],
    "Finecorsa NA": ["finecorsa_NA",[0,0]],
    "Finecorsa NC": ["finecorsa_NC",[0,0]],
    "Frigorifero / congelatore": ["refrigerateur_avec_partie_conglateur",[-10,10,0]],
    "Galleggiante NA (livello)": ["galleggiante_NA",[0,0]],
    "Galleggiante NC (livello)": ["galleggiante_NC",[0,0]],
    "Interruttore bipolare": ["interruttore_bipolare",[0,20,0,20]],
    "Interruttore unipolare": ["interruttore_unipolare",[0,0]],
    "Invertitore": ["invertitore",[-10,10,-10,10]],
    "Invertitore (unifilare)": ["invertitore",[0]],
    "Lampada di segnalazione": ["lampada_spia",[0,0]],
    "Lampada di segnalazione blu": ["lampada_spia_blu",[0,0]],
    "Lampada di segnalazione giallo": ["lampada_spia_giallo",[0,0]],
    "Lampada di segnalazione rosso": ["lampada_spia_rosso",[0,0]],
    "Lampada di segnalazione verde": ["lampada_spia_verde",[0,0]],
    "Lampeggiante esterno": ["lampeggiante",[0,0]],
    "Modulo / stringa fotovoltaica": ["modulo_stringa_FV",[0,0]],
    "Morsetto": ["morsetto",[0,0]],
    "Morsetto (passante)": ["90-10-0111",[0,0]],
    "Morsetto (terra)": ["90-10-0121",[0,0]],
    "Morsetto di derivazione": ["morsetto_derivazione_esw",[-10,10,0]],
    "Motore Dahlander (2 velocità)": ["motore_dahlander",[-20,0,20,40,-20,0,20]],
    "Motore asincrono trifase": ["motore_asincrono_trifase",[-20,0,20,20]],
    "Motore asincrono trifase con freno": ["motore_trifase_con_freno",[-40,-30,-10,0,10,20]],
    "Motore monofase": ["motore_monofase",[-20,20,10]],
    "Motore trifase 6 morsetti (stella-triangolo)": ["motore_trifase_6_morsetti",[-20,0,20,40,-20,0,20]],
    "Nodo di derivazione": ["nodo",[0]],
    "Orologio programmatore": ["reloj-prog",[18,7]],
    "Presa 2P+T 10/16 A (bipasso)": ["presa_2P_T_10-16A_bipasso",[-10,0,10]],
    "Presa 2P+T 16 A (Schuko/universale)": ["presa_2P_T_16A_schuko",[-10,0,10]],
    "Pulsante (serie civile)": ["pulsante_civile",[0,0]],
    "Pulsante NA (marcia)": ["pulsante_NA",[0,0]],
    "Pulsante NC (arresto)": ["pulsante_NC",[0,0]],
    "Pulsante di emergenza a fungo (NC)": ["pulsante_emergenza_NC",[0,0]],
    "Punto luce (lampada)": ["punto_luce",[0,0]],
    "Regolatore di carica": ["regolatore_di_carica",[-60,-40,-10,10,40,60]],
    "Relè crepuscolare (capovolto)": ["1_crepuscolar_capovolto",[33,33,33]],
    "Relè passo-passo (bobina)": ["bobina_rele_passo_passo",[0,0]],
    "Relè temporizzato a comando esterno": ["relais_tempo_retard_commande_externe",[0,-20,-20,0]],
    "Relè termico 3P": ["rele_termico_3P",[0,20,40,0,20,40]],
    "Ronzatore (cicalino)": ["ronzatore",[0,0]],
    "Ronzatore (unifilare)": ["ronzatore_n",[0]],
    "Selettore 2 posizioni (NA)": ["selettore_2_posizioni_NA",[10,10]],
    "Selettore 3 posizioni 1-0-2": ["selettore_3_posizioni_1-0-2",[0,20,0,20]],
    "Sensore induttivo PNP NA (3 fili)": ["sensore_induttivo_PNP_NA",[0,20,0]],
    "Sezionatore di stringa DC 2P": ["sezionatore_DC_2P",[-20,0,-20,0]],
    "Sezionatore portafusibili 1P+N": ["sezionatore_portafusibili_1P_N",[-10,10,-10,10]],
    "Sezionatore portafusibili 2P": ["sezionatore_portafusibili_2P",[-10,10,-10,10]],
    "Sezionatore portafusibili 3P": ["sezionatore_portafusibili_3P",[-20,0,20,-20,0,20]],
    "Sorgente unifilare": ["sorgente-unifilare",[10]],
    "Suoneria (unifilare)": ["suoneria_n",[0]],
    "Suoneria / campanello": ["suoneria",[0,0]],
    "Temporizzatore multifunzione": ["bobina_temporizzatore_multifunzione",[0,0]],
    "Temporizzatore ritardato all'eccitazione": ["bobina_temporizzatore_ritardo_eccitazione",[0,0]],
    "Temporizzatore ritardato alla diseccitazione": ["bobina_temporizzatore_ritardo_diseccitazione",[0,0]],
    "Terra": ["terre",[0]],
    "Trasformatore monofase (circuito di comando)": ["trasformatore_monofase",[0,10,-10,0,10]]
};

(function () {
    'use strict';
    // ---------------------------------------------------------------- utilita'
    function ini(k, L) { return L.some(function (p) { return k.indexOf(p) === 0; }); }
    function ord(o) { return Object.keys(o).sort(); }
    function copia(o) { return Object.assign({}, o); }
    function unisciElenco(L) { return L.slice().sort().join(', '); }
    function insieme(L) { var o = {}; L.forEach(function (x) { o[x] = true; }); return o; }
    function vuoto(o) { return Object.keys(o).length === 0; }
    function Reti(p) { this.p = p ? Object.assign(Object.create(null), p) : Object.create(null); }
    Reti.prototype.di = function (a) { var q; while ((q = this.p[a]) !== undefined && q !== a) a = q; return a; };
    Reti.prototype.unisci = function (a, b) { a = this.di(a); b = this.di(b); if (a !== b) this.p[a] = b; };
    function Raccolta() { this.k = []; this.v = Object.create(null); }
    Raccolta.prototype.inizia = function (x) { return this.k.some(function (t) { return t.indexOf(x) === 0; }); };
    Raccolta.prototype.segna = function (t, dove) { if (this.v[t] === undefined) { this.k.push(t); this.v[t] = dove; } };

    // ---------------------------------------------------------------- lettura del progetto aperto
    var tipi = Object.create(null);
    (function () {                                         // le versioni recenti dicono da quale file viene il simbolo
        try {
            var r = qet.query('SELECT element_uuid, type FROM element_placement');
            for (var i = 0; r && i < r.length; i++) {
                var x = r[i], a = Array.isArray(x) ? x : [x.element_uuid, x.type];
                if (a[0] && a[1]) tipi[a[0]] = String(a[1]).split('/').pop().replace(/\.elmt$/, '');
            }
        } catch (e) { /* tabella assente: si usa il nome */ }
    })();
    var perFile = Object.create(null);
    Object.keys(SIMBOLI).forEach(function (n) { perFile[SIMBOLI[n][0]] = SIMBOLI[n]; });

    function leggiFoglio(f) {
        var E = [], per = Object.create(null), F = [];
        qet.elementUuids(f).forEach(function (id) {
            var T = qet.elementTerminals(f, id);
            if (!T.length) return;
            var nome = qet.elementName(f, id) || '', s = perFile[tipi[id]] || SIMBOLI[nome];
            var M = [];
            T.forEach(function (t, i) {
                var n = t.replace(/^\d+: /, '').replace(/ \(\d+ conductor.*$/, ''), z = f + '|' + id + '|' + i;
                M[i] = { nome: n === '-' ? '' : n, z: z, i: i, x: s && s[1].length === T.length ? s[1][i] : i };
            });
            var x = 0;
            try { x = qet.terminalPosition(f, id, M[0].i).x; } catch (e) { try { x = qet.elementGeometry(f, id).x; } catch (e2) { x = 0; } }
            var e = { uuid: id, k: s ? s[0] : (tipi[id] || nome), nome: nome, noto: !!s, sigla: (qet.elementLabel(f, id) || '').trim(), M: M, px: Number(x) || 0 };
            E.push(e); per[id] = e;
        });
        function capo(s) { var m = /(\{[^}]*\}) terminal (\d+)/.exec(s || ''); return m ? f + '|' + m[1] + '|' + m[2] : null; }
        var U = qet.conductorUuids(f), righe = typeof qet.conductorEnds === 'function' ? null : qet.conductors(f);
        U.forEach(function (u, i) {
            var c = righe ? (righe[i].match(/\{[^}]*\} terminal \d+/g) || []) : qet.conductorEnds(f, u);
            var a = capo(c[0]), b = capo(c[1]);
            if (a && b) F.push({ a: a, b: b, num: qet.conductorPropertyByUuid(f, u, 'num') || '' });
        });
        return { titolo: qet.folioTitle(f) || '', E: E, F: F, n: f };
    }

    // ================================================================ LOGICA CABLATA
    var APRE_NC = 0.010, CHIUDE_NA = 0.020, APRE_NA = 0.010, CHIUDE_NC = 0.020;
    var CONTATTI = {
        'contatto_NA': ['q', 1], 'contatto_NC': ['q', 0], 'contatto_NA_ritardato_chiusura': ['on', 1], 'contatto_NC_ritardato_apertura': ['on', 0],
        'contatto_NA_ritardato_apertura': ['off', 1], 'contatto_NC_ritardato_chiusura': ['off', 0], 'contatto_rele_termico_NC_95-96': ['m', 0],
        'contatto_rele_termico_NA_97-98': ['m', 1], 'contatto_rele_passo_passo': ['rp', 1], 'pulsante_NA': ['m', 1], 'pulsante_NC': ['m', 0],
        'pulsante_emergenza_NC': ['m', 0], 'selettore_2_posizioni_NA': ['m', 1], 'finecorsa_NA': ['m', 1], 'finecorsa_NC': ['m', 0],
        'galleggiante_NA': ['m', 1], 'galleggiante_NC': ['m', 0]
    };
    var STABILI = ['selettore', 'finecorsa', 'galleggiante', 'sensore', 'pulsante_emergenza'];

    function Circuito(fogli) {
        var s = this;
        s.base = new Reti(); s.contatti = []; s.bobine = {}; s.luci = {}; s.sensori = []; s.manuali = {}; s.stabili = {}; s.motori = {};
        s.capi = {}; s.poli = []; s.sconosciuti = {}; s.fasi = {}; s.sorg = {}; s.tipoKt = {}; s.colori = {};
        var term = [];
        fogli.forEach(function (f) {
            var t = f.titolo.toLowerCase(), pot = t.indexOf('potenza') >= 0;
            if (t.indexOf('comando') < 0 && !pot) return;
            f.E.forEach(function (e) {
                var k = e.k, M = e.M, z = M.map(function (m) { return m.z; });
                if (CONTATTI[k]) {
                    var tipo = CONTATTI[k][0];
                    s.contatti.push([e.sigla, tipo, CONTATTI[k][1], z[0], z[1]]);
                    if (tipo === 'm') { if (!s.manuali[e.sigla]) s.manuali[e.sigla] = k; if (ini(k, STABILI) || e.sigla[0] === 'F') s.stabili[e.sigla] = true; }
                    if (tipo === 'on' || tipo === 'off') s.tipoKt[e.sigla] = tipo;
                } else if (ini(k, ['bobina_', 'elettrovalvola'])) {
                    s.bobine[e.sigla] = [z[0], z[1]];
                    if (e.sigla[0] === 'B') { s.manuali[e.sigla] = 'fotocellula'; s.stabili[e.sigla] = true; }
                } else if (ini(k, ['lampada_spia', 'lampeggiante'])) { s.luci[e.sigla] = [z[0], z[1]]; s.colori[e.sigla] = k.replace('lampada_spia_', ''); }
                else if (ini(k, ['sensore_induttivo_PNP'])) {
                    var m = {}; M.forEach(function (q) { m[q.nome] = q.z; });
                    s.sensori.push([e.sigla, m.BN, m.BK, m.BU]); s.manuali[e.sigla] = k; s.stabili[e.sigla] = true;
                } else if (ini(k, ['motore'])) { var o = {}; M.forEach(function (q) { o[q.nome] = q.z; }); s.motori[e.sigla] = o; }
                else if (ini(k, ['sorgente']) && pot) M.forEach(function (q) { if (/^L[123]$/.test(q.nome)) s.fasi[q.nome] = q.z; });
                else if (ini(k, ['contatti_potenza', 'rele_termico', 'sezionatore'])) {
                    var col = {};
                    M.forEach(function (q) { (col[q.x] = col[q.x] || []).push(q.z); });
                    Object.keys(col).forEach(function (x) {
                        var c = col[x];
                        if (c.length !== 2) return;
                        if (ini(k, ['contatti_potenza'])) s.poli.push([e.sigla, c[0], c[1]]); else s.base.unisci(c[0], c[1]);
                    });
                    if (ini(k, ['rele_termico'])) term.push([e.sigla, z]);
                } else if (/^(morsetto|nodo|terra|90-)/.test(k)) z.slice(1).forEach(function (q) { s.base.unisci(z[0], q); });
                else s.sconosciuti[e.sigla + ' (' + k + ')'] = true;
            });
            f.F.forEach(function (w) {
                s.base.unisci(w.a, w.b);
                if (!pot && /^(24|00|L\+|L-)$/.test(w.num) && !s.sorg[w.num]) s.sorg[w.num] = w.a;
            });
        });
        term.forEach(function (t) { t[1].forEach(function (q) { (s.capi[t[0]] = s.capi[t[0]] || {})[s.base.di(q)] = true; }); });
        s.B = ord(s.bobine); s.Q = s.B.filter(function (q) { return q[0] === 'Q'; }); s.L = ord(s.luci); s.fas = ord(s.fasi); s.viste = {};
    }

    Circuito.prototype.alimentaSensore = function (r, bn, bu) {      // vuoto se BN e' al positivo e BU al negativo
        var g = this.sorg;
        return [['BN', bn, 'L+'], ['BU', bu, 'L-']].filter(function (q) { return !g[q[2]] || r.di(q[1]) !== r.di(g[q[2]]); })
            .map(function (q) { return q[0] + ' non arriva a ' + q[2]; }).join(', ');
    };

    function Sim(c) {
        var s = this; s.c = c; s.t = 0; s.T = {};
        c.B.filter(function (q) { return q.indexOf('KT') === 0; }).forEach(function (q, i) { s.T[q] = 2 + i; });
        s.man = {}; Object.keys(c.manuali).forEach(function (k) { s.man[k] = false; });
        s.rete = true; s.dc = true; s.na = {}; s.nc = {}; s.att = {}; s.da = {}; s.fatto = {}; s.rp = {}; s.conta = {}; s.scatti = {};
        c.B.forEach(function (b) { s.na[b] = false; s.nc[b] = true; s.att[b] = false; s.da[b] = 0; s.fatto[b] = false; });
        s.corti = {}; s.accese = {}; s.risolvi();
    }
    Sim.prototype = {
        copia: function () {
            var n = Object.create(Sim.prototype), s = this;
            n.c = s.c; n.t = s.t; n.T = s.T; n.rete = s.rete; n.dc = s.dc;
            ['man', 'na', 'nc', 'att', 'da', 'fatto', 'rp', 'conta', 'scatti', 'corti', 'accese'].forEach(function (k) { n[k] = copia(s[k]); });
            return n;
        },
        chiuso: function (g, tipo, na) {
            var s = this; na = !!na;
            if (tipo === 'm') return s.man[g] === na;
            if (tipo === 'rp') return !!s.rp[g];
            if (s.att[g] === undefined) return !na;
            if (g.indexOf('KC') === 0) return ((s.conta[g] || 0) >= 3) === na;
            if (tipo === 'q') return na ? s.na[g] : s.nc[g];
            if (tipo === 'on') return (s.att[g] && s.fatto[g]) === na;
            return (s.att[g] || (!s.fatto[g] && s.da[g] > 0)) === na;
        },
        reti: function () {
            var s = this, r = new Reti(s.c.base.p);
            s.c.contatti.forEach(function (k) { if (s.chiuso(k[0], k[1], k[2])) r.unisci(k[3], k[4]); });
            s.c.sensori.forEach(function (k) { if (s.man[k[0]] && s.dc && !s.c.alimentaSensore(r, k[1], k[3])) r.unisci(k[1], k[2]); });
            return r;
        },
        alimentato: function (r, a, b) {
            var g = this.c.sorg, x = r.di(a), y = r.di(b);
            return [[this.rete, '24', '00'], [this.dc, 'L+', 'L-']].some(function (q) {
                if (!q[0] || !g[q[1]] || !g[q[2]]) return false;
                var p = r.di(g[q[1]]), m = r.di(g[q[2]]);
                return (x === p && y === m) || (x === m && y === p);
            });
        },
        risolvi: function () {
            var s = this, c = s.c, r = s.reti();
            [['24', '00'], ['L+', 'L-']].forEach(function (q) {
                if (c.sorg[q[0]] && c.sorg[q[1]] && r.di(c.sorg[q[0]]) === r.di(c.sorg[q[1]])) s.corti['comando: ' + q[0] + ' in corto con ' + q[1]] = true;
            });
            c.B.forEach(function (b) {
                var v = s.alimentato(r, c.bobine[b][0], c.bobine[b][1]) && !(b[0] === 'B' && s.man[b]);
                if (v !== s.att[b]) {
                    s.att[b] = v; s.da[b] = Math.max(s.t, 1e-9); s.fatto[b] = false; s.scatti[b] = (s.scatti[b] || 0) + 1;
                    if (v && b.indexOf('RP') === 0) s.rp[b] = !s.rp[b];
                    if (v && b.indexOf('KC') === 0) s.conta[b] = (s.conta[b] || 0) + 1;
                }
            });
            s.accese = {}; c.L.forEach(function (l) { if (s.alimentato(r, c.luci[l][0], c.luci[l][1])) s.accese[l] = c.viste[l] = true; });
            if (!c.fas.length) return;
            s.coppie(s.na).forEach(function (x) {
                s.corti['potenza: ' + x[0] + ' in corto con ' + x[1] + ' (chiusi ' + c.Q.filter(function (q) { return s.na[q]; }).join(', ') + ')'] = true;
            });
            if (vuoto(s.corti)) {
                var tutti = {}; c.B.forEach(function (q) { tutti[q] = s.na[q] || s.att[q]; });
                if (s.coppie(tutti).length) s.corti['potenza: ' + c.Q.filter(function (q) { return tutti[q]; }).join(', ') + ' si sovrappongono, manca un interblocco'] = true;
            }
        },
        potenza: function (chiusi) { var r = new Reti(this.c.base.p); this.c.poli.forEach(function (p) { if (chiusi[p[0]]) r.unisci(p[1], p[2]); }); return r; },
        coppie: function (chiusi) {                        // fasi in corto con questi contattori chiusi
            var c = this.c, k = c.Q.filter(function (q) { return chiusi[q]; }).join();
            c.memo = c.memo || {};
            if (!c.memo[k]) {
                var r = this.potenza(chiusi), o = [];
                for (var i = 0; i < c.fas.length; i++) for (var j = i + 1; j < c.fas.length; j++) if (r.di(c.fasi[c.fas[i]]) === r.di(c.fasi[c.fas[j]])) o.push([c.fas[i], c.fas[j]]);
                c.memo[k] = o;
            }
            return c.memo[k];
        },
        marcia: function () {
            var s = this, c = s.c, r = s.potenza(s.na), F = {}, fuori = {};
            c.fas.forEach(function (k) { F[r.di(c.fasi[k])] = k; });
            ord(c.motori).forEach(function (m) {
                var t = c.motori[m];
                [['U1', 'V1', 'W1'], ['1U', '1V', '1W'], ['2U', '2V', '2W']].forEach(function (g) {
                    if (!g.every(function (x) { return t[x]; })) return;
                    var f = g.map(function (x) { return F[r.di(t[x])]; });
                    if (f.every(Boolean) && ord(insieme(f)).length === 3) fuori[m] = true;
                });
            });
            return fuori;
        },
        guastiMotore: function () {                        // motori alimentati male con i contattori chiusi adesso
            var s = this, c = s.c, chiusi = c.Q.filter(function (q) { return s.na[q]; }).join(', ');
            if (!c.fas.length) return [];
            c.memoM = c.memoM || {};
            if (c.memoM[chiusi]) return c.memoM[chiusi];
            var r = s.potenza(s.na), F = {}, fuori = [];
            c.fas.forEach(function (k) { F[r.di(c.fasi[k])] = k; });
            Object.keys(c.motori).forEach(function (m) {
                var t = c.motori[m];
                function z(g) { return g.map(function (x) { return r.di(t[x]); }); }
                function diversi(a) { return Object.keys(insieme(a)).length; }
                [['U1', 'V1', 'W1'], ['1U', '1V', '1W'], ['2U', '2V', '2W']].forEach(function (g) {
                    if (!g.every(function (x) { return t[x]; })) return;
                    var f = z(g).map(function (x) { return F[x]; }), tutte = f.every(Boolean);
                    if (f.some(Boolean) && (!tutte || diversi(f) < 3)) {
                        var senza = g.filter(function (x, i) { return !f[i]; });
                        fuori.push(m + ' non riceve le tre fasi con ' + (chiusi || 'tutto a riposo') + ': ' + (senza.length ? 'manca ' + senza.join(', ') : 'due morsetti sulla stessa fase'));
                    } else if (tutte && g[0] === 'U1' && t.U2) {
                        var k = z(['U2', 'V2', 'W2']);
                        if (diversi(k) > 1 && k.some(function (x, i) { return !F[x] || F[x] === f[i]; })) fuori.push(m + ' alimentato senza stella ne\' triangolo completi con ' + chiusi);
                    } else if (tutte && g[0] === '2U' && diversi(z(['1U', '1V', '1W'])) !== 1) fuori.push(m + ' in alta velocita\' senza il ponte a stella completo');
                });
            });
            return (c.memoM[chiusi] = fuori);
        },
        avanza: function (durata) {
            var s = this, fine = s.t + durata, giri = 0, B = s.c.B;
            for (;;) {
                var p = Infinity;
                B.forEach(function (b) {
                    var d = s.da[b];
                    if (s.att[b]) { if (s.nc[b]) p = Math.min(p, d + APRE_NC); if (!s.na[b]) p = Math.min(p, d + CHIUDE_NA); }
                    else { if (s.na[b]) p = Math.min(p, d + APRE_NA); if (!s.nc[b]) p = Math.min(p, d + CHIUDE_NC); }
                    if (s.T[b] && !s.fatto[b] && d > 0) p = Math.min(p, d + s.T[b]);
                });
                if (p > fine + 1e-9) break;
                s.t = Math.max(s.t, p);
                B.forEach(function (b) {
                    var d = s.t - s.da[b] + 1e-9;
                    if (s.att[b]) { if (d >= APRE_NC) s.nc[b] = false; if (d >= CHIUDE_NA) s.na[b] = true; }
                    else { if (d >= APRE_NA) s.na[b] = false; if (d >= CHIUDE_NC) s.nc[b] = true; }
                    if (s.T[b] && s.da[b] > 0 && d >= s.T[b]) s.fatto[b] = true;
                });
                s.risolvi();
                if (++giri > 4000) break;
            }
            s.t = fine;
        },
        metti: function (k, v) { if (k === '24V') this.rete = v; else this.man[k] = v; this.risolvi(); },
        impulso: function (k) { this.metti(k, true); this.avanza(0.3); this.metti(k, false); this.avanza(0.3); },
        accesi: function () { var s = this; return s.c.Q.filter(function (q) { return s.att[q]; }); },
        chiave: function () {
            var s = this;
            return JSON.stringify([s.c.B.map(function (b) { return [s.att[b], s.fatto[b] && !!s.T[b]]; }), ord(s.man).map(function (k) { return s.man[k]; }),
                ord(s.rp).map(function (k) { return [k, s.rp[k]]; }), ord(s.conta).map(function (k) { return [k, Math.min(s.conta[k], 3)]; })]);
        }
    };
    function meno(a, b) { return a.filter(function (x) { return b.indexOf(x) < 0; }); }
    function incl(a, b) { return a.filter(function (x) { return b.indexOf(x) >= 0; }); }

    var MAX_STATI = 300, MAX_COMANDI = 12;            // limiti della ricerca: se li raggiunge lo scrive nelle note
    function proveLogica(c) {
        var err = new Raccolta(), avv = new Raccolta(), note = new Raccolta(), soli = {}, ordSoli = [], tenuti = {};
        var s0 = new Sim(c), long = 1; Object.keys(s0.T).forEach(function (k) { long += 3 * s0.T[k]; });
        var K = ord(c.manuali), haMot = !vuoto(c.motori);
        var pulsanti = K.filter(function (k) { return c.manuali[k] === 'pulsante_NA'; });
        var arresti = K.filter(function (k) { return ini(c.manuali[k], ['pulsante_NC', 'pulsante_emergenza']); });
        var termici = K.filter(function (k) { return k[0] === 'F'; });
        var stabili = ord(c.stabili).filter(function (k) { return termici.indexOf(k) < 0 && arresti.indexOf(k) < 0; });
        var marce = meno(pulsanti, arresti), sensori = stabili.filter(function (b) { return b[0] === 'B'; });
        s0.avanza(long);
        var visti = {}, coda = [[s0, []]], stati = [], mai = insieme(c.B), girati = {}, tagliate = 0, efficaci = {};
        visti[s0.chiave()] = true;
        function via_(v) { return v.join(' > ') || 'riposo'; }
        function solo(parte, causa, dopo, via) {
            var q = unisciElenco(parte);
            if (!soli[q]) { soli[q] = { k: [], v: {} }; ordSoli.push(q); }
            var d = soli[q]; if (!d.v[causa]) { d.k.push(causa); d.v[causa] = [{}, via_(via)]; }
            d.v[causa][0][dopo] = true;
        }
        function controlla(s, via) {
            Object.keys(s.scatti).forEach(function (b) { if (s.scatti[b]) delete mai[b]; });
            Object.keys(s.corti).forEach(function (x) { err.segna('corto circuito, ' + x, via_(via)); });
            Object.keys(s.marcia()).forEach(function (m) { girati[m] = true; });
            s.guastiMotore().forEach(function (x) { err.segna(x, via_(via)); });
        }
        var tuttiColori = ord(c.colori).map(function (l) { return c.colori[l]; });
        function lampade(s, via) {
            if (!haMot || !c.Q.length) return;
            var col = Object.keys(s.accese).map(function (l) { return c.colori[l]; }), q = s.accesi(), scatto = termici.some(function (f) { return s.man[f]; });
            function ha(x) { return col.indexOf(x) >= 0; }
            if (ha('verde') && !q.length) avv.segna('lampada verde accesa a motore fermo', via_(via));
            if (q.length && !meno(col, ['giallo', 'lampeggiante']).length) avv.segna('nessuna lampada segnala ' + q.join(', ') + ' in marcia', via_(via));
            if (!q.length && !ha('rosso') && !ha('blu')) avv.segna('nessuna lampada segnala il motore fermo', via_(via));
            if (termici.length && tuttiColori.indexOf('giallo') >= 0 && ha('giallo') !== scatto)
                avv.segna('lampada gialla ' + (scatto ? 'spenta con il termico scattato' : 'accesa senza scatto termico'), via_(via));
        }
        function otto(n, prima) {
            var parte = {};
            for (var i = 0; i < 8; i++) { n.avanza(long / 8); meno(n.accesi(), prima).forEach(function (q) { parte[q] = true; }); }
            return ord(parte);
        }
        if (s0.accesi().length) err.segna('appena data tensione, senza nessun comando, partono ' + s0.accesi().join(', '), 'riposo');
        while (coda.length && stati.length < MAX_STATI) {
            var x0 = coda.shift(), s = x0[0], via = x0[1];
            stati.push(x0); controlla(s, via); lampade(s, via);
            if (via.filter(function (x) { return !/ s$/.test(x); }).length >= MAX_COMANDI) { tagliate++; continue; }
            marce.concat(stabili, arresti).forEach(function (k) {
                [0, long].forEach(function (attesa) {
                    var n = s.copia(), passo = k; n.scatti = {};
                    if (stabili.indexOf(k) >= 0) { n.metti(k, !n.man[k]); n.avanza(0.1); passo = k + (n.man[k] ? '+' : '-'); } else n.impulso(k);
                    n.avanza(attesa);
                    controlla(n, via.concat([passo]));
                    var h = n.chiave();
                    if (!visti[h]) { visti[h] = true; coda.push([n, via.concat(attesa ? [passo, long + ' s'] : [passo])]); }
                });
            });
        }
        stati.forEach(function (x) {
            var s = x[0], via = x[1], fermo = !s.accesi().length;
            [[0.2, 'subito'], [long, 'dopo un po\'']].forEach(function (b) {
                var n = s.copia(); n.metti('24V', false); n.avanza(b[0]);
                if (n.accesi().length || !vuoto(n.marcia())) err.segna('senza 24 V~ restano eccitati ' + n.accesi().join(', '), via_(via));
                n.metti('24V', true);
                var parte = otto(n, []); controlla(n, via.concat(['24V-', '24V+']));
                if (parte.length) solo(parte, 'torna la tensione', b[1], via);
            });
            var fermati = [];
            arresti.forEach(function (a) {
                var n = s.copia(); n.metti(a, true); n.avanza(long);
                fermati = fermati.concat(meno(s.accesi(), n.accesi()));
                if (c.B.some(function (b) { return s.att[b] && !n.att[b]; })) efficaci[a] = true;
                if ((a === 'S0' || arresti.length === 1 || (a === 'S1' && Object.keys(c.motori).length < 2)) && n.accesi().length)
                    err.segna('tenendo premuto ' + a + ' restano eccitati ' + n.accesi().join(', '), via_(via));
                var prima = n.accesi(); n.metti(a, false);
                var parte = otto(n, prima); if (parte.length) solo(parte, 'si rilascia ' + a, '', via);
            });
            var resta0 = meno(s.accesi(), fermati);
            if (arresti.length && resta0.length) err.segna('nessun arresto ferma ' + resta0.join(', '), via_(via));
            termici.forEach(function (f) {
                var m0 = s.marcia(), n = s.copia(); n.metti(f, true); n.avanza(0.1); lampade(n, via.concat([f + '+']));
                var m1 = n.marcia();
                Object.keys(m0).forEach(function (m) {
                    if (!m1[m]) return;
                    var r = n.potenza(n.na), F = {}, capi = c.capi[f] || {}, t = c.motori[m];
                    c.fas.forEach(function (k) { F[r.di(c.fasi[k])] = true; });
                    if (Object.keys(t).some(function (k) { return k !== 'PE' && capi[c.base.di(t[k])]; }) && Object.keys(capi).some(function (z) { return F[r.di(z)]; }))
                        err.segna(f + ' scatta ma ' + m + ' continua a girare', via_(via));
                });
                [[0.2, 'subito'], [long, 'dopo un po\'']].forEach(function (b) {
                    var k = n.copia(); k.avanza(b[0]); var prima = k.accesi(); k.metti(f, false);
                    var parte = otto(k, prima); if (parte.length) solo(parte, 'si ripristina ' + f, b[1], via);
                });
            });
            if (fermo && via.length <= 2) {
                marce.forEach(function (p) {
                    var n = s.copia(); n.metti(p, true); n.avanza(long);
                    if (n.accesi().length) {
                        var k = n.copia(); k.metti('24V', false); k.avanza(long); k.metti('24V', true); k.avanza(long);
                        if (k.accesi().length && !tenuti[p]) tenuti[p] = via_(via);
                        return;
                    }
                    marce.concat(stabili).forEach(function (q) {
                        if (q === p) return;
                        var z = s.copia(), k = n.copia(), mar = marce.indexOf(q) >= 0;
                        [z, k].forEach(function (x) { x.metti(q, !x.man[q]); x.avanza(0.3); if (mar) { x.metti(q, false); x.avanza(0.3); } });
                        var nuovi = meno(k.accesi(), z.accesi());
                        z.metti(p, true); z.avanza(0.3);
                        if (incl(z.accesi(), nuovi).length) avv.segna('con ' + p + ' gia\' premuto, ' + (mar ? 'premendo' : 'cambiando') + ' ' + q + ' parte subito ' + nuovi.join(', '), via_(via));
                    });
                });
                marce.forEach(function (p) {               // riarmo tenuto premuto mentre si sblocca l'emergenza
                    arresti.filter(function (a) { return ini(c.manuali[a], ['pulsante_emergenza']); }).forEach(function (a) {
                        var n = s.copia(); n.metti(p, true); n.avanza(0.3); n.metti(a, true); n.avanza(long);
                        var prima = copia(n.att); n.metti(a, false); n.avanza(0.5);
                        var k = n.copia(); k.metti(p, false); k.avanza(0.3);
                        var mem = c.B.filter(function (b) { return b.indexOf('KA') === 0 && n.att[b] && !prima[b] && k.att[b]; });
                        if (mem.length && !n.accesi().length) note.segna('con ' + p + ' tenuto premuto, sbloccando ' + a + ' si riarma subito ' + mem.join(', ') + ': il circuito non controlla che ' + p + ' sia stato rilasciato', via_(via));
                    });
                });
                marce.forEach(function (p, i) {
                    marce.slice(i + 1).forEach(function (q) {
                        var n = s.copia(); n.man[p] = true; n.metti(q, true);
                        var x = c.fas.length ? n.coppie(n.att).map(function (y) { return y.join('-'); }).sort() : [];
                        if (x.length) note.segna(p + ' e ' + q + ' premuti nello stesso istante eccitano insieme ' + n.accesi().join(', ') + ': corto ' + x.join(', ') + ' se chiudono tutti (serve l\'interblocco meccanico)', via_(via));
                        n = s.copia(); n.man[p] = true; n.metti(q, true); n.avanza(0.5);
                        if (n.accesi().length && arresti.indexOf('S0') >= 0) {
                            var k = n.copia(); k.metti('S0', true); k.avanza(long); k.metti('S0', false); k.avanza(0.5);
                            if (k.accesi().length) avv.segna('con ' + p + ' e ' + q + ' tenuti premuti, sbloccando S0 riparte ' + k.accesi().join(', '), via_(via));
                        }
                    });
                });
            }
            if (!stabili.some(function (b) { return s.man[b]; })) stabili.forEach(function (b) {
                var fine = [0.3, long].map(function (d) {
                    var n = s.copia(); n.metti(b, true); n.avanza(d);
                    var tagliati = ord(n.T).filter(function (k) { return n.att[k] && !n.fatto[k] && !s.att[k] && c.tipoKt[k] === 'on'; });
                    n.metti(b, false); n.avanza(0.3);
                    return [c.B.filter(function (k) { return n.att[k] && k.indexOf('KA') === 0; }), tagliati.filter(function (k) { return !n.att[k]; })];
                });
                var resta = meno(fine[0][0], fine[1][0]);
                if (fine[0][1].length && resta.length) avv.segna(b + ' azionato per poco: ' + fine[0][1].join(', ') + ' si azzera prima della fine e resta eccitato ' + resta.join(', '), via_(via));
            });
            if (via.length <= 2 && sensori.length > 1 && !sensori.some(function (b) { return s.man[b]; })) {
                var giri = function (tieni) { var n = s.copia(); n.scatti = {}; tieni.forEach(function (b) { n.metti(b, !n.man[b]); n.avanza(0.3); }); n.avanza(6 * long); return n.scatti; };
                var uno = {}; sensori.forEach(function (b) { uno[b] = giri([b]); });
                sensori.forEach(function (p) { sensori.forEach(function (q) {
                    if (p === q) return;
                    var k = giri([p, q]), rip = ord(k).filter(function (b) { return k[b] >= 6 && k[b] - Math.max(uno[p][b] || 0, uno[q][b] || 0) >= 4; });
                    if (rip.length) note.segna('con ' + p + ' e poi ' + q + ' bloccati insieme il ciclo si ripete senza fine (' + rip.join(', ') + ')', via_(via));
                }); });
            }
        });
        stati.forEach(function (x) {
            var n = x[0].copia(); n.scatti = {}; n.avanza(1);
            Object.keys(n.scatti).forEach(function (b) { if (n.scatti[b] > 8) err.segna(b + ' vibra: ' + n.scatti[b] + ' scatti in 1 s', via_(x[1])); });
        });
        ordSoli.forEach(function (q) {
            var d = soli[q], g = {}, o = [];
            d.k.forEach(function (causa) {
                var v = d.v[causa], k = Object.keys(v[0]);
                if (!g[v[1]]) { g[v[1]] = []; o.push(v[1]); }
                g[v[1]].push(causa + (k.length === 1 && k[0] === 'subito' ? ' subito' : ''));
            });
            o.forEach(function (via) { avv.segna(q + ' parte da solo quando: ' + g[via].join('; '), via); });
        });
        if (!vuoto(tenuti)) {
            var tk = ord(tenuti), dove = tk.map(function (p) { return tenuti[p]; }).sort(function (a, b) { return a.length - b.length; })[0];
            note.segna('con ' + tk.join(' o ') + ' tenuto premuto riparte al ritorno della tensione', dove);
        }
        arresti.forEach(function (a) { if (a && !efficaci[a] && ord(mai).length < c.B.length) err.segna(a + ' non ferma niente in nessuno degli stati provati', 'riposo'); });
        if (c.bobine[''] || c.luci[''] || c.manuali['']) err.segna('mancano delle sigle: bobine, contatti e comandi senza sigla non si possono abbinare', 'riposo');
        var tutto = new Reti(c.base.p), s1 = new Sim(c);
        c.contatti.forEach(function (x) { tutto.unisci(x[3], x[4]); });
        c.sensori.forEach(function (x) {
            var m = c.alimentaSensore(tutto, x[1], x[3]);
            if (m) err.segna(x[0] + ' non e\' alimentato: ' + m, 'riposo'); else tutto.unisci(x[1], x[2]);
        });
        ord(mai).forEach(function (b) {
            if (!b) return;
            if (s1.alimentato(tutto, c.bobine[b][0], c.bobine[b][1])) note.segna(b + ' non si e\' mai eccitato nelle prove: forse servono piu\' comandi insieme o ripetuti, provarlo a parte', 'riposo');
            else err.segna(b + ' non puo\' eccitarsi: manca un collegamento nel suo ramo', 'riposo');
        });
        c.L.forEach(function (l) { 
            if (!l || c.viste[l]) return;
            if (s1.alimentato(tutto, c.luci[l][0], c.luci[l][1])) note.segna(l + ' non si e\' mai accesa nelle prove: forse servono piu\' comandi insieme o ripetuti, provarla a parte', 'riposo');
            else err.segna(l + ' non puo\' accendersi: manca un collegamento nel suo ramo', 'riposo');
        });
        if (c.fas.length) ord(c.motori).forEach(function (m) {
            if (girati[m]) return;
            if (c.Q.some(function (q) { return mai[q]; })) note.segna(m + ' non ha mai girato nelle prove: provarlo a parte', 'riposo');
            else if (!err.inizia(m + ' ')) err.segna(m + ' non gira mai, anche con i contattori chiusi: controllare il circuito di potenza', 'riposo');
        });
        if (coda.length || tagliate) note.segna('ricerca non completa: fermata a ' + stati.length + ' stati, con ' + MAX_COMANDI + ' comandi di fila al massimo; il resto va provato a parte', 'riposo');
        if (!vuoto(c.sconosciuti)) note.segna('simboli non simulati: ' + ord(c.sconosciuti).join(', '), 'riposo');
        return { err: err, avv: avv, note: note, n: stati.length };
    }

    // ================================================================ IMPIANTI CIVILI
    var T_SCALE = 3, MAX_CIVILI = 3000, SEQ = [[0, 0], [0, 1], [1, 0], [1, 1]], NOMI_SEL = ['AUTO', '0', 'MAN'];
    var CIV = [['sorgente', 'rete', 'L N PE'], ['interruttore_unipolare', 'int', 'a b'], ['interruttore_bipolare', 'bip', 'L N L2 N2'],
        ['1_deviatore', 'dev', 'C 1 2'], ['deviatore', 'dev', '1 2 C'], ['invertitore', 'inv', 'A B C D'], ['pulsante_civile', 'pul', 'a b'],
        ['selettore_3', 'sel', '13 23 14 24'], ['punto_luce', 'luce', '1 2'], ['lampada_spia', 'spia', '1 2'], ['ronzatore', 'suono', '1 2'],
        ['suoneria', 'suono', '1 2'], ['presa_2P', 'presa', '1 PE 2'], ['terre', 'terra', 'PE'], ['nodo', 'nodo', 'x'],
        ['1_crepuscolar', 'crep', 'U L N'], ['reloj-prog', 'prog', 'L N'], ['comm_par_horl', 'prog', 'a b'],
        ['trasformatore', 'trafo', 'N L PE m p'], ['bobina_rele_passo', 'rp', 'A1 A2'], ['contatto_rele_passo', 'rp', 'a b'],
        ['relais_tempo', 'scale', 'L P N N'], ['contatto_NA_ritardato_apertura', 'scale', 'a b'], ['modulo_stringa', 'dc', '+ -'],
        ['batteria', 'dc', '+ -'], ['regolatore', 'reg', 'V+ V- B+ B-'], ['refrigerateur', 'utenza', '2 1 PE']];
    var CARICHI = ['luce', 'spia', 'suono', 'presa', 'utenza'], PER_NOME = ['dev', 'inv', 'sel'];

    function ruolo(sp, nome) {
        var n = nome.trim().replace('−', '-');
        function da(o) { return o[n]; }
        if (n === 'PE') return 'PE';
        if (['rete', 'dev', 'inv', 'sel'].indexOf(sp) >= 0) return n;
        if (sp === 'bip') return n === 'L' || n === 'N' ? n : n[0] + '2';
        if (sp === 'int') return n === 'L' || n === '1' ? 'a' : 'b';
        if (sp === 'pul') return da({ '13': 'a', '14': 'b' });
        if (CARICHI.indexOf(sp) >= 0) return da({ A1: '1', X1: '1', L: '1', A2: '2', X2: '2', N: '2' }) || (n[0] === 'N' || n === '12b' ? '2' : '1');
        if (sp === 'crep') return da({ L: 'L', N: 'N', L1: 'U' });
        if (sp === 'prog') return da({ L: 'L', N: 'N' }) || (n.indexOf('COM') >= 0 ? 'a' : n.indexOf('NO') >= 0 ? 'b' : undefined);
        if (sp === 'trafo') return da({ L: 'L', N: 'N', '12a': 'p', '12b': 'm' });
        if (sp === 'rp') return n === 'A1' || n === 'A2' ? n : 'u' + n;
        if (sp === 'scale') return da({ L: 'L', N: 'N', P: 'P', R: 'b' });
        if (sp === 'reg') return da({ 'PV+': 'V+', 'PV-': 'V-', 'BAT+': 'B+', 'BAT-': 'B-' });
        return n;
    }

    function Impianto(f, funz) {
        var s = this; s.titolo = f.titolo; s.base = new Reti(); s.app = {}; s.ignoti = {}; s.pe = []; s.funz = funz || null;
        f.F.forEach(function (w) { s.base.unisci(w.a, w.b); });
        f.E.slice().sort(function (a, b) { return a.px - b.px || (a.uuid < b.uuid ? -1 : 1); }).forEach(function (e) {
            if (funz) s.montaggio(e); else s.funzionale(e);
        });
        Object.keys(s.app).forEach(function (k) { if (!s.app[k].sp) delete s.app[k]; });
        s.K = ord(s.app); s.per = {}; s.K.forEach(function (k) { var q = s.app[k].sp; (s.per[q] = s.per[q] || []).push(k); });
        s.carichi = s.K.filter(function (k) { return CARICHI.indexOf(s.app[k].sp) >= 0; });
    }
    Impianto.prototype = {
        di: function (sp) { return this.per[sp] || []; },
        metti: function (k, sp, d) { var x = this.app[k] = this.app[k] || { sp: null, d: {}, con: [] }; x.sp = sp || x.sp; Object.assign(x.d, d); },
        funzionale: function (e) {
            var s = this, d = {}, M = e.M, g = e.sigla;
            if (M[0].nome === 'DC+') { M.forEach(function (m) { d[m.nome.replace('−', '-')] = m.z; }); return s.metti(g, 'inverter', d); }
            if (M.some(function (m) { return m.nome.indexOf('rete ') === 0; })) { M.forEach(function (m) { d[m.nome] = m.z; }); return s.metti(g, 'scambio', d); }
            var r = CIV.filter(function (x) { return e.k.indexOf(x[0]) === 0; })[0], nomi = r ? r[2].split(' ') : [];
            if (!r || nomi.length > M.length) { s.ignoti[(g || 'senza sigla') + ' (' + e.k + ')'] = true; return; }
            var sp = r[1];
            if (sp === 'nodo') return;
            if (sp === 'terra') { s.pe.push([g, M[0].z]); return s.metti(g.replace('PE ', ''), null, { PE: M[0].z }); }
            if (sp === 'rp' && nomi[0] === 'a') { s.metti(g, 'rp', {}); s.app[g].con.push([M[0].z, M[1].z]); return; }
            nomi.forEach(function (q, i) { if (PER_NOME.indexOf(sp) >= 0 && M[i].nome) q = M[i].nome; d[d[q] ? q + '_' : q] = M[i].z; });
            s.metti(g, sp, d);
        },
        montaggio: function (e) {
            var s = this, g = e.sigla, d = {};
            if (g.indexOf('PE ') === 0) { s.pe.push([g, e.M[0].z]); return; }
            if (!s.funz.app[g]) { s.ignoti[(g || 'senza sigla') + ' (nel montaggio ma non nel funzionale)'] = true; return; }
            var sp = s.funz.app[g].sp;
            e.M.forEach(function (m) {
                var q = sp === 'inverter' ? m.nome.replace('−', '-') : sp === 'scambio' ? m.nome : ruolo(sp, m.nome);
                if (q) d[q] = m.z;
            });
            if (sp === 'rp') {
                var con = [[d.u1 || d.A1, d.u2]]; if (d.u4) con.push([d.u3 || d.A1, d.u4]);
                var dd = {}; if (d.A1) dd.A1 = d.A1; if (d.A2) dd.A2 = d.A2;
                s.app[g] = { sp: 'rp', d: dd, con: con.filter(function (c) { return c[0] && c[1]; }) }; return;
            }
            if (sp === 'scale' && d.L) d.a = d.L;
            s.metti(g, sp, d);
        }
    };

    function Civ(imp) {
        var s = this; s.i = imp; s.t = 0; s.st = {};
        ['int', 'bip', 'dev', 'inv', 'pul'].forEach(function (q) { imp.di(q).forEach(function (k) { s.st[k] = 0; }); });
        imp.di('sel').forEach(function (k) { s.st[k] = 1; });
        s.st.RETE = 1;
        if (imp.di('crep').length) s.st.BUIO = 0;
        if (imp.di('prog').length) s.st.ORA = 0;
        if (imp.di('inverter').length) s.st.INV = 1;
        s.rp = {}; s.bob = {}; s.kt = {};
        imp.di('rp').forEach(function (k) { s.rp[k] = 0; s.bob[k] = false; });
        imp.di('scale').forEach(function (k) { s.kt[k] = null; });
        s.risolvi();
    }
    Civ.prototype = {
        copia: function () { var n = Object.create(Civ.prototype), s = this; Object.keys(s).forEach(function (k) { n[k] = s[k]; }); ['st', 'rp', 'bob', 'kt', 'accesi'].forEach(function (k) { n[k] = copia(s[k]); }); return n; },
        chiave: function () { var s = this; return JSON.stringify([ord(s.st).map(function (k) { return s.st[k]; }), ord(s.rp).map(function (k) { return s.rp[k]; }), ord(s.kt).map(function (k) { return s.kt[k] !== null; })]); },
        contatti: function (vivi, usa) {
            var s = this;
            s.i.K.forEach(function (k) {
                var x = s.i.app[k], d = x.d, v = s.st[k], c = [];
                switch (x.sp) {
                    case 'int': case 'pul': if (v) c = [['a', 'b']]; break;
                    case 'bip': if (v) c = [['L', 'L2'], ['N', 'N2']]; break;
                    case 'dev': c = [['C', v ? '2' : '1']]; break;
                    case 'inv': c = v ? [['A', 'D'], ['B', 'C']] : [['A', 'C'], ['B', 'D']]; break;
                    case 'sel': c = [[['13', '14']], [], [['23', '24']]][v]; break;
                    case 'crep': if (vivi[k] && s.st.BUIO) c = [['L', 'U']]; break;
                    case 'prog': if (vivi[k] && s.st.ORA) c = [['a', 'b']]; break;
                    case 'scale': if (vivi[k] && s.kt[k] !== null) c = [['a', 'b']]; break;
                    case 'scambio': c = s.st.RETE ? [['rete L', 'uscita L'], ['rete N', 'uscita N']] : [['inv L', 'uscita L'], ['inv N', 'uscita N']]; break;
                    case 'rp': var q = x.con.length === 2 ? SEQ[s.rp[k] % 4] : [s.rp[k] % 2]; x.con.forEach(function (p, i) { if (q[i]) usa(p[0], p[1]); }); break;
                }
                c.forEach(function (p) { if (d[p[0]] && d[p[1]]) usa(d[p[0]], d[p[1]]); });
            });
        },
        sorgenti: function () {
            var s = this, o = [];
            s.i.K.forEach(function (k) {
                var x = s.i.app[k], d = x.d;
                if (x.sp === 'rete') o.push(['rete', d.L, d.N]);
                else if (x.sp === 'trafo') o.push([k + ' secondario', d.p, d.m]);
                else if (x.sp === 'inverter') o.push(['inverter', d['AC L'], d['AC N']]);
                else if (x.sp === 'dc') o.push([k === 'G3' || k === 'G4' ? 'batteria' : 'FV', d['+'], d['-']]);
            });
            return o;
        },
        risolvi: function () {
            var s = this, vivi = {}, S = s.sorgenti(), app = s.i.app, r, attive;
            function tra(a, b) {
                var x = r.di(a), y = r.di(b);
                if (x === y) return null;
                for (var i = 0; i < S.length; i++) if (attive[S[i][0]]) {
                    var p = r.di(S[i][1]), m = r.di(S[i][2]);
                    if ((x === p && y === m) || (x === m && y === p)) return [S[i][0], x === p];
                }
                return null;
            }
            for (var giro = 0; giro < 12; giro++) {
                r = new Reti(s.i.base.p); s.contatti(vivi, function (a, b) { r.unisci(a, b); });
                attive = { batteria: true }; if (s.st.RETE) attive.rete = true;
                s.i.di('trafo').forEach(function (k) { if (tra(app[k].d.L, app[k].d.N)) attive[k + ' secondario'] = true; });
                s.i.di('inverter').forEach(function (k) { var t = tra(app[k].d['DC+'], app[k].d['DC-']); if (s.st.INV && t && t[0] === 'batteria' && t[1]) attive.inverter = true; });
                var nuovi = {}, cambia = false;
                ['crep', 'prog', 'scale'].forEach(function (q) { s.i.di(q).forEach(function (k) { var d = app[k].d; if (d.L && d.N && tra(d.L, d.N)) nuovi[k] = true; }); });
                if (ord(nuovi).join() !== ord(vivi).join()) cambia = true;
                s.i.di('scale').forEach(function (k) {
                    var d = app[k].d, prima = s.kt[k];
                    if (!nuovi[k]) s.kt[k] = null;
                    else if (r.di(d.P) === r.di(d.L)) s.kt[k] = 'p';
                    else if (prima === 'p') s.kt[k] = s.t + T_SCALE;
                    if (prima !== s.kt[k]) cambia = true;
                });
                s.i.di('rp').forEach(function (k) {
                    var x = app[k], v = !!(x.d.A1 && x.d.A2 && tra(x.d.A1, x.d.A2));
                    if (v && !s.bob[k]) { s.rp[k] = (s.rp[k] + 1) % (x.con.length === 2 ? 4 : 2); cambia = true; }
                    s.bob[k] = v;
                });
                vivi = nuovi;
                if (!cambia) break;
            }
            s.r = r; s.tra = tra; s.attive = attive; s.accesi = {};
            s.i.carichi.forEach(function (k) { var d = app[k].d, t = d['1'] && d['2'] && tra(d['1'], d['2']); if (t) s.accesi[k] = t[0]; });
        },
        metti: function (k, v) { this.st[k] = v; this.risolvi(); },
        aspetta: function (dt) { var s = this; s.t += dt; Object.keys(s.kt).forEach(function (k) { if (typeof s.kt[k] === 'number' && s.t >= s.kt[k] - 1e-9) s.kt[k] = null; }); s.risolvi(); },
        esegui: function (p) {
            if (p === 'attesa') return this.aspetta(T_SCALE + 1);
            var q = p.split('='), k = q[0];
            if (q.length > 1) return this.metti(k, Number(q[1]));
            if (this.i.di('pul').indexOf(k) >= 0) { this.metti(k, 1); this.metti(k, 0); } else this.metti(k, 1 - this.st[k]);
        },
        difetti: function () {
            var s = this, r = s.r, E = [], N = [], app = s.i.app, S = s.sorgenti(), eti = {}, z0 = [];
            S.forEach(function (x) { [['+', x[1]], ['-', x[2]]].forEach(function (q) { var z = r.di(q[1]); if (!eti[z]) { eti[z] = {}; z0.push(z); } eti[z][x[0] + '|' + q[0]] = x[0]; }); });
            var k0 = s.i.di('rete').filter(function (k) { return app[k].d.PE; })[0], pe = k0 ? r.di(app[k0].d.PE) : null;
            z0.forEach(function (z) {
                var nomi = ord(insieme(Object.keys(eti[z]).map(function (q) { return eti[z][q]; })));
                nomi.forEach(function (n) { if (eti[z][n + '|+'] && eti[z][n + '|-']) E.push('corto circuito: i due poli di ' + n + ' si toccano'); });
                if (nomi.length > 1) E.push('circuiti diversi collegati tra loro: ' + nomi.join(' e '));
                if (z === pe) E.push('il PE tocca un conduttore attivo di ' + nomi.join(', '));
            });
            var fase = {}; if (s.st.RETE) S.forEach(function (x) { if (x[0] === 'rete') fase[r.di(x[1])] = true; });
            var haFase = !vuoto(fase), lam = s.i.carichi.filter(function (k) { return app[k].d['1'] && app[k].d['2']; });
            lam.forEach(function (k) {
                var d = app[k].d;
                if (s.accesi[k]) { if ((s.accesi[k] === 'rete' || s.accesi[k] === 'inverter') && !s.tra(d['1'], d['2'])[1]) E.push('fase e neutro scambiati su ' + k); return; }
                if (fase[r.di(d['1'])] || fase[r.di(d['2'])]) E.push(k + ' e\' spento ma resta sulla fase: il comando interrompe il neutro');
                var q = new Reti(r.p); lam.forEach(function (j) { if (j !== k) q.unisci(app[j].d['1'], app[j].d['2']); });
                var a = q.di(d['1']), b = q.di(d['2']);
                if (a !== b && S.some(function (x) { var p = q.di(x[1]), m = q.di(x[2]); return s.attive[x[0]] && ((a === p && b === m) || (a === m && b === p)); })) E.push(k + ' e\' in serie con un altro carico');
            });
            s.i.di('crep').concat(s.i.di('scale'), s.i.funz ? s.i.di('prog') : []).forEach(function (k) {
                var x = s.st.RETE ? s.tra(app[k].d.L, app[k].d.N) : null; if (x && !x[1]) E.push('fase e neutro scambiati su ' + k);
            });
            s.i.di('crep').forEach(function (k) { if (haFase && !s.st.BUIO && fase[r.di(app[k].d.U)]) N.push('con il bypass chiuso la fase arriva anche sull\'uscita di ' + k + ': verificare che lo accetti'); });
            s.i.di('scale').forEach(function (k) { if (haFase && s.kt[k] === null && fase[r.di(app[k].d.b)]) E.push('l\'uscita di ' + k + ' riceve la fase senza passare dal temporizzatore'); });
            s.i.di('prog').forEach(function (k) { if (haFase && !s.st.ORA && r.di(app[k].d.a) === r.di(app[k].d.b)) N.push('con il contatto aperto la fase arriva anche sull\'uscita di ' + k + ': verificare che lo accetti'); });
            s.i.di('rp').forEach(function (k) { var d = app[k].d; if (haFase && !s.bob[k] && d.A1 && d.A2 && (fase[r.di(d.A1)] || fase[r.di(d.A2)])) N.push('a pulsanti aperti il filo dei pulsanti di ' + k + ' e\' in tensione attraverso la bobina'); });
            return [E, N];
        },
        parole: function () {
            var s = this, o = [];
            ord(s.st).forEach(function (k) {
                var v = s.st[k], sp = s.i.app[k] ? s.i.app[k].sp : '';
                if (k === 'RETE') { if (!v || s.i.di('scambio').length) o.push('rete ' + (v ? 'presente' : 'assente')); }
                else if (k === 'INV') o.push('inverter ' + (v ? 'pronto' : 'spento'));
                else if (k === 'BUIO') o.push(v ? 'buio' : 'luce');
                else if (k === 'ORA') o.push('programma ' + (v ? 'attivo' : 'non attivo'));
                else if (sp === 'sel') o.push(k + '=' + NOMI_SEL[v]);
                else if (sp === 'dev') o.push(k + ' su ' + (v + 1));
                else if (sp === 'inv') o.push(k + ' ' + (v ? 'incrociato' : 'diritto'));
                else if (sp === 'pul') { if (v) o.push(k + ' premuto'); }
                else o.push(k + ' ' + (v ? 'chiuso' : 'aperto'));
            });
            Object.keys(s.rp).forEach(function (k) { var q = s.i.app[k].con.length === 2 ? SEQ[s.rp[k] % 4] : [s.rp[k] % 2]; o.push(k + ' contatti ' + q.map(function (x) { return x ? 'chiuso' : 'aperto'; }).join('-')); });
            Object.keys(s.kt).forEach(function (k) { o.push(k + ' ' + (s.kt[k] === null ? 'a riposo' : 'attivo')); });
            return o.join(', ');
        },
        comandi: function () {
            var s = this, o = [];
            ord(s.st).forEach(function (k) {
                if (s.i.app[k] && s.i.app[k].sp === 'sel') [0, 1, 2].forEach(function (v) { if (v !== s.st[k]) o.push(k + '=' + v); });
                else if (k !== 'RETE' || s.i.di('scambio').length) o.push(k);
            });
            if (s.i.di('scale').length) o.push('attesa');
            return o;
        }
    };
    function statiCiv(imp) {
        var s0 = new Civ(imp), visti = {}, coda = [[s0, []]], o = []; visti[s0.chiave()] = true;
        while (coda.length && o.length < MAX_CIVILI) {
            var x = coda.shift(); o.push(x);
            x[0].comandi().forEach(function (p) { var n = x[0].copia(); n.esegui(p); var h = n.chiave(); if (!visti[h]) { visti[h] = true; coda.push([n, x[1].concat([p])]); } });
        }
        imp.tagliata = coda.length > 0;
        return o;
    }
    var SERVE = { int: 'a b', bip: 'L N L2 N2', dev: 'C 1 2', inv: 'A B C D', pul: 'a b', sel: '13 14 23 24', luce: '1 2', spia: '1 2', suono: '1 2', presa: '1 2 PE',
        utenza: '1 2', crep: 'L N U', prog: 'L N a b', trafo: 'L N p m', rp: 'A1 A2', scale: 'L N P a b', rete: 'L N', dc: '+ -' };
    var COPPIE = { int: 'a b', pul: 'a b', bip: 'L L2|N N2', dev: 'C 1|C 2|1 2', sel: '13 14|23 24', inv: 'A B|C D|A C|A D|B C|B D', prog: 'a b', scale: 'a b|L P', crep: 'L U' };
    function difettiFissi(imp, segna) {
        var B = function (z) { return imp.base.di(z); }, ins = {}, x0 = imp.di('rete').map(function (k) { return imp.app[k].d.PE; })[0];
        function metti(z) { var q = B(z); (ins[q] = ins[q] || {})[z] = true; }
        function solo(z) { return Object.keys(ins[B(z)]).length === 1; }
        imp.K.forEach(function (k) { var x = imp.app[k]; Object.keys(x.d).forEach(function (q) { metti(x.d[q]); }); x.con.forEach(function (c) { c.forEach(metti); }); });
        imp.K.forEach(function (k) {
            var x = imp.app[k], d = x.d, sp = x.sp;
            if ((COPPIE[sp] || '').split('|').some(function (c) { c = c.split(' '); return c.length === 2 && B(d[c[0]]) === B(d[c[1]]); }) || x.con.some(function (c) { return B(c[0]) === B(c[1]); }))
                segna(k + ' e\' ponticellato: i suoi morsetti sono gia\' collegati tra loro');
            var soli = Object.keys(d).filter(function (q) { return q !== 'PE' && solo(d[q]); });
            if (soli.length || x.con.some(function (c) { return solo(c[0]) || solo(c[1]); }))
                segna(k + ': morsetto non collegato a nessun altro apparecchio' + (soli.length && ['dev', 'inv', 'sel', 'bip', 'dc', 'rp'].indexOf(sp) >= 0 ? ' (' + soli.join(', ') + ')' : ''));
            if (d.N_ && B(d.N) !== B(d.N_)) segna(k + ': un morsetto del neutro non e\' collegato');
            if (sp === 'dc' && imp.di('reg').length) {
                var r = imp.app[imp.di('reg')[0]].d, g = k === 'G3' || k === 'G4' ? 'B' : 'V';
                ['+', '-'].forEach(function (p) { if (d[p] && r[g + p] && B(d[p]) !== B(r[g + p])) segna(k + ': il polo ' + p + ' non arriva al regolatore'); });
            }
        });
        imp.K.forEach(function (k) {
            var x = imp.app[k];
            if (x.sp === 'luce' && !x.d.PE) segna(k + ' non ha il morsetto PE');
            else if (x.sp !== 'rete' && x.d.PE && (!x0 || B(x.d.PE) !== B(x0))) segna('il PE non arriva a ' + k);
        });
        imp.pe.forEach(function (p) { if (p[0].indexOf('riserva') >= 0 && (!x0 || B(p[1]) !== B(x0))) segna('il ' + p[0] + ' non e\' collegato'); });
    }
    function diversi(a, b) {
        function reti(i) {
            var g = {}, o = {};
            i.K.forEach(function (k) {
                if (['rete', 'luce', 'spia', 'presa', 'bip', 'dev', 'inv', 'sel', 'crep', 'dc', 'inverter', 'scambio', 'utenza'].indexOf(i.app[k].sp) < 0) return;
                Object.keys(i.app[k].d).forEach(function (q) { var z = i.base.di(i.app[k].d[q]); (g[z] = g[z] || []).push(k + ':' + q); });
            });
            Object.keys(g).forEach(function (z) { var t = g[z].sort().join(); g[z].forEach(function (x) { o[x] = t; }); });
            return o;
        }
        var A = reti(a), B = reti(b);
        return ord(A).filter(function (x) { return !/:PE$/.test(x) && B[x] !== undefined && A[x] !== B[x]; });
    }
    function proveCivili(a, b) {
        var err = new Raccolta(), note = new Raccolta(), n = 0, tab = [];
        [a, b].forEach(function (imp) {
            if (!imp || err.fermo) return;
            var dove = imp === a ? 'funzionale: ' : 'montaggio: ', manca = [];
            imp.K.forEach(function (k) {
                var x = imp.app[k], m = (SERVE[x.sp] || '').split(' ').filter(function (q) { return q && !x.d[q]; });
                if (m.length) manca.push(k + ': morsetti non riconosciuti (' + m.join(', ') + ')'); else if (x.sp === 'rp' && !x.con.length) manca.push(k + ': nessun contatto riconosciuto');
            });
            manca.forEach(function (x) { err.segna(dove + x, 'lettura'); });
            if (!vuoto(imp.ignoti)) note.segna(dove + 'non simulati ' + ord(imp.ignoti).join(', '), 'lettura');
            if (manca.length) { err.fermo = true; return; }
            difettiFissi(imp, function (x) { err.segna(dove + x, 'tutti gli stati'); });
            var st = statiCiv(imp);
            if (imp.tagliata) note.segna(dove + 'ricerca non completa: fermata a ' + st.length + ' stati; il resto va provato a parte', 'lettura');
            var pul = imp.di('pul'), acc = {}, spe = {}, vivi = {}, eff = {}; n = n || st.length;
            if (imp === a) tab = st;
            st.forEach(function (x) {
                var s = x[0], C = [[]];
                pul.forEach(function (p, i) { C.push([p]); pul.slice(i + 1).forEach(function (q) { C.push([p, q]); }); });
                C.forEach(function (c) {
                    var m = s; if (c.length) { m = s.copia(); c.forEach(function (p) { m.metti(p, 1); }); }
                    var D = m.difetti(), w = m.parole();
                    D[0].forEach(function (e) { err.segna(dove + e, w); }); D[1].forEach(function (e) { note.segna(e, w); });
                    if (!c.length) imp.K.forEach(function (k) { var d = imp.app[k].d; if (d.L && d.N && m.tra(d.L, d.N)) vivi[k] = true; });
                    imp.carichi.forEach(function (k) { (m.accesi[k] ? acc : spe)[k] = true; });
                });
            });
            st.forEach(function (x) {
                var s = x[0], A = ord(s.accesi).join(), luci = imp.di('luce');
                imp.di('sel').forEach(function (k) {
                    if (!s.st.RETE) return;
                    var no = luci.filter(function (l) { return !s.accesi[l]; }), si = luci.filter(function (l) { return s.accesi[l]; });
                    if (s.st[k] === 2 && no.length) err.segna(dove + 'con ' + k + ' in MAN non si accende ' + no.join(', '), s.parole());
                    if (s.st[k] === 1 && si.length) err.segna(dove + 'con ' + k + ' su 0 resta acceso ' + si.join(', '), s.parole());
                });
                s.comandi().forEach(function (p) {
                    var k = p.split('=')[0], m = s.copia(), sp = imp.app[k] ? imp.app[k].sp : ''; m.esegui(p);
                    if ((sp === 'dev' || sp === 'inv') && ord(m.accesi).join() === A) err.segna(dove + 'cambiando ' + k + ' la luce non cambia', s.parole());
                    if (sp === 'pul') { m = s.copia(); m.metti(k, 1); }
                    eff[k] = eff[k] || ord(m.accesi).join() !== A || JSON.stringify(m.rp) !== JSON.stringify(s.rp) || JSON.stringify(m.kt) !== JSON.stringify(s.kt);
                });
                var v = s.copia(); v.metti('RETE', 0);
                if (!vuoto(v.accesi) && !imp.di('scambio').length) err.segna(dove + 'senza rete resta acceso ' + ord(v.accesi).join(', '), s.parole());
                v.metti('RETE', 1);
                if (s.st.RETE && ord(v.accesi).join() !== A && !imp.di('scale').length) note.segna(dove + 'quando torna la tensione cambia lo stato delle lampade', s.parole());
            });
            imp.di('crep').concat(imp.di('prog'), imp.di('trafo'), imp.di('scale')).forEach(function (k) { if (!vivi[k]) err.segna(dove + k + ' non e\' mai alimentato', 'tutti gli stati'); });
            imp.carichi.forEach(function (k) {
                if (!acc[k]) err.segna(dove + k + ' non si accende mai', 'tutti gli stati');
                if (!spe[k] && imp.app[k].sp !== 'presa') err.segna(dove + k + ' non si spegne mai', 'tutti gli stati');
            });
            ord(eff).forEach(function (k) { if (!eff[k] && ['attesa', 'RETE', 'INV'].indexOf(k) < 0) err.segna(dove + k + ' non ha effetto in nessuno stato', 'tutti gli stati'); });
        });
        if (b && !err.fermo) {
            var manca = meno(a.K, b.K); manca.forEach(function (k) { err.segna('montaggio: manca ' + k, 'lettura'); });
            if (!manca.length) {
                diversi(a, b).forEach(function (k) { err.segna('montaggio e funzionale collegano ' + k + ' in modo diverso', 'fili'); });
                tab.forEach(function (z) {
                    var x = new Civ(a), y = new Civ(b); z[1].forEach(function (p) { x.esegui(p); y.esegui(p); });
                    var X = ord(x.accesi).join(', '), Y = ord(y.accesi).join(', ');
                    if (X !== Y) err.segna('montaggio diverso dal funzionale: accesi ' + (Y || 'nessuno') + ' invece di ' + (X || 'nessuno'), x.parole());
                });
            }
        }
        return { err: err, avv: new Raccolta(), note: note, n: n, tab: tab };
    }

    // ================================================================ risultato
    var FOGLI = [], ris, tipo, i;
    for (i = 0; i < qet.folioCount(); i++) FOGLI.push(leggiFoglio(i));
    function foglio(t) { return FOGLI.filter(function (f) { return f.titolo.trim().toLowerCase() === t; })[0]; }
    var LIMITI = '\n\nSimulazione con contatti e tempi ideali: non sostituisce la prova sul banco.';
    var logica = new Circuito(FOGLI);
    if (logica.B.length) { tipo = 'logica cablata'; ris = proveLogica(logica); }
    else if (foglio('schema funzionale')) {
        var fa = foglio('schema funzionale'), a = new Impianto(fa), b = foglio('schema di montaggio');
        if (a.di('rete').length) { tipo = 'impianto civile'; ris = proveCivili(a, b ? new Impianto(b, a) : null); }
    }
    if (!ris) {
        var ign = {}; FOGLI.forEach(function (f) { if (/comando|funzionale/i.test(f.titolo)) f.E.forEach(function (e) { if (!e.noto) ign[e.nome] = true; }); });
        qet.showMessage('Simula lo schema\n\nNon riesco a simulare questo progetto.\n\nServe un foglio «Circuito di comando» con le bobine (logica cablata) oppure «Schema funzionale» con l\'alimentazione X0 (impianti civili), ' +
            'disegnati con i simboli LabElettrico e con QElectroTech in italiano.' + (vuoto(ign) ? '' : '\n\nSimboli non riconosciuti: ' + ord(ign).slice(0, 12).join(', ')));
        return;
    }
    function blocco(nome, r, max) {
        if (!r.k.length) return '';
        return '\n\n' + nome + ' (' + r.k.length + '):\n' + r.k.slice(0, max).map(function (t) { return '- ' + t + '  [' + r.v[t] + ']'; }).join('\n') + (r.k.length > max ? '\n- ... e altri ' + (r.k.length - max) : '');
    }
    if (typeof qet.log === 'function') [['ERRORE', ris.err], ['AVVISO', ris.avv], ['nota', ris.note]].forEach(function (x) { x[1].k.forEach(function (t) { qet.log(x[0] + ': ' + t); }); });
    var msg = 'Simulazione: ' + tipo + ' - ' + ris.n + ' stati provati' + (ris.err.k.length ? '' : '\n\nNessun errore di funzionamento.') +
        blocco('ERRORI', ris.err, 10) + blocco('DA CONTROLLARE', ris.avv, 8) + blocco('NOTE', ris.note, 6);
    if (ris.tab && !ris.err.k.length && ris.tab.length <= 16)
        msg += '\n\nCHE COSA E\' ACCESO:\n' + ris.tab.map(function (x) { return '- ' + x[0].parole() + ': ' + (ord(x[0].accesi).join(', ') || 'niente'); }).join('\n');
    qet.showMessage(msg + LIMITI);
})();
