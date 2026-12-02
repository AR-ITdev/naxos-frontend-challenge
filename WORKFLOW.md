# Flusso di lavoro — Frontend Challenge

Questo documento organizza il lavoro sulla challenge descritta in
[`README.md`](./README.md) e dettagliata in [`brief.md`](./brief.md). Le
istruzioni per gli agenti sono in [`AGENTS.md`](./AGENTS.md), mentre
[`AGENTFLOW.md`](./AGENTFLOW.md) descrive fasi e ruoli. È una guida di
processo, non una specifica tecnica definitiva: le decisioni e le assunzioni
vanno rese visibili prima di trasformarle in codice.

Il flusso completo comprende, quando il progetto li adotta, issue e piani,
branch, commit e aggiornamenti documentali. Questi passaggi sono condizionali:
non si creano tracker o repository per imporli e le operazioni Git che
pubblicano o registrano modifiche richiedono autorizzazione esplicita.

## Il tuo percorso mentale

1. **Capire il problema** — Riformula il bisogno dell'utente e individua i
   requisiti concordati nel README e nel brief, senza partire subito dalla UI
   o dallo stack.
2. **Separare necessario e facoltativo** — Prima l'elenco dei post, gli stati
   di caricamento/errore e l'aggiunta con validazione; in questa challenge
   sono stati scelti anche ricerca, ordinamento e paginazione.
3. **Rendere visibili le ambiguità** — Annota cosa non è specificato e scegli
   un comportamento semplice quando non blocca il lavoro. Chiedi una decisione
   solo quando le alternative cambiano sensibilmente comportamento o perimetro.
4. **Dichiarare le assunzioni** — Prima di implementare, riassumi cosa farai,
   cosa escluderai e perché. In particolare, chiarisci che JSONPlaceholder
   simula la creazione e non persiste il nuovo post sul server.
5. **Costruire un incremento completo** — Completa un flusso utente alla volta:
   recupero e visualizzazione, poi creazione e feedback, infine l'eventuale
   extra scelti.
6. **Verificare l'esperienza** — Controlla stati normali e di errore, input
   invalidi, feedback comprensibile e avvio del progetto secondo le istruzioni.
7. **Riflettere e consegnare** — Riassumi le scelte, i compromessi, ciò che
   resta fuori e cosa miglioreresti con più tempo; aggiorna il README finale
   quando il lavoro sarà stato implementato.

## Istruzioni operative per l'assistente

### Perimetro e autorizzazioni

- Lavora esclusivamente dentro `frontend/`; non creare o modificare file al di
  fuori di questa cartella.
- Implementa la challenge solo dopo una richiesta esplicita dell'utente; in
  caso contrario, limita il lavoro ai documenti e al workflow richiesti.
- Usa issue e branch solo se previsti dal progetto; aggiorna piani, brief, spec,
  ADR o diagrammi solo quando il cambiamento li rende pertinenti.
- Un diagramma ER serve solo in presenza di un modello persistente e relazioni;
  non è necessario per lo stato temporaneo di questa challenge.
- Prima di un futuro intervento sul codice, rileggi il README e verifica i file
  e lo stato esistenti; preserva sempre il lavoro preesistente.
- Non sovrascrivere file o decisioni dell'utente senza averne discusso.
- Non eseguire commit, push o deploy senza richiesta esplicita.

### Prima di implementare

Presenta una proposta breve che specifichi:

- obiettivo e comportamento utente;
- requisiti MVP, extra selezionati ed esclusioni;
- assunzioni e decisioni ancora aperte;
- file previsti, verifiche e criteri di accettazione.

Chiedi conferma per decisioni che cambiano in modo sostanziale perimetro,
comportamento o scelta tecnologica. Per dettagli minori, usa l'opzione più
semplice coerente con il progetto, dichiarando l'assunzione. Non iniziare
l'implementazione finché l'utente non la richiede.

### Durante l'implementazione autorizzata

- Fai modifiche piccole e circoscritte, riutilizzando stack, convenzioni e
  dipendenze già presenti in `frontend/`.
- Se non esiste ancora un'app o uno stack, proponi una soluzione minima prima
  di introdurli; non aggiungere dipendenze senza necessità.
- Gestisci almeno: caricamento dei post, errore di recupero, form di creazione,
  input vuoti e feedback chiaro dopo l'invio.
- Per la creazione simulata, rappresenta il nuovo post nell'interfaccia senza
  suggerire che JSONPlaceholder lo abbia salvato in modo persistente.
- Implementa gli extra approvati: ricerca, ordinamento e paginazione.
- Mantieni accessibili etichette, controlli, messaggi di stato ed errori.
- Aggiorna il README solo per istruzioni e decisioni effettivamente confermate.

### Gate di verifica e consegna

Prima di dichiarare concluso un intervento autorizzato:

- esegui il controllo più mirato disponibile per le modifiche;
- verifica i criteri di accettazione e segnala ciò che non è stato verificato;
- distingui eventuali problemi preesistenti da quelli introdotti;
- riassumi file modificati, scelte, limiti e comandi di verifica con i relativi
  risultati.

## Criteri di accettazione della challenge

- I post da `https://jsonplaceholder.typicode.com/posts` sono presentati in
  modo leggibile.
- Caricamento e indisponibilità dell'API hanno stati e messaggi comprensibili.
- Un form consente di aggiungere un post e rifiuta input vuoti con feedback
  chiaro.
- Il comportamento della creazione simulata è trasparente per l'utente.
- Ricerca, ordinamento e paginazione funzionano insieme senza modificare la
  collezione sorgente.
- Gli ID dei post non sono mostrati nell'interfaccia; restano dati interni per
  mappatura e ordinamento.
- Dopo una creazione riuscita, ricerca e ordinamento si azzerano e il nuovo
  post viene mostrato in cima alla prima pagina.
- Il progetto può essere avviato seguendo le istruzioni aggiornate nel README.
- La consegna spiega sinteticamente decisioni, esclusioni, compromessi e
  possibili miglioramenti, oltre agli strumenti AI eventualmente utilizzati.

## Ciclo documentale e Git

- Prima di codice o scelte stack: leggere `AGENTS.md`, README, brief, ADR,
  specifiche e piani pertinenti. Se manca l'ADR, preparare una proposta e
  attendere approvazione.
- Dopo l'approvazione architetturale, mantenere i requisiti verificabili nei
  piani per feature e `architecture.mmd` coerente. Non duplicare le specifiche
  in una seconda cartella; l'ER si aggiunge solo se si introduce persistenza e
  relazioni.
- Se esistono tracker e repository Git, verificare prima issue, branch e
  modifiche locali. Usare branch feature e aggiornare issue/piani secondo le
  convenzioni del progetto; non lavorare direttamente su `main`.
- Commit, PR, push e deploy si fanno solo con autorizzazione esplicita. I
  commit devono includere solo file pertinenti e usare il formato documentato
  in `AGENTS.md`.
- A feature conclusa, aggiornare stato, data e deviazioni nel piano; aggiornare
  ADR o diagrammi solo se le decisioni o l'architettura sono cambiate.

## Riferimenti di processo

La struttura a fasi, i gate espliciti, la conservazione del lavoro esistente e
la verifica finale riprendono il flusso di lavoro di Project Monitor. Le regole
specifiche di Project Monitor non si trasferiscono automaticamente: per questa
challenge valgono il README frontend e il perimetro autorizzato dall'utente.
