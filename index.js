const express = require('express')
const cors = require('cors')

const kategoriRoute = require('./router/kategoriRoute')
const produkRoute = require('./router/produkRoute')
const pelangganRoute = require('./router/pelangganRoute')
const transaksiRoute = require('./router/transaksiRoute')

const app = express()
const port = 3000

app.use(cors())
app.use(express.json())

app.use('/kategori', kategoriRoute)
app.use('/produk', produkRoute)
app.use('/pelanggan', pelangganRoute)
app.use('/transaksi', transaksiRoute)

app.listen(port, () => {
  console.log(`Server Toko Hardware berjalan pada port ${port}`)
})

module.exports = app