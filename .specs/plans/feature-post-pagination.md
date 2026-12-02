# Feature: Paginazione dei post

Issue di tracciamento: [#1](https://github.com/AR-ITdev/naxos-frontend-challenge/issues/1)

## Obiettivo

Rendere gestibile la lista mostrando un numero limitato di elementi per pagina.

## Dipendenze

- Consultazione dei post (`feature-post-list.md`).
- ADR-001 approvato.

## Stack

React, TypeScript e Vite, secondo ADR-001.

## Output atteso

- 10 post per pagina.
- Controlli accessibili per pagina precedente/successiva e indicatore della
  pagina corrente.
- Aggiornamento coerente quando cambiano ricerca o ordinamento.
- Stato coerente se un filtro riduce il numero di pagine disponibili.

## Verifiche

- Prima e ultima pagina, lista vuota e ultima pagina parziale.
- Ricerca o ordinamento che riducono le pagine disponibili.
- Controlli disabilitati ai limiti e accessibili da tastiera.

## Stato

[ ] Non iniziata
