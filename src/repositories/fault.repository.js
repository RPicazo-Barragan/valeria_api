const pool = require('../config/database')

async function findAll() {
  const query = `
        SELECT *
        FROM faults
        ORDER BY "ID";
    `

  const result = await pool.query(query)

  return result.rows
}

async function findById(id) {
  const query = `
        SELECT *
        FROM faults
        where "ID" = $1;
    `

  const result = await pool.query(query, [id])

  return result.rows[0]
}

module.exports = {
  findAll,
  findById,
}
