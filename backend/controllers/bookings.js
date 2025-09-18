const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Trainer = require('../models/Trainer');
const User = require('../models/User'); 

router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate({ path: 'user', select: 'username' })
      .populate({ path: 'trainer', select: 'name' })
      .sort({ bookingDate: -1 });

    res.json(bookings);
  } catch (err) {
  console.error("Booking Fetch Error:", err.message);
  console.error("Full Stack Trace:\n", err.stack);
  res.status(500).json({ error: "Error fetching bookings." });
}
});
// 3. Neue Buchung erstellen
router.post('/', async (req, res) => {
  try {
    const { user, trainer, bookingDate, bookingTime } = req.body;

    // Validierung
    if (!user || !trainer || !bookingDate || !bookingTime) {
      return res.status(400).json({ error: 'Alle Felder sind erforderlich.' });
    }

    // Doppelbuchung desselben Trainers zur selben Zeit verhindern
    const existing = await Booking.findOne({ trainer, bookingDate, bookingTime });
    if (existing) {
      return res.status(409).json({ error: 'Trainer ist zu diesem Zeitpunkt bereits gebucht.' });
    }

    // Neue Buchung speichern
    const booking = new Booking({ user, trainer, bookingDate, bookingTime });
    await booking.save();

    res.status(201).json(booking);
  } catch (err) {
    console.error('Error creating booking:', err);
    res.status(500).json({ error: 'Fehler beim Erstellen der Buchung.' });
  }
});

module.exports = router;
