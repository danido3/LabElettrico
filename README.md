# Laboratorio elettrico (IT) – libreria di simboli per QElectroTech

Libreria italiana di **165 simboli** per [QElectroTech](https://qelectrotech.org) 0.200, pensata per i laboratori di elettrotecnica ed elettronica degli istituti professionali: schemi di comando e potenza, impianti civili, quadri, fotovoltaico, domotica, PLC e trainer didattici.

Il catalogo completo, da stampare o da dare agli studenti, è in [`docs/Catalogo_simboli_LabElettrico_IT.pdf`](docs/Catalogo_simboli_LabElettrico_IT.pdf).

## Contenuto

| Cartella | Simboli |
|---|---|
| 01 Alimentazione e misura | sorgenti, trasformatori, alimentatori, contatori di energia |
| 02 Protezioni | fusibili, sezionatori, magnetotermici, differenziali, salvamotori, relè termici, SPD |
| 03 Comandi | pulsanti, selettori, finecorsa, galleggianti |
| 04 Contattori e relè | bobine (contattore, relè, temporizzatori) e contatti collegabili, relè a zoccolo |
| 05 Segnalazione | lampade spia, suonerie, sirene |
| 06 Utilizzatori | motori, elettrovalvole, prese industriali |
| 07 Morsetti | morsetto (compatibile con il plugin delle morsettiere) |
| 08 Impianti civili | comandi, relè passo-passo, punti luce, prese |
| 09 Domotica | moduli Shelly |
| 10 Fotovoltaico e ricarica EV | moduli, inverter, accumulo, sezionatori DC, wallbox |
| 11 Fronte quadro | moduli DIN e centralini |
| 12 Montaggio | cassette, scatole, morsetti a leva |
| 13 PLC | relè programmabili, I/O, sensori, **Siemens S7-1200 CPU 1215C DC/DC/DC e 1214C AC/DC/RLY** |
| 14 Schemi unifilari | simboli per planimetrie e schemi unifilari |
| 15 Esercitazioni | trainer Elettronica Veneta: pulsantiera PULS/EV, nastro MCS-700/EV, robot MCS-710/EV |

Caratteristiche principali:

- nomi dei simboli in italiano;
- morsetti sulla griglia di 10 px e poli di potenza allineati a passo 20 px;
- bobine *master* e contatti *slave*, per avere i riferimenti incrociati automatici;
- numeri dei morsetti già scritti (13-14, A1-A2, 95-96, 1/L1-2/T1…);
- sigle automatiche secondo la designazione CEI (`elements/qet_labels.xml`): Q, QF, ID, QM, QS, KA, KT, RP, S, B, P, M, F, X, T, A…

## Installazione

1. Chiudi QElectroTech.
2. Scarica il repository (pulsante **Code › Download ZIP**) ed estrailo.
3. Copia il contenuto della cartella `elements` dentro la cartella degli elementi utente di QElectroTech:
   - Windows: `%APPDATA%\QElectroTech\QElectroTech\elements`
   - Linux: `~/.local/share/QElectroTech/QElectroTech/elements`
   - macOS: `~/Library/Application Support/QElectroTech/QElectroTech/elements`
4. Se hai già un `qet_labels.xml`, fanne prima una copia: quello della libreria lo sostituisce.
5. Riapri QElectroTech: la libreria compare in **Collezioni › Collezione utente › 1 - Laboratorio elettrico (IT)**.

Per aggiornare, ripeti la copia: i simboli già usati negli schemi non cambiano, perché ogni progetto ne conserva una copia.

## Strumenti

La cartella `strumenti` contiene gli script Python usati per mantenere la libreria:

- `controlla_libreria.py` – controllo automatico (XML, UUID, griglia, morsetti, nomi italiani);
- `genera_catalogo.py` – rigenera il catalogo PDF (richiede `reportlab` e `cairosvg`);
- `genera_cpu_s7_1200.py`, `genera_pulsantiera_PULS_EV.py`, `genera_nastro_MCS700_EV.py`, `genera_robot_MCS710_EV.py` – generano i simboli disegnati come vista frontale.

```
python strumenti/controlla_libreria.py elements/1_LabElettrico
python strumenti/genera_catalogo.py elements/1_LabElettrico elements/qet_labels.xml docs/Catalogo_simboli_LabElettrico_IT.pdf
```

## Note sui simboli dei prodotti

I simboli di prodotti commerciali (Siemens, Elettronica Veneta, Shelly…) sono disegni semplificati realizzati per questa libreria a partire dalle informazioni pubbliche dei manuali (piedinature, morsetti). Non sono disegni ufficiali dei produttori: prima di cablare, verifica sempre sul manuale del dispositivo. I marchi appartengono ai rispettivi proprietari.

## Licenza

Vedi [LICENSE](LICENSE). Molti simboli derivano dalla collezione ufficiale di QElectroTech (© The QElectroTech team), distribuita con licenza Creative Commons Attribuzione 3.0: nei simboli derivati il campo informazioni del file `.elmt` indica l'elemento di origine.
