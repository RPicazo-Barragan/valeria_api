const telegramService = require('../../services/telegram.service')
const { normalize } = require('../../utils/normalizeText')

const courtesy = [
  'gracias',
  'muchas gracias',
  'perfecto',
  'excelente',
  'ok',
  'vale',
  'listo',
]

function canHandle(text) {
  const texto = normalize(text)

  return courtesy.some(word => texto.includes(word))
}

async function execute(msg) {
  return telegramService.sendMessage(
    msg.from.id,
    '😊 ¡De nada! Aquí estoy para ayudarte.'
  )
}

module.exports = {
  canHandle,
  execute,
}
