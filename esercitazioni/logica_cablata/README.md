# Logica cablata

Raccolta didattica per QElectroTech 0.200.x: **31 esercitazioni** di logica cablata, numerate dalla più semplice alla più complessa (il cancello automatico ha tre livelli). Di ogni progetto ci sono la soluzione e due verifiche per gli studenti, con lo stesso nome di file.

| Cartella | Contenuto |
|---|---|
| [Soluzioni docente](Soluzioni_docente/) | 31 progetti completi |
| [Verifiche cablaggio](Verifiche_cablaggio/) | simboli e sigle al loro posto: da disegnare i fili e da compilare tabella dei collegamenti e morsettiere |
| [Verifiche identificazione](Verifiche_identificazione/) | fili al loro posto: da scrivere sigle, numeri dei morsetti e numeri dei fili |

I progetti usano i simboli di questa libreria; quelli non presenti (morsettiere) vengono dalla collezione QElectroTech. I simboli sono incorporati nel file: il progetto si apre anche senza la libreria installata.

## Elenco delle esercitazioni

| N. | Esercitazione | File | Contenuto |
|---|---|---|---|
| 1 | Marcia-arresto di un MAT | [01_Marcia_arresto_MAT](Soluzioni_docente/01_Marcia_arresto_MAT.qet) | teleavviatore con autoritenuta, protezione termica e lampade |
| 2 | Comando da due punti | [02_Comando_MAT_da_due_punti](Soluzioni_docente/02_Comando_MAT_da_due_punti.qet) | marcia da due punti, arresto unico; pulsante remoto su morsettiera |
| 3 | Arresto a finecorsa | [03_Comando_MAT_finecorsa](Soluzioni_docente/03_Comando_MAT_finecorsa.qet) | finecorsa NC esterno |
| 4 | Marcia a impulsi (jog) e marcia continua | [04_Marcia_a_impulsi_e_continua_MAT](Soluzioni_docente/04_Marcia_a_impulsi_e_continua_MAT.qet) | selettore MAN/AUT che esclude l'autoritenuta |
| 5 | Comando con consenso impianto | [05_Comando_MAT_consenso_impianto](Soluzioni_docente/05_Comando_MAT_consenso_impianto.qet) | relè ausiliario KA1 di accensione impianto |
| 6 | Comando con pulsante unico | [06_Comando_MAT_pulsante_unico](Soluzioni_docente/06_Comando_MAT_pulsante_unico.qet) | marcia e arresto con lo stesso pulsante, due relè ausiliari KA1 e KA2 |
| 7 | Sensore induttivo con relè di interfaccia 24 V DC | [07_Sensore_induttivo_con_rele_24VDC](Soluzioni_docente/07_Sensore_induttivo_con_rele_24VDC.qet) | sensore PNP a 3 fili, morsettiera X3 in continua |
| 8 | Elettropompa con galleggianti | [08_Elettropompa_con_galleggianti](Soluzioni_docente/08_Elettropompa_con_galleggianti.qet) | minimo, massimo e protezione contro la marcia a secco |
| 9 | Contapezzi su nastro | [09_Contapezzi_su_nastro](Soluzioni_docente/09_Contapezzi_su_nastro.qet) | contatore di impulsi preselezionabile |
| 10 | Arresto di emergenza con fungo e riarmo | [10_Arresto_di_emergenza_con_riarmo](Soluzioni_docente/10_Arresto_di_emergenza_con_riarmo.qet) | relè ausiliario di riarmo KA0, riarmo solo a marcia rilasciata, lampada blu di emergenza |
| 11 | Comando locale/remoto con selettore e relè | [11_Comando_MAT_locale_remoto_selettore](Soluzioni_docente/11_Comando_MAT_locale_remoto_selettore.qet) | KA1 ripete il selettore; arresti sempre attivi |
| 12 | Comando interbloccato di 2 motori | [12_Comando_interbloccato_2_motori](Soluzioni_docente/12_Comando_interbloccato_2_motori.qet) | interblocco elettrico tra Q1 e Q2 |
| 13 | Teleinversione di marcia | [13_Teleinversione_marcia_MAT](Soluzioni_docente/13_Teleinversione_marcia_MAT.qet) | avanti/indietro con interblocco |
| 14 | Ventilatore temporizzato dopo lo spegnimento della luce | [14_Ventilatore_temporizzato_dopo_spegnimento_luce](Soluzioni_docente/14_Ventilatore_temporizzato_dopo_spegnimento_luce.qet) | post-ventilazione; **da verificare** |
| 15 | Avviamento ritardato di un nastro | [15_Avviamento_ritardato_nastro](Soluzioni_docente/15_Avviamento_ritardato_nastro.qet) | temporizzatore e lampada di preavviso |
| 16 | Arresto ritardato di un nastro | [16_Arresto_ritardato_nastro](Soluzioni_docente/16_Arresto_ritardato_nastro.qet) | temporizzatore alla diseccitazione (svuotamento); **da verificare** |
| 17 | Azionamento temporizzato continuo | [17_Azionamento_temporizzato_continuo](Soluzioni_docente/17_Azionamento_temporizzato_continuo.qet) | ciclo lavoro/pausa con due temporizzatori |
| 18 | Impianto semaforico | [18_Impianto_semaforico](Soluzioni_docente/18_Impianto_semaforico.qet) | tre temporizzatori in cascata, senza potenza |
| 19 | Comando a due mani per una pressa | [19_Comando_a_due_mani_pressa](Soluzioni_docente/19_Comando_a_due_mani_pressa.qet) | contemporaneità entro 1 s, discesa simulata da una lampada, senza potenza |
| 20 | Successione temporizzata di 2 nastri | [20_Successione_temporizzata_2_nastri](Soluzioni_docente/20_Successione_temporizzata_2_nastri.qet) | avvio di M2 dopo M1 |
| 21 | Successione automatica di 3 nastri | [21_Successione_automatica_3_nastri](Soluzioni_docente/21_Successione_automatica_3_nastri.qet) | tre motori, avvio dal nastro di scarico |
| 22 | Teleinversione con pausa obbligata | [22_Teleinversione_con_pausa_obbligata](Soluzioni_docente/22_Teleinversione_con_pausa_obbligata.qet) | blocco dell'inversione per il tempo T; **da verificare** |
| 23 | Teleinversione automatica con finecorsa | [23_Teleinversione_automatica_finecorsa](Soluzioni_docente/23_Teleinversione_automatica_finecorsa.qet) | ciclo va e vieni con due finecorsa 1NA+1NC |
| 24 | Avviamento stella-triangolo | [24_Avviamento_stella_triangolo](Soluzioni_docente/24_Avviamento_stella_triangolo.qet) | motore a 6 morsetti, commutazione temporizzata |
| 25 | Motore Dahlander a due velocità | [25_Motore_Dahlander_due_velocita](Soluzioni_docente/25_Motore_Dahlander_due_velocita.qet) | bassa e alta velocità interbloccate |
| 26 | Linea di smistamento bottiglie | [26_Linea_smistamento_bottiglie](Soluzioni_docente/26_Linea_smistamento_bottiglie.qet) | memoria, espulsore con elettrovalvola temporizzata |
| 27 | Cancello automatico, livello 1 | [27_Cancello_automatico](Soluzioni_docente/27_Cancello_automatico.qet) | esercitazione di sintesi |
| 28 | Stella-triangolo con inversione di marcia | [28_Stella_triangolo_con_inversione](Soluzioni_docente/28_Stella_triangolo_con_inversione.qet) | quattro contattori |
| 29 | Dahlander con inversione di marcia | [29_Dahlander_con_inversione](Soluzioni_docente/29_Dahlander_con_inversione.qet) | cinque contattori: senso e velocità |
| 30 | Cancello automatico, livello 2 | [30_Cancello_automatico_Livello_2](Soluzioni_docente/30_Cancello_automatico_Livello_2.qet) | esercitazione di sintesi |
| 31 | Cancello automatico, livello 3 | [31_Cancello_automatico_Livello_3](Soluzioni_docente/31_Cancello_automatico_Livello_3.qet) | esercitazione di sintesi |

