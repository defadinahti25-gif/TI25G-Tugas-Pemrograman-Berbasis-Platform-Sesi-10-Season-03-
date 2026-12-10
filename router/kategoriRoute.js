const express = require('express')
const kategori = require('../controller/kategoriController')
const route = express.Router()

route.get('/', kategori.getKategori)
route.post('/', kategori.insertKategori)
route.put('/:id', kategori.updateKategori)
route.delete('/:id', kategori.deleteKategori)

module.exports = route