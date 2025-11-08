const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const reportsRoute = require('./routes/reports');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://citysense:secret@localhost:5432/citysense'
});

// create tables if not exist
const initSql = require('fs').readFileSync(__dirname + '/db/init.sql', 'utf8');
pool.query(initSql).catch(err => console.error('DB init error:', err));

app.set('db', pool);

app.use('/api/reports', reportsRoute);

app.get('/', (req,res) => res.send('CitySense backend running'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend listening ${PORT}`));
