const conversationRepository = require('../repositories/conversation.repository')
const conversationService = require('../services/conversation.service')
const supervisorAssistant = require('../supervisor/supervisorAssistant')

async function handleMessage(msg) {
  const conversation = await conversationRepository.findActiveConversation(
    msg.from.id
  )

  if (conversation) {
    console.log('Conversación activa')
    //Cambiar esto por un mensaje de termina la captura de falla, id
    return conversationService.handleMessage(msg.from.id, msg.text)
  }
  return supervisorAssistant.handleMessage(msg)
}

module.exports = {
  handleMessage,
}
