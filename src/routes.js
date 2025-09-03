const router = require("express").Router()
const { optionalJWT, verifyJWT } = require("./middlewares")
const { accountController, schoolController, studentController } = require("./controllers")

router
    .get("/", optionalJWT, (req, res) => {
        page = req.user ? " " : "home"
        res.render("home", {page})
    })
    .get("/login", accountController.renderLogin)
    .get("/registrar", accountController.renderRegister)
    .post("/login", accountController.login)
    .post("/registrar", accountController.register)
    .get("/logout", accountController.logout)
    .get("/perfil", verifyJWT, accountController.perfil)
    .get("/escolas", verifyJWT, schoolController.renderSchools)
    .get("/escolas/registrar", verifyJWT, schoolController.renderRegister)
    .post("/escolas/registrar", verifyJWT, schoolController.register)
    .get("/escolas/:id/editar", verifyJWT, schoolController.renderEdit)
    .post("/escolas/:id/editar", verifyJWT, schoolController.edit)
    .get("/escolas/:id/deletar", verifyJWT, schoolController.remove)
    .get("/escolas/:id/alunos", verifyJWT, studentController.renderStudents)
    .get("/escolas/:id/alunos/registrar", verifyJWT, studentController.renderRegister)
    .post("/escolas/:id/alunos/registrar", verifyJWT, studentController.register)
    .get("/aluno/:id", verifyJWT, studentController.find)
    .get("/aluno/:id/editar", verifyJWT, studentController.renderEdit)
    .post("/aluno/:id/editar", verifyJWT, studentController.edit)
    .get("/aluno/:id/e/:escola_id/deletar", verifyJWT, studentController.remove)

module.exports = router