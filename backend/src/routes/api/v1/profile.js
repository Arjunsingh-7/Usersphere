const express = require('express');
const { body } = require('express-validator');
const User = require('../../../models/User');
const auth = require('../../../middleware/auth');
const validate = require('../../../middleware/validate');

const router = express.Router();

router.use(auth);

const updateRules = [
  body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
  body('email').optional().isEmail().normalizeEmail().withMessage('Valid email required'),
];

router.get('/me', async (req, res, next) => {
  try {
    const user = req.user.toObject ? req.user.toObject() : req.user;
    user.id = user._id;
    res.json({ success: true, data: { user } });
  } catch (err) {
    next(err);
  }
});

router.put('/me', updateRules, validate, async (req, res, next) => {
  try {
    const { name, email } = req.body;
    const updates = {};
    if (name !== undefined) updates.name = name;
    if (email !== undefined) {
      const existing = await User.findOne({ email, _id: { $ne: req.user._id } });
      if (existing) {
        return res.status(400).json({ success: false, error: { message: 'Email already in use' } });
      }
      updates.email = email;
    }
    const updated = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
    const user = updated.toObject();
    user.id = user._id;
    res.json({ success: true, data: { user } });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
