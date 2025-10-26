
const express = require("express")
const router = express.Router()
const userControler = require("../controlers/authController")

router.post("/register", userControler.register)
router.post("/login", userControler.login)


module.exports = router