const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./db/chargefinder.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS stations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      station_name TEXT NOT NULL,
      address TEXT NOT NULL,
      connector_type TEXT,
      charging_speed TEXT,
      power_output TEXT,
      availability TEXT DEFAULT 'Available',
      operating_hours TEXT,
      contact TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      station_id INTEGER NOT NULL,
      vehicle_model TEXT,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      status TEXT DEFAULT 'Pending',
      FOREIGN KEY (station_id) REFERENCES stations(id)
    )
  `);
});

module.exports = db;