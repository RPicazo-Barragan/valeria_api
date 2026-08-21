const analyticsService = require('../../services/analytics.service')
const telegramService = require('../../services/telegram.service')
const { normalize } = require('../../utils/normalizeText')

function canHandle(text) {
  const message = normalize(text)
  const days = [
    'domingo',
    'lunes',
    'martes',
    'miercoles',
    'miércoles',
    'jueves',
    'viernes',
    'sabado',
    'sábado',
  ]

  return (
    message.includes('mas fallas') ||
    message.includes('más fallas') ||
    message.includes('fallas de hoy') ||
    message.includes('fallas de ayer') ||
    days.some(day => message.includes(day)) ||
    message.includes('la semana pasada') ||
    message.includes('semana pasada')||
    message.includes('esta semana') 
  )
}

function getDateRange(message) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const startDate = new Date(today)
  const endDate = new Date(today)

  let period = null

  if (message.includes('fallas de hoy')) {
    endDate.setDate(endDate.getDate() + 1)
    period = 'HOY'
  }

  if (message.includes('ayer')) {
    startDate.setDate(startDate.getDate() - 1)
    endDate.setDate(endDate.getDate())

    period = 'AYER'
  }

  /// ESTA SEMANA

  if (message.includes('esta semana')) {
    const day = today.getDay() // 0=domingo

    // Lunes de esta semana
    const diff = day === 0 ? -6 : 1 - day

    startDate.setDate(today.getDate() + diff)

    // Mañana a las 00:00 (fin exclusivo)
    endDate.setDate(today.getDate() + 1)

    period = 'ESTA SEMANA'
  }

  ///SEMANA PASADA
  if (message.includes('semana pasada')) {
    const day = today.getDay() // 0=domingo, 1=lunes...

    // Lunes de esta semana
    const mondayThisWeek = new Date(today)
    const diff = day === 0 ? -6 : 1 - day
    mondayThisWeek.setDate(today.getDate() + diff)

    // Lunes de la semana pasada
    startDate.setTime(mondayThisWeek.getTime())
    startDate.setDate(startDate.getDate() - 7)

    // Lunes de esta semana (fin exclusivo)
    endDate.setTime(mondayThisWeek.getTime())

    period = 'SEMANA PASADA'
  }

  const days = {
    domingo: 0,
    lunes: 1,
    martes: 2,
    miercoles: 3,
    miércoles: 3,
    jueves: 4,
    viernes: 5,
    sabado: 6,
    sábado: 6,
  }

  for (const [day, dayNumber] of Object.entries(days)) {
    if (message.includes(day)) {
      const currentDay = today.getDay()

      let difference = currentDay - dayNumber

      if (difference < 0) {
        difference += 7
      }

      startDate.setDate(today.getDate() - difference)

      endDate.setTime(startDate.getTime())
      endDate.setDate(endDate.getDate() + 1)

      period = day.toUpperCase()

      break
    }
  }

  return {
    startDate,
    endDate,
    period,
  }
}

async function execute(msg) {
  const message = normalize(msg.text)

  const dateRange = getDateRange(message)

  const { startDate, endDate, period } = getDateRange(message)

  if (period) {
    const faults = await analyticsService.getFaultsByDate(startDate, endDate)

    if (!faults.length) {
      return telegramService.sendMessage(
        msg.from.id,
        `📭 No encontré fallas de ${period.toLowerCase()}.`
      )
    }

    let response = `📅 FALLAS DE ${period}\n\n`

    response += `📊 Total: ${faults.length}\n\n`

    faults.forEach(fault => {
      response +=
        `🔴 FALLA #${fault.ID}\n` +
        `📍 Estación: ${fault.estacion}\n` +
        `⚠️ Problema: ${fault.desc_t || 'Sin descripción'}\n` +
        `🟢 Estado: ${fault.fecha_f ? 'Restablecida' : 'Activa'}\n\n`
    })

    return telegramService.sendMessage(msg.from.id, response)
  }

  //////////////////

  const stations = await analyticsService.topStations()

  if (!stations.length) {
    return telegramService.sendMessage(msg.from.id, 'No encontré información.')
  }

  let response = '📊 Estaciones con más fallas:\n\n'

  stations.forEach((station, index) => {
    response += `${index + 1}. ${station.estacion}: ${station.total}\n`
  })

  return telegramService.sendMessage(msg.from.id, response)
}

module.exports = {
  canHandle,
  execute,
}
