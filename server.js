const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs'); // File System module for file operations
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;
const bookingsFile = path.join(__dirname, 'bookings.json');

app.use(cors()); // Allow requests from your HTML file
app.use(bodyParser.json()); // To parse JSON data from the client

// Endpoint to save booking data
app.post('/api/save-booking', (req, res) => {
    const newBooking = req.body;

    // Read the existing bookings from the file
    fs.readFile(bookingsFile, (err, data) => {
        let bookings = [];
        if (!err && data.toString().length > 0) {
            try {
                bookings = JSON.parse(data);
            } catch (parseErr) {
                console.error('Error parsing JSON:', parseErr);
            }
        }
        
        // Add the new booking
        bookings.push(newBooking);

        // Write the updated bookings back to the file
        fs.writeFile(bookingsFile, JSON.stringify(bookings, null, 2), (writeErr) => {
            if (writeErr) {
                console.error('Error writing file:', writeErr);
                return res.status(500).json({ success: false, message: 'Failed to save booking.' });
            }
            res.status(200).json({ success: true, message: 'Booking saved successfully!' });
        });
    });
});

// Endpoint to get all bookings (optional)
app.get('/api/bookings', (req, res) => {
    fs.readFile(bookingsFile, (err, data) => {
        if (err || data.toString().length === 0) {
            return res.status(200).json([]);
        }
        try {
            const bookings = JSON.parse(data);
            res.status(200).json(bookings);
        } catch (parseErr) {
            res.status(500).json({ success: false, message: 'Failed to load bookings.' });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});