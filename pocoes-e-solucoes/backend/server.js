import express from "express";
import cors from "cors";
import { initDB, Pocao } from "./database.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// GET /pocoes - Lista todas as poções
app.get("/pocoes", async (req, res) => {
  try {
    const pocoes = await Pocao.findAll();
    res.json(pocoes);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao listar poções." });
  }
});

// GET /pocoes/:id - Busca uma poção pelo ID
app.get("/pocoes/:id", async (req, res) => {
  try {
    const pocao = await Pocao.findByPk(req.params.id);
    if (!pocao) return res.status(404).json({ erro: "Poção não encontrada." });
    res.json(pocao);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao buscar poção." });
  }
});

// POST /pocoes - Cadastra uma nova poção
app.post("/pocoes", async (req, res) => {
  try {
    const { nome, descricao, imagem, preco } = req.body;
    if (!nome || !descricao || preco === undefined) {
      return res
        .status(400)
        .json({ erro: "Nome, descrição e preço são obrigatórios." });
    }
    const novaPocao = await Pocao.create({ nome, descricao, imagem, preco });
    res.status(201).json(novaPocao);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao cadastrar poção." });
  }
});

// PUT /pocoes/:id - Atualiza uma poção existente
app.put("/pocoes/:id", async (req, res) => {
  try {
    const pocao = await Pocao.findByPk(req.params.id);
    if (!pocao) return res.status(404).json({ erro: "Poção não encontrada." });
    const { nome, descricao, imagem, preco } = req.body;
    await pocao.update({ nome, descricao, imagem, preco });
    res.json(pocao);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao atualizar poção." });
  }
});

// DELETE /pocoes/:id - Remove uma poção
app.delete("/pocoes/:id", async (req, res) => {
  try {
    const pocao = await Pocao.findByPk(req.params.id);
    if (!pocao) return res.status(404).json({ erro: "Poção não encontrada." });
    await pocao.destroy();
    res.json({ mensagem: "Poção removida com sucesso." });
  } catch (err) {
    res.status(500).json({ erro: "Erro ao remover poção." });
  }
});

// Inicializa banco e sobe servidor
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
});
