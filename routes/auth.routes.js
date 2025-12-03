const { Router } = require('express')
const { rateLimiting } = require('../controller/auth.controller')
const authRouter = Router()

authRouter.get('/data', rateLimiting)


module.exports = authRouter