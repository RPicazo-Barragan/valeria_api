const faultRepository = require('../repositories/fault.repository')
const telegramService = require('./telegram.service')
const { formatTime } = require('../utils/date')

async function getAllFaults() {
  return await faultRepository.findAll()
}

async function getFault(id) {
  return await faultRepository.findById(id)
}

async function createFault(data) {
  const fault = await faultRepository.createFault(data)
  const hora = formatTime(fault.fecha)
  const message = `
  🚨 He detectado un paro en ${fault.estacion} 🚨

     🆔 ID: ${fault.ID}
     🏭 Estación: ${fault.estacion}
     ⚠️ Problema: ${fault.desc_m}
     🕒 Inicio: ${hora}`
  await telegramService.sendMessage(message)

  return fault
}

async function updateFault(data, id) {
  return await faultRepository.updateFault({ ...data, id })
}

async function deleteFault(id) {
  return await faultRepository.deleteFault(id)
}

module.exports = {
  getAllFaults,
  getFault,
  createFault,
  updateFault,
  deleteFault,
}
