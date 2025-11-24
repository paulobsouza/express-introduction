const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let produtos = [
  { id: 1, nome: 'Notebook', preco: 2500.00 },
  { id: 2, nome: 'Mouse', preco: 50.00 },
  { id: 3, nome: 'Teclado', preco: 150.00 }
];

app.get('/', (req, res) => {
  res.json({ 
    mensagem: 'API de Produtos',
    rotas: {
      'GET /produtos': 'Lista todos os produtos',
      'GET /produtos/:id': 'Busca produto por ID',
      'POST /produtos': 'Adiciona novo produto',
      'PUT /produtos/:id': 'Atualiza produto',
      'DELETE /produtos/:id': 'Remove produto'
    }
  });
});

app.get('/produtos', (req, res) => {
  res.json(produtos);
});

app.get('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const produto = produtos.find(p => p.id === id);
  
  if (!produto) {
    return res.status(404).json({ mensagem: 'Produto não encontrado' });
  }
  
  res.json(produto);
});

app.post('/produtos', (req, res) => {
  const { id, nome, preco } = req.body;
  const novoProduto = { id, nome, preco };
  
  produtos.push(novoProduto);
  res.status(201).json(novoProduto);
});

app.put('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = produtos.findIndex(p => p.id === id);
  
  if (index === -1) {
    return res.status(404).json({ mensagem: 'Produto não encontrado' });
  }
  
  const { nome, preco } = req.body;
  produtos[index] = { id, nome, preco };
  
  res.json(produtos[index]);
});

app.delete('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = produtos.findIndex(p => p.id === id);
  
  if (index === -1) {
    return res.status(404).json({ mensagem: 'Produto não encontrado' });
  }
  
  const produtoRemovido = produtos.splice(index, 1);
  res.json(produtoRemovido[0]);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
