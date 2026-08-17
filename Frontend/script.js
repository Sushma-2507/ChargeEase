const API_BASE = 'http://localhost:3000/api';

let allStations = [];
let lastBooking = null; // holds the most recent booking for the confirmation screen

// ===== Mobile nav =====
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('show');
});

// close mobile menu when a link is tapped
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('show');
  });
});

// ===== Helpers =====
function statusClass(availability) {
  if (availability === 'Available') return 'status-available';
  if (availability === 'Occupied') return 'status-busy';
  return 'status-unavailable';
}

function statusIcon(availability) {
  if (availability === 'Available') return '🟢';
  if (availability === 'Occupied') return '🟠';
  return '🔴';
}

// ===== 1. Fetch and render stations =====
async function loadStations() {
  try {
    const res = await fetch(`${API_BASE}/stations`);
    if (!res.ok) throw new Error('Failed to load stations');
    allStations = await res.json();
    populateLocationFilter();
    renderStations(allStations);
  } catch (err) {
    document.getElementById('stationList').innerHTML =
      `<p>Could not load stations. Is the backend running?</p>`;
    console.error(err);
  }
}

function populateLocationFilter() {
  const select = document.getElementById('locationFilter');
  const existing = new Set(Array.from(select.options).map(o => o.value));
  allStations.forEach(station => {
    const area = station.address.split(',')[0].trim();
    if (!existing.has(area)) {
      const opt = document.createElement('option');
      opt.value = area;
      opt.textContent = area;
      select.appendChild(opt);
      existing.add(area);
    }
  });
}

