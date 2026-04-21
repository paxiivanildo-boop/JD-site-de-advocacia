// app.js
const express = require("express");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rota de teste
app.get("/", (req, res) => {
    res.send("API Educatech funcionando 🚀");
});

// Rotas de softwares (para futura expansão)
const softwareRoutes = require("./routes/softwareRoutes");
app.use("/api/softwares", softwareRoutes);

module.exports = app;