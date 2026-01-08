const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Servidor de la liga funcionando ⚽");
});

app.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:" + PORT);
});
const fs = require("fs");

// Leer todos los datos
app.get("/datos", (req, res) => {
  const data = fs.readFileSync("backend/datos.json", "utf8");
  res.json(JSON.parse(data));
});
app.post("/resultado", (req, res) => {
  const data = JSON.parse(fs.readFileSync("backend/datos.json", "utf8"));
  data.resultados.push(req.body);
  fs.writeFileSync("backend/datos.json", JSON.stringify(data, null, 2));
  res.json({ ok: true });
});