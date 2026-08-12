const router = require('express').Router()
const testController = require('../controllers/test.controller')

router.post('/ping', testController.ping)

module.exports = router
