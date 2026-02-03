const express = require('express');
const jwt = require('jsonwebtoken');
const { body } = require('express-validator');
const User = require('../../../models/User');
const validate = require('../../../middleware/validate');

const router = express.Router();

const signupRules = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters')
    .matches(/\d/)
    .withMessage('Password must contain at least one number'),
  body('name').trim().notEmpty().withMessage('Name is required'),
];

const loginRules = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

router.post(
  '/signup',
  signupRules,
  validate,
  async (req, res, next) => {
    try {
      const { email, password, name } = req.body;
      const existing = await User.findOne({ email });
      if (existing) {
        return res.status(400).json({ success: false, error: { message: 'Email already registered' } });
      }
      const user = await User.create({ email, password, name });
      const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
      res.status(201).json({
        success: true,
        data: { user: { id: user._id, email: user.email, name: user.name }, token },
      });
    } catch (err) {
      next(err);
    }
  }
);

router.post(
  '/login',
  loginRules,
  validate,
  async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email }).select('+password');
      if (!user) {
        return res.status(401).json({ success: false, error: { message: 'Invalid email or password' } });
      }
      const match = await user.comparePassword(password);
      if (!match) {
        return res.status(401).json({ success: false, error: { message: 'Invalid email or password' } });
      }
      const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
      res.json({
        success: true,
        data: { user: { id: user._id, email: user.email, name: user.name }, token },
      });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;
