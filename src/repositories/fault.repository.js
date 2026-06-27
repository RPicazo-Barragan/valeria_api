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
    fecha,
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
    fecha,
  ])

  return result.rows[0]
}

//Update fault

async function updateFault(data) {
  const { desc_m, desc_t, refaccion, fin, duracion, fecha_f, id } = data

  const query = `
        UPDATE faults
        SET
        desc_m = $1,
        desc_t = $2,
        refaccion = $3,
        fin = $4,
        duracion = $5,
        fecha_f = $6
        WHERE "ID" = $7
        returning *;
    `
  const result = await pool.query(query, [
    desc_m,
    desc_t,
    refaccion,
    fin,
    duracion,
    fecha_f,
    id,
  ])
  return result.rows[0]
}

async function deleteFault(id) {
  const query = `
        DELETE
        FROM faults
        where "ID" = $1
        RETURNING *;
    `

  const result = await pool.query(query, [id])

  return result.rows[0]
}

module.exports = {
  findAll,
  findById,
  createFault,
  updateFault,
  deleteFault
}
