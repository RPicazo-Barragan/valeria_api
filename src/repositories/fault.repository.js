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

async function createFault(data) {
  const {
    uap,
    zap,
    estacion,
    desc_m,
    clasificacion,
    desc_t,
    inicio,
    fin,
    duracion,
    refaccion,
    fecha_f,
    fecha
  } = data

  const query = `
        INSERT INTO faults (
        uap,
        zap,
        estacion,
        desc_m,
        clasificacion,
        desc_t,
        inicio,
        fin,
        duracion,
        refaccion,
        fecha_f,
        fecha
        )
        VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12
        )
        RETURNING *;
    `

  const result = await pool.query(query, [
    uap,
    zap,
    estacion,
    desc_m,
    clasificacion,
    desc_t,
    inicio,
    fin,
    duracion,
    refaccion,
    fecha_f,
    fecha
  ])

  return result.rows[0]
}

module.exports = {
  findAll,
  findById,
  createFault,
}
