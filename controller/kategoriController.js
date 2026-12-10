const conn = require('../config/connection')

exports.getKategori = async (req, res) => {
  try {
    let sql = `SELECT * FROM kategori_hardware`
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

exports.insertKategori = async (req, res) => {
  try {
    const input = Object.keys(req.body).length ? req.body : req.query
    let { nama_kategori, keterangan } = input

    let sql = `INSERT INTO kategori_hardware (nama_kategori, keterangan) VALUES (?, ?)`
    conn.query(sql, [nama_kategori, keterangan], (err, data) => {
      if (err) return res.status(500).json({ status: false, msg: err.message })
      if (data.affectedRows > 0) {
        res.json({ status: true, msg: 'Successfull Insert' })
      }
    })
  } catch (err) {
    return res.json({ status: false, msg: 'Failed insert data' })
  }
}

exports.updateKategori = async (req, res) => {
  try {
    let id = req.params.id
    const input = Object.keys(req.body).length ? req.body : req.query
    let { nama_kategori, keterangan } = input

    let sql = `UPDATE kategori_hardware SET nama_kategori=?, keterangan=? WHERE id_kategori=?`
    conn.query(sql, [nama_kategori, keterangan, id], (err, data) => {
      if (err) return res.status(500).json({ status: false, msg: err.message })
      if (data.affectedRows > 0) {
        res.json({ status: true, msg: 'Successfull Updated' })
      } else {
        res.status(404).json({ status: false, msg: 'ID Kategori tidak ditemukan' })
      }
    })
  } catch (err) {
    return res.json({ status: false, msg: 'Failed update data' })
  }
}

exports.deleteKategori = async (req, res) => {
  try {
    let id = req.params.id
    let sql = `DELETE FROM kategori_hardware WHERE id_kategori=?`
    conn.query(sql, [id], (err, data) => {
      if (err) return res.status(500).json({ status: false, msg: err.message })
      if (data.affectedRows > 0) {
        res.json({ status: true, msg: 'Delete Successfull' })
      } else {
        res.status(404).json({ status: false, msg: 'ID Kategori tidak ditemukan' })
      }
    })
  } catch (err) {
    return res.json({ status: false, msg: 'Delete Failed' })
  }
}