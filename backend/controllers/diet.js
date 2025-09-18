const express = require('express');
const router = express.Router();
const Diet = require('../models/Diet');

// GET all diet logs for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const diets = await Diet.find({ user: req.params.userId }).sort({ mealDate: -1 });
    res.json(diets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET latest diet log for a user
router.get('/user/:userId/latest', async (req, res) => {
  try {
    const diet = await Diet.findOne({ user: req.params.userId }).sort({ mealDate: -1 });
    res.json(diet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create a new diet log
router.post('/', async (req, res) => {
  try {
    const { user, mealDate, mealDescription, calories } = req.body;
    if (!user || !mealDate || !mealDescription) {
      return res.status(400).json({ error: 'Missing fields' });
    }
    // Validate date format, calories >= 0
    if (calories !== undefined && calories < 0) {
      return res.status(400).json({ error: 'Calories must be positive.' });
    }

    const diet = new Diet({ user, mealDate, mealDescription, calories });
    await diet.save();
    res.status(201).json(diet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH update an existing diet log
router.patch('/:dietId', async (req, res) => {
  try {
    const { mealDate, mealDescription, calories } = req.body;
    const update = {};
    if (mealDate) update.mealDate = mealDate;
    if (mealDescription) update.mealDescription = mealDescription;
    if (calories !== undefined) update.calories = calories;
    const diet = await Diet.findByIdAndUpdate(req.params.dietId, update, { new: true });
    if (!diet) return res.status(404).json({ error: "Diet log not found" });
    res.json(diet);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE a diet log by ID
router.delete('/:dietId', async (req, res) => {
  try {
    const result = await Diet.findByIdAndDelete(req.params.dietId);
    if (!result) return res.status(404).json({ error: 'Diet log not found.' });
    res.json({ success: true, message: 'Diet log deleted.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
