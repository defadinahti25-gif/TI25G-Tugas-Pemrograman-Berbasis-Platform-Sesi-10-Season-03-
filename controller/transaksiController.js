const conn = require('../config/connection')

exports.getTransaksi = async (req, res) => {
  try {
    let sql = `SELECT t.id_transaksi, p.nama AS nama_pelanggan, pr.merk, pr.nama_produk, 
                      pt.nama AS nama_petugas, t.tgl_transaksi, t.jumlah, t.total_harga
               FROM transaksi t
               JOIN pelanggan p ON t.id_pelanggan = p.id_pelanggan
               JOIN produk pr ON t.id_produk = pr.id_produk
               JOIN petugas pt ON t.id_petugas = pt.id_petugas`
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

exports.insertTransaksi = async (req, res) => {
  try {
    const input = Object.keys(req.body).length ? req.body : req.query
    let { id_pelanggan, id_produk, id_petugas, tgl_transaksi, jumlah, total_harga } = input

    let sql = `INSERT INTO transaksi (id_pelanggan, id_produk, id_petugas, tgl_transaksi, jumlah, total_harga) 
               VALUES (?, ?, ?, ?, ?, ?)`
    let values = [id_pelanggan, id_produk, id_petugas, tgl_transaksi, jumlah, total_harga]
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

exports.updateTransaksi = async (req, res) => {
  try {
    let id = req.params.id
    const input = Object.keys(req.body).length ? req.body : req.query
    let { id_pelanggan, id_produk, id_petugas, tgl_transaksi, jumlah, total_harga } = input

    let sql = `UPDATE transaksi SET id_pelanggan=?, id_produk=?, id_petugas=?, tgl_transaksi=?, jumlah=?, total_harga=? 
               WHERE id_transaksi=?`
    let values = [id_pelanggan, id_produk, id_petugas, tgl_transaksi, jumlah, total_harga, id]
    conn.query(sql, values, (err, data) => {
      if (err) return res.status(500).json({ status: false, msg: err.message })
      if (data.affectedRows > 0) {
        res.json({ status: true, msg: 'Successfull Updated' })
      } else {
        res.status(404).json({ status: false, msg: 'ID Transaksi tidak ditemukan' })
      }
    })
  } catch (err) {
    return res.json({ status: false, msg: 'Failed update data' })
  }
}

exports.deleteTransaksi = async (req, res) => {
  try {
    let id = req.params.id
    let sql = `DELETE FROM transaksi WHERE id_transaksi=?`
    conn.query(sql, [id], (err, data) => {
      if (err) return res.status(500).json({ status: false, msg: err.message })
      if (data.affectedRows > 0) {
        res.json({ status: true, msg: 'Delete Successfull' })
      } else {
        res.status(404).json({ status: false, msg: 'ID Transaksi tidak ditemukan' })
      }
    })
  } catch (err) {
    return res.json({ status: false, msg: 'Delete Failed' })
  }
}