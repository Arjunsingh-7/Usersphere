const express = require('express');
const { body, param } = require('express-validator');
const Task = require('../../../models/Task');
const auth = require('../../../middleware/auth');
const validate = require('../../../middleware/validate');

const router = express.Router();

router.use(auth);

const createRules = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').optional().trim(),
  body('status').optional().isIn(['todo', 'in_progress', 'done']).withMessage('Invalid status'),
];

const updateRules = [
  param('id').isMongoId().withMessage('Invalid task ID'),
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
  body('description').optional().trim(),
  body('status').optional().isIn(['todo', 'in_progress', 'done']).withMessage('Invalid status'),
];

router.get('/', async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = { userId: req.user._id };
    if (status) filter.status = status;
    if (search && search.trim()) {
      filter.$or = [
        { title: new RegExp(search.trim(), 'i') },
        { description: new RegExp(search.trim(), 'i') },
      ];
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: { tasks } });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', param('id').isMongoId().withMessage('Invalid task ID'), validate, async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });
    if (!task) {
      return res.status(404).json({ success: false, error: { message: 'Task not found' } });
    }
    res.json({ success: true, data: { task } });
  } catch (err) {
    next(err);
  }
});

router.post('/', createRules, validate, async (req, res, next) => {
  try {
    const task = await Task.create({
      title: req.body.title,
      description: req.body.description || '',
      status: req.body.status || 'todo',
      userId: req.user._id,
    });
    res.status(201).json({ success: true, data: { task } });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', updateRules, validate, async (req, res, next) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      {
        ...(req.body.title !== undefined && { title: req.body.title }),
        ...(req.body.description !== undefined && { description: req.body.description }),
        ...(req.body.status !== undefined && { status: req.body.status }),
        updatedAt: new Date(),
      },
      { new: true }
    );
    if (!task) {
      return res.status(404).json({ success: false, error: { message: 'Task not found' } });
    }
    res.json({ success: true, data: { task } });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', param('id').isMongoId().withMessage('Invalid task ID'), validate, async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!task) {
      return res.status(404).json({ success: false, error: { message: 'Task not found' } });
    }
    res.json({ success: true, data: { message: 'Task deleted' } });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
