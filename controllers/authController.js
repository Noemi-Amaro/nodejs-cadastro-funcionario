const conexao = require("../config/database")

async function cadastrarFuncionario(req, res){
    try{
        const {nome, cargo, salario}= req.body;
        if(!nome || !cargo || !salario){
            return res.send(`
                <h1>Erro no cadastro</h1>
        <p>Preencha todos os campos</p>
<a href="/cadastro-funcionario.html">Voltar</a>
        `);
        };

       const [usuarioExistente] = await conexao.query(
            "select * from funcionarios where nome=?",
            [nome]
        );

         if (usuarioExistente.length > 0) {
            return res.redirect("/cadastro-funcionario.html?erro=nome")
        }

        await conexao.query(
            "INSERT INTO funcionarios (nome, cargo, salario) values (?, ?, ?)",
            [nome, cargo, salario]
        )

        res.redirect("/cadastro-funcionario.html?cadastro=sucesso");

    }catch(erro){
        console.log("erro ao cadastrar usuario ", erro);
        res.send("erro ao cadastrar usuário");     
    }
}

function exibirSucesso(req,res){
    const nome= req.query.nome;

res.send(`
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Login realizado</title>
      <link rel="stylesheet" href="css/style.css">
    </head>
    <body>
      <main class="container">
        <section class="card">
          <h1>cadastro realizado com sucesso!</h1>
          <p>Bem-vindo(a), ${nome}.</p>
        </section>
      </main>
    </body>
    </html>
    `)
}

module.exports={
    cadastrarFuncionario,
    exibirSucesso
};