# Laboratorio elettrico (IT) – libreria di simboli per QElectroTech

Libreria italiana di simboli per [QElectroTech](https://qelectrotech.org) 0.200, pensata per i laboratori di elettrotecnica ed elettronica degli istituti professionali: schemi di comando e potenza, impianti civili, quadri, fotovoltaico, domotica, PLC, pneumatica e trainer didattici.

Contiene **4.146 simboli** in sei cartelle, ordinati per **tipo di schema** e per **funzione**, con la marca all'ultimo livello. I **166 simboli didattici** (cartelle `00_Generici`) sono disegnati e controllati per la scuola; gli altri sono simboli di prodotti e di altre librerie (vedi [Provenienza e licenze](#provenienza-e-licenze)).

Il catalogo dei simboli didattici, da stampare o da dare agli studenti, è in [`docs/Catalogo_simboli_LabElettrico_IT.pdf`](docs/Catalogo_simboli_LabElettrico_IT.pdf).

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

In QElectroTech le sei cartelle della libreria sono direttamente nella **Collezione utente**. Le prime tre corrispondono ai tre fogli di un'esercitazione; dentro, i numeri delle funzioni sono gli stessi ovunque (02 sono sempre le protezioni, 04 i contattori…):

| Cartella | Contenuto |
|---|---|
| **1 - Schema funzionale** | 01 Alimentazione e misura · 02 Protezioni · 03 Comandi e sensori · 04 Contattori e relè · 05 Segnalazione · 06 Utilizzatori · 07 Morsetti e connettori · 08 Impianti civili · 09 Domotica · 10 Fotovoltaico e ricarica EV · 11 PLC e automazione |
| **2 - Schema topografico unifilare** | simboli per planimetrie e schemi unifilari |
| **3 - Schema di montaggio** | viste frontali di moduli DIN e apparecchi, morsetti e barre, canaline e guide DIN, cassette e centralini |
| **4 - Pneumatica** | compressori, valvole, cilindri, trattamento aria, vuoto, raccordi |
| **5 - Trainer di laboratorio** | Elettronica Veneta: pulsantiera PULS/EV, nastro MCS-700/EV, robot MCS-710/EV |
| **6 - Accessori di disegno** | cartiglio e riferimenti, quote e righelli, cartelli, targhette |

Dentro ogni tipo di componente (per esempio *1 - Schema funzionale › 02 - Protezioni › Magnetotermici*) trovi:

- **00 - Generici (LabElettrico)** – i simboli didattici, senza marca: sono quelli da usare per primi;
- **01 - Altri simboli senza marca** – simboli generici presi da altre librerie, dove ci sono;
- una cartella per ogni **marca** (ABB, Hager, Legrand, Schneider Electric, Siemens, WEG…).

Quando nella stessa cartella più simboli avevano lo stesso nome, tra parentesi c'è ciò che li distingue: codice, designazione, versione o, se non c'è altro, «variante 1, 2…».

Caratteristiche principali:

- nomi dei simboli in italiano;
- morsetti sulla griglia di 10 px e poli di potenza allineati a passo 20 px;
- bobine *master* e contatti *slave*, per avere i riferimenti incrociati automatici;
- numeri dei morsetti già scritti (13-14, A1-A2, 95-96, 1/L1-2/T1…);
- sigle automatiche secondo la designazione CEI (`elements/qet_labels.xml`): Q, QF, ID, QM, QS, KA, KT, RP, S, B, P, M, F, X, T, A… Valgono per tutti i simboli dello schema funzionale, anche quelli di marca; negli altri schemi la sigla si scrive a mano, uguale a quella del funzionale.

## Provenienza e licenze

I simboli che non sono in `00_Generici` vengono da altre librerie. Non sono rivisti come quelli didattici (descrizioni e note restano quelle originali, spesso in francese, inglese, portoghese o sloveno), ma i nomi sono in italiano, i doppioni sono stati tolti e i difetti di disegno tipici di queste librerie sono stati corretti: morsetti sulla griglia di 10 px, UUID, riquadro, testo della sigla. Su GitHub il controllo `strumenti/controlla_raccolte.py` verifica che restino così.

| Provenienza | Simboli | Dove sono |
|---|---|---|
| Collezione QElectroTech | circa 990 | moduli DIN per marca, pneumatica, contattori e protezioni Schneider, Hager, Legrand, Eaton… |
| Libreria WEG | circa 1.040 | componenti e viste frontali WEG, cartelle «01 - Altri simboli senza marca», canaline, accessori di disegno |
| Siemens modulari | 1.355 | magnetotermici, differenziali, SPD e morsetti Siemens dello schema funzionale |
| Solion FV | 584 | fotovoltaico e ricarica EV (Sigenergy, Victron, SolarEdge…) e simboli FV dello schema unifilare |
| Senza autore indicato | 12 | componenti vari dello schema funzionale |



- *Collezione QElectroTech* – © The QElectroTech team e autori della comunità indicati nel file (Arnaud Valmary, S. Deffaux, TheKilroy…), licenza [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- *Siemens modulari* – nel file è indicato «Public Domain. No warranty for the accuracy of the content».
- *Solion FV* – © SOLION d.o.o. / Elektro David Podlesnik s.p.; il file [`docs/licenze/Solion_FV_readme.md`](docs/licenze/Solion_FV_readme.md) dichiara CC BY 3.0 per i 16 simboli di base (*2 - Schema topografico unifilare › 10 - Fotovoltaico*). Per i simboli dei prodotti la licenza non è indicata.
- *WEG* – simboli di una libreria brasiliana per QElectroTech, in parte convertiti da DXF; autore e licenza non sono indicati.

Per i simboli WEG e per quelli Solion dei prodotti la licenza **non è verificata**: se sei titolare dei diritti e non vuoi che siano distribuiti qui, apri una segnalazione (*Issues*) e verranno tolti.

## Esercitazioni

Progetti .qet pronti da aprire, realizzati con i simboli di questa libreria:

- [Impianti civili](esercitazioni/impianti_civili/) – 18 esercitazioni con soluzioni e verifiche
- [Logica cablata](esercitazioni/logica_cablata/) – 31 esercitazioni con soluzioni e verifiche, numerate dalla marcia-arresto al cancello automatico, con sensori, galleggianti e temporizzatori

## Installazione

**Windows (consigliato)**

1. Apri la pagina [Releases](https://github.com/danido3/LabElettrico/releases/latest) e, sotto **Assets**, scarica il file **`LabElettrico_v….zip`** (non «Source code»). Estrailo in una cartella.
2. Chiudi QElectroTech.
3. Fai doppio clic su **INSTALLA.bat**. Windows può mostrare l'avviso «PC protetto» perché lo script non è firmato: se lo zip l'hai scaricato da questa pagina, scegli *Ulteriori informazioni › Esegui comunque*.

   **Sui PC della scuola** gestiti da un amministratore, gli script PowerShell possono essere bloccati dai criteri di sicurezza: non aggirarli, chiedi all'amministratore di eseguire l'installazione oppure usa l'installazione a mano qui sotto, che richiede solo di copiare file.
4. Riapri QElectroTech (o, se era aperto, clic destro sulla collezione utente › **Ricarica le collezioni**): in **Collezioni › Collezione utente** trovi le cartelle da **1 - Schema funzionale** a **6 - Accessori di disegno**.

L'installatore copia le sei cartelle e, nel file delle sigle `qet_labels.xml`, **sostituisce solo la parte di queste cartelle**: le sigle delle tue altre collezioni restano come prima. Prima di modificarlo ne salva una copia, `qet_labels_backup_<data-ora>.xml`, nella stessa cartella. Se il tuo `qet_labels.xml` era danneggiato, lo sostituisce con quello della libreria (la copia resta comunque).

**Se avevi una versione precedente** (cartelle `1_LabElettrico`, `2_Componenti`, `3_Fronte_quadro`, `5_Pneumatica`, `8_Cataloghi_marche` o `LabElettrico`), l'installatore le **sposta**, senza cancellarle, in `%APPDATA%\QElectroTech\QElectroTech\LabElettrico_versioni_precedenti\<data-ora>`, fuori dalla collezione, così non vedi i simboli due volte. Lo stesso fa con le sei cartelle della libreria già installate, così la libreria è sempre identica alla versione nuova: **non mettere simboli tuoi dentro queste cartelle**, tienili in una cartella separata della collezione utente. Gli schemi già disegnati non cambiano, perché ogni progetto conserva la sua copia dei simboli.

**Tornare indietro.** Chiudi QElectroTech e apri la cartella `%APPDATA%\QElectroTech\QElectroTech\elements`. Se c'è una copia `qet_labels_backup_<data-ora>.xml`, cancella `qet_labels.xml` e rinomina la copia più recente in `qet_labels.xml`. Se non c'è nessuna copia, vuol dire che prima dell'installazione il file non esisteva: basta cancellare `qet_labels.xml`. Per togliere la libreria, cancella le sei cartelle da `1_Schema_funzionale` a `6_Accessori_disegno`; per riavere la versione precedente, riporta qui le cartelle da `LabElettrico_versioni_precedenti`.

**A mano (Windows, Linux, macOS)**

1. Chiudi QElectroTech.
2. Se hai le cartelle della versione 1.x (`1_LabElettrico`, `2_Componenti`, `3_Fronte_quadro`, `5_Pneumatica`, `8_Cataloghi_marche`), spostale fuori dalla cartella qui sotto. Poi copia le sei cartelle di `elements` (da `1_Schema_funzionale` a `6_Accessori_disegno`) nella cartella degli elementi utente:
   - Windows: `%APPDATA%\QElectroTech\QElectroTech\elements`
   - Linux: `~/.local/share/QElectroTech/QElectroTech/elements`
   - macOS: `~/Library/Application Support/QElectroTech/QElectroTech/elements`

   Se hai una versione portatile o un percorso personalizzato, la cartella giusta è quella indicata in QElectroTech in *Impostazioni › Configura QElectroTech › Generale*, alla voce della collezione utente.
3. Sigle: se in quella cartella non c'è un `qet_labels.xml`, copia quello della libreria. Se c'è già, **fanne prima una copia**, poi aprilo con un editor di testo e:
   - togli i blocchi `<category name="1_LabElettrico">`, `2_Componenti`, `8_Cataloghi_marche` e `LabElettrico` delle versioni precedenti, e quelli delle sei cartelle se ci sono già;
   - incolla i sei blocchi `<category>` di `elements/qet_labels.xml` **dentro** `<labels>`, subito prima della riga `</labels>`.

**Aggiornare.** Ripeti l'installazione con lo zip nuovo: le sei cartelle installate vengono spostate in `LabElettrico_versioni_precedenti` e sostituite da quelle nuove.

## Strumenti

La cartella `strumenti` contiene gli script Python usati per mantenere la libreria:

- `controlla_libreria.py` – controllo **strutturale** automatico di tutte le cartelle (nomi italiani, sigle in `qet_labels.xml`) e, con le regole complete, dei simboli didattici (`00_Generici` e trainer): file XML leggibili, UUID nel formato corretto e non ripetuti, testi dinamici completi, dimensioni e morsetti sulla griglia, morsetti dentro il riquadro, nomi italiani delle cartelle e dei simboli, corrispondenza tra cartelle e `qet_labels.xml`. Distingue gli **errori** dalle **note** (ad esempio testi fuori dal riquadro, che QElectroTech accetta) e termina con codice 1 se trova errori; lo stesso controllo gira su GitHub a ogni modifica (scheda *Actions*). Non controlla la correttezza elettrica dei simboli (numerazioni, passo dei poli): quella resta una verifica a vista;
- `controlla_raccolte.py` – controllo dei simboli di marca e delle altre librerie: file XML leggibili, elementi validi, `qet_directory` in ogni cartella, percorsi non troppo lunghi per Windows, categorie di `qet_labels.xml` con la loro cartella, **doppioni** (copie identiche e simboli con lo stesso nome nella stessa cartella) e gli stessi controlli di disegno della libreria (morsetti in griglia e con UUID, UUID non ripetuti, riquadro, testo della sigla). Non pretende i dati didattici della libreria (descrizione, note);
- `ripara_simboli.py` – corregge in automatico i difetti di disegno delle raccolte: porta i morsetti sulla griglia ricollegandoli al disegno con un tratto di linea, separa i morsetti doppi, assegna gli UUID mancanti o ripetuti, allarga il riquadro, aggiunge il testo della sigla dove manca. Le coordinate del disegno non cambiano;
- `distingui_nomi.py` – quando nella stessa cartella più simboli hanno lo stesso nome italiano (codici diversi, pezzi di canalina, versioni orizzontale/verticale), aggiunge tra parentesi ciò che li distingue: codice, designazione, orientamento, morsetti, misure o, se non basta, «variante 1, 2, …»;
- `traduzioni_nomi.py` – regole usate per tradurre in italiano i nomi delle raccolte;
- `genera_catalogo.py` – rigenera il catalogo PDF (richiede `reportlab` e `cairosvg`);
- `genera_cpu_s7_1200.py`, `genera_pulsantiera_PULS_EV.py`, `genera_nastro_MCS700_EV.py`, `genera_robot_MCS710_EV.py` – generano i simboli disegnati come vista frontale.

- `tests/test_controllo.py` – test di regressione: copie della libreria con errori voluti, per verificare che il controllo li riconosca.

```
python strumenti/controlla_libreria.py elements elements/qet_labels.xml
python strumenti/controlla_raccolte.py elements elements/qet_labels.xml
python tests/test_controllo.py
python strumenti/genera_catalogo.py elements elements/qet_labels.xml docs/Catalogo_simboli_LabElettrico_IT.pdf
```

## Script per QElectroTech

La cartella `scripts` contiene sette script per il menu *Script* di QElectroTech 0.200 (versione di sviluppo con il supporto agli script). `INSTALLA.bat` li copia in `%APPDATA%\QElectroTech\QElectroTech\scripts`; se uno script con lo stesso nome c'è già ed è diverso (per esempio perché avete cambiato le impostazioni), ne salva prima una copia con estensione `.backup_data-ora`.

| Script | A cosa serve |
|---|---|
| `controlla_schema.js` | Autoverifica per gli studenti: simboli scollegati, contatti senza bobina, sigle mancanti o doppie, fili senza numero. Non modifica nulla. |
| `simula_schema.js` | Prova il funzionamento degli schemi di logica cablata e degli impianti civili: cortocircuiti, ripartenze da sole, arresti che non fermano, motori senza tre fasi, bobine o lampade con il ramo interrotto, differenze tra funzionale e montaggio. Non modifica nulla. |
| `consegna_elaborato.js` | Controlla, salva e copia progetto e PDF nella cartella delle consegne con nome «Cognome Nome - titolo - data ora». |
| `elenco_materiali.js` | Crea o aggiorna il foglio «Elenco materiali». |
| `rinumera_sigle.js` | Rinumera le sigle per tipo (Q1, Q2… KA1, KA2…) nell'ordine dei fogli. |
| `verifica_togli_collegamenti.js` | Salva la soluzione, poi una copia `_VERIFICA_collegamenti data ora` senza fili, da far collegare. |
| `verifica_togli_sigle.js` | Salva la soluzione, poi una copia `_VERIFICA_sigle data ora` senza sigle, numeri dei morsetti e numeri dei fili. |

`simula_schema.js` richiede QElectroTech in italiano e i simboli di questa libreria. Usa contatti e tempi ideali e aziona di norma un comando alla volta: «Nessun errore» non garantisce che lo schema sia giusto e non sostituisce la prova sul banco.

Impostazioni da adattare in `consegna_elaborato.js` (in testa al file): `CARTELLA_CONSEGNE` (cartella delle consegne, es. `'//SERVER/consegne/2A'`; vuota = cartella del progetto), `CONSEGNA_ANCHE_CON_ERRORI` e `AUTORI_NON_VALIDI`, dove ogni docente aggiunge il proprio nome perché non venga accettato come autore dell'elaborato.

Gli script che creano le verifiche salvano prima la soluzione e poi scrivono una **copia** con data e ora nel nome, quindi non sovrascrivono verifiche già preparate. Per scrivere la copia tolgono fili o sigle dal progetto aperto: dopo, premere **Ctrl+Z** (tutto lo script è un solo passo di annullamento) e non salvare prima. Il file della soluzione su disco resta intatto finché non si salva.

## Note sui simboli dei prodotti

I simboli di prodotti commerciali (Siemens, Elettronica Veneta, Shelly…) sono disegni semplificati realizzati per questa libreria a partire dalle informazioni pubbliche dei manuali (piedinature, morsetti). Non sono disegni ufficiali dei produttori: prima di cablare, verifica sempre sul manuale del dispositivo. I marchi appartengono ai rispettivi proprietari.

## Licenza

Vedi [LICENSE](LICENSE); per i simboli presi da altre librerie vedi anche [Provenienza e licenze](#provenienza-e-licenze). Molti simboli derivano dalla collezione ufficiale di QElectroTech (© The QElectroTech team), distribuita con licenza Creative Commons Attribuzione 3.0: nei simboli derivati il campo informazioni del file `.elmt` indica l'elemento di origine.
