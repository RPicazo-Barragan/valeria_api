const faultRepository = require('../repositories/fault.repository')

async function getAllFaults() {
  return await faultRepository.findAll()
}

async function getFault(id) {
  return await faultRepository.findById(id)
}

module.exports = {
  getAllFaults,
  getFault,
}
