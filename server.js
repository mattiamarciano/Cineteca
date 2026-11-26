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
