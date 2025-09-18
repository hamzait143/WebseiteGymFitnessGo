const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require("../middleware/auth");
const multer = require('multer');
const path = require('path');
const upload = multer();
const router = express.Router();
const UserController = require('./UserController');


// Secret from environment
const JWT_SECRET = process.env.JWT_SECRET || "supersecret";





// Admin Stats Endpoint
router.get('/admin-stats/all', async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const usernames = await User.find().select('username');

    const membershipStats = await User.aggregate([
      { $group: { _id: "$membership_plan", total: { $sum: 1 } } }
    ]);

    res.json({ userCount, usernames, membershipStats });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

exports.updateProfilePic = async (req, res) => {
  const userId = req.user.id;
  const { profile_pic } = req.body;

  if (!profile_pic) {
    return res.status(400).json({ error: "No avatar URL provided." });
  }

  try {
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { profile_pic },
      { new: true }
    );

    res.json(updatedUser);
  } catch (err) {
    console.error("Avatar update failed:", err);
    res.status(500).json({ error: "Could not update avatar." });
  }
};

/**
 * @swagger
 * /register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *               - membership_plan
 *             properties:
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               membership_plan:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Missing fields
 *       409:
 *         description: Email already registered
 */


// POST: Register
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, membership_plan } = req.body;
    if (!username || !email || !password || !membership_plan)
      return res.status(400).json({ error: 'All fields are required.' });

    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: 'Email already registered.' });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ username, email, password: hashed, membership_plan });
    await user.save();

    res.status(201).json({
      message: "Registered successfully.",
      user: { id: user._id, username, email }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Login user and return JWT token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful with token and user data
 *       401:
 *         description: Invalid credentials
 */


//  POST: Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: "Email and password are required." });

    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ error: "Invalid credentials." });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

res.json({
  token,
  user: {
    id: user._id,
    username: user.username,
    email: user.email,
    membership: user.membership_plan,
    bio: user.bio,
    profile_pic: user.profile_pic,
    role: user.role || "user"  // <== WICHTIG
  }
});

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/**
 * @swagger
 * /{id}:
 *   get:
 *     summary: Get a user's public profile by ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     responses:
 *       200:
 *         description: User profile returned
 *       404:
 *         description: User not found
 */

// GET: User profile by ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ error: "User not found." });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/**
 * @swagger
 * /{id}:
 *   patch:
 *     summary: Update user's bio or membership plan
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               bio:
 *                 type: string
 *               membership_plan:
 *                 type: string
 *     responses:
 *       200:
 *         description: User updated
 *       404:
 *         description: User not found
 */

// PATCH: Update user profile
router.patch('/:id', async (req, res) => {
  try {
    const update = {};
    if (req.body.bio) update.bio = req.body.bio;
    if (req.body.membership_plan) update.membership_plan = req.body.membership_plan;

    const user = await User.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true
    }).select('-password');

    if (!user) return res.status(404).json({ error: "User not found." });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});




/**
 * @swagger
 * /admin-stats/all:
 *   get:
 *     summary: Get admin statistics (user count, usernames, membership stats)
 *     tags: [Admin]
 *     responses:
 *       200:
 *         description: Statistics returned
 *       500:
 *         description: Internal error
 */

// GET: Admin stats 
router.get('/admin-stats/all', async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const usernames = await User.find().select('username');

    const membershipStats = await User.aggregate([
      { $group: { _id: "$membership_plan", total: { $sum: 1 } } }
    ]);

    res.json({ userCount, usernames, membershipStats });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * @swagger
 * /:
 *   get:
 *     summary: Get all users (admin only)
 *     tags: [Admin]
 *     responses:
 *       200:
 *         description: List of users
 *       500:
 *         description: Internal error
 */

//  GET: All users (admin)
router.get('/', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * @swagger
 * /profile-picture:
 *   put:
 *     summary: Update user's avatar via URL
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - profile_pic
 *             properties:
 *               userId:
 *                 type: string
 *               profile_pic:
 *                 type: string
 *                 description: Avatar image URL
 *     responses:
 *       200:
 *         description: Avatar updated
 *       400:
 *         description: Missing data
 *       404:
 *         description: User not found
 */


router.put('/profile-picture', async (req, res) => {
  const { userId, profile_pic } = req.body;

  if (!userId || !profile_pic) {
    return res.status(400).json({ error: "Missing user ID or avatar URL." });
  }

  try {
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { profile_pic },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found." });
    }

    // Respond once with the updated profile_pic
    return res.json({ profile_pic: updatedUser.profile_pic });

  } catch (err) {
    console.error("❌ Avatar update failed:", err);
    return res.status(500).json({ error: "Could not update avatar." });
  }
});



module.exports = router;
