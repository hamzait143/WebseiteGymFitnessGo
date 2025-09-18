// routes/meals.js
const express = require("express");
const router = express.Router();
const Meal = require("../models/MealPlan"); 

/**
 * @swagger
 * /mealplan:
 *   get:
 *     summary: Get up to 5 meals based on calorie target and vegan preference
 *     tags: [MealPlan]
 *     parameters:
 *       - in: query
 *         name: calories
 *         schema:
 *           type: integer
 *         description: Target calorie value
 *       - in: query
 *         name: vegan
 *         schema:
 *           type: boolean
 *         description: Filter by vegan meals (true/false)
 *     responses:
 *       200:
 *         description: List of meals
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   name:
 *                     type: string
 *                   calories:
 *                     type: number
 *                   vegan:
 *                     type: boolean
 *       500:
 *         description: Internal server error
 */


// GET /api/meals?calories=500&vegan=true
router.get("/", async (req, res) => {
  try {
    const target = parseInt(req.query.calories);
    const isVegan = req.query.vegan === "true";

    let query = {};
    if (req.query.vegan !== undefined) {
      query.vegan = isVegan;
    }

    const meals = await Meal.find(query);

    // Sort by closest calories if target provided
    let results = meals;
    if (!isNaN(target)) {
      results = meals.sort(
        (a, b) => Math.abs(a.calories - target) - Math.abs(b.calories - target)
      );
    }

    res.json(results.slice(0, 5));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * @swagger
 * /mealplan:
 *   post:
 *     summary: Create a new meal
 *     tags: [MealPlan]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - calories
 *               - vegan
 *             properties:
 *               name:
 *                 type: string
 *               calories:
 *                 type: number
 *               vegan:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Meal created successfully
 *       400:
 *         description: Missing required fields
 *       500:
 *         description: Internal server error
 */


// POST /api/meals
router.post("/", async (req, res) => {
  try {
    const { name, calories, vegan } = req.body;

    if (!name || calories == null || vegan == null) {
      return res.status(400).json({ error: "All fields are required." });
    }

    const newMeal = new Meal({ name, calories, vegan });
    await newMeal.save();

    res.status(201).json(newMeal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
