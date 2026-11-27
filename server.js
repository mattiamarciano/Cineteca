/*

AUTORE: MARCIANO MATTIA FELICE
DATA: 27/11/2026
CLASSE: 5Ei




TRACCIA: Viene richiesto di progettare e sviluppare una web application in NodeJS che permetta di realizzare un
piccolo archivio cinematografico digitale. L&#39;applicazione dovrà consentire agli utenti di consultare un
catalogo di film, visualizzare le informazioni relative alle singole opere, effettuare ricerche e inserire nuovi
film nell&#39;archivio. Le informazioni dovranno essere memorizzate in un file JSON, in modo da essere
conservate anche dopo la chiusura e il successivo riavvio del server.
Per la realizzazione del progetto dovranno essere usati NodeJS assieme al modulo Express per la
gestione del server e delle richieste http. Dovranno inoltre essere usati EJS per la generazione dinamica
delle pagine HTML e CSS per la realizzazione dell&#39;interfaccia grafica.
1. HOMEPAGE
La prima pagina dell&#39;applicazione dovrà rappresentare il punto di accesso all&#39;archivio cinematografico e
dovrà presentare il nome del servizio, una breve descrizione del suo funzionamento e fornire all&#39;utente i
collegamenti necessari per raggiungere le principali funzionalità. Sarà inoltre necessario mostrare il
numero complessivo di film attualmente presenti nell&#39;archivio.
2. CONSULTAZIONE DEL CATALOGO
L&#39;applicazione dovrà prevedere una sezione dedicata alla consultazione dell&#39;intero catalogo. Accedendo
alla pagina, l&#39;utente dovrà poter visualizzare tutti i film presenti nell&#39;archivio. Per ciascuna opera dovranno
essere mostrati il titolo, il regista, l’anno di uscita, il genere cinematografico e la durata espressa in minuti.
La visualizzazione potrà essere realizzata attraverso una tabella oppure mediante una serie di schede
grafiche, a scelta dello studente, purché le informazioni risultino facilmente leggibili e organizzate. I
contenuti dovranno essere generati dinamicamente con EJS, usando i dati ricevuti dal server. Non dovrà
quindi essere necessario modificare il codice HTML ogni volta che viene aggiunto un nuovo film.
Selezionando un elemento presente nel catalogo, l&#39;utente dovrà accedere alla relativa pagina di dettaglio.
3. VISUALIZZAZIONE DEI DETTAGLI
Per ogni film dovrà essere disponibile una pagina dedicata, raggiungibile attraverso un collegamento
presente nel catalogo. La pagina dovrà mostrare tutte le informazioni associate al film selezionato, tra cui
titolo, regista, anno di uscita, genere, durata, paese di produzione, casa cinematografica e trama.
Per individuare correttamente il film richiesto, ciascun elemento dovrà essere associato ad un
identificativo univoco. Tale identificativo dovrà essere usato nell&#39;URL, consentendo al server di
riconoscere quale elemento recuperare dall&#39;archivio. La pagina dovrà essere generata dinamicamente
attraverso EJS.
Nel caso in cui venga richiesto un identificativo che non corrisponde ad alcun film presente nell&#39;archivio,
dovrà essere mostrato un messaggio appropriato che informi l&#39;utente dell&#39;indisponibilità del contenuto.

4. RICERCA ALL&#39;INTERNO DELL&#39;ARCHIVIO
Per rendere più semplice la consultazione del catalogo, si richiede di implementare una funzionalità di
ricerca che permetta all&#39;utente di individuare un film attraverso il suo titolo. Nella pagina del catalogo
dovrà essere presente un apposito campo di testo, con il quale l&#39;utente potrà inserire il titolo completo
oppure solamente una parte di esso.
Il server dovrà elaborare il termine di ricerca e confrontarlo con i titoli dei film presenti nel file JSON. La
ricerca dovrà rispettare le seguenti condizioni: dovrà essere sufficiente inserire anche solamente una

parte del titolo, non dovrà essere fatta distinzione tra lettere maiuscole e minuscole e dovranno essere
mostrati tutti i film corrispondenti alla ricerca. I risultati dovranno essere mostrati attraverso una pagina
generata dinamicamente, mantenendo la stessa impostazione grafica utilizzata per la visualizzazione del
catalogo.
5. INSERIMENTO DI UN NUOVO FILM
L&#39;applicazione dovrà consentire anche l&#39;inserimento di nuove opere all&#39;interno dell&#39;archivio. A tale scopo,
dovrà essere predisposta una pagina contenente un modulo HTML attraverso il quale l&#39;utente potrà
inserire tutte le informazioni necessarie per registrare un nuovo film. Il modulo dovrà prevedere i campi
titolo, regista, anno di uscita, genere, durata, paese di produzione, casa cinematografica e trama.
Una volta effettuata la compilazione di tutti i campi richiesti, l&#39;utente dovrà inviare i dati al server attraverso
un&#39;apposita richiesta HTTP. Il server dovrà ricevere le informazioni inserite dall&#39;utente, verificare che i
campi siano stati compilati, assegnare automaticamente un identificativo univoco al nuovo film, creare un
nuovo oggetto contenente le informazioni ricevute, inserire il nuovo elemento nell&#39;archivio ed infine
aggiornare il file JSON senza perdere i dati già presenti.
Al termine dell&#39;operazione, l&#39;utente dovrà essere reindirizzato alla pagina del catalogo, in cui potrà
verificare la presenza del nuovo elemento.

MEMORIZZAZIONE DEI DATI
Tutte le informazioni relative ai film dovranno essere conservate all&#39;interno di un file denominato film.json.
Ogni film dovrà essere rappresentato attraverso un oggetto contenente tutte le proprietà necessarie a
descriverlo.
Il catalogo dovrà contenere almeno cinque film di esempio, in modo da poter verificare fin da subito il
corretto funzionamento delle diverse funzionalità. Si suggerisce di utilizzare una struttura simile alla
seguente:
{
&quot;id&quot;: 1,
&quot;titolo&quot;: &quot;Interstellar&quot;,
&quot;regista&quot;: &quot;Christopher Nolan&quot;,
&quot;anno&quot;: 2014,
&quot;genere&quot;: &quot;Fantascienza&quot;,
&quot;durata&quot;: 169,
&quot;paese&quot;: &quot;USA&quot;,
&quot;casaCinematografica&quot;: &quot;Paramount Pictures&quot;,
&quot;trama&quot;: &quot;Un gruppo di astronauti intraprende un viaggio attraverso un wormhole.&quot;
}
Per la gestione del file dovrà essere usato il modulo File System di Node.js. Le operazioni di lettura e
scrittura dovranno essere gestite in maniera asincrona, prevedendo un&#39;opportuna gestione degli errori.
*/ 


