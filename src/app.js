const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    project: 'ValeRIA Platform',
    version: '0.1.0',
  })
})

module.exports = app
