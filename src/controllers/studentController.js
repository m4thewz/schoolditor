const { Escola, Aluno } = require("../db/models")

async function renderStudents(req, res) {
    const escola = await Escola.findByPk(req.params.id, {
        include: [{ model: Aluno, as: "alunos" }],
        attributes: ["id", "nome"]
    });
    res.render("alunos/index", { alunos: escola.alunos, escola: escola.nome, escola_id: escola.id })
}

function renderRegister(req, res) {
    res.render("alunos/registrar", {escola_id: req.params.id})
}

async function register(req, res) {
    const paginaAlunos = `/escolas/${req.params.id}/alunos`
    const { nome, email, prontuario, cpf } = req.body
    if (!nome || !email || !prontuario || !cpf) return res.redirect(paginaAlunos);

    try {
        await Aluno.create({ nome, email, prontuario, cpf, escola_id: req.params.id })
        res.redirect(paginaAlunos + "?msg=Aluno%20registrado%20com%20sucesso&status=success")

    } catch (err) {
        res.redirect(paginaAlunos + "?msg=Erro%20ao%20registrar%20aluno")
    }
}

function find(req, res) {
    Aluno.findByPk(req.params.id)
        .then((aluno) => {
            if (!aluno) return res.redirect("/escolas?msg=Aluno%20n%C3%A3o%20encontrado");

            res.render("alunos/dados", {...aluno.dataValues})
        })
}

function renderEdit(req, res) {
    Aluno.findByPk(req.params.id)
        .then((aluno) => {
            if (!aluno) return res.redirect("/escolas?msg=Aluno%20n%C3%A3o%20encontrado");

            res.render("alunos/editar", {...aluno.dataValues})
        })
}

async function edit(req, res) {
    const { nome, email, prontuario } = req.body
    if (!nome || !email || !prontuario ) return res.redirect(`/aluno/${req.params.id}/editar?msg=Preencha%20todos%20os%20campos`);

    try {
        await Aluno.update(
            { nome, email, prontuario },
            { where: { id: req.params.id } }
        )
        res.redirect(`/escolas?msg=Aluno%20editado%20com%20sucesso&status=success`)
    } catch (err) {
        res.redirect("/escolas?msg=Erro%20ao%20editar%20aluno")
    }
}

async function remove(req, res) {
    try {
        await Aluno.destroy({
            where: {
                id: req.params.id
            }
        })
    } catch(err) {
        res.redirect(`/escolas/${req.params.escola_id}/alunos?msg=Erro%20ao%20excluir%20aluno`)
    }
    res.redirect(`/escolas/${req.params.escola_id}/alunos?msg=Aluno%20excluido%20com%20sucesso&status=success`)
}

module.exports = { renderStudents, renderRegister, register, find, renderEdit, edit, remove }