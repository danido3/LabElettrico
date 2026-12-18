# Laboratorio elettrico (IT) – libreria di simboli per QElectroTech

Libreria italiana di **165 simboli** per [QElectroTech](https://qelectrotech.org) 0.200, pensata per i laboratori di elettrotecnica ed elettronica degli istituti professionali: schemi di comando e potenza, impianti civili, quadri, fotovoltaico, domotica, PLC e trainer didattici.

Insieme alla libreria ci sono quattro **raccolte aggiuntive** di simboli presi da altre librerie (circa 4.000 simboli, vedi [Raccolte aggiuntive](#raccolte-aggiuntive)).

Il catalogo completo, da stampare o da dare agli studenti, è in [`docs/Catalogo_simboli_LabElettrico_IT.pdf`](docs/Catalogo_simboli_LabElettrico_IT.pdf).

## Anteprima

| Protezioni | Contattori e relè |
|---|---|
| ![Protezioni](docs/anteprime/protezioni.png) | ![Contattori e relè](docs/anteprime/contattori.png) |

| PLC Siemens S7-1200 CPU 1215C DC/DC/DC |
|---|
| ![CPU 1215C](docs/anteprime/cpu_1215C.png) |

| Pulsantiera Elettronica Veneta PULS/EV | Modulo robot MCS-710/EV |
|---|---|
| ![Pulsantiera PULS/EV](docs/anteprime/pulsantiera_PULS_EV.png) | ![Robot MCS-710/EV](docs/anteprime/robot_MCS710_EV.png) |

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

## Raccolte aggiuntive

Simboli raccolti da altre librerie e ordinati per l'uso in laboratorio. Non sono rivisti come quelli di `1_LabElettrico` (descrizioni e note restano quelle originali, spesso in francese, inglese, portoghese o sloveno), ma i nomi sono in italiano e i difetti di disegno tipici di queste librerie sono stati corretti: morsetti sulla griglia di 10 px, UUID, riquadro, testo della sigla. Su GitHub il controllo `strumenti/controlla_raccolte.py` verifica che restino così.

I doppioni veri (stesso prodotto e stesso disegno in due posti) sono stati tolti: l'elenco è in `elementi_rimossi.txt`, accanto al simbolo che resta. Se li avevi da un'installazione precedente, INSTALLA li sposta (non li cancella) nella cartella `QElectroTech\LabElettrico_simboli_rimossi` dentro `%APPDATA%\QElectroTech`. Gli schemi già disegnati non cambiano, perché ogni schema contiene la sua copia dei simboli.

| Cartella | Simboli | Contenuto e provenienza |
|---|---|---|
| `2_Componenti` – Componenti per funzione | 919 | simboli di prodotti ordinati per funzione (protezioni, comandi, contattori, sensori, automazione, morsetti…): 198 dalla collezione QElectroTech, 709 dalla libreria WEG, 12 senza autore indicato |
| `3_Fronte_quadro` – Fronte quadro e pannello | 887 | viste frontali di moduli DIN e componenti per marca (Legrand, Hager, ABB, Schneider, bticino…): circa 557 dalla collezione QElectroTech, 330 dalla libreria WEG |
| `5_Pneumatica` | 238 | serbatoi, valvole, distributori, cilindri, trattamento aria, vuoto: collezione QElectroTech |
| `8_Cataloghi_marche` – Cataloghi per marca | 1.945 | Siemens modulari (1.355, dichiarati di pubblico dominio) e Solion FV (590, simboli per schemi fotovoltaici e prodotti Sigenergy, Victron, SolarEdge…) |

**Provenienza e licenze.**

- *Collezione QElectroTech* – © The QElectroTech team e autori della comunità indicati nel file (Arnaud Valmary, S. Deffaux, TheKilroy…), licenza [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- *Siemens modulari* – nel file è indicato «Public Domain. No warranty for the accuracy of the content».
- *Solion FV* – © SOLION d.o.o. / Elektro David Podlesnik s.p.; il `readme.md` della cartella dichiara CC BY 3.0 per i 16 simboli di base. Per i simboli dei prodotti (cartella `solion_ponudbe`) la licenza non è indicata.
- *WEG* – simboli di una libreria brasiliana per QElectroTech, in parte convertiti da DXF; autore e licenza non sono indicati.

Per i simboli WEG e per quelli Solion dei prodotti la licenza **non è verificata**: se sei titolare dei diritti e non vuoi che siano distribuiti qui, apri una segnalazione (*Issues*) e verranno tolti.

## Installazione

**Windows (consigliato)**

1. Apri la pagina [Releases](https://github.com/danido3/LabElettrico/releases/latest) e, sotto **Assets**, scarica il file **`LabElettrico_v….zip`** (non «Source code»). Estrailo in una cartella.
2. Chiudi QElectroTech.
3. Fai doppio clic su **INSTALLA.bat**. Windows può mostrare l'avviso «PC protetto» perché lo script non è firmato: se lo zip l'hai scaricato da questa pagina, scegli *Ulteriori informazioni › Esegui comunque*.

   **Sui PC della scuola** gestiti da un amministratore, gli script PowerShell possono essere bloccati dai criteri di sicurezza: non aggirarli, chiedi all'amministratore di eseguire l'installazione oppure usa l'installazione a mano qui sotto, che richiede solo di copiare file.
4. L'installatore chiede se installare anche le **raccolte aggiuntive** (`2_Componenti`, `3_Fronte_quadro`, `5_Pneumatica`, `8_Cataloghi_marche`): premi Invio per sì, scrivi `n` per installare solo la libreria.
5. Riapri QElectroTech: la libreria compare in **Collezioni › Collezione utente › 1 - Laboratorio elettrico (IT)**, le raccolte subito sotto.

L'installatore copia le cartelle scelte e, nel file delle sigle `qet_labels.xml`, **sostituisce solo la parte delle cartelle installate**: le sigle delle tue altre collezioni restano come prima. Prima di modificarlo ne salva una copia, `qet_labels_backup_<data-ora>.xml`, nella stessa cartella. Se il tuo `qet_labels.xml` era danneggiato, lo sostituisce con quello della libreria (la copia resta comunque).

**Tornare indietro.** Chiudi QElectroTech e apri la cartella `%APPDATA%\QElectroTech\QElectroTech\elements`. Se c'è una copia `qet_labels_backup_<data-ora>.xml`, cancella `qet_labels.xml` e rinomina la copia più recente in `qet_labels.xml`. Se non c'è nessuna copia, vuol dire che prima dell'installazione il file non esisteva: basta cancellare `qet_labels.xml`. Per togliere la libreria, cancella la cartella `1_LabElettrico` (e, se le hai installate, le cartelle delle raccolte).

**A mano (Windows, Linux, macOS)**

1. Chiudi QElectroTech.
2. Copia `elements/1_LabElettrico` (e, se vuoi, le cartelle delle raccolte aggiuntive) nella cartella degli elementi utente:
   - Windows: `%APPDATA%\QElectroTech\QElectroTech\elements`
   - Linux: `~/.local/share/QElectroTech/QElectroTech/elements`
   - macOS: `~/Library/Application Support/QElectroTech/QElectroTech/elements`

   Se hai una versione portatile o un percorso personalizzato, la cartella giusta è quella indicata in QElectroTech in *Impostazioni › Configura QElectroTech › Generale*, alla voce della collezione utente.
3. Sigle: se in quella cartella non c'è un `qet_labels.xml`, copia quello della libreria. Se c'è già, **fanne prima una copia**, poi aprilo con un editor di testo e:
   - se contiene già un blocco `<category name="1_LabElettrico"> … </category>`, **sostituiscilo** con quello di `elements/qet_labels.xml`;
   - altrimenti incolla quel blocco **dentro** `<labels>`, subito prima della riga `</labels>`;
   - fai lo stesso con i blocchi `2_Componenti` e `8_Cataloghi_marche` se hai copiato quelle raccolte.

**Aggiornare.** Ripeti l'installazione. I simboli già usati negli schemi non cambiano, perché ogni progetto ne conserva una copia. L'installazione non cancella i simboli che una versione nuova ha rinominato o tolto: per avere la libreria identica alla nuova versione, prima di installare cancella la cartella `1_LabElettrico` (non metterci simboli tuoi: tienili in una cartella separata).

## Strumenti

La cartella `strumenti` contiene gli script Python usati per mantenere la libreria:

- `controlla_libreria.py` – controllo **strutturale** automatico: file XML leggibili, UUID nel formato corretto e non ripetuti, testi dinamici completi, dimensioni e morsetti sulla griglia, morsetti dentro il riquadro, nomi italiani delle cartelle e dei simboli, corrispondenza tra cartelle e `qet_labels.xml`. Distingue gli **errori** dalle **note** (ad esempio testi fuori dal riquadro, che QElectroTech accetta) e termina con codice 1 se trova errori; lo stesso controllo gira su GitHub a ogni modifica (scheda *Actions*). Non controlla la correttezza elettrica dei simboli (numerazioni, passo dei poli): quella resta una verifica a vista;
- `controlla_raccolte.py` – controllo delle raccolte aggiuntive: file XML leggibili, elementi validi, `qet_directory` in ogni cartella, percorsi non troppo lunghi per Windows, categorie di `qet_labels.xml` con la loro cartella, **doppioni** (copie identiche e simboli con lo stesso nome nella stessa cartella) e gli stessi controlli di disegno della libreria (morsetti in griglia e con UUID, UUID non ripetuti, riquadro, testo della sigla). Non pretende i dati didattici della libreria (descrizione, note);
- `ripara_simboli.py` – corregge in automatico i difetti di disegno delle raccolte: porta i morsetti sulla griglia ricollegandoli al disegno con un tratto di linea, separa i morsetti doppi, assegna gli UUID mancanti o ripetuti, allarga il riquadro, aggiunge il testo della sigla dove manca. Le coordinate del disegno non cambiano;
- `distingui_nomi.py` – quando nella stessa cartella più simboli hanno lo stesso nome italiano (codici diversi, pezzi di canalina, versioni orizzontale/verticale), aggiunge tra parentesi ciò che li distingue: codice, designazione, orientamento, morsetti, misure o, se non basta, «variante 1, 2, …»;
- `traduzioni_nomi.py` – regole usate per tradurre in italiano i nomi delle raccolte;
- `genera_catalogo.py` – rigenera il catalogo PDF (richiede `reportlab` e `cairosvg`);
- `genera_cpu_s7_1200.py`, `genera_pulsantiera_PULS_EV.py`, `genera_nastro_MCS700_EV.py`, `genera_robot_MCS710_EV.py` – generano i simboli disegnati come vista frontale.

- `tests/test_controllo.py` – test di regressione: copie della libreria con errori voluti, per verificare che il controllo li riconosca.

```
python strumenti/controlla_libreria.py elements/1_LabElettrico elements/qet_labels.xml
python strumenti/controlla_raccolte.py elements elements/qet_labels.xml
python tests/test_controllo.py
python strumenti/genera_catalogo.py elements/1_LabElettrico elements/qet_labels.xml docs/Catalogo_simboli_LabElettrico_IT.pdf
```

## Script per QElectroTech

La cartella `scripts` contiene sei script per il menu *Script* di QElectroTech 0.200 (versione di sviluppo con il supporto agli script). `INSTALLA.bat` li copia in `%APPDATA%\QElectroTech\QElectroTech\scripts`; se uno script con lo stesso nome c'è già ed è diverso (per esempio perché avete cambiato le impostazioni), ne salva prima una copia con estensione `.backup_data-ora`.

| Script | A cosa serve |
|---|---|
| `controlla_schema.js` | Autoverifica per gli studenti: simboli scollegati, contatti senza bobina, sigle mancanti o doppie, fili senza numero. Non modifica nulla. |
| `consegna_elaborato.js` | Controlla, salva e copia progetto e PDF nella cartella delle consegne con nome «Cognome Nome - titolo - data ora». |
| `elenco_materiali.js` | Crea o aggiorna il foglio «Elenco materiali». |
| `rinumera_sigle.js` | Rinumera le sigle per tipo (Q1, Q2… KA1, KA2…) nell'ordine dei fogli. |
| `verifica_togli_collegamenti.js` | Salva la soluzione, poi una copia `_VERIFICA_collegamenti data ora` senza fili, da far collegare. |
| `verifica_togli_sigle.js` | Salva la soluzione, poi una copia `_VERIFICA_sigle data ora` senza sigle, numeri dei morsetti e numeri dei fili. |

Impostazioni da adattare in `consegna_elaborato.js` (in testa al file): `CARTELLA_CONSEGNE` (cartella delle consegne, es. `'//SERVER/consegne/2A'`; vuota = cartella del progetto), `CONSEGNA_ANCHE_CON_ERRORI` e `AUTORI_NON_VALIDI`, dove ogni docente aggiunge il proprio nome perché non venga accettato come autore dell'elaborato.

Gli script che creano le verifiche salvano prima la soluzione e poi scrivono una **copia** con data e ora nel nome, quindi non sovrascrivono verifiche già preparate. Per scrivere la copia tolgono fili o sigle dal progetto aperto: dopo, premere **Ctrl+Z** (tutto lo script è un solo passo di annullamento) e non salvare prima. Il file della soluzione su disco resta intatto finché non si salva.

## Note sui simboli dei prodotti

I simboli di prodotti commerciali (Siemens, Elettronica Veneta, Shelly…) sono disegni semplificati realizzati per questa libreria a partire dalle informazioni pubbliche dei manuali (piedinature, morsetti). Non sono disegni ufficiali dei produttori: prima di cablare, verifica sempre sul manuale del dispositivo. I marchi appartengono ai rispettivi proprietari.

## Licenza

Vedi [LICENSE](LICENSE); per le raccolte aggiuntive vedi anche [Provenienza e licenze](#raccolte-aggiuntive). Molti simboli derivano dalla collezione ufficiale di QElectroTech (© The QElectroTech team), distribuita con licenza Creative Commons Attribuzione 3.0: nei simboli derivati il campo informazioni del file `.elmt` indica l'elemento di origine.
