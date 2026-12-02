# Naxos Frontend Challenge

Frontend React e TypeScript per consultare, cercare e creare post dimostrativi
tramite JSONPlaceholder.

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

Richiede Node.js 22.12 o successivo e npm.

```bash
npm install
npm run dev
```

Il server Vite stampa l'indirizzo locale per aprire l'app. I controlli
disponibili sono:

```bash
npm test
npm run lint
npm run build
```

La lista iniziale arriva da JSONPlaceholder. I post creati vengono inviati
all'API dimostrativa e aggiunti solo allo stato della sessione: non persistono
dopo un ricaricamento. Una creazione riuscita azzera ricerca e ordinamento,
torna alla prima pagina e mostra il nuovo post in cima.

Il lavoro è tracciato nell'[issue #1](https://github.com/AR-ITdev/naxos-frontend-challenge/issues/1)
e nei piani `.specs/plans/`.

Il testo integrale della challenge di origine e il profilo agente
personalizzato restano locali e non fanno parte del contenuto pubblico.
