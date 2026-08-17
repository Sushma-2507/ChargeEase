const express = require('express');
const router = express.Router();
const db = require('../database');

// GET all bookings
router.get('/', (req, res) => {
  db.all('SELECT * FROM bookings', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET a single booking by id
router.get('/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM bookings WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Booking not found' });
    res.json(row);
  });
});

// POST create a new booking
router.post('/', (req, res) => {
  const { user_name, phone, station_id, vehicle_model, date, time } = req.body;

  if (!user_name || !phone || !station_id || !date || !time) {
    return res.status(400).json({ error: 'user_name, phone, station_id, date, and time are required' });
  }

  // Checking the existence of the station
  db.get('SELECT id FROM stations WHERE id = ?', [station_id], (err, station) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!station) return res.status(404).json({ error: 'Station not found' });

    db.run(
      `INSERT INTO bookings (user_name, phone, station_id, vehicle_model, date, time, status)
       VALUES (?, ?, ?, ?, ?, ?, 'Pending')`,
      [user_name, phone, station_id, vehicle_model, date, time],
      function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ id: this.lastID, message: 'Booking created' });
      }
    );
  });
});

  // PUT update a booking (e.g. change status, reschedule)
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const body = req.body || {};
  const { date, time, status, vehicle_model } = body;

  db.get('SELECT * FROM bookings WHERE id = ?', [id], (err, booking) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    const newDate = date || booking.date;
    const newTime = time || booking.time;
    const newStatus = status || booking.status;
    const newVehicle = vehicle_model || booking.vehicle_model;

    db.run(
      `UPDATE bookings SET date = ?, time = ?, status = ?, vehicle_model = ? WHERE id = ?`,
      [newDate, newTime, newStatus, newVehicle, id],
      function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Booking updated' });
      }
    );
  });
});

// DELETE a booking
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  db.get('SELECT * FROM bookings WHERE id = ?', [id], (err, booking) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    db.run('DELETE FROM bookings WHERE id = ?', [id], function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Booking deleted' });
    });
  });
});

module.exports = router;