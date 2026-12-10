const express = require('express')
const produk = require('../controller/produkController')
const route = express.Router()

route.get('/', produk.getProduk)
route.post('/', produk.insertProduk)
route.put('/:id', produk.updateProduk)
route.delete('/:id', produk.deleteProduk)

module.exports = route