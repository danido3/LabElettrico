# Logica cablata

Raccolta didattica per QElectroTech 0.200.x: **29 esercitazioni** di logica cablata, ordinate dalla più semplice alla più complessa, in **31 progetti .qet** (il cancello automatico ha tre livelli). Di ogni progetto ci sono la soluzione e due verifiche per gli studenti, con lo stesso nome di file.

| Cartella | Contenuto |
|---|---|
| [Soluzioni docente](Soluzioni_docente/) | 31 progetti completi |
| [Verifiche cablaggio](Verifiche_cablaggio/) | simboli e sigle al loro posto: da disegnare i fili e da compilare tabella dei collegamenti e morsettiere |
| [Verifiche identificazione](Verifiche_identificazione/) | fili al loro posto: da scrivere sigle, numeri dei morsetti e numeri dei fili |

I progetti usano i simboli di questa libreria; quelli non presenti (morsettiere) vengono dalla collezione QElectroTech. I simboli sono incorporati nel file: il progetto si apre anche senza la libreria installata.

## Elenco delle esercitazioni

| N. | Esercitazione | File | Contenuto |
|---|---|---|---|
| 1 | Marcia-arresto di un MAT | [Marcia_arresto_MAT](Soluzioni_docente/Marcia_arresto_MAT.qet) | teleavviatore con autoritenuta, protezione termica e lampade |
| 3 | Comando da due punti | [Comando_MAT_da_due_punti](Soluzioni_docente/Comando_MAT_da_due_punti.qet) | pulsanti remoti su morsettiera |
| 4 | Comando con consenso impianto | [Comando_MAT_consenso_impianto](Soluzioni_docente/Comando_MAT_consenso_impianto.qet) | relè ausiliario KA1 di accensione impianto |
| 5 | Arresto a finecorsa | [Comando_MAT_finecorsa](Soluzioni_docente/Comando_MAT_finecorsa.qet) | finecorsa NC esterno |
| 6 | Comando interbloccato di 2 motori | [Comando_interbloccato_2_motori](Soluzioni_docente/Comando_interbloccato_2_motori.qet) | interblocco elettrico tra Q1 e Q2 |
| 7 | Teleinversione di marcia | [Teleinversione_marcia_MAT](Soluzioni_docente/Teleinversione_marcia_MAT.qet) | avanti/indietro con interblocco |
| 8 | Teleinversione automatica con finecorsa | [Teleinversione_automatica_finecorsa](Soluzioni_docente/Teleinversione_automatica_finecorsa.qet) | ciclo va e vieni con due finecorsa 1NA+1NC |
| 9 | Avviamento ritardato di un nastro | [Avviamento_ritardato_nastro](Soluzioni_docente/Avviamento_ritardato_nastro.qet) | temporizzatore e lampada di preavviso |
| 10 | Azionamento temporizzato continuo | [Azionamento_temporizzato_continuo](Soluzioni_docente/Azionamento_temporizzato_continuo.qet) | ciclo lavoro/pausa con due temporizzatori |
| 11 | Impianto semaforico | [Impianto_semaforico](Soluzioni_docente/Impianto_semaforico.qet) | tre temporizzatori in cascata, senza potenza |
| 12 | Successione temporizzata di 2 nastri | [Successione_temporizzata_2_nastri](Soluzioni_docente/Successione_temporizzata_2_nastri.qet) | avvio di M2 dopo M1 |
| 13 | Avviamento stella-triangolo | [Avviamento_stella_triangolo](Soluzioni_docente/Avviamento_stella_triangolo.qet) | motore a 6 morsetti, commutazione temporizzata |
| 14 | Motore Dahlander a due velocità | [Motore_Dahlander_due_velocita](Soluzioni_docente/Motore_Dahlander_due_velocita.qet) | bassa e alta velocità interbloccate |
| 15 | Cancello automatico (livelli 1-2-3) | [Livello 1](Soluzioni_docente/Cancello_automatico.qet) · [Livello 2](Soluzioni_docente/Cancello_automatico_Livello_2.qet) · [Livello 3](Soluzioni_docente/Cancello_automatico_Livello_3.qet) | esercitazione di sintesi |
| 17 | Marcia a impulsi (jog) e marcia continua | [Marcia_a_impulsi_e_continua_MAT](Soluzioni_docente/Marcia_a_impulsi_e_continua_MAT.qet) | selettore MAN/AUT che esclude l'autoritenuta |
| 18 | Comando locale/remoto con selettore e relè | [Comando_MAT_locale_remoto_selettore](Soluzioni_docente/Comando_MAT_locale_remoto_selettore.qet) | KA1 ripete il selettore; arresti sempre attivi |
| 19 | Arresto di emergenza con fungo e riarmo | [Arresto_di_emergenza_con_riarmo](Soluzioni_docente/Arresto_di_emergenza_con_riarmo.qet) | relè ausiliario di riarmo KA0, riarmo solo a marcia rilasciata, lampada blu di emergenza |
| 20 | Comando con relè passo-passo | [Comando_MAT_rele_passo_passo](Soluzioni_docente/Comando_MAT_rele_passo_passo.qet) | un solo pulsante per marcia e arresto |
| 21 | Arresto ritardato di un nastro | [Arresto_ritardato_nastro](Soluzioni_docente/Arresto_ritardato_nastro.qet) | temporizzatore alla diseccitazione (svuotamento); **da verificare** |
| 22 | Successione automatica di 3 nastri | [Successione_automatica_3_nastri](Soluzioni_docente/Successione_automatica_3_nastri.qet) | tre motori, avvio dal nastro di scarico |
| 23 | Ventilatore temporizzato dopo lo spegnimento della luce | [Ventilatore_temporizzato_dopo_spegnimento_luce](Soluzioni_docente/Ventilatore_temporizzato_dopo_spegnimento_luce.qet) | post-ventilazione; **da verificare** |
| 24 | Teleinversione con pausa obbligata | [Teleinversione_con_pausa_obbligata](Soluzioni_docente/Teleinversione_con_pausa_obbligata.qet) | blocco dell'inversione per il tempo T; **da verificare** |
| 25 | Elettropompa con galleggianti | [Elettropompa_con_galleggianti](Soluzioni_docente/Elettropompa_con_galleggianti.qet) | minimo, massimo e protezione contro la marcia a secco |
| 26 | Comando a due mani per una pressa | [Comando_a_due_mani_pressa](Soluzioni_docente/Comando_a_due_mani_pressa.qet) | contemporaneità entro 1 s, discesa simulata da una lampada, senza potenza |
| 27 | Sensore induttivo con relè di interfaccia 24 V DC | [Sensore_induttivo_con_rele_24VDC](Soluzioni_docente/Sensore_induttivo_con_rele_24VDC.qet) | sensore PNP a 3 fili, morsettiera X3 in continua |
| 28 | Contapezzi su nastro | [Contapezzi_su_nastro](Soluzioni_docente/Contapezzi_su_nastro.qet) | contatore di impulsi preselezionabile |
| 29 | Linea di smistamento bottiglie | [Linea_smistamento_bottiglie](Soluzioni_docente/Linea_smistamento_bottiglie.qet) | memoria, espulsore con elettrovalvola temporizzata |
| 30 | Stella-triangolo con inversione di marcia | [Stella_triangolo_con_inversione](Soluzioni_docente/Stella_triangolo_con_inversione.qet) | quattro contattori |
| 31 | Dahlander con inversione di marcia | [Dahlander_con_inversione](Soluzioni_docente/Dahlander_con_inversione.qet) | cinque contattori: senso e velocità |

I numeri 2 e 16 non sono usati: la 2 era uguale alla n. 1, la 16 ripeteva i cancelli della n. 15.

## Organizzazione di ogni progetto

1. Circuito di potenza (rete 3×400 V + PE dal banco)
2. Circuito di comando (24 V~ dal banco prova, protetto da F2)
3. Montaggio sul pannello di laboratorio e tabella di cablaggio per numero di filo
4. Morsettiere X1/X2, legenda dei cavi esterni e distinta materiali

L'impianto semaforico e il comando a due mani non hanno il circuito di potenza (tre fogli). Gli schemi più estesi usano fogli più grandi.

**Convenzioni:** rete su X1:1-4 (PE su X1:4), motore su X1:5 e seguenti; 24 V~ su X2:1-2, dispositivi esterni su X2:3 e seguenti; 24 V DC su X3 (esercitazione 27). Numerazione dei contatti secondo CEI EN 60947 (13-14 NA, 21-22 NC, 95-96/97-98 relè termico, 55-56/67-68 temporizzatori).

**Lampade:** verde = motore in marcia, rossa = motore fermo, gialla = solo scatto termico. Con due sensi di marcia la verde indica un senso, la rossa l'altro e la blu il motore fermo; negli altri schemi la blu è una segnalazione in più, spiegata nella nota del foglio di comando.

**Colori dei fili:** potenza marrone, nero e grigio; PE giallo-verde; comando marrone (fase) e blu (neutro) fino a F2, rosso dopo F2. Nel comando ogni punto in cui si incontrano tre o più fili passa da un morsetto di X2.

**Attenzione:** i contattori del laboratorio non hanno l'interblocco meccanico. Negli schemi in cui due contattori non devono chiudersi insieme (inversione, stella-triangolo, Dahlander) si prova solo il comando, con QS1 aperto: non alimentare la potenza finché manca l'interblocco meccanico.

**Da verificare prima di cablare:** nelle esercitazioni 21, 23 e 24 il temporizzatore con ritardo alla diseccitazione è disegnato con la sola bobina `A1`-`A2`. I temporizzatori del laboratorio hanno anche i morsetti `B1` e `B2`: il collegamento va confermato sull'apparecchio.

**Ripartenze.** Con una semplice autoritenuta il motore resta fermo dopo un arresto, uno scatto termico o una mancanza di tensione solo se il pulsante di marcia è rilasciato. Tenendolo premuto riparte: è normale in questi circuiti ed è un buon caso da far provare. Le ripartenze volute sono scritte nelle note del foglio di comando.

**Due alimentazioni.** Se manca la 24 V~ del comando, il contattore cade. Se manca solo la 400 V, il contattore resta chiuso e il motore riparte appena torna la potenza. Le lampade segnalano lo stato del comando, non la rotazione del motore.

**Da provare con `QS1` aperto:** nell'esercitazione 18 (locale/remoto) togliere e ridare la 24 V~ con `S5` in remoto e `S2` premuto; `Q1` non deve eccitarsi.

**Relè passo-passo del motore:** `Comando_MAT_rele_passo_passo` richiede un relè con bobina a 24 V~ separata dal contatto. Un relè a eccitazione comune a 230 V non va bene.

Il comando a due mani (26) illustra il principio e non sostituisce un dispositivo di sicurezza certificato. Dove la libreria non ha il simbolo (contatore della 28) è usata la bobina di relè con la descrizione del componente.

**Nota per i docenti:** le soluzioni sono pubbliche, come il resto del repository. Gli schemi sono stati controllati offline: non costituiscono un collaudo elettrico e non sostituiscono la verifica in QElectroTech e sul banco reale. Tarature, fusibili e sezioni sono indicativi e vanno adattati ai motori e al pannello effettivamente usati.
