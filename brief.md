# Brief — Frontend Challenge

## Obiettivo

Realizzare una piccola interfaccia frontend per consultare i post di
JSONPlaceholder e aggiungerne uno tramite form. La challenge valuta il modo in
cui il problema viene compreso, le priorità e le scelte UX, oltre al risultato
tecnico.

## Requisiti espliciti

- Recuperare i post da `https://jsonplaceholder.typicode.com/posts`.
- Presentare i post in una struttura leggibile.
- Gestire caricamento ed errori del recupero dati.
- Consentire l'aggiunta di un post tramite form; la richiesta può essere
  simulata o gestita localmente.
- Rifiutare input vuoti e fornire feedback chiaro.
- Sono state selezionate tutte le funzionalità extra: ricerca, ordinamento e
  paginazione per gestire l'elenco.
- Rendere semplice l'avvio del progetto con istruzioni nel README.

## Perimetro approvato

1. Mostrare titolo e corpo dei post in una lista o in card semplici.
2. Esporre uno stato di caricamento e un messaggio di errore utile, con
   possibilità di riprovare.
3. Aggiungere un form con titolo e testo obbligatori, validazione e conferma
   dell'esito, in una card sopra l'elenco dei post.
4. Inviare una POST simulata a JSONPlaceholder e inserire il risultato
   nell'elenco solo nello stato della sessione.
5. Aggiungere ricerca, ordinamento e paginazione.

Stack approvato: React, TypeScript e Vite. Scelte approvate: 10 post per
pagina, ordinamento iniziale decrescente, crescente/decrescente e titolo
A-Z/Z-A come opzioni. Gli ID sono usati internamente per la
mappatura e l'ordinamento, ma non esposti nell'interfaccia. Quando cambiano
ricerca o ordinamento, e dopo una creazione riuscita, la paginazione torna
alla prima pagina. La POST usa
`userId: 1` come dato demo; se fallisce, si conserva il form e si offre un
retry senza fallback locale silenzioso.
Se la creazione riesce, la ricerca si azzera e l'ordinamento torna a
decrescente per mostrare il nuovo post in cima.

## Assunzioni e ambiguità

- JSONPlaceholder fornisce i dati iniziali; le sue risposte di scrittura sono
  simulate e non persistono come in un backend reale.
- Titolo e corpo sono i campi minimi proposti per un nuovo post, coerenti con
  la forma dei dati mostrati dall'API.
- La persistenza tra ricaricamenti non è richiesta: il nuovo post vive nello
  stato locale della pagina.
- Il POST invia `userId: 1` come valore dimostrativo; non rappresenta
  l'identità di un utente reale.
- Stack scelto dall'utente: React, TypeScript e Vite.
- Direzione visiva scelta dall'utente: pulita, chiara e responsive, ispirata
  allo stile Naxos con viola `#a855f7`, blu ardesia `#1e293b` e superfici
  chiare e tipografia Space Grotesk.
- Posizione del form scelta: card sopra l'elenco dei post.
- POST, ricerca, ordinamento e paginazione devono funzionare insieme.
- Una modifica alla ricerca o all'ordinamento e una creazione riuscita
  riportano alla prima pagina.
- Dopo una creazione riuscita, ricerca e ordinamento tornano ai valori
  iniziali e il nuovo post appare in cima.
- La risposta API va validata e mappata a un modello frontend tipizzato prima
  del rendering; i campi non usati nell'interfaccia non vanno esposti.
- Gli identificativi numerici dei post non vengono mostrati nell'interfaccia;
  restano dati interni per ordinamento e mappatura.

## Fuori dal perimetro iniziale

- Backend o database persistente.
- Autenticazione, modifica/eliminazione dei post e sincronizzazione tra utenti.
- Persistenza in backend, database o storage browser.

## Scelte implementate

React, TypeScript e Vite alimentano una UI pulita e responsive, con palette
Naxos viola/blu ardesia, tipografia Space Grotesk, header scuro e card chiare.
La lista valida e mappa la risposta API; il form in una card sopra l'elenco
invia una POST dimostrativa, mantenendo i nuovi post solo nella sessione.
Ricerca e ordinamento riportano alla prima pagina; dopo la creazione riuscita
si azzerano ricerca e ordinamento per mostrare il nuovo post in cima. Non sono
stati aggiunti backend o persistenza.

## Criteri di accettazione

- La lista viene popolata dai dati dell'endpoint e resta comprensibile.
- Caricamento, errore e ripetizione del caricamento sono gestiti.
- Il form richiede titolo e corpo e segnala gli errori vicino all'interazione.
- Un invio valido mostra il post nell'interfaccia e comunica chiaramente
  l'esito simulato.
- Risposte API malformate producono un errore esplicito e non vengono mostrate
  come dati validi.
- Ricerca, ordinamento e paginazione funzionano insieme senza alterare la
  collezione sorgente.
- Cambiando ricerca o ordinamento, e dopo una creazione riuscita, si torna alla
  prima pagina.
- Dopo una creazione riuscita, ricerca e ordinamento si azzerano e il nuovo
  post appare in cima.
- Il progetto si avvia con le istruzioni aggiornate nel README.
- La consegna spiega scelte, esclusioni, compromessi, miglioramenti futuri e
  strumenti AI eventualmente utilizzati.

## Stato

Brief ricavato dalla challenge di origine, il cui testo integrale resta locale
e non è incluso nel repository pubblico. Perimetro, stack ed estetica sono
stati scelti dall'utente il 2026-12-02. L'applicazione MVP è stata implementata
e verificata il 2026-12-02; i piani feature riportano i controlli eseguiti.
