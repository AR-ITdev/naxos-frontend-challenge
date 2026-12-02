# Feature: Creazione simulata di un post

Issue di tracciamento: [#1](https://github.com/AR-ITdev/naxos-frontend-challenge/issues/1)

## Obiettivo

Permettere la composizione di un post con titolo e corpo e visualizzarlo
nell'elenco della sessione corrente.

## Dipendenze

- Consultazione dei post (`feature-post-list.md`) o un contenitore lista
  equivalente.
- ADR-001 approvato.

## Stack

React, TypeScript e Vite, secondo ADR-001.

## Output atteso

- Form con titolo e corpo richiesti.
- Validazione dei campi vuoti e feedback comprensibile.
- Inserimento locale in memoria dopo un invio valido.
- Dopo la creazione riuscita, mostrare il nuovo post tornando alla prima
  pagina, azzerando la ricerca e ripristinando l'ordinamento ID decrescente.
- Indicazione esplicita che la creazione non è persistita dal server.
- Form presentato in una card sopra l'elenco dei post.

## Requisiti e casi limite

- Titolo e corpo sono obbligatori; valori composti solo da spazi non sono
  validi.
- Associare feedback chiaro ai campi non validi e non inviare la richiesta.
- Durante l'invio impedire invii duplicati e mostrare feedback di stato.
- Inviare una POST simulata a `https://jsonplaceholder.typicode.com/posts`;
  gestire gli errori senza mostrare un successo falso.
- Mappare titolo e corpo del form nel payload API e validare la risposta POST
  prima di usarla; inviare `userId: 1` come valore demo, non come identità
  dell'utente corrente.
- Se la POST fallisce, conservare titolo e corpo, mostrare l'errore e consentire
  il retry. Non aggiungere il post solo localmente senza dichiarare il fallback.
- Dopo un esito valido, aggiungere il post alla lista solo nello stato della
  pagina. Non promettere persistenza dopo un ricaricamento; se la risposta
  simulata riusa ID, mantenere chiavi UI univoche.

## Verifiche

- Titolo o corpo vuoto, solo spazi, successo POST simulato, errore POST con
  conservazione dei campi/retry, invio ripetuto, risposta non valida e feedback
  di esito.
- Ricaricamento pagina: nessuna promessa di persistenza.

## Stato

[x] Completata

Completata il: 2026-12-02
Note: POST demo, validazione, retry senza perdita dei campi e inserimento in
sessione implementati; verificato anche il reset di ricerca/ordinamento dopo
il successo.
