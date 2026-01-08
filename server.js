const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const dataDir = path.join(__dirname, "data");

// Servir archivos públicos
app.use("/", express.static(path.join(__dirname, "public")));
app.use("/admin", express.static(path.join(__dirname, "admin")));
app.use("/data", express.static(dataDir));

// API para guardar resultados
app.post("/api/resultados/:fecha", (req, res) => {
    const fecha = req.params.fecha;
    const resultados = req.body;
    const filePath = path.join(dataDir, resultado_fecha_${fecha}.json);
    fs.writeFileSync(filePath, JSON.stringify(resultados, null, 2));
    res.json({ ok: true, message: "Resultados guardados" });
});
,const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor escuchando en puerto", PORT);
});