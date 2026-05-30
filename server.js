// Aqui você fará a criação do servidor

const express = require ('express');

const path = require('path');

require("dotenv").config();

const {cadastrarFuncionario, 
    exibirSucesso} = require("./controllers/authController");

    const app=express();

    const conexao = require("./config/database");

    conexao.getConnection()
.then(()=>{
    console.log("banco de dados conectado com sucesso");
})
.catch((erro)=>{
    console.log("erro ao conectar o banco de dados", erro);
});

const PORT = process.env.PORT ||3000;

app.use(express.urlencoded({extended: true}));

app.use(express.json());

app.use(express.static(path.join(__dirname,"public")));

app.get("/", (req, res) =>{
    res.redirect("/cadastro-funcionario.html")
});

app.post("/cadastro-funcionario.html", cadastrarFuncionario);
app.get("/sucesso", exibirSucesso);

app.listen(PORT,()=>{
    console.log(`servidor rodando em http://localhost:${PORT}`);
});