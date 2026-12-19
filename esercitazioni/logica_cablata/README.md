# Logica cablata

Raccolta didattica per QElectroTech 0.200.x: **16 esercitazioni** di comando motori in logica cablata, ordinate dalla più semplice alla più complessa, in **18 progetti .qet** (il cancello automatico ha tre livelli).

Tutti i progetti sono in [Soluzioni docente](Soluzioni_docente/) e usano i simboli di questa libreria; quelli non presenti (morsettiere) vengono dalla collezione QElectroTech. I simboli sono incorporati nel file: il progetto si apre anche senza la libreria installata.

## Elenco delle esercitazioni

| N. | Esercitazione | File | Contenuto |
|---|---|---|---|
| 1 | Marcia-arresto di un MAT | [Marcia_arresto_MAT](Soluzioni_docente/Marcia_arresto_MAT.qet) | teleavviatore con autoritenuta |
| 2 | Marcia-arresto con protezione e segnalazioni | [Marcia_arresto_MAT_protezione_segnalazioni](Soluzioni_docente/Marcia_arresto_MAT_protezione_segnalazioni.qet) | lampade di marcia e di intervento termico |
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
| 16 | Cancello automatico con finecorsa, temporizzatore e fotocellula | [Cancello_automatico_finecorsa_temporizzatore_fotocellula](Soluzioni_docente/Cancello_automatico_finecorsa_temporizzatore_fotocellula.qet) | sosta temporizzata, riapertura con fotocellula tramite KA3 |

## Organizzazione di ogni progetto

1. Circuito di potenza (rete 3×400 V + PE dal banco)
2. Circuito di comando (24 V~ dal banco prova, protetto da F2)
3. Montaggio sul pannello di laboratorio e tabella di cablaggio per numero di filo
4. Morsettiere X1/X2, legenda dei cavi esterni e distinta materiali

L'impianto semaforico non ha il circuito di potenza (tre fogli). Nell'esercitazione 16 il foglio di comando è 20×10.

**Convenzioni:** rete su X1:1-4 (PE su X1:4), motore su X1:5 e seguenti; 24 V~ su X2:1-2, dispositivi esterni su X2:3 e seguenti. Numerazione dei contatti secondo CEI EN 60947 (13-14 NA, 21-22 NC, 95-96/97-98 relè termico, 55-56/67-68 temporizzatori); colori delle lampade secondo CEI EN 60204-1.

**Nota per i docenti:** le soluzioni sono pubbliche, come il resto del repository. Gli schemi sono stati controllati offline: non costituiscono un collaudo elettrico e non sostituiscono la verifica in QElectroTech e sul banco reale. Tarature, fusibili e sezioni sono indicativi e vanno adattati ai motori e al pannello effettivamente usati.
