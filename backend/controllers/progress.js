const express = require('express');
const router = express.Router();
const Progress = require('../models/Progress');




// GET all progress records for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const progress = await Progress.find({ user: req.params.userId }).sort({ progressDate: -1 });
    res.json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET latest progress record for a user
router.get('/user/:userId/latest', async (req, res) => {
  try {
    const latest = await Progress.findOne({ user: req.params.userId }).sort({ progressDate: -1 });
    res.json(latest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create a new progress record
router.post('/', async (req, res) => {
  try {
    const { user, progressDate, weight, bodyFat, muscleMass } = req.body;
    if (!user || !progressDate || !weight) {
      return res.status(400).json({ error: 'Missing fields' });
    }
    if (weight <= 0 || weight > 500) {
      return res.status(400).json({ error: 'Weight must be between 1 and 500 kg.' });
    }
    if (bodyFat !== undefined && (bodyFat < 0 || bodyFat > 100)) {
      return res.status(400).json({ error: 'Body fat must be between 0 and 100.' });
    }
    if (muscleMass !== undefined && (muscleMass < 0 || muscleMass > 100)) {
      return res.status(400).json({ error: 'Muscle mass must be between 0 and 100.' });
    }

    const progress = new Progress({ user, progressDate, weight, bodyFat, muscleMass });
    await progress.save();
    res.status(201).json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE a progress record by ID
router.delete('/:progressId', async (req, res) => {
  try {
    const result = await Progress.findByIdAndDelete(req.params.progressId);
    if (!result) return res.status(404).json({ error: 'Progress record not found.' });
    res.json({ success: true, message: 'Progress deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
