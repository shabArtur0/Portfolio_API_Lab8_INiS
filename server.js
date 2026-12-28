require('dotenv').config()
const express = require('express')
const cors = require('cors')
const Project = require('./models/projectModel')
const projectRoutes = require('./routes/projectRoutes')

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.use('/api/projects', projectRoutes)

// Старт сервера + инициализация таблицы
async function start() {
  try {
    await Project.initTable()
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  } catch (err) {
    console.error('Ошибка подключения к БД:', err)
    process.exit(1)
  }
}

start()