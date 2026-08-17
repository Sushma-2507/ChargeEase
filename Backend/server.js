const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const stationsRouter = require('./routes/stations');
app.use('/api/stations', stationsRouter);

const bookingsRouter = require('./routes/bookings');
app.use('/api/bookings', bookingsRouter);

app.get('/', (req, res) => {
  res.send('ChargeEase API is running!');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

