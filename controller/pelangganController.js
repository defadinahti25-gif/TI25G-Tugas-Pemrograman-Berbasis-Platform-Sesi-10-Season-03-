const conn = require('../config/connection')

exports.getPelanggan = async (req, res) => {
  try {
    let sql = `SELECT * FROM pelanggan`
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

exports.insertPelanggan = async (req, res) => {
  try {
    const input = Object.keys(req.body).length ? req.body : req.query
    let { nama, email, alamat, telepon } = input

    let sql = `INSERT INTO pelanggan (nama, email, alamat, telepon) VALUES (?, ?, ?, ?)`
    conn.query(sql, [nama, email, alamat, telepon], (err, data) => {
      if (err) return res.status(500).json({ status: false, msg: err.message })
      if (data.affectedRows > 0) {
        res.json({ status: true, msg: 'Successfull Insert' })
      }
    })
  } catch (err) {
    return res.json({ status: false, msg: 'Failed insert data' })
  }
}

exports.updatePelanggan = async (req, res) => {
  try {
    let id = req.params.id
    const input = Object.keys(req.body).length ? req.body : req.query
    let { nama, email, alamat, telepon } = input

    let sql = `UPDATE pelanggan SET nama=?, email=?, alamat=?, telepon=? WHERE id_pelanggan=?`
    conn.query(sql, [nama, email, alamat, telepon, id], (err, data) => {
      if (err) return res.status(500).json({ status: false, msg: err.message })
      if (data.affectedRows > 0) {
        res.json({ status: true, msg: 'Successfull Updated' })
      } else {
        res.status(404).json({ status: false, msg: 'ID Pelanggan tidak ditemukan' })
      }
    })
  } catch (err) {
    return res.json({ status: false, msg: 'Failed update data' })
  }
}

exports.deletePelanggan = async (req, res) => {
  try {
    let id = req.params.id
    let sql = `DELETE FROM pelanggan WHERE id_pelanggan=?`
    conn.query(sql, [id], (err, data) => {
      if (err) return res.status(500).json({ status: false, msg: err.message })
      if (data.affectedRows > 0) {
        res.json({ status: true, msg: 'Delete Successfull' })
      } else {
        res.status(404).json({ status: false, msg: 'ID Pelanggan tidak ditemukan' })
      }
    })
  } catch (err) {
    return res.json({ status: false, msg: 'Delete Failed' })
  }
}