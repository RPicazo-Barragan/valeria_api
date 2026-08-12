const faultService = require('../../services/fault.service')
const telegramService = require('../../services/telegram.service')

function canHandle(text) {
  const message = text.toLowerCase()

  return (
    message.includes('fallas') ||
    message.includes('fallas tenemos') ||
    message.includes('falla') ||
    message.includes('fallas hoy')
  )
}

async function execute(msg) {
  const faults = await faultService.getTodayFaults()

  if (!faults || faults.length === 0) {
    return telegramService.sendMessage(
      msg.from.id,
      '✅ No hay fallas registradas hoy.'
    )
  }

  let message = `🏭 FALLAS DE HOY\n`
  message += `━━━━━━━━━━━━━━━━\n\n`
  message += `📊 Total: ${faults.length} Fallas \n\n`

  for (const fault of faults) {
    const estado =
      fault.status === 'MACHINE_RESTORED' ? '🟢 RESTABLECIDA' : '🔴 ACTIVA'

    const problema = fault.desc_t || 'Sin descripción'
    const tecnico = fault.technician_name || 'Sin asignar'
    const refaccion = fault.refaccion || 'Ninguna'
    const duracion =
      fault.duracion != null ? `${fault.duracion} min` : 'En curso'

    message += `🔴 FALLA #${fault.ID}\n`
    message += `📍 Estación: ${fault.estacion}\n`
    message += `⚠️ Problema:\n${problema}\n\n`
    message += `📌 Status: ${estado}\n\n`
    message += `━━━━━━━━━━━━━━━━\n\n`
  }

  return telegramService.sendMessage(msg.from.id, message)
}

module.exports = {
  canHandle,
  execute,
}
