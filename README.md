# Naxos Frontend Challenge

Frontend React e TypeScript per consultare, cercare e creare post dimostrativi
tramite JSONPlaceholder.

## Perimetro concordato

- React, TypeScript e Vite.
- Lista dei post da `https://jsonplaceholder.typicode.com/posts`.
- Form con titolo e corpo obbligatori; la creazione invia una POST dimostrativa
  (`userId: 1`) e aggiorna solo lo stato della sessione.
- Ricerca su titolo e testo; ordinamento crescente/decrescente o titolo A–Z/Z–A
  e paginazione di 10 post per pagina. Default: decrescente.
- Interfaccia pulita, chiara e responsive, ispirata alla palette Naxos:
  viola `#a855f7`, blu ardesia `#1e293b` e superfici chiare.
- Tipografia Space Grotesk, con i pesi usati dal sito Naxos inclusi localmente;
  licenza SIL Open Font License 1.1 in `public/fonts/OFL.txt`.
- Nessun backend o dato persistente. Se la POST fallisce, mantenere il form,
  mostrare l'errore e consentire un nuovo tentativo.

## Scelte e compromessi

- La risposta API viene validata e mappata al modello frontend prima del
  rendering; una risposta malformata mostra un errore, non una lista vuota.
- Gli ID ricevuti dall'API sono usati internamente per mappatura e ordinamento,
  ma non vengono mostrati nell'interfaccia. Essendo una chiamata diretta dal
  browser, restano ispezionabili nella risposta di rete.
- JSONPlaceholder simula la POST ma non conserva il nuovo dato. Lo stato in
  memoria permette di provare il flusso senza backend, al costo di perdere il
  post al ricaricamento.
- Dopo una creazione riuscita, ricerca e ordinamento tornano ai valori iniziali
  e il nuovo post appare in cima alla prima pagina.

## Fuori dal perimetro MVP

Persistenza reale, backend, autenticazione, modifica o eliminazione dei post e
sincronizzazione tra utenti non fanno parte di questa versione.

## Possibili sviluppi futuri

Non è stata selezionata una roadmap per questa consegna. Le funzionalità fuori
dal perimetro MVP non sono impegni già pianificati.

## Strumenti AI

È stato utilizzato un assistente AI in VS Code per supportare analisi,
documentazione, implementazione e verifiche. Perimetro, scelte UX e decisioni
architetturali sono stati definiti o confermati dall'utente.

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
dopo un ricaricamento.

Il lavoro è tracciato nell'[issue #1](https://github.com/AR-ITdev/naxos-frontend-challenge/issues/1)
e nei piani `.specs/plans/`.

Il testo integrale della challenge di origine e il profilo agente
personalizzato restano locali e non fanno parte del contenuto pubblico.
