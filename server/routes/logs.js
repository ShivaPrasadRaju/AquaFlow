const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const Log = require('../models/Log');
const User = require('../models/User');

// @route   POST api/logs
// @desc    Add a log entry
// @access  Private
router.post('/', auth, async (req, res) => {
  const { amount, beverageType, hydrationFactor } = req.body;

  try {
    const newLog = new Log({
      user: req.user.id,
      amount,
      beverageType,
      hydrationFactor
    });

    const log = await newLog.save();

    // Update Streak (Simplified logic: check if log is today)
    // NOTE: Real streak logic needs to compare dates more carefully, done in User update or here.
    const user = await User.findById(req.user.id);
    user.streak.lastLogDate = Date.now();
    await user.save();

    // Emit Socket Event (Assuming global.io is set, or we can look it up differently)
    // For simplicity, we'll assume io is attached to app or passed around. 
    // Wait, simpler integration: app.set('io', io) in index.js and req.app.get('io') here.
    const io = req.app.get('io');
    if (io) {
        io.emit('logAdded', { userId: req.user.id, log });
    }

    res.json(log);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/logs
// @desc    Get all logs for user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    // Optional query: ?date=YYYY-MM-DD to filter
    const logs = await Log.find({ user: req.user.id }).sort({ date: -1 });
    res.json(logs);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/logs/:id
// @desc    Delete log
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const log = await Log.findById(req.params.id);

    if (!log) {
      return res.status(404).json({ msg: 'Log not found' });
    }

    // Make sure user owns log
    if (log.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await log.deleteOne();

    const io = req.app.get('io');
    if (io) {
        io.emit('logDeleted', { userId: req.user.id, logId: req.params.id });
    }

    res.json({ msg: 'Log removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
