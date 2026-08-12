const telegramService = require('../services/telegram.service')

const GreetingIntent = require('./intents/GreetingIntent')
const FaultsIntent = require('./intents/FaultIntent')
const CourtesyIntent = require('./intents/CourtesyIntent')
const FaultByIdIntent = require('./intents/FaultByIdIntent')
const StationIntent = require('./intents/StationIntent')

const intents = [GreetingIntent,StationIntent, FaultByIdIntent, FaultsIntent, CourtesyIntent]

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