require("dotenv").config({ quiet: true });
const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");

const app = express();
const PORT = 3000;

const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
  const [righe] = await db.query("SELECT COUNT(*) AS totale FROM film");
  res.render("index", { totale: righe[0].totale });
});

app.get("/film", async (req, res) => {
  const [film] = await db.query("SELECT * FROM film ORDER BY id");
  res.render("catalogo", { film: film, ricerca: "" });
});

app.get("/film/nuovo", (req, res) => {
  res.render("nuovo", { errore: "", dati: {} });
});

app.post("/film/nuovo", async (req, res) => {
  const dati = req.body;
  const campi = ["titolo", "regista", "anno", "genere", "durata", "paese", "casaCinematografica", "trama"];

  for (const campo of campi)
    if (!dati[campo] || dati[campo].trim() === "")
      return res.render("nuovo", { errore: "Tutti i campi sono obbligatori.", dati: dati });

  if (isNaN(dati.anno) || isNaN(dati.durata))
    return res.render("nuovo", { errore: "Anno e durata devono essere numeri.", dati: dati });

  try {
    await db.query(
      "INSERT INTO film (titolo, regista, anno, genere, durata, paese, casaCinematografica, trama) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [
        dati.titolo.trim(),
        dati.regista.trim(),
        Number(dati.anno),
        dati.genere.trim(),
        Number(dati.durata),
        dati.paese.trim(),
        dati.casaCinematografica.trim(),
        dati.trama.trim()
      ]
    );
    res.redirect("/film");
  } catch (err) {
    console.error("Errore nel salvataggio del film:", err.message);
    res.render("nuovo", { errore: "Errore nel salvataggio del film. Riprova.", dati: dati });
  }
});

app.get("/film/:id", async (req, res) => {
  const [righe] = await db.query("SELECT * FROM film WHERE id = ?", [req.params.id]);

  if (righe.length === 0)
    return res.status(404).render("errore", { messaggio: "Film non disponibile: nessun film corrisponde a questo identificativo." });

  res.render("dettaglio", { film: righe[0] });
});

app.get("/cerca", async (req, res) => {
  const titolo = (req.query.titolo || "").trim();
  const [risultati] = await db.query("SELECT * FROM film WHERE LOWER(titolo) LIKE ? ORDER BY id", ["%" + titolo.toLowerCase() + "%"]);
  res.render("catalogo", { film: risultati, ricerca: titolo });
});

app.use((err, req, res, next) => {
  console.error("Errore del database:", err.message);
  res.status(500).render("errore", { messaggio: "Impossibile accedere al database. Controlla la configurazione nel file .env." });
});

app.listen(PORT, () => {
  console.log(`Cineteca avviata su http://localhost:${PORT}`);
});
