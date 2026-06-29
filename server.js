require('dotenv').config()

const testConnection = require('./src/database/testConection')
const telegramService = require('./src/services/telegram.service')

const app = require('./src/app')

const PORT = process.env.PORT || 3000

async function start() {
  await telegramService.sendMessage(
    '🚀 Hola comienzo a capturar producción'
  )
}

start()
testConnection()

app.listen(PORT, () => {
  console.log(`🚀 ValeRIA ejecutándose en el puerto ${PORT}`)
})
