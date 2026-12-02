# ADR-001 — Perimetro e architettura della Frontend Challenge

- **Stato:** approvata dall'utente il 2026-12-02.
- **Data:** 2026-12-02.

## Contesto

La challenge richiede la visualizzazione di post da JSONPlaceholder, creazione
tramite form, stati di loading/errore e validazione. L'utente ha scelto tutti
gli extra (ricerca, ordinamento e paginazione) e React + TypeScript + Vite.
L'implementazione applicativa segue le decisioni e i vincoli registrati in
questo ADR.

## Decisioni approvate

1. **Perimetro MVP:** client frontend per lettura e creazione simulata dei
   post; niente backend, autenticazione, modifica/eliminazione o sincronizzazione.
2. **Lettura dati:** recuperare la lista da
   `https://jsonplaceholder.typicode.com/posts` e mostrare loading, errore,
   retry e contenuto.
3. **Creazione:** richiedere titolo e corpo non vuoti e inviare una POST
   simulata a JSONPlaceholder. La UI deve chiarire che il dato non è persistito
   dal servizio; aggiungerlo alla lista solo nello stato della sessione.
   Inviare `userId: 1` come valore demo, non come identità dell'utente.
   Se la POST fallisce, conservare i campi, mostrare l'errore e permettere un
   retry; non aggiungere in silenzio il post solo localmente.
4. **Extra:** includere ricerca su titolo/corpo, ordinamento e paginazione.
   Usare 10 elementi per pagina. Ordinare in modo crescente/decrescente o
   per titolo A-Z/Z-A; default decrescente. Gli ID API sono usati
   internamente ma non mostrati nell'interfaccia. Tornare alla prima pagina
   quando cambia la ricerca o l'ordinamento e dopo una creazione riuscita.
   L'utente ha
   confermato queste scelte il 2026-12-02. Dopo una creazione riuscita,
   azzerare la ricerca e ripristinare l'ordinamento decrescente per mostrare
   il nuovo post in cima.
5. **Stack:** React, TypeScript e Vite, scelti dall'utente il 2026-12-02.
6. **Persistenza e modello dati:** non introdurre backend, database o storage
   browser per il MVP. Di conseguenza non è previsto un diagramma ER.
7. **Direzione visiva:** interfaccia pulita, chiara e responsive, ispirata
   allo stile Naxos (viola `#a855f7`, blu ardesia `#1e293b`, superfici chiare,
   Space Grotesk, header scuro e card arrotondate), con il form in una card
   sopra l'elenco. Scelta dall'utente il 2026-12-02.

## Alternative considerate

| Opzione | Vantaggi | Svantaggi |
| --- | --- | --- |
| POST simulata e stato in memoria — scelta approvata | Verifica l'invio e mantiene la demo semplice | JSONPlaceholder non persiste il post, che scompare al ricaricamento |
| Persistenza locale (es. storage browser) | Conserva il post tra ricaricamenti | Non richiesta dal brief e può confondere la simulazione dell'API |
| Backend/database | Persistenza reale e possibilità di estensione | Fuori dal perimetro e aumenta sensibilmente complessità |

## Conseguenze

- La creazione invia una POST dimostrativa e aggiorna lo stato locale; non è
  persistenza server-side.
- Dopo una creazione riuscita, la UI azzera ricerca e ordinamento e torna alla
  prima pagina per rendere subito visibile il nuovo post.
- Gli ID restano ispezionabili nella risposta API del browser; non sono trattati
  come dati segreti né mostrati nell'interfaccia.
- Gestione errori e stati vuoti sono parte dell'esperienza, non fallback
  silenziosi.
- L'implementazione deve rispettare React, TypeScript e Vite; nuove dipendenze
  richiedono motivazione e approvazione.
- Ricerca, ordinamento e paginazione fanno parte del perimetro approvato.

## Decisioni aperte

- Eventuali requisiti di accessibilità ulteriori rispetto al supporto base.
