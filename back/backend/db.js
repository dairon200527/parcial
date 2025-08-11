const mysql = require('mysql2/promise');

const db = mysql.createPool({
  host: 'localhost',
  user: 'dairon',
  password: '',
  database: 'tiendapc',
});

module.exports = db;