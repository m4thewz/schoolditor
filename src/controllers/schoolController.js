const { Escola, Aluno } = require("../db/models")

async function renderSchools(req, res) {
    const escolas = await Escola.findAll({
        where: { administrador_id: req.user.id },
        include: [{ model: Aluno, as: 'alunos'}]
    })
    res.render("escolas/index", { escolas })
}

function renderRegister(_, res) {
    res.render("escolas/registrar")
}

async function register(req, res) {
    const { nome, endereco, diretor, telefone } = req.body
    if (!nome || !endereco || !diretor || !telefone) return res.redirect("/escolas/registrar?msg=Preencha%20todos%20os%20campos");

    try {
        await Escola.create({ nome, endereco, diretor, telefone, administrador_id: req.user.id })
        res.redirect("/escolas?msg=Escola%20registrada%20com%20sucesso&status=success")
    } catch (err) {
        res.redirect("/escolas?msg=Erro%20ao%20registrar%20escola")
    }
}

function renderEdit(req, res) {
    Escola.findByPk(req.params.id)
        .then((escola) => {
            // add msg de erro aqui
            if (!escola) return res.redirect("/escolas");

            res.render("escolas/editar", {...escola.dataValues})
        })
}

async function edit(req, res) {
    const { nome, endereco, diretor, telefone } = req.body
    if (!nome || !endereco || !diretor || !telefone) return res.redirect(`/escolas/${req.params.id}/editar?msg=Preencha%20todos%20os%20campos`);

    try {
        await Escola.update(
            { nome, endereco, diretor, telefone },
            { where: { id: req.params.id } }
        )
        res.redirect("/escolas?msg=Escola%20editada%20com%20sucesso&status=success")
    } catch (err) {
        res.redirect("/escolas?msg=Erro%20ao%20editar%20escola")
    }
}

async function remove(req, res) {
    try {
        await Escola.destroy({
            where: {
                id: req.params.id
            }
        })
    } catch(err) {
        res.redirect("/escolas?msg=Erro%20ao%20excluir%20escola")

    }
    res.redirect("/escolas?msg=Escola%20excluida%20com%20sucesso&status=success")
}

module.exports = { renderSchools, renderRegister, register, renderEdit, edit, remove }