const jwt = require('jsonwebtoken');
const { Usuario } = require("../db/models");
const bcrypt = require("bcrypt");

function renderLogin(_, res) {
    res.render("login")
}

function renderRegister(_, res) {
    res.render("registrar")
}

async function login(req, res) {
    const { email, senha } = req.body
    const user = await Usuario.findOne({
        where: { email }
    })
    
    if (!user) { return res.redirect("/login?msg=Usu%C3%A1rio%20n%C3%A3o%20encontrado") }
    const correctPassword = await bcrypt.compare(senha, user.senha)
    if (!correctPassword) { return res.redirect("/login?msg=Senha%20incorreta") }

    const token = jwt.sign({userID: user.id} , process.env.SECRET, { expiresIn: "1h" })

    res.cookie('auth', token, {
        httpOnly: true,
        sameSite: 'Strict',
        maxAge: 3600000 // 1hr eu acho
    });
    res.redirect("/perfil")
}

async function register(req, res) {
    const { nome, email, senha, confirmarSenha } = req.body
    if ((!nome || !email || !senha || !confirmarSenha) || senha != confirmarSenha) return res.redirect("/registrar?msg=Preencha%20todos%20os%20campos")

    try {
        const hashedPassword = await bcrypt.hash(senha, 10) // criptografa a senha
        const user = await Usuario.create({ nome, email, senha: hashedPassword})
        const token = jwt.sign({userID: user.id} , process.env.SECRET, { expiresIn: "1h" })

        res.cookie('auth', token, {
            httpOnly: true,
            sameSite: 'Strict',
            maxAge: 3600000
        });
        
        res.redirect("/perfil")
    } catch (err) { 
        if (err.name === 'SequelizeUniqueConstraintError') {
            return res.redirect("/registrar?msg=Esse%20email%20j%C3%A1%20pertence%20a%20um%20usu%C3%A1rio")
        }
        res.redirect("/")
    }
}

function logout(_, res) {
    res.clearCookie("auth")
    res.redirect("/?msg=Desconectado&status=success")
}

function perfil(req, res) {
    res.render("perfil", {...req.user})
}

module.exports = { renderLogin, renderRegister, login, register, logout, perfil }