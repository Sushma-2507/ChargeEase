const db = require('./database');

db.run(`
  INSERT INTO stations (station_name, address, connector_type, charging_speed, power_output, availability, operating_hours, contact) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?) 
`, ['Statiq x TATA.ev Nexus Mall Mangaluru', 'Nexus Fiza Mall, Mangaladevi Temple Road', 'CCS-2', 'Fast DC', '240 kW', 'Available', '24 Hours', 'NOT AVAILABLE']);


db.run(`
  INSERT INTO stations (station_name, address, connector_type, charging_speed, power_output, availability, operating_hours, contact) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?) 
`, ['Shell Recharge Advaith Hyundai Mangalore', 'NH 66, Mangalore 575006', 'CCS-2', 'Fast DC', '120 kW', 'Available', '08:00–20:00', '011-40849548']);


db.run(`
  INSERT INTO stations (station_name, address, connector_type, charging_speed, power_output, availability, operating_hours, contact) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?) 
`, ['Adani Mangalore International Airport', 'Parking, Bajpe Main Road, Kenjar', 'CCS-2', 'Fast DC', '120 kW', 'Available', '24 Hours', '1800-572-111111']);


db.run(`
  INSERT INTO stations (station_name, address, connector_type, charging_speed, power_output, availability, operating_hours, contact) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?) 
`, ['SOMESHWARA FUELS AND ENERGY', 'NH 66, Someshwar, Mangalore 575022', 'CCS-2', 'Fast DC', '60 kW', 'Available', '24 Hours', 'NOT AVAILABLE']);


db.run(`
  INSERT INTO stations (station_name, address, connector_type, charging_speed, power_output, availability, operating_hours, contact) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?) 
`, ['Tata Power – MG Jubilant Autoworks', 'Kulur Junction, Kulur-Kavoor Road', 'CCS-2', 'Fast DC', '50 kW', 'Available', '24 Hours', 'NOT AVAILABLE']);


db.run(`
  INSERT INTO stations (station_name, address, connector_type, charging_speed, power_output, availability, operating_hours, contact) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?) 
`, ['SREE VEERABHADRESHWARA', 'Davangere Road, Malebennur', 'CCS-2', 'Fast DC', '60 kW', 'Available', '24 Hours', 'NOT AVAILABLE']);


db.run(`
  INSERT INTO stations (station_name, address, connector_type, charging_speed, power_output, availability, operating_hours, contact) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?) 
`, ['SRI JAYADEVA SERVICE STN', 'Ambedkar Circle, Davanagere', 'CCS-2', 'Fast DC', '60 kW', 'Available', '24 Hours', 'NOT AVAILABLE']);


db.run(`
  INSERT INTO stations (station_name, address, connector_type, charging_speed, power_output, availability, operating_hours, contact) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?) 
`, ['GLIDA Audi Mangalore', 'D.No. 3-93, Mangaluru 575013', 'CCS-2', 'Fast DC', '30 kW', 'Available', '24 Hours', 'NOT AVAILABLE']);


db.run(`
  INSERT INTO stations (station_name, address, connector_type, charging_speed, power_output, availability, operating_hours, contact) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?) 
`, ['MESCOM Bhavan Charging Station', 'MESCOM Bhavan, Kavoor Cross Road, Bejai', 'CCS-2 / Type-2', 'DC + AC', '25 kW DC / 10.7 kW AC', 'Mixed', '08:00–19:00', 'NOT AVAILABLE']);


db.run(`
  INSERT INTO stations (station_name, address, connector_type, charging_speed, power_output, availability, operating_hours, contact) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?) 
`, ['Tata Power – TML Auto Matrix', 'Manjusha Building, Bejai', 'CCS-2 / CHAdeMO', 'Fast DC', '25 kW*', 'Available', '24 Hours', 'NOT AVAILABLE']);


db.run(`
  INSERT INTO stations (station_name, address, connector_type, charging_speed, power_output, availability, operating_hours, contact) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?) 
`, ['Tata Power – Cauvery', 'Padil, Mangaluru 575007', 'CCS-2', 'DC', '25 kW*', 'Available', '24 Hours', 'NOT AVAILABLE']);


db.run(`
  INSERT INTO stations (station_name, address, connector_type, charging_speed, power_output, availability, operating_hours, contact) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?) 
`, ['BPCL – Deepak Service Station', 'NH 66, Baikampady, Panambur', 'CCS-2', 'Fast DC', '30 kW*', 'Available', '24 Hours', 'NOT AVAILABLE']);


db.run(`
  INSERT INTO stations (station_name, address, connector_type, charging_speed, power_output, availability, operating_hours, contact) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?) 
`, ['BPCL – J B Fuel Station', 'Panambur Circle, Baikampady', 'CCS-2', 'DC', 'Not confirmed', 'Available', '24 Hours', 'NOT AVAILABLE']);


db.run(`
  INSERT INTO stations (station_name, address, connector_type, charging_speed, power_output, availability, operating_hours, contact) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?) 
`, ['Madhukar Kadri Chargepoint', 'Manas Building, Kadri Kambala Junction', 'Wall connector', 'AC', '3 kW', 'Available', '24 Hours', 'NOT AVAILABLE']);


db.run(`
  INSERT INTO stations (station_name, address, connector_type, charging_speed, power_output, availability, operating_hours, contact) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?) 
`, ['Statiq Nexus Fiza Mall', 'Mangaladevi Temple Road', 'CCS-2', 'Fast DC', '60 kW**', 'Available', 'Mall hours', 'NOT AVAILABLE']);

console.log('Seed data inserted!');