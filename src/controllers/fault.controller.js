const faultService = require('../services/fault.service')

async function getAllFaults(req, res) {
  try {
    const faults = await faultService.getAllFaults()

    res.status(200).json(faults)
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message: 'Internal Server Error',
    })
  }
}

async function getFault(req, res) {
  const { id } = req.params
  try {
    const fault = await faultService.getFault(id)

    if (!fault) {
      return res.status(404).json({
        message: 'Orden no encontrada',
      })
    }
    res.status(200).json(fault)
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message: 'Internal Server Error',
    })
  }
}

async function createFault(req, res) {
  const data = req.body

  try {
    const fault = await faultService.createFault(data)
    res.status(201).json(fault)
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message: 'Internal Server Error',
    })
  }
}

// update fault

async function getFault(req, res) {
  const { id } = req.params
  try {
    const fault = await faultService.getFault(id)

    if (!fault) {
      return res.status(404).json({
        message: 'Orden no encontrada',
      })
    }
    res.status(200).json(fault)
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message: 'Internal Server Error',
    })
  }
}

async function updateFault(req, res) {
  const { id } = req.params
  const data = req.body

  try {
    const fault = await faultService.updateFault(data, id)

    res.status(201).json(fault)
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message: 'Internal Server Error',
    })
  }
}

async function deleteFault(req, res) {
  const { id } = req.params
  try {
    const fault = await faultService.deleteFault(id)

    if (!fault) {
      return res.status(404).json({
        message: 'Orden no encontrada',
      })
    }
    res.status(200).json(fault)
  } catch (error) {
    console.error(error)

    res.status(500).json({
      message: 'Internal Server Error',
    })
  }
}

async function machineRestored(req, res) {
  try {
    const { id } = req.params

    const fault = await faultService.machineRestored(id)

    return res.status(200).json(fault)
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    })
  }
}

module.exports = {
  getAllFaults,
  getFault,
  createFault,
  updateFault,
  deleteFault,
  machineRestored,
}
