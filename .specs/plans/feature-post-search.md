# Feature: Ricerca dei post

Issue di tracciamento: [#1](https://github.com/AR-ITdev/naxos-frontend-challenge/issues/1)

## Obiettivo

Consentire di trovare rapidamente i post filtrando per titolo e corpo.

## Dipendenze

- Consultazione dei post (`feature-post-list.md`).

## Stack

Da determinare in base al progetto esistente e all'ADR approvato.

## Output atteso

- Campo di ricerca testuale.
- Lista filtrata senza modificare i dati sorgente.
- Feedback quando non ci sono corrispondenze.

## Requisiti e casi limite

- Cercare senza distinzione tra maiuscole e minuscole nel titolo e nel corpo.
- Una query vuota mostra nuovamente tutti i post.
- Nessuna corrispondenza mostra uno stato vuoto chiaro senza cambiare la
  collezione sorgente.

## Verifiche

- Corrispondenza su titolo/corpo, maiuscole/minuscole, query vuota e nessun
  risultato.

## Stato

[ ] Non iniziata
