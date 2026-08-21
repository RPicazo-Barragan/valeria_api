const analyticsRepository = require('../repositories/analytics.repository')

async function topStations() {
  return await analyticsRepository.topStations()
}

async function getFaultsByDate(startDate, endDate) {

  return await analyticsRepository.findFaultsByDate(startDate, endDate)
}

module.exports = {
  topStations,
  getFaultsByDate,
}
