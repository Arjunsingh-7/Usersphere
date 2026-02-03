const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  if (err.name === 'ValidationError') {
    const firstKey = Object.keys(err.errors || {})[0];
    const first = err.errors?.[firstKey];
    return res.status(400).json({
      success: false,
      error: { message: first?.message || 'Validation error' },
    });
  }
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      error: { message: 'Duplicate field value' },
    });
  }
  const status = err.statusCode || 500;
  const message = err.message || 'Internal server error';
  res.status(status).json({
    success: false,
    error: { message },
  });
};

module.exports = errorHandler;
