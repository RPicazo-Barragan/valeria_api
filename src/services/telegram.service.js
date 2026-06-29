const telegramConfig = require('../config/telegram.config')
const TelegramBot = require('node-telegram-bot-api').default

const bot = new TelegramBot(telegramConfig.token, {
  polling: false,
})


async function sendMessage(message) {
    return bot.sendMessage(
        telegramConfig.chatId,
        message
    )
}

module.exports = {
    sendMessage
}