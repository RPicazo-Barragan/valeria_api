const pool = require('../config/database')
async function topStations() {
  const query = `
        SELECT
            estacion,
            COUNT(*) AS total
        FROM faults
        GROUP BY estacion
        ORDER BY total DESC;
    `

  const result = await pool.query(query)

  return result.rows
}

async function findFaultsByDate(startDate, endDate) {
  const query = `
        SELECT *
        FROM faults
        WHERE "fecha" >= $1
        AND "fecha" < $2
        ORDER BY "fecha" DESC;
    `

  console.log('s', startDate)
  console.log('e', endDate)

  const result = await pool.query(query, [startDate, endDate])
  console.log(
    result.rows.map(f => ({
      id: f.ID,
      fecha: f.fecha,
    }))
  )

  return result.rows
}

module.exports = {
  topStations,
  findFaultsByDate,
}
