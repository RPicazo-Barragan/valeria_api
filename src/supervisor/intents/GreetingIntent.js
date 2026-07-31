const telegramService = require('../../services/telegram.service')
const { normalize } = require('../../utils/normalizeText')
const greetings = [
  'hola',
  'buenas',
  'buenos dias',
  'buenas tardes',
  'buenas noches',
]
function canHandle(text) {
  const texto = normalize(text)

  return greetings.some(greeting => texto.includes(greeting))

  // return greetings.includes(text.toLowerCase().trim())
}

async function execute(msg) {
  return telegramService.sendMessage(
    msg.from.id,

    `👋 Hola, ${msg.from.first_name}.

Soy STELA.

¿En qué puedo ayudarte?`
  )
}

module.exports = {
  canHandle,
  execute,
}
