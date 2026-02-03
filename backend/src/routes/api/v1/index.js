const express = require('express');
const auth = require('./auth');
const profile = require('./profile');
const tasks = require('./tasks');

const router = express.Router();

router.use('/auth', auth);
router.use('/me', profile);
router.use('/tasks', tasks);

module.exports = router;
