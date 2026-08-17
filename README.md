# ChargeEase ⚡

### EV Charging Station Finder and Booking System

ChargeEase is a web-based application designed to help electric vehicle (EV) users find nearby charging stations, view station details, check availability, and make charging reservations.

The project uses a frontend interface connected to a Node.js backend and SQLite database for managing charging station and booking information.

---

## Features

- Find EV charging stations
- View charging station details
- Check connector type and charging speed
- View power output
- Check station availability
- View operating hours and contact information
- Book a charging slot
- Store station and booking data using SQLite
- REST API-based backend
- Simple and responsive web interface

---

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- SQLite
- SQLite3

### Tools
- Visual Studio Code
- Git
- GitHub

---

## Project Structure

```text
ChargeEase/
│
├── Backend/
│   ├── db/
│   │   └── chargeFinder.db
│   ├── routes/
│   │   ├── bookings.js
│   │   └── stations.js
│   ├── database.js
│   ├── seed.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── Frontend/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── .gitignore
└── README.md
