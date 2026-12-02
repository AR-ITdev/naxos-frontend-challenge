# Feature: Ricerca dei post

Issue di tracciamento: [#1](https://github.com/AR-ITdev/naxos-frontend-challenge/issues/1)

## Obiettivo

Consentire di trovare rapidamente i post filtrando per titolo e corpo.

## Dipendenze

- Consultazione dei post (`feature-post-list.md`).

## Stack

React, TypeScript e Vite, secondo ADR-001.

## Output atteso

- Campo di ricerca testuale.
- Lista filtrata senza modificare i dati sorgente.
- Feedback quando non ci sono corrispondenze.

## Requisiti e casi limite

- Cercare senza distinzione tra maiuscole e minuscole nel titolo e nel corpo.
- Una query vuota mostra nuovamente tutti i post.
- Quando cambia la query, tornare alla prima pagina dei risultati.
- Nessuna corrispondenza mostra uno stato vuoto chiaro senza cambiare la
  collezione sorgente.

## Verifiche

- Corrispondenza su titolo/corpo, maiuscole/minuscole, query vuota e nessun
  risultato; reset alla prima pagina quando cambia la query.

## Stato

[x] Completata

Completata il: 2026-12-02
Note: Ricerca case-insensitive su titolo/corpo e reset pagina implementati e
verificati.
