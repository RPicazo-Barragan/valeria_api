const telegramService = require('../../services/telegram.service')
const faultService = require('../../services/fault.service')
const { normalize } = require('../../utils/normalizeText')
const { formatTime } = require('../../utils/date')
const { formatDate } = require('../../utils/date')

function canHandle(text) {
  const message = normalize(text)

  return /(falla)\s*#?\d+/i.test(message)
}

async function execute(msg) {
  const message = normalize(msg.text)

  const match = message.match(/\d+/)

  if (!match) {
    return telegramService.sendMessage(
      msg.from.id,
      '❌ No pude identificar el número de la falla.'
    )
  }

  const id = Number(match[0])

  const fault = await faultService.getFault(id)

  if (!fault) {
    return telegramService.sendMessage(
      msg.from.id,
      `❌ No existe la falla #${id}.`
    )
  }

  const status = fault.fecha_f ? '🟢 RESTABLECIDA' : '🔴 ACTIVA'

  const duration = fault.duracion ? `${fault.duracion} min` : 'En curso'
  const fecha = formatDate(fault.fecha)

  return telegramService.sendMessage(
    msg.from.id,
    `🔴 FALLA #${fault.ID}
     
─────────────────

📍 Estación: ${fault.estacion}

📅 Fecha: ${fecha}

⚠️ Problema:
${fault.desc_t || 'Sin descripción'}

👤 Técnico: ${fault.technician_name || 'Sin asignar'}

🔧 Refacción: ${fault.refaccion || 'Ninguna'}

⏱️ Duración: ${duration}

📌 Estado: ${status}

🤖 STELA`
  )
}

module.exports = {
  canHandle,
  execute,
}
