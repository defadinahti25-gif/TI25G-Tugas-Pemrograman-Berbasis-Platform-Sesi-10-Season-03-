const mysql = require('mysql')

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'db_toko_hardware'
})

connection.connect((err) => {
  if (err) {
    console.error('Koneksi database gagal:', err.message)
  } else {
    console.log('Terhubung ke database db_toko_hardware')
  }
})

module.exports = connection