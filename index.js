const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Banco de dados em memoria fake
let produtos = [];
let idAtual = 1;

// Criação do produto
app.post('/produtos', (req, res) => {
    const {nome, preco} = req.body;
    if (!nome || preco == undefined) {
        return res.status(400).json({erro: "Nome e preço são obrigatorios"})
    }
    const produto = {id: idAtual++, nome, preco}
    produtos.push(produto);
    res.status(201).json(produto);
});

// listar todos os produtos 
app.get('/produtos', (req, res) => {
    res.json(produtos)
});

// listar os produtos por ID
app.get('/produtos/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const produto = produtos.find(p => p.id === id);
    if (!produto) {
        return res.status(404).json({erro: "Produto não encontrado"})
    }
    res.json(produto);
});

// editar produto 
app.put('/produtos/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const produto = produtos.find(p => p.id === id);
    if(!produto) {
        return res.status(404).json({erro: "Produto não encontrado"})
    }
    const {nome, preco} = req.body;
    if (nome) produto.nome =nome;
    if (preco != undefined) produto.preco = preco;
    res.json(produto); 

});

// exclur produtos
app.delete('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = produtos.findIndex(p => p.id === id);
    if (index === -1) {
        return res.status(404).json({erro: "Produto não encontrado"})
    }
    produtos.splice(index,1);
    res.status(204).send();

});

// iniciar sercidor 
app.listen(port, () => {
    console.log(`API de Produtos rodando em http://localhost:${port}`);
})
