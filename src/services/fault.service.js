const faultRepository = require('../repositories/fault.repository')
const conversationRepository = require('../repositories/conversation.repository')
const telegramService = require('./telegram.service')
const { formatTime } = require('../utils/date')

async function getAllFaults() {
  return await faultRepository.findAll()
}

async function getTodayFaults() {
  return await faultRepository.findTodayFaults()
}

async function getFault(id) {
  return await faultRepository.findById(id)
}

async function getFaultsByStation(station) {
  return await faultRepository.findByStation(station)
}

async function createFault(data) {
  const fault = await faultRepository.createFault(data)
  const hora = formatTime(fault.fecha)
  const options = {
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: '🟢 Atender',
            callback_data: `ATTEND_${fault.ID}`,
          },
        ],
      ],
    },
  }
  const chat_id = -1004389838638
  const message = `
  🚨 He detectado un paro en ${fault.estacion} 🚨

     🆔 ID: ${fault.ID}
     🏭 Estación: ${fault.estacion}
     ⚠️ Problema: ${fault.desc_m}
     🕒 Inicio: ${hora}`
  const telegramMessage = await telegramService.sendMessage(
    chat_id,
    message,
    options
  )

  console.log('prueba29: ', telegramMessage.message_id, fault.ID)

  await faultRepository.updateFault({
    id: fault.ID,
    group_message_id: telegramMessage.message_id,
  })

  return fault
}

async function updateFault(data, id) {
  return await faultRepository.updateFault({ ...data, id })
}

async function deleteFault(id) {
  return await faultRepository.deleteFault(id)
}

async function assignFault(faultId, technician, query) {
  const fault = await faultRepository.assignFault({
    faultId,
    telegramUserId: technician.id,
    technicianName: technician.first_name,
  })
  if (!fault) {
    await telegramService.sendMessage(
      technician.id,
      '❌ Esta orden ya fue tomada por otro técnico.'
    )
    return
  }
  const hora = formatTime(fault.fecha)
  const message = `
  🚨He detectado un paro en ${fault.estacion}🚨

  🆔 ID: ${fault.ID}
  👨‍🔧 Atendida por: ${fault.technician_name}
  🕒 Inicio: ${hora}

  🟡 Estado: En reparación`

  await telegramService.editMessage(
    query.message.chat.id,
    query.message.message_id,
    message
  )

  return fault
}

async function machineRestored(faultId) {
  const fault = await faultRepository.machineRestored(faultId)
  if (!fault) {
    await telegramService.sendMessage(
      technician.id,
      '❌ Ha habido un problema técnico.'
    )
    return
  }
  const conversation = await conversationRepository.createConversation({
    chat_id: fault.telegram_user_id,
    fault_id: fault.ID,
    step: 'WAITING_PROBLEM',
    status: 'ACTIVE',
  })

  await telegramService.sendMessage(
    fault.telegram_user_id,

    `🆔 ID: ${fault.ID}
  🔧 La máquina ya fue restablecida.
  Ahora necesito documentar la reparación.
    
❓¿Cuál fue el problema encontrado?`
  )

  return fault
}

module.exports = {
  getAllFaults,
  getTodayFaults,
  getFault,
  createFault,
  updateFault,
  deleteFault,
  assignFault,
  machineRestored,
  getFaultsByStation,
}
