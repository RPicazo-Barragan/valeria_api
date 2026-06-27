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

async function updateFault(data,id) {
  return await faultRepository.updateFault({...data,id})
}

async function deleteFault(id) {
  return await faultRepository.deleteFault(id)
}

module.exports = {
  getAllFaults,
  getFault,
  createFault,
  updateFault,
  deleteFault
}
