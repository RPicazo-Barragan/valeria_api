const express = require('express')

const router = express.Router()

const faultController = require('../controllers/fault.controller')

router.get('/', faultController.getAllFaults)
router.get('/:id', faultController.getFault)
router.post('/', faultController.createFault)

module.exports = router
