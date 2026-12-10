const express = require('express')
const transaksi = require('../controller/transaksiController')
const route = express.Router()

route.get('/', transaksi.getTransaksi)
route.post('/', transaksi.insertTransaksi)
route.put('/:id', transaksi.updateTransaksi)
route.delete('/:id', transaksi.deleteTransaksi)

module.exports = route