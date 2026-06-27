const faultRepository = require('../repositories/fault.repository')

async function getAllFaults() {
  return await faultRepository.findAll()
}

async function getFault(id) {
  return await faultRepository.findById(id)
}

async function createFault(data) {
  return await faultRepository.createFault(data)
}

module.exports = {
  getAllFaults,
  getFault,
  createFault,
}
