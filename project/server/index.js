const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 5000;
const RESERVATIONS_FILE = path.join(__dirname, 'reservations.json');

app.use(cors());
app.use(express.json());

app.post('/api/reservations', (req, res) => {
    const { name, date, time, service } = req.body;
    if (!name || !date || !time || !service) {
        return res.status(400).json({ error: 'All fields are required.' });
    }
    const newReservation = { name, date, time, service };
    let reservations = [];
    if (fs.existsSync(RESERVATIONS_FILE)) {
        reservations = JSON.parse(fs.readFileSync(RESERVATIONS_FILE));
    }
    reservations.push(newReservation);
    fs.writeFileSync(RESERVATIONS_FILE, JSON.stringify(reservations, null, 2));
    res.status(201).json({ message: 'Reservation saved.' });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});