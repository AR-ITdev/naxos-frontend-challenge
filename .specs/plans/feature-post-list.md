# Feature: Consultazione dei post

Issue di tracciamento: [#1](https://github.com/AR-ITdev/naxos-frontend-challenge/issues/1)

## Obiettivo

Caricare e presentare i post remoti con stati espliciti di caricamento, errore,
retry e lista vuota.

## Dipendenze

- Nessuna dipendenza applicativa nota.
- ADR-001 approvato.

## Stack

React, TypeScript e Vite, secondo ADR-001.

## Output atteso

- Richiesta GET a JSONPlaceholder.
- Lista leggibile con titolo e corpo.
- Feedback di caricamento, errore, retry e risultato vuoto.

## Mappatura dati

- Trattare la risposta come una collezione di post con `id`, `userId`,
  `title` e `body`; verificare che i campi usati abbiano i tipi attesi prima
  di renderizzarli.
- Convertire i dati esterni in un modello frontend tipizzato con almeno
  `id`, `title` e `body`. `userId` può restare nel modello API senza essere
  mostrato, perché la challenge non richiede una UI utente.
- Usare l'ID API come riferimento stabile dei post remoti. Per post aggiunti
  localmente, gestire possibili ID simulati duplicati con una chiave UI
  distinta, senza alterare l'ID restituito dall'API.
- Una risposta che non rispetta la forma prevista deve produrre uno stato
  d'errore esplicito, non una lista vuota o un successo parziale silenzioso.

## Requisiti e casi limite

- Mostrare il caricamento mentre la richiesta è in corso.
- In caso di errore di rete o risposta non valida, mostrare un messaggio utile
  e consentire un nuovo tentativo.
- Una risposta valida senza post mostra uno stato vuoto, non un errore.
- Ricerca, ordinamento e paginazione sono descritti nei piani dipendenti.

## Verifiche

- Risposta riuscita con titolo e corpo, errore di rete, risposta non valida,
  tipi/campi mancanti, retry e lista vuota.
- Verifica della leggibilità e del feedback nei diversi stati.

## Stato

[x] Completata

Completata il: 2026-12-02
Note: Validazione/mapping dell'intera risposta, stati loading/errore/retry e
lista vuota implementati; verificati con test mirati e smoke test browser.
