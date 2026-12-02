# Feature: Ordinamento dei post

Issue di tracciamento: [#1](https://github.com/AR-ITdev/naxos-frontend-challenge/issues/1)

## Obiettivo

Permettere di ordinare i post per ID o titolo senza modificare i dati originali.

## Dipendenze

- Consultazione dei post (`feature-post-list.md`).
- ADR-001 approvato.

## Stack

React, TypeScript e Vite, secondo ADR-001.

## Output atteso

- Ordinamento per ID crescente/decrescente.
- Ordinamento alfabetico del titolo A-Z/Z-A.
- Ordinamento iniziale per ID decrescente.
- Compatibilità con ricerca e paginazione.

## Verifiche

- Ogni criterio e direzione d'ordinamento.
- Nessuna modifica alla collezione sorgente.
- Cambio ordinamento insieme a ricerca e paginazione.

## Stato

[ ] Non iniziata
