const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const User = require('../models/User');

// @route   PUT api/user/profile
// @desc    Update user profile & goals
// @access  Private
router.put('/profile', auth, async (req, res) => {
  const { settings, preferences } = req.body;

  try {
    let user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    if (settings) {
        user.settings = { ...user.settings, ...settings };
        // Recalculate goal
        user.calculateGoal();
    }
    if (preferences) {
        user.preferences = { ...user.preferences, ...preferences };
    }

    await user.save();
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
