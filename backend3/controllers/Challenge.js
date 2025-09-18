const Challenge = require("../models/Challenge");
const User = require("../models/User");

/**
 * @swagger
 * /challenges:
 *   post:
 *     summary: Create a new fitness challenge
 *     tags: [Challenges]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Challenge created
 *       400:
 *         description: Missing required fields
 *       500:
 *         description: Server error
 */


// Challenge erstellen
exports.createChallenge = async (req, res) => {
  try {
    const { title, description } = req.body;
    const userId = req.user?.id;

    if (!title?.trim() || !description?.trim() || !userId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const challenge = new Challenge({
      title: title.trim(),
      description: description.trim(),
      createdBy: userId,
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week
    });

    await challenge.save();
    res.status(201).json(challenge);
  } catch (error) {
    console.error("Challenge creation error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

/**
 * @swagger
 * /challenges:
 *   get:
 *     summary: Retrieve all challenges with participants and creator info
 *     tags: [Challenges]
 *     responses:
 *       200:
 *         description: List of challenges with populated data
 *       500:
 *         description: Error fetching challenges
 */

// Alle Challenges abrufen
exports.getChallenges = async (req, res) => {
  try {
    const challenges = await Challenge.find()
      .populate({
        path: "createdBy",
        select: "username email",
        strictPopulate: false, // Verhindert Fehler, falls Referenz fehlt
      })
      .populate({
        path: "participants",
        select: "username",
        strictPopulate: false,
      })
      .populate({
  path: "progress.user",
  select: "username",
  strictPopulate: false,
})


    res.status(200).json(challenges);
  } catch (error) {
    console.error("Error fetching challenges:", error.message, error.stack);
    res.status(500).json({ error: "Error fetching challenges from database." });
  }
};


/**
 * @swagger
 * /challenges/{id}/join:
 *   post:
 *     summary: Join an existing challenge
 *     tags: [Challenges]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Challenge ID
 *     responses:
 *       200:
 *         description: Joined challenge successfully
 *       400:
 *         description: Already joined
 *       404:
 *         description: Challenge not found
 *       500:
 *         description: Server error
 */
exports.joinChallenge = async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    const userId = req.user.id;

    if (!challenge) {
      return res.status(404).json({ error: "Challenge not found" });
    }

    if (challenge.participants.includes(userId)) {
      return res.status(400).json({ error: "Already joined this challenge" });
    }

    challenge.participants.push(userId);
    await challenge.save();

    res.status(200).json({ message: "Challenge joined successfully" });
  } catch (err) {
    console.error("Join error:", err);
    res.status(500).json({ error: "Server error while joining challenge" });
  }
};

/**
 * @swagger
 * /challenges/{id}/progress:
 *   patch:
 *     summary: Add a progress update to a challenge
 *     tags: [Challenges]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Challenge ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - update
 *             properties:
 *               update:
 *                 type: string
 *                 description: Progress description or message
 *     responses:
 *       200:
 *         description: Progress updated
 *       404:
 *         description: Challenge not found
 *       500:
 *         description: Failed to update progress
 */

exports.updateProgress = async (req, res) => {
  try {
    console.log(" Fortschritt empfangen für Challenge ID:", req.params.id);
    console.log("Daten:", req.body);
    console.log(" User ID aus Token:", req.user?.id);

    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) {
      console.log(" Challenge nicht gefunden");
      return res.status(404).json({ error: "Challenge not found" });
    }

    challenge.progress.push({
      user: req.user.id,
      update: req.body.update,
      date: new Date()
    });

    await challenge.save();
    console.log("Fortschritt gespeichert");
    res.json({ message: "Progress updated successfully" });
  } catch (error) {
    console.error(" Fehler beim Speichern des Fortschritts:", error);
    res.status(500).json({ error: "Failed to update progress" });
  }
};
