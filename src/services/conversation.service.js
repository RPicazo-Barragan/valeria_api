const conversationRepository = require('../repositories/conversation.repository')
const faultRepository = require('../repositories/fault.repository')
const telegramService = require('../services/telegram.service')

async function handleMessage(chatId, message) {
  const conversation = await conversationRepository.findActiveConversation(
    chatId
  )

  if (!conversation) {
    console.log('❌ No encontré conversación activa')
    return
  }

  const handlers = {
    WAITING_PROBLEM: handleProblem,
    WAITING_SOLUTION: handleSolution,
    WAITING_SPARE_PART: handleSparePart,
  }

  const handler = handlers[conversation.step]

  if (!handler) {
    throw new Error('Estado de conversación no válido')
  }

  return await handler(conversation, message)
}

async function handleProblem(conversation, message) {
  await faultRepository.updateFault({
    id: conversation.fault_id,

    desc_t: message,
  })

  await conversationRepository.updateConversation(
    {
      step: 'WAITING_SOLUTION',
      status: 'ACTIVE',
    },
    conversation.id
  )

  await telegramService.sendMessage(
    conversation.chat_id,
    '🛠️ Perfecto.\n\nAhora indícame la solución aplicada.'
  )
}

async function handleSolution(conversation, message) {
  await faultRepository.updateFault({
    id: conversation.fault_id,
    solucion: message,
  })

  await conversationRepository.updateConversation(
    {
      step: 'WAITING_SPARE_PART',
      status: 'ACTIVE',
    },
    conversation.id
  )

  await telegramService.sendMessage(
    conversation.chat_id,
    `🔩 ¿Usaste alguna refacción? 
         Indicame el numero de parte.
         Si no utilizaste ninguna, escribe: NO`
  )
  console.log('✅ Mensaje enviado')
}

async function handleSparePart(conversation, message) {
  const refaccion = message.trim().toUpperCase() === 'NO' ? null : message

  await faultRepository.updateFault({
    id: conversation.fault_id,
    refaccion: refaccion,
  })

  await conversationRepository.updateConversation(
    {
      step: 'FINISHED',
      status: 'CLOSED',
    },
    conversation.id
  )

  const fault = await faultRepository.findById(conversation.fault_id)

  //Mensaje de actualización al grupo
  const groupMessage = `
🚨 Paro en ${fault.estacion} reestablecido 🚨

🆔 ID: ${fault.ID}

👨‍🔧 Atendida por: 
${fault.technician_name}

⚠ Problema:
${fault.desc_t}

🔧 Solución:
${fault.solucion}

🧰 Refacción:
${fault.refaccion ?? 'No utilizada'}

⏱ Duración:
${fault.duracion} min

🟢 Estado: Cerrada
`
const chat_id = -1004389838638

  await telegramService.editMessage(
    chat_id,
    fault.group_message_id,
    groupMessage
  )

  //Mensaje al tecnico
  await telegramService.sendMessage(
    conversation.chat_id,
    `✅ Reparación registrada

🆔 ID: ${fault.ID}

⚠️ Problema:
${fault.desc_t}

🔧 Solución:
${fault.solucion}

🔩 Refacción:
${fault.refaccion ?? 'No utilizada'}

⏱️ Duración:
${fault.duracion} min.

¡Gracias!`
  )
  console.log('✅ Mensaje enviado')
}

module.exports = {
  handleMessage,
  handleProblem,
  handleSolution,
  handleSparePart,
}
