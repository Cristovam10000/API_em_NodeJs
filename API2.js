const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let produtos = [];
let idAtual = 1;

function validarProduto(nome, preco) {
    if (!nome || typeof nome != 'string' || nome.trim().length < 2) {
        return { erro: "Nome é obrigatorio e deve ter ao menos 2 caracters. "}
    }
    if (preco === undefined || typeof preco != 'number' || preco < 0) {
        return { erro: "preco é obrigatorio e deve ser um numero maior ou igual a zero" }
    }
    return null;
}

app.post('/produtos', (req, res) => {
    const {nome, preco} = req.body;
    const erro = validarProduto(nome, preco);
    if (erro) {
        return res.status(400).json(erro);
    }
    const produto = {id: idAtual++, nome, preco};
    produtos.push(produto);
    res.status(201).json(produto);
});

app.get('/produtos', (req, res) => {
    res.json(produtos);
});

app.get('/produtos:id', (req, res) => {
    const id = parseint(req.params.id);
    const produto = produtos.find(p => p.id === id);
    if (!produto) {
        return res.status(404).json({erro: "peoduto não encontrado"});
    }
    res.json(produto);
});

app.put('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const produto = produtos.find(p => p.id === id);
    if(!produto) {
          return res.status(404).json({erro: "Produto não encontrado"})
    }
    const {nome, preco} = req.body;
    const erro = validarProduto(nome, preco);
    if(erro) {
        return res.status(400).json(erro);
    }
    produto.nome = nome.trim();
    produto.preco = preco;
    res.json(produto);
});

app.delete('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const index = produtos.findIndex(p => p.id === id);
    if (index === -1) {
        return res.status(404).json({erro: "Produto não encontrado"})
    }
    produtos.splice(index, 1);
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`API rodando em http://localhost:${port}`);
});

