# Poções & Soluções

Trabalho prático para a disciplina **SCC0219 – Introdução ao Desenvolvimento Web**.

Loja virtual de poções mágicas da Annabelle Merigold, com Web Service REST, página de loja para compradores e painel de administração.

---

## Estrutura do Projeto

```
pocoes-e-solucoes/
├── backend/
│   ├── server.js       # Servidor Express com as rotas REST
│   ├── database.js     # Configuração Sequelize + SQLite em memória + seed
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html  # Página da loja (comprador)
    └── admin/
        └── index.html  # Painel de administração
```

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) versão 18 ou superior

---

## Como executar

### 1. Instalar dependências do backend

```bash
cd backend
npm install
```

### 2. Iniciar o servidor

```bash
npm start
```

O servidor sobe em **http://localhost:3001**.

> O banco SQLite em memória é criado e populado automaticamente na inicialização.

### 3. Abrir o frontend

Abra os arquivos HTML diretamente no navegador:

- **Loja (comprador):** `frontend/public/index.html`
- **Administração:** `frontend/admin/index.html`

> **Nota:** os arquivos HTML podem ser abertos via `file://` ou servidos por qualquer servidor estático (ex: `npx serve frontend/public`).

---

## Endpoints da API

| Método | Rota            | Descrição                    |
|--------|-----------------|------------------------------|
| GET    | `/pocoes`       | Lista todas as poções        |
| GET    | `/pocoes/:id`   | Retorna uma poção por ID     |
| POST   | `/pocoes`       | Cadastra uma nova poção      |
| PUT    | `/pocoes/:id`   | Atualiza uma poção existente |
| DELETE | `/pocoes/:id`   | Remove uma poção             |

### Formato JSON de uma poção

```json
{
  "nome": "Poção Blue Sky",
  "descricao": "Surto de inspiração por 24 horas.",
  "imagem": "https://example.com/imagem.jpg",
  "preco": 300
}
```

---

## Tecnologias utilizadas

- **Backend:** Node.js, Express, Sequelize, SQLite (em memória)
- **Frontend:** HTML5, CSS3, JavaScript (AJAX / Fetch API)
- **Banco de dados:** SQLite via `sequelize` + `sqlite3`

---

## Funcionalidades

### Loja (comprador)
- Descrição da loja
- Seção de histórico (desde 1867) com fotos
- Catálogo de poções carregado via AJAX do Web Service
- Cada poção exibe nome, imagem, descrição, preço e botão "Comprar"
- Paleta de cores escuras com tipografia clássica (Cormorant Garamond + IM Fell English)

### Painel de Administração
- Cadastrar nova poção (nome, descrição, URL de imagem, preço)
- Listar todas as poções cadastradas
- Editar poção existente
- Remover poção com confirmação
