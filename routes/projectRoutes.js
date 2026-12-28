const express = require('express')
const Project = require('../models/projectModel')
const router = express.Router()

// GET /api/projects — список всех
router.get('/', async (req, res) => {
  try {
    const projects = await Project.getAll()
    res.status(200).json(projects)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Ошибка сервера' })
  }
})

// GET /api/projects/:id — один проект
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.getById(req.params.id)
    if (!project) return res.status(404).json({ error: 'Проект не найден' })
    res.status(200).json(project)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Ошибка сервера' })
  }
})

// POST /api/projects — создать
router.post('/', async (req, res) => {
  try {
    const { title, description, image_url } = req.body
    if (!title) return res.status(400).json({ error: 'Поле title обязательно' })
    const project = await Project.create({ title, description, image_url })
    res.status(201).json(project)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Ошибка сервера' })
  }
})

// PUT /api/projects/:id — обновить
router.put('/:id', async (req, res) => {
  try {
    const { title, description, image_url } = req.body
    const project = await Project.update(req.params.id, { title, description, image_url })
    if (!project) return res.status(404).json({ error: 'Проект не найден' })
    res.status(200).json(project)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Ошибка сервера' })
  }
})

// DELETE /api/projects/:id — удалить
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.delete(req.params.id)
    if (!project) return res.status(404).json({ error: 'Проект не найден' })
    res.status(200).json({ message: 'Проект удалён', project })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Ошибка сервера' })
  }
})

module.exports = router