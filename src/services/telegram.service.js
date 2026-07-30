const telegramConfig = require('../config/telegram.config')
const TelegramBot = require('node-telegram-bot-api').default

const bot = new TelegramBot(telegramConfig.token, {
  polling: true,
})

async function sendMessage(chatId, message, options = {}) {
  return bot.sendMessage(chatId, message, options)
}



async function editMessage(chatId, messageId, message, options = {}) {
  return bot.editMessageText({
    chat_id: chatId,
    message_id: messageId,
    text: message,
    ...options,
  })
}

module.exports = {
  sendMessage,
  editMessage,
  bot,
}
