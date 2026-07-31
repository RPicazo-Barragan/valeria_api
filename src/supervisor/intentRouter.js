const telegramService = require('../services/telegram.service')

const GreetingIntent = require('./intents/GreetingIntent')
const intents = [GreetingIntent]

async function handleMessage(msg) {
  for (const intent of intents) {
    if (intent.canHandle(msg.text)) {
      return intent.execute(msg)
    }
  }

  return telegramService.sendMessage(
    msg.from.id,
    '🤔 Todavía no puedo ayudarte.'
  )
}


module.exports = {
  handleMessage,
}