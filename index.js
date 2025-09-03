// lembrar de colcar criptografia na senha do usuario

// fazer com que so pode alterar escola/aluno se for o administrador da escola

// botar filtros na escolas e alunos. para poder pesquisar por nome, caso tenha muitas escolas/alunos

const express = require("express")
const routes = require("./src/routes")
const db = require("./src/db")
const { Usuario, Escola, Aluno } = require("./src/db/models")

const path = require("path")
require("dotenv").config()

const app = express();

const PORT = 3000

app.use(require("cookie-parser")())
app.use(express.urlencoded({extended: true}))
app.use(express.json())

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, 'src/views'))
app.use(express.static(path.join(__dirname, 'src/public')))

app.use('/', routes);

Usuario.hasMany(Escola, {
    foreignKey: 'administrador_id',
    as: 'escolas',
});
Escola.belongsTo(Usuario, {
    foreignKey: 'administrador_id',
    as: 'administrador',
});
Escola.hasMany(Aluno, {
    foreignKey: 'escola_id',
    as: 'alunos',
});
Aluno.belongsTo(Escola, {
    foreignKey: 'escola_id',
    as: 'escola',
});
db.sync()

app.listen(PORT, () => {
    console.log("server on na porta", PORT)
})