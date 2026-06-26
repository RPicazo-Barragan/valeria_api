const pool = require('../config/database')

async function testConnection() {
  try {
    const result = await pool.query('SELECT NOW()')

    console.log('✅ Conexión exitosa')
    console.log(result.rows[0])
  } catch (error) {
    console.error('❌ Error de conexión')
    console.error(error)
  }
}

module.exports = testConnection
