const express = require('express')
const pelanggan = require('../controller/pelangganController')
const route = express.Router()

route.get('/', pelanggan.getPelanggan)
route.post('/', pelanggan.insertPelanggan)
route.put('/:id', pelanggan.updatePelanggan)
route.delete('/:id', pelanggan.deletePelanggan)

module.exports = route