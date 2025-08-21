const express = require("express");
const selecoesRouter = require("./routes/selecoes");

const app = express();
app.use(express.json());
app.use(express.static("public")); // Serve arquivos estáticos do front-end
app.use("/api/selecoes", selecoesRouter);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
