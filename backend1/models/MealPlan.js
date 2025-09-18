const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema({
  name: { type: String, required: true },
  calories: { type: Number, required: true },
  vegan: { type: Boolean, default: false },
});

module.exports = mongoose.model("Meal", mealSchema);
