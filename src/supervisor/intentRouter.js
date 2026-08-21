const telegramService = require('../services/telegram.service')
const contextService = require('../services/context.service')

const GreetingIntent = require('./intents/GreetingIntent')
const AnalyticsIntent = require('./intents/AnalitycsIntent')
const FaultsIntent = require('./intents/FaultIntent')
const CourtesyIntent = require('./intents/CourtesyIntent')
const FaultByIdIntent = require('./intents/FaultByIdIntent')
const StationIntent = require('./intents/StationIntent')

const intents = [
  GreetingIntent,
  AnalyticsIntent,
  StationIntent,
  FaultByIdIntent,
  FaultsIntent,
  CourtesyIntent,
]

async function handleMessage(msg) {
  const context = contextService.get(msg.from.id)

  for (const intent of intents) {
    if (intent.canHandle(msg.text, context)) {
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
