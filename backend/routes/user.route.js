const express = require("express")
const router = express.Router();
const { createUser, signIn} = require('../controller/user.controller.js')

// creating new user
router.post('/register', createUser)

// loggin
router.post('/login', signIn)

module.exports = router;