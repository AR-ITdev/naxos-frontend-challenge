# Naxos Frontend Challenge

Documentazione e piano di lavoro per un frontend che consulta e crea post
tramite JSONPlaceholder. L'applicazione non è ancora implementata.

## Perimetro concordato

- React, TypeScript e Vite.
- Lista dei post da `https://jsonplaceholder.typicode.com/posts`.
- Form con titolo e corpo obbligatori; la creazione invia una POST dimostrativa
  (`userId: 1`) e aggiorna solo lo stato della sessione.
- Ricerca, ordinamento per ID/titolo e paginazione di 10 post per pagina.
- Interfaccia pulita, chiara e responsive.
- Nessun backend o dato persistente. Se la POST fallisce, mantenere il form,
  mostrare l'errore e consentire un nuovo tentativo.

## Documenti di progetto

- [Brief e criteri di accettazione](./brief.md)
- [Decisioni architetturali](./ADR.md)
- [Flusso di lavoro degli agenti](./AGENTFLOW.md)
- [Istruzioni per gli agenti](./AGENTS.md)
- [Diagramma architetturale](./architecture.mmd) e [SVG](./architecture.svg)
- [Piani delle feature](./.specs/plans/)

## Stato e avvio

Al momento il repository contiene solo documentazione e diagrammi: non ci sono
dipendenze o comandi di avvio da eseguire. Le istruzioni per installazione e
avvio andranno aggiunte quando l'applicazione sarà implementata.

Il lavoro è tracciato nell'[issue #1](https://github.com/AR-ITdev/naxos-frontend-challenge/issues/1)
e nei piani `.specs/plans/`.

Il testo integrale della challenge di origine e il profilo agente
personalizzato restano locali e non fanno parte del contenuto pubblico.