Il numero indica l'ordine consigliato, dal circuito più semplice al più complesso, ed è lo stesso nel nome del file e nel cartiglio.

## Organizzazione di ogni progetto

1. Circuito di potenza (rete 3×400 V + PE dal banco)
2. Circuito di comando (24 V~ dal banco prova, protetto da F2)
3. Montaggio sul pannello di laboratorio e tabella di cablaggio per numero di filo
4. Morsettiere X1/X2, legenda dei cavi esterni e distinta materiali

L'impianto semaforico e il comando a due mani non hanno il circuito di potenza (tre fogli). Gli schemi più estesi usano fogli più grandi.

**Convenzioni:** rete su X1:1-4 (PE su X1:4), motore su X1:5 e seguenti; 24 V~ su X2:1-2, dispositivi esterni su X2:3 e seguenti; 24 V DC su X3 (esercitazione 7). Numerazione dei contatti secondo CEI EN 60947 (13-14 NA, 21-22 NC, 95-96/97-98 relè termico, 55-56/67-68 temporizzatori).

**Lampade:** verde = motore in marcia, rossa = motore fermo, gialla = solo scatto termico. Con due sensi di marcia la verde indica un senso, la rossa l'altro e la blu il motore fermo; negli altri schemi la blu è una segnalazione in più, spiegata nella nota del foglio di comando.

