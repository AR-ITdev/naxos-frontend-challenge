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
- Tornare alla prima pagina quando cambia la ricerca o l'ordinamento e dopo
  una creazione riuscita. Dopo la creazione, azzerare la ricerca e ripristinare
  l'ordinamento ID decrescente.
- Stato coerente se il risultato filtrato non contiene elementi o riduce il
  numero di pagine disponibili.

## Verifiche

- Prima e ultima pagina, lista vuota e ultima pagina parziale.
- Ricerca o ordinamento modificati mentre si è su una pagina successiva:
  tornare alla prima pagina e gestire risultati vuoti.
- Creazione riuscita mentre si è su una pagina successiva: mostrare il nuovo
  post dalla prima pagina.
- Controlli disabilitati ai limiti e accessibili da tastiera.

## Stato

[x] Completata

Completata il: 2026-12-02
Note: Pagine da 10, limiti dei controlli, reset dopo ricerca/ordinamento e
ritorno alla prima pagina con filtri ripristinati dopo la creazione verificati.
