require('dotenv').config()

const testConnection = require('./src/database/testConection')
const app = require('./src/app')

const PORT = process.env.PORT || 3000

testConnection()

app.listen(PORT, () => {
  console.log(`🚀 ValeRIA ejecutándose en el puerto ${PORT}`)
})
