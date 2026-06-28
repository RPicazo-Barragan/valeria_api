const express = require('express')

const router = express.Router()

const faultController = require('../controllers/fault.controller')

router.get('/', faultController.getAllFaults)
router.get('/:id', faultController.getFault)
router.post('/', faultController.createFault)
router.patch('/:id', faultController.updateFault)
router.delete('/:id',faultController.deleteFault)

module.exports = router
