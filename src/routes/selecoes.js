const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {
  const { usuarioId, itensEscolhidos } = req.body;

  // Validação simples
  if (!usuarioId || !Array.isArray(itensEscolhidos)) {
    return res.status(400).json({
      status: "erro",
      mensagem: "usuarioId ou itensEscolhidos inválidos",
    });
  }

  // Simula sucesso na maioria das vezes
  const isError = Math.random() < 0.1; // 10% de chance de erro
  if (isError) {
    return res.status(500).json({
      status: "erro",
      mensagem: "Erro interno do servidor",
    });
  }

  res.status(200).json({
    status: "ok",
    totalItens: itensEscolhidos.length,
    savedAt: new Date().toISOString(),
  });
});

module.exports = router;
