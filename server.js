const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

/* =========================
   ESTADO DEL JUEGO
========================= */
let jugadores = {};
let ganador = null;

/* =========================
   ENTRAR JUGADOR
========================= */
app.post("/entrar", (req, res) => {
  const { pin } = req.body;

  if (!pin) return res.json({ error: "sin pin" });

  jugadores[pin] = {
    numeros: []
  };

  res.json({ ok: true, pin });
});

/* =========================
   MARCAR NUMERO
========================= */
app.post("/marcar", (req, res) => {
  const { pin, numero } = req.body;

  if (!jugadores[pin]) return res.json({ error: "no existe jugador" });

  jugadores[pin].numeros.push(numero);

  res.json({ ok: true });
});

/* =========================
   ELEGIR GANADOR
========================= */
app.post("/ganador", (req, res) => {
  ganador = req.body.pin;
  res.json({ ok: true, ganador });
});

/* =========================
   CONSULTAR GANADOR
========================= */
app.get("/ganador", (req, res) => {
  res.json({ ganador });
});

/* =========================
   LISTA JUGADORES
========================= */
app.get("/jugadores", (req, res) => {
  res.json(jugadores);
});

/* =========================
   INICIAR SERVER
========================= */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("🎲 Bingo server activo en puerto", PORT);
});