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

async function findTodayFaults() {
  const query = `
        SELECT *
        FROM faults
        WHERE DATE("fecha") = CURRENT_DATE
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
  const { uap, zap, estacion, desc_m, clasificacion } = data

  const query = `
        INSERT INTO faults (
        uap,
        zap,
        estacion,
        desc_m,
        clasificacion,
        fecha
        )
        VALUES (
        $1,$2,$3,$4,$5,NOW()
        )
        RETURNING *;
    `

  const result = await pool.query(query, [
    uap,
    zap,
    estacion,
    desc_m,
    clasificacion,
  ])

  return result.rows[0]
}

//Update fault

async function updateFault(data) {
  // const { desc_m, desc_t, refaccion, fin, duracion, fecha_f,solucion, id } = data
  const { id, ...fields } = data
  console.log('fields:', fields)
  const keys = Object.keys(fields)
  const values = Object.values(fields)

  const setClause = keys
    .map((key, index) => `${key} = $${index + 1}`)
    .join(', ')

  const query = `
    UPDATE faults
    SET ${setClause}
    WHERE "ID" = $${values.length + 1}
    RETURNING *
`
  values.push(id)
  const result = await pool.query(query, values)
  return result.rows[0]

  /*   const query = `
        UPDATE faults
        SET
        desc_m = $1,
        desc_t = $2,
        refaccion = $3,
        fin = $4,
        duracion = $5,
        fecha_f = $6,
        solucion = $7
        WHERE "ID" = $8
        returning *;
    `
  const result = await pool.query(query, [
    desc_m,
    desc_t,
    refaccion,
    fin,
    duracion,
    fecha_f,
    solucion,
    id,
  ])
  return result.rows[0] */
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

async function assignFault(data) {
  const { telegramUserId, technicianName, faultId } = data
  const query = `
  UPDATE faults
  SET
    telegram_user_id = $1,
    technician_name = $2,
    status = 'IN_PROGRESS',
    assigned_at = NOW()
    WHERE
    "ID" = $3
    AND
    telegram_user_id IS NULL
    RETURNING *;
    `
  const result = await pool.query(query, [
    telegramUserId,
    technicianName,
    faultId,
  ])

  if (result.rowCount === 0) {
    return null
  }
  return result.rows[0]
}

async function machineRestored(faultId) {
  const query = `
        UPDATE faults
        SET
            status = 'MACHINE_RESTORED',
            fecha_f = NOW(),
			      duracion = ROUND(EXTRACT(EPOCH FROM (NOW()- fecha)) / 60, 2)
        WHERE
            "ID" = $1
        RETURNING *;
    `

  const result = await pool.query(query, [faultId])

  if (result.rowCount === 0) {
    return null
  }
  return result.rows[0]
}

async function findByStation(station) {
  const query = `
        SELECT *
        FROM faults
        WHERE UPPER(estacion) = UPPER($1)
        ORDER BY "ID" DESC;
    `

  const result = await pool.query(query, [station])

  return result.rows
}

module.exports = {
  findAll,
  findById,
  createFault,
  updateFault,
  deleteFault,
  assignFault,
  machineRestored,
  findTodayFaults,
  findByStation,
}
