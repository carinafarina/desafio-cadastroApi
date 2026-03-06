require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000

let cadastro = [] 
let proximoID = 1

app.use(express.json()) //midway

function emailValido(email){
    const regex =/^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
};


function telefoneValido(telefone){
    const regex =/^[0-9]{10,11}$/;
    return regex.test(telefone)
};

function validarCadastro(req, res, next){
    const {nome, email, telefone, mensagem} = req.body;
    if(!nome||nome.length < 3){
        return res.status(400).json({
            erro: "Nome é obrigatorio e deve conter pelo menos 3 caracteres"
        });
    };
    if(!email||!emailValido(email)){
        return res.status(400).json({
            erro: "Email inválido"
        });
    };
        if(!telefone||!telefoneValido(telefone)){
        return res.status(400).json({
            erro: "Telefone inváliido"
        });
    };
        if(mensagem.length > 500){
        return res.status(400).json({
            erro: "Mensagem deve conter até 500 caracteres"
        });
    };
    next();
}



app.get("/" ,(req, res) => {
    res.send("API rodando!");
} );

app.get("/cadastro", (req, res) =>{
    res.json(cadastro);
})
app.post("/cadastro", validarCadastro, (req, res) =>{
    const {nome, email, telefone, mensagem} = req.body;
    const novocadastro = {
        id: proximoID++,
        nome,
        email,
        telefone,
        mensagem: mensagem||null,
};
    cadastro.push(novocadastro);
    res.status(201).json({
        mensagem: "cadastro enviado com sucesso",
        cadastro: novocadastro,
    });
});
    

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
});