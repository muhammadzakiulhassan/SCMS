require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST,
  port: 5432,
  database: 'SCMS',
  user:'postgres',
  password: process.env.DB_PASSWORD,
});

pool.connect().then(()=>console.log('connected'))

module.exports = pool;