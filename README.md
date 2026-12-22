# Sport Hub

Addon modulare per Nuvio/Stremio con due aree principali:

- **Live TV** – catalogo dei canali, categorie e metadati.
- **Sport Live** – eventi sportivi, agenda giornaliera e copertine.

Il progetto è versionato su GitHub. **Vercel non è utilizzato**: il server Node.js/Express viene eseguito come servizio persistente e può essere distribuito, secondo l'architettura prevista, su Northflank.

## Stato

Scaffold iniziale in costruzione. Le integrazioni EPG e i provider sportivi verranno aggiunti come moduli separati. Nessun URL di streaming viene inventato o modificato: i dati dei canali e degli stream saranno gestiti separatamente dai metadati e dalle immagini.

## Requisiti

- Node.js 20+
- npm

## Avvio locale

```bash
npm install
npm run dev
```

Il server ascolta sulla porta `7000` (o sulla porta definita da `PORT`).

## Endpoint addon

- `/manifest.json`
- `/catalog/tv/channel.json`
- `/catalog/sport/event.json`
- `/meta/tv/:id.json`
- `/meta/sport/:id.json`
- `/stream/tv/:id.json`
- `/stream/sport/:id.json`

## Struttura prevista

```
src/
  index.js
  routes/
    addon.js
  providers/
    tv.js
    sports.js
  data/
    channels.json
    events.json
  services/
    cache.js
```

## Configurazione

Copia `.env.example` in `.env` e imposta le variabili necessarie. Non inserire chiavi API o credenziali nel repository.