function renderStations(stations) {
  const container = document.getElementById('stationList');
  container.innerHTML = '';

  if (stations.length === 0) {
    container.innerHTML = '<p>No stations match your search.</p>';
    return;
  }

  stations.forEach(station => {
    const photoUrl = `https://placehold.co/400x220/0d6e4f/ffffff?font=poppins&text=${encodeURIComponent(station.station_name)}`;

    const card = document.createElement('div');
    card.className = 'station-card';
    card.innerHTML = `
      <img class="station-photo" src="${photoUrl}" alt="${station.station_name}">
      <div class="station-card-body">
        <span class="status-badge ${statusClass(station.availability)}">
          ${statusIcon(station.availability)} ${station.availability}
        </span>
        <h3>${station.station_name}</h3>
        <p>📍 ${station.address}</p>
        <p>🔌 ${station.connector_type} • ⚡ ${station.power_output}</p>
        <p>🕐 ${station.operating_hours}</p>
        <div class="card-buttons">
          <button data-id="${station.id}" class="view-btn">View Details</button>
          <button data-id="${station.id}" class="book-btn">Book Now</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  document.querySelectorAll('.book-btn').forEach(btn => {
    btn.addEventListener('click', () => openBookingForm(btn.dataset.id));
  });
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => openStationDetail(btn.dataset.id));
  });
}

// ===== 2. Search & filter =====
function applyFilters() {
  const heroSearch = document.getElementById('heroSearch').value.toLowerCase();
  const location = document.getElementById('locationFilter').value;
  const connector = document.getElementById('connectorFilter').value;
  const speed = document.getElementById('speedFilter').value;

  const filtered = allStations.filter(station => {
    const matchesSearch =
      !heroSearch ||
      station.station_name.toLowerCase().includes(heroSearch) ||
      station.address.toLowerCase().includes(heroSearch);
    const matchesLocation = location === '' || station.address.startsWith(location);
    const matchesConnector = connector === '' || station.connector_type === connector;
    const matchesSpeed = speed === '' || station.charging_speed === speed;
    return matchesSearch && matchesLocation && matchesConnector && matchesSpeed;
  });

  renderStations(filtered);
  document.getElementById('stations').scrollIntoView({ behavior: 'smooth' });
}

document.getElementById('applyFiltersBtn').addEventListener('click', applyFilters);
document.getElementById('heroSearchBtn').addEventListener('click', applyFilters);
document.getElementById('heroSearch').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') applyFilters();
});

// ===== 3. Station Detail view =====
function openStationDetail(stationId) {
  const station = allStations.find(s => s.id == stationId);
  if (!station) return;

  document.getElementById('stationDetailContent').innerHTML = `
    <h2>⚡ ${station.station_name}</h2>
    <p style="color: var(--text-light); margin-bottom: 16px;">📍 ${station.address}</p>
    <div class="detail-row"><span>Connector</span><span>${station.connector_type}</span></div>
    <div class="detail-row"><span>Charging Speed</span><span>${station.charging_speed}</span></div>
    <div class="detail-row"><span>Power Output</span><span>${station.power_output}</span></div>
    <div class="detail-row"><span>Availability</span><span>${statusIcon(station.availability)} ${station.availability}</span></div>
    <div class="detail-row"><span>Operating Hours</span><span>${station.operating_hours}</span></div>
    <div class="detail-row"><span>Contact</span><span>${station.contact}</span></div>
    <button class="book-btn" data-id="${station.id}">Book a Slot</button>
  `;

  document.getElementById('stationDetailContent').querySelector('.book-btn')
    .addEventListener('click', () => openBookingForm(station.id));

  document.getElementById('stations').classList.add('hidden');
  document.querySelector('.filters').classList.add('hidden');
  document.getElementById('stationDetail').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('backToStations').addEventListener('click', () => {
  document.getElementById('stationDetail').classList.add('hidden');
  document.getElementById('stations').classList.remove('hidden');
  document.querySelector('.filters').classList.remove('hidden');
});

// ===== 4. Booking form =====
function openBookingForm(stationId) {
  const station = allStations.find(s => s.id == stationId);
  if (!station) return;

  document.getElementById('selectedStationInfo').innerHTML = `
    <strong>${station.station_name}</strong><br>
    📍 ${station.address}<br>
    🔌 ${station.connector_type} • ${station.charging_speed}
  `;
  document.getElementById('stationId').value = station.id;
  document.getElementById('stationDetail').classList.add('hidden');
  document.getElementById('bookingSection').classList.remove('hidden');
  document.getElementById('bookingSection').scrollIntoView({ behavior: 'smooth' });
}

document.getElementById('cancelBookingForm').addEventListener('click', () => {
  document.getElementById('bookingForm').reset();
  document.getElementById('bookingSection').classList.add('hidden');
  document.getElementById('stations').classList.remove('hidden');
  document.querySelector('.filters').classList.remove('hidden');
});

document.getElementById('bookingForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const stationId = document.getElementById('stationId').value;
  const station = allStations.find(s => s.id == stationId);

  const payload = {
    user_name: document.getElementById('userName').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    station_id: stationId,
    vehicle_model: document.getElementById('vehicleModel').value.trim(),
    date: document.getElementById('date').value,
    time: document.getElementById('time').value
  };

  if (!payload.user_name || !payload.phone || !payload.date || !payload.time) {
    alert('Please fill in all required fields.');
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (!res.ok) {
      alert(`Booking failed: ${data.error}`);
      return;
    }

    lastBooking = { id: data.id, station, ...payload };
    showConfirmation();

    document.getElementById('bookingForm').reset();
    loadBookings();
  } catch (err) {
    alert('Something went wrong. Is the backend running?');
    console.error(err);
  }
});

function showConfirmation() {
  document.getElementById('bookingSection').classList.add('hidden');

  const readableDate = new Date(lastBooking.date + 'T' + lastBooking.time)
    .toLocaleString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit' });

  document.getElementById('confirmationDetails').innerHTML = `
    Booking ID: <strong>#CF${lastBooking.id}</strong><br>
    ${lastBooking.station.station_name}<br>
    ${readableDate}
  `;
  document.getElementById('bookingConfirmation').classList.remove('hidden');
  document.getElementById('bookingConfirmation').scrollIntoView({ behavior: 'smooth' });
}

document.getElementById('viewBookingsBtn').addEventListener('click', () => {
  document.getElementById('bookingConfirmation').classList.add('hidden');
  document.getElementById('stations').classList.remove('hidden');
  document.querySelector('.filters').classList.remove('hidden');
  document.getElementById('bookings').scrollIntoView({ behavior: 'smooth' });
});

// ===== 5. Load and render bookings =====
async function loadBookings() {
  try {
    const res = await fetch(`${API_BASE}/bookings`);
    const bookings = await res.json();
    renderBookings(bookings);
  } catch (err) {
    document.getElementById('bookingsList').innerHTML = `<p>Could not load bookings.</p>`;
    console.error(err);
  }
}

function renderBookings(bookings) {
  const container = document.getElementById('bookingsList');
  container.innerHTML = '';

  if (bookings.length === 0) {
    container.innerHTML = '<p>No bookings yet.</p>';
    return;
  }

  bookings.forEach(booking => {
    const station = allStations.find(s => s.id === booking.station_id);
    const card = document.createElement('div');
    card.className = 'booking-card';
    card.innerHTML = `
      <div class="booking-info">
        <strong>#CF${booking.id} — ${station ? station.station_name : 'Station #' + booking.station_id}</strong>
        <p>${booking.date} • ${booking.time} • ${booking.vehicle_model || 'N/A'}</p>
        <p>Status: <strong>${booking.status}</strong></p>
      </div>
      <div class="booking-actions">
        ${booking.status !== 'Cancelled' ? `<button class="btn-update" data-id="${booking.id}">Confirm</button>` : ''}
        ${booking.status !== 'Cancelled' ? `<button class="btn-cancel" data-id="${booking.id}">Cancel</button>` : ''}
      </div>
    `;
    container.appendChild(card);
  });

  document.querySelectorAll('.btn-cancel').forEach(btn => {
    btn.addEventListener('click', () => updateBookingStatus(btn.dataset.id, 'Cancelled'));
  });
  document.querySelectorAll('.btn-update').forEach(btn => {
    btn.addEventListener('click', () => updateBookingStatus(btn.dataset.id, 'Confirmed'));
  });
}

async function updateBookingStatus(id, status) {
  try {
    const res = await fetch(`${API_BASE}/bookings/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    if (!res.ok) throw new Error('Update failed');
    loadBookings();
  } catch (err) {
    alert('Could not update booking.');
    console.error(err);
  }
}

// ===== 6. Init =====
loadStations();
loadBookings();
