const pool = require('../db')

// Автосоздание таблицы при старте (если нет)
async function initTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS projects (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      image_url VARCHAR(500)
    )
  `)
}

const Project = {
  initTable,
  async getAll() {
    const { rows } = await pool.query('SELECT * FROM projects ORDER BY id')
    return rows
  },
  async getById(id) {
    const { rows } = await pool.query('SELECT * FROM projects WHERE id = $1', [id])
    return rows[0]
  },
  async create({ title, description, image_url }) {
    const { rows } = await pool.query(
      'INSERT INTO projects (title, description, image_url) VALUES ($1, $2, $3) RETURNING *',
      [title, description, image_url]
    )
    return rows[0]
  },
  async update(id, { title, description, image_url }) {
    const { rows } = await pool.query(
      'UPDATE projects SET title = $1, description = $2, image_url = $3 WHERE id = $4 RETURNING *',
      [title, description, image_url, id]
    )
    return rows[0]
  },
  async delete(id) {
    const { rows } = await pool.query('DELETE FROM projects WHERE id = $1 RETURNING *', [id])
    return rows[0]
  },
}

module.exports = Project