const telegramService = require('../../services/telegram.service')
const faultService = require('../../services/fault.service')
const contextService = require('../../services/context.service')
const stations = require('../../constants/station')


const { normalize } = require('../../utils/normalizeText')
const { formatDate } = require('../../utils/date')

function canHandle(text) {
  const message = normalize(text)

  return stations.some(station => message.includes(normalize(station)))
}

async function execute(msg) {
  const message = normalize(msg.text)

  const station = stations.find(station => message.includes(normalize(station)))

  if (!station) {
    return telegramService.sendMessage(
      msg.from.id,
      '❌ No encontré esa estación.'
    )
  }

  const faults = await faultService.getFaultsByStation(station)

  if (faults.length === 0) {
    return telegramService.sendMessage(
      msg.from.id,
      `✅ No hay fallas registradas para ${station}.`
    )
  }

  contextService.set(msg.chat.id, {
    lastStation: station,
    lastIntent: 'stationFault',
  })

  console.log('ContextService:', contextService.get(msg.chat.id))

  let response = `📍 ${station}\n`
  response += `━━━━━━━━━━━━━━━━\n\n`
  response += `📊 Total: ${faults.length}\n\n`

  faults.forEach(fault => {
    const fecha = formatDate(fault.fecha)

    const status = fault.fecha_f ? '🟢 Restablecida' : '🔴 Activa'

    response += `▪️#${fault.ID} - 📅 ${fecha}\n`

    response += `⚠️ ${fault.desc_t || 'Sin descripción'}\n`
    response += `${status}\n\n`
  })

  response += `💡 Escribe:\n`
  response += `"Falla ${faults[0].ID}" para ver el detalle.`

  return telegramService.sendMessage(msg.from.id, response)
}

module.exports = {
  canHandle,
  execute,
}
