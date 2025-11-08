const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const { processReport } = require('../services/aiProcessor');
const { clusterInsert } = require('../services/clusterer');
const { v4: uuidv4 } = require('uuid');

router.post('/', upload.single('media'), async (req, res) => {
  try {
    const db = req.app.get('db');
    const { latitude, longitude, text, language } = req.body;
    const media = req.file; // optional
    const id = uuidv4();
    const insertQ = `INSERT INTO reports(id, text, latitude, longitude, language, media_path, created_at) VALUES($1,$2,$3,$4,$5,$6,now())`;
    await db.query(insertQ, [id, text || '', latitude || null, longitude || null, language || 'en', media ? media.path : null]);

    const aiResult = await processReport({ id, text, mediaPath: media ? media.path : null, latitude, longitude });

    const pin = await clusterInsert(db, { reportId: id, ...aiResult, latitude: latitude ? parseFloat(latitude): null, longitude: longitude ? parseFloat(longitude): null });

    res.json({ success: true, reportId: id, pin });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/pins', async (req,res) => {
  const db = req.app.get('db');
  const q = 'SELECT * FROM event_pins ORDER BY updated_at DESC LIMIT 100';
  const r = await db.query(q);
  res.json(r.rows);
});

module.exports = router;
