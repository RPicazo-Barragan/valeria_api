const pool = require('../config/database')

async function createConversation(data) {
  const { chat_id, fault_id, step, status } = data

  const query = `
        INSERT INTO conversations(
        chat_id,
        fault_id,
        step,
        status,
        created_at,
        updated_at
        )
        VALUES (
        $1,$2,$3,$4,NOW(),NOW()
        )
        RETURNING *;
    `

  const result = await pool.query(query, [chat_id, fault_id, step, status])

  return result.rows[0]
}

async function findActiveConversation(chatId) {
  const query = `
SELECT *
FROM conversations
WHERE chat_id = $1
AND status = 'ACTIVE'
ORDER BY created_at ASC
LIMIT 1;
    `

  const result = await pool.query(query, [chatId])

  return result.rows[0]
}

async function updateConversation(data, id) {
  const { step, status } = data

  const query = `
        UPDATE conversations
        SET
            step = $1,
            status = $2,
            updated_at = NOW()
        WHERE id = $3
        RETURNING *;
    `

  const result = await pool.query(query, [step, status, id])

  console.log('update convs',result.rowCount)
  console.log('update convs',result.rows)

  return result.rows[0]
}

module.exports = {
  createConversation,
  findActiveConversation,
  updateConversation,
}
