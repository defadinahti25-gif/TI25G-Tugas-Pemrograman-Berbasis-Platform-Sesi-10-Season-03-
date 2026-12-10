const conn = require('../config/connection')

exports.getProduk = async (req, res) => {
  try {
    let sql = `SELECT p.*, k.nama_kategori 
               FROM produk p 
               JOIN kategori_hardware k ON p.id_kategori = k.id_kategori`
    conn.query(sql, (err, data) => {
      if (err) return res.status(500).json({ status: false, msg: err.message })
      res.json({
        status: true,
        msg: 'Successfull',
        result: data
      })
    })
  } catch (err) {
    return res.json({ status: false, msg: 'Failed load data' })
  }
}

exports.insertProduk = async (req, res) => {
  try {
    const input = Object.keys(req.body).length ? req.body : req.query
    let { kode_produk, merk, nama_produk, garansi_bulan, harga, stok, status, id_kategori } = input

    let sql = `INSERT INTO produk (kode_produk, merk, nama_produk, garansi_bulan, harga, stok, status, id_kategori) 
               VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    let values = [kode_produk, merk, nama_produk, garansi_bulan, harga, stok, status || 'tersedia', id_kategori]
    conn.query(sql, values, (err, data) => {
      if (err) return res.status(500).json({ status: false, msg: err.message })
      if (data.affectedRows > 0) {
        res.json({ status: true, msg: 'Successfull Insert' })
      }
    })
  } catch (err) {
    return res.json({ status: false, msg: 'Failed insert data' })
  }
}

exports.updateProduk = async (req, res) => {
  try {
    let id = req.params.id
    const input = Object.keys(req.body).length ? req.body : req.query
    let { kode_produk, merk, nama_produk, garansi_bulan, harga, stok, status, id_kategori } = input

    let sql = `UPDATE produk SET kode_produk=?, merk=?, nama_produk=?, garansi_bulan=?, harga=?, stok=?, status=?, id_kategori=? 
               WHERE id_produk=?`
    let values = [kode_produk, merk, nama_produk, garansi_bulan, harga, stok, status, id_kategori, id]
    conn.query(sql, values, (err, data) => {
      if (err) return res.status(500).json({ status: false, msg: err.message })
      if (data.affectedRows > 0) {
        res.json({ status: true, msg: 'Successfull Updated' })
      } else {
        res.status(404).json({ status: false, msg: 'ID Produk tidak ditemukan' })
      }
    })
  } catch (err) {
    return res.json({ status: false, msg: 'Failed update data' })
  }
}

exports.deleteProduk = async (req, res) => {
  try {
    let id = req.params.id
    let sql = `DELETE FROM produk WHERE id_produk=?`
    conn.query(sql, [id], (err, data) => {
      if (err) return res.status(500).json({ status: false, msg: err.message })
      if (data.affectedRows > 0) {
        res.json({ status: true, msg: 'Delete Successfull' })
      } else {
        res.status(404).json({ status: false, msg: 'ID Produk tidak ditemukan' })
      }
    })
  } catch (err) {
    return res.json({ status: false, msg: 'Delete Failed' })
  }
}