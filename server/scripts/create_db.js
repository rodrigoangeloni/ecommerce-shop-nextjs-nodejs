// Prefer mysql2 (supports MySQL 8 auth), fallback to mysql
let mysql;
try {
  mysql = require('mysql2');
} catch (e) {
  mysql = require('mysql');
}
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const raw = process.env.DATABASE_URL;
if (!raw) {
  console.error('DATABASE_URL not found in server/.env');
  process.exit(1);
}

// DATABASE_URL example: mysql://root:ascent@127.0.0.1:3306/singitronic_nextjs?sslmode=disabled
const m = raw.match(/^mysql:\/\/(?:(.*?):(.*?)@)?(.*?)(?::(\d+))?\/(.*?)(?:\?.*)?$/);
if (!m) {
  console.error('DATABASE_URL format not recognized:', raw);
  process.exit(1);
}

const user = m[1] || 'root';
const password = m[2] || '';
const host = m[3] || '127.0.0.1';
const port = m[4] || '3306';
const dbName = m[5] || 'singitronic_nextjs';

const connection = mysql.createConnection({
  host,
  port,
  user,
  password,
  multipleStatements: true,
});

connection.connect(function(err) {
  if (err) {
    console.error('Error connecting to MySQL server:', err.message);
    process.exit(1);
  }
  console.log('Connected to MySQL server. Creating database if not exists...');
  const sql = `CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`;
  connection.query(sql, function(err, results) {
    if (err) {
      console.error('Error creating database:', err.message);
      connection.end();
      process.exit(1);
    }
    console.log(`Database '${dbName}' ensured.`);
    connection.end();
    process.exit(0);
  });
});
