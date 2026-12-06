# Classifica pubblica — Cloudflare Worker

Il backend della classifica di Cruciverba Gratis. Salva solo soprannome,
gioco, punti e data. Nessun dato personale, nessun account.

Salva anche i cruciverba condivisi (link corto): `POST /puzzle` crea un
codice di 6 caratteri, `GET /puzzle?id=...` lo rilegge. I cruciverba
condivisi non hanno account e non scadono.

## Cosa fa

- `POST /submit` — salva un punteggio. Corpo JSON:
  `{ "nickname": "Mario", "gameId": "impiccato", "points": 120, "date": "2026-12-06" }`.
  Vale solo il miglior punteggio per soprannome, gioco e data. Si accettano
  solo oggi e ieri (più un giorno di tolleranza per il fuso orario italiano).
  Limite: 20 invii all'ora per IP.
- `GET /leaderboard?scope=today` — i migliori 20 di oggi (totale e per gioco).
- `GET /leaderboard?scope=all` — i migliori 20 di sempre.
- `GET /leaderboard?scope=all&game=impiccato` — i migliori 20 di un gioco.
- Chiavi KV: `s:<gameId>:<date>:<nickname>` (valore = punti).
  Limite IP: `rl:<ip>` (contatore, scade dopo 1 ora).
- `POST /puzzle` — salva un cruciverba condiviso. Corpo JSON:
  `{ "puzzle": { "t": "Titolo", "s": 15, "w": [["TESI", "Definizione"]], "h": "LAUREATO" } }`.
  Risponde `{ "id": "Ab3x9k" }`. Regole: 2-30 parole, risposte `A-Z` da 2 a 21
  lettere, definizioni fino a 200 caratteri, niente tag HTML, cruciverba
  fino a 10 KB. Limite: 20 creazioni all'ora per IP (chiave `rlp:<ip>`).
- `GET /puzzle?id=Ab3x9k` — rilegge il cruciverba salvato (404 se non esiste).
  Chiavi KV: `x:<id>` (valore = cruciverba JSON).

## Pubblicazione

### Con wrangler (consigliato)

```bash
cd worker
npx wrangler login
npx wrangler kv namespace create LEADERBOARD
```

Il comando stampa un `id`: metterlo in `wrangler.toml` alla voce `id`
del namespace. Poi:

```bash
npx wrangler deploy
```

L'URL sarà `https://cruciverba-leaderboard.<sottodominio>.workers.dev`.

### Dal pannello Cloudflare (senza terminale)

1. Workers e Pages → Crea → Worker → incollare il contenuto di
   `leaderboard.js` → Salva e distribuisci.
2. KV → Crea namespace → nome `LEADERBOARD`.
3. Nel Worker: Impostazioni → Variabili → Associazione KV → Aggiungi:
   nome variabile `LEADERBOARD`, namespace appena creato → Salva e
   ridistribuisci.

Quando il codice del Worker cambia (per esempio per i nuovi endpoint
`/puzzle`), si ripubblica incollando di nuovo l'intero `leaderboard.js`
nel Worker già esistente e si ridistribuisce. Il namespace KV e
l'associazione restano quelli già creati: non si toccano.

## Dopo la pubblicazione

1. Copiare l'URL del Worker (quello `*.workers.dev`).
2. Metterlo in `src/lib/leaderboard.ts` alla voce `LEADERBOARD_API_URL`
   (è l'unico posto dove vive l'URL).
3. Ricostruire e pubblicare il sito: il sito poi parla con il Worker.

## Test locale

```bash
node --check worker/leaderboard.js
node worker/test-leaderboard.mjs
```

Il test usa un KV finto in memoria e controlla: invio valido, miglior
punteggio che resta, invii non validi rifiutati, limite di 20 invii,
classifica di oggi, di sempre e per gioco.

## Note

- La classifica legge fino a 5000 chiavi per richiesta e mette in cache
  la risposta per 60 secondi. Per un sito piccolo va bene così; se i
  giocatori diventano migliaia, servirà un riepilogo giornaliero.
- I soprannomi sono sensibili alle maiuscole: "Mario" e "mario" sono
  due giocatori diversi.
- Il Worker non registra nulla e non usa cookie.
