const express = require('express');
const router = express.Router();
const db = require('../database');

// GET all stations
router.get('/', (req, res) => {
  db.all('SELECT * FROM stations', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// GET a single station by id
router.get('/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM stations WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Station not found' });
    }
    res.json(row);
  });
});

module.exports = router;