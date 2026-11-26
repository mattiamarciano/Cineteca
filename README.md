# Cineteca

Piccolo archivio cinematografico digitale realizzato con **Node.js**, **Express**, **EJS** e **CSS**.
I film sono salvati in un database **MySQL**, quindi restano memorizzati anche dopo il riavvio del server.

## Come avviarlo

1. Installare le dipendenze (solo la prima volta):
   ```bash
   npm install
   ```
2. Avviare MySQL e creare il database con i film di esempio (solo la prima volta):
   ```bash
   mysql -u root -p < database.sql
   ```
3. Configurare la connessione nel file `.env` (c'è un modello in `.env.example`):
   ```
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=la_tua_password
   DB_NAME=cineteca
   ```
4. Avviare il server:
   ```bash
   npm start
   ```
5. Aprire il browser su <http://localhost:3000>

Se il database non è raggiungibile o i dati nel `.env` sono sbagliati, le pagine mostrano un messaggio di errore.

## Pagine

| Indirizzo                 | Descrizione                                         |
|---------------------------|-----------------------------------------------------|
| `/`                       | Homepage con descrizione e numero totale di film    |
| `/film`                   | Catalogo completo con campo di ricerca              |
| `/film/:id`               | Dettaglio del film con quell'id (es. `/film/1`)     |
| `/cerca?titolo=...`       | Ricerca per titolo (anche parziale, senza distinzione maiuscole/minuscole) |
| `/film/nuovo`             | Modulo per aggiungere un nuovo film                 |

## Struttura del progetto

```
Cineteca/
├── server.js          # server Express con tutte le rotte e le query
├── database.sql       # crea il database, la tabella film e i film di esempio
├── .env               # configurazione della connessione a MySQL (non va su git)
├── .env.example       # modello del file .env
├── public/style.css   # foglio di stile
└── views/             # pagine EJS
    ├── partials/      # header e footer comuni a tutte le pagine
    ├── index.ejs      # homepage
    ├── catalogo.ejs   # catalogo e risultati di ricerca
    ├── dettaglio.ejs  # dettaglio di un film
    ├── nuovo.ejs      # modulo di inserimento
    └── errore.ejs     # messaggi di errore (film non disponibile, database)
```
