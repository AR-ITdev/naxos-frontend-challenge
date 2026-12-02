# Flusso degli agenti — Frontend Challenge

## Fasi e gate

1. **Onboarding:** leggere `AGENTS.md` prima di ogni altra attività, poi
   `README.md`, `brief.md`, `ADR.md`, questo flusso e tutti i piani pertinenti
   in `.specs/plans/`. I requisiti verificabili fanno parte dei piani.
   Ispezionare solo `frontend/`; rilevare file e stato Git
   preesistenti e preservare le modifiche.
2. **Definizione:** concordare obiettivo, comportamento, assunzioni, file
   consentiti, verifiche e criteri di accettazione. Chiedere chiarimenti solo
   per decisioni che cambiano materialmente ambito o comportamento.
3. **Gate ADR:** se l'ADR esiste, verificarne coerenza con la richiesta; se
   manca, non iniziare codice. Per un progetto senza implementazione,
   completare prima i requisiti non definiti, preparare l'ADR e attendere
   approvazione.
4. **Pianificazione:** verificare issue/piani esistenti; proporre un incremento
   MVP, distinguendo requisiti, extra ed esclusioni. Per ogni feature futura
   mantenere un piano con obiettivo, dipendenze, stack, output, verifiche e
   stato. Non iniziare dipendenze non soddisfatte.
5. **Architettura e preparazione:** dopo approvazione ADR, mantenere
   `architecture.mmd` coerente e dichiarare modifica, file e documenti
   interessati. Non esportare SVG installando strumenti senza consenso.
6. **Applicazione:** implementare un incremento approvato alla volta, entro
   `frontend/`, rispettando ADR e stack approvato. Aggiornare issue/piano solo
   se esistenti.
7. **Validazione e review:** eseguire controlli locali mirati, verificare i
   criteri e rivedere il diff interessato. Distinguere verifiche eseguite e
   limiti non coperti.
8. **Chiusura e versionamento:** aggiornare piano, ADR e architettura se
   pertinente; riferire verifiche e deviazioni. Branch/commit/PR/push/deploy
   seguono le regole sotto e richiedono le autorizzazioni specificate.

## Issue, branch e commit

- Se esiste un issue tracker adottato dal progetto, collegare il lavoro a un
  issue pertinente e aggiornarne stato e risultato nei passaggi significativi.
  Riutilizzare l'issue esistente; non creare tracker, issue o remote mancanti
  solo per imporre un processo.
- Se il repository è Git, registrare branch e stato iniziale e preservare le
  modifiche non correlate. Non lavorare direttamente su `main`; creare un
  branch feature dal branch corrente (`feature/[nome]` o `issue-[numero]`)
  quando autorizzato e previsto. Non rinominare branch né imporre `main`/`dev`.
- Se i commit sono autorizzati, selezionare esplicitamente i file del task e
  usare messaggi `type: descrizione breve (issue-N)` con `feat`, `fix`, `docs`
  o `refactor`; omettere il riferimento se non esiste un issue.
- Aprire PR, fare push o deploy solo su richiesta esplicita. Non inizializzare
  Git né creare issue/remoti mancanti per imporre il workflow senza
  autorizzazione esplicita.
- Tenere separati stato di issue/piano, stato dei documenti e stato Git:
  nessuno di questi, da solo, prova il completamento degli altri.

## Specifiche e architettura

- Il **brief** mantiene obiettivo, utenti, perimetro, requisiti, esclusioni,
  assunzioni e criteri di accettazione.
- I **requisiti verificabili** (comportamento, casi limite, errori e criteri)
  sono inclusi nel piano della feature. Creare documenti spec separati solo se
  il volume o la complessità li giustifica e l'utente approva.
- Un **ADR** registra una decisione architetturale non ovvia, alternative,
  motivazione, conseguenze e questioni aperte; non trasformare ipotesi in
  decisioni approvate.
- Il diagramma `architecture.mmd` descrive componenti e flussi quando la
  struttura del sistema cambia in modo significativo.
- Un diagramma **ER** è pertinente solo quando si introduce o modifica un
  modello di dati persistente o le sue relazioni. Non aggiungerlo per una UI
  stateless che consuma un'API e mantiene solo stato temporaneo.
- Aggiornare solo i documenti direttamente interessati, verificando link,
  riferimenti e coerenza reciproca. Non creare copie concorrenti se il
  progetto ha già documenti equivalenti.
- A feature completata, marcare il piano `[x] Completata`, aggiungere la data
  e annotare deviazioni. Valutare se aggiornare ADR e componenti architetturali.

## Bootstrap documentale

Per un frontend senza codice ma con requisiti già forniti dal README:

1. usare README e brief per coprire i requisiti noti, senza ripetere domande;
2. chiedere una alla volta solo le informazioni mancanti che bloccano
   l'architettura o la consegna;
3. preparare `ADR.md` come proposta e richiedere approvazione;
4. dopo approvazione, creare `architecture.mmd` e i piani
   `.specs/plans/feature-[nome].md`;
5. presentare l'elenco dei documenti e chiedere quale feature avviare.

Diagrammi ER sono previsti solo quando esistono dati persistenti e relazioni.
Per la challenge attuale, con creazione in memoria e API remota, non si presume
un database né si produce un ER che suggerisca persistenza locale.

## Ruoli

### Product Analyst

- Traduce la challenge in comportamenti verificabili.
- Separa MVP, extra, esclusioni e decisioni aperte.
- Esplicita le assunzioni sull'API e sulla persistenza della creazione.

### Architect

- Verifica prima stack e struttura presenti in `frontend/`.
- Propone la soluzione più semplice coerente con il progetto.
- Non aggiunge servizi, dipendenze o persistenza non richiesti.

### Implementer

- Lavora solo su un incremento approvato e solo dentro `frontend/`.
- Gestisce stati di caricamento, errore, validazione e conferma secondo i
  requisiti.
- Mantiene il comportamento simulato trasparente e non dichiara persistenza
  server-side non verificata.

### Validator / Reviewer

- Verifica in modo indipendente i criteri di accettazione interessati.
- Esegue test o controlli pertinenti, senza affermare copertura non eseguita.
- Segnala separatamente problemi preesistenti e introdotti.

Un singolo assistente può coprire più ruoli per un task piccolo. La separazione
dei ruoli non sostituisce le autorizzazioni dell'utente.

## Modalità corrente

Il task autorizzato al momento è la preparazione del workflow e dei documenti
di riferimento. La challenge applicativa non è autorizzata in questa fase e
non va implementata fino a una richiesta esplicita.

Il progetto è documentato e l'implementazione applicativa non è iniziata.
Verificare branch, remote e issue tracker all'inizio di ogni task; usare
`.specs/plans/` come tracciamento locale e aggiornare i dati Git reali, senza
codificare in questo documento uno stato che può cambiare.
