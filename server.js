require('dotenv').config()

const app = require('./src/app')

const testConnection = require('./src/database/testConection')
const telegramService = require('./src/services/telegram.service')
const telegramCallbackService = require('./src/services/telegramCallback.service')
const conversationService = require('./src/services/conversation.service')
const telegramMessageService = require('./src/services/telegramMessageService')

const PORT = process.env.PORT || 3000
const message = '🚀 Hola comienzo a capturar producción'
const chat_id = -1004389838638

telegramService.bot.on('callback_query', async query => {
  await telegramCallbackService.handleCallback(query)
})

telegramService.bot.on('message', msg => {
  console.log('================================')
  console.log('Chat ID:', msg.chat.id)
  console.log('Tipo:', msg.chat.type)
  console.log('Título:', msg.chat.title)
  console.log('Usuario:', msg.from.first_name)
  console.log('Texto:', msg.text)
})

telegramService.bot.on('message', async msg => {
  if (!msg.text) return

  if (msg.text.startsWith('/')) return

  try {
    //await conversationService.handleMessage(msg.chat.id, msg.text)
    await telegramMessageService.handleMessage(msg)
    console.log('📨 Mensaje:', msg.text)
  } catch (error) {
    console.error(error)
  }
})

async function start() {
  await telegramService.sendMessage(chat_id, message)
}

start()
testConnection()

app.listen(PORT, () => {
  console.log(`🚀 Stella ejecutándose en el puerto ${PORT}`)
})
