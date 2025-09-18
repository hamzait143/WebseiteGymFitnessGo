const express = require('express');
const router = express.Router();
const ContactMessage = require('../models/ContactMessage');

// POST: Neue Kontaktanfrage absenden
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "All fields are required." });
    }

    const newMessage = new ContactMessage({ name, email, message });
    await newMessage.save();

    res.status(201).json({ success: true, message: "Message sent successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// GET: Alle Nachrichten abrufen (Admin only!)
router.get('/', async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ created_at: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE: Nachricht löschen (Admin only)
router.delete('/:id', async (req, res) => {
  try {
    const result = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ error: "Nachricht nicht gefunden." });
    res.json({ success: true, message: "Nachricht gelöscht." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