**Colori dei fili:** potenza marrone, nero e grigio; PE giallo-verde; comando marrone (fase) e blu (neutro) fino a F2, rosso dopo F2. Nel comando ogni punto in cui si incontrano tre o più fili passa da un morsetto di X2.

**Attenzione:** i contattori del laboratorio non hanno l'interblocco meccanico. Negli schemi in cui due contattori non devono chiudersi insieme (inversione, stella-triangolo, Dahlander) si prova solo il comando, con QS1 aperto: non alimentare la potenza finché manca l'interblocco meccanico.

**Da verificare prima di cablare:** nelle esercitazioni 14, 16 e 22 il temporizzatore con ritardo alla diseccitazione è disegnato con la sola bobina `A1`-`A2`. I temporizzatori del laboratorio hanno anche i morsetti `B1` e `B2`: il collegamento va confermato sull'apparecchio.

**Ripartenze.** Con una semplice autoritenuta il motore resta fermo dopo un arresto, uno scatto termico o una mancanza di tensione solo se il pulsante di marcia è rilasciato. Tenendolo premuto riparte: è normale in questi circuiti ed è un buon caso da far provare. Le ripartenze volute sono scritte nelle note del foglio di comando.

**Due alimentazioni.** Se manca la 24 V~ del comando, il contattore cade. Se manca solo la 400 V, il contattore resta chiuso e il motore riparte appena torna la potenza. Le lampade segnalano lo stato del comando, non la rotazione del motore.

**Da provare con `QS1` aperto:** nell'esercitazione 11 (locale/remoto) togliere e ridare la 24 V~ con `S5` in remoto e `S2` premuto; `Q1` non deve eccitarsi.

**Pulsante unico:** nell'esercitazione 6 l'arresto usa un contatto NA: se il filo del pulsante si interrompe, il motore non si ferma da lì. È un esercizio sulle memorie a relè; in un impianto reale serve un arresto con contatto NC.

Il comando a due mani (19) illustra il principio e non sostituisce un dispositivo di sicurezza certificato. Dove la libreria non ha il simbolo (contatore della 9) è usata la bobina di relè con la descrizione del componente.

**Nota per i docenti:** le soluzioni sono pubbliche, come il resto del repository. Gli schemi sono stati controllati offline: non costituiscono un collaudo elettrico e non sostituiscono la verifica in QElectroTech e sul banco reale. Tarature, fusibili e sezioni sono indicativi e vanno adattati ai motori e al pannello effettivamente usati.
