# Feature: Ordinamento dei post

Issue di tracciamento: [#1](https://github.com/AR-ITdev/naxos-frontend-challenge/issues/1)

## Obiettivo

Permettere di ordinare secondo la sequenza dell'API o il titolo senza mostrare
gli ID e senza modificare i dati originali.

## Dipendenze

- Consultazione dei post (`feature-post-list.md`).
- ADR-001 approvato.

## Stack

React, TypeScript e Vite, secondo ADR-001.

## Output atteso

- Sequenza originale/inversa dell'API, determinata internamente dagli ID.
- Ordinamento alfabetico del titolo A-Z/Z-A.
- Ordinamento iniziale per sequenza inversa.
- Compatibilità con ricerca e paginazione.
- Quando cambia l'ordinamento, tornare alla prima pagina.
- Nessun identificativo numerico o riferimento all'ID mostrato nell'interfaccia.

## Verifiche

- Ogni criterio e direzione d'ordinamento.
- Nessuna modifica alla collezione sorgente.
- Cambio ordinamento insieme a ricerca e paginazione.
- Reset alla prima pagina quando cambia l'ordinamento.
- Nessun ID visibile nelle card o nelle opzioni di ordinamento.

## Stato

[x] Completata

Completata il: 2026-12-02
Note: Ordinamento ID/titolo in entrambe le direzioni, senza mutare l'array
sorgente, implementato e verificato.
