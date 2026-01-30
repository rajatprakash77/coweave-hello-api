const express = require('express');

const app = express();

app.use(express.json());

// Health endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

// Greet endpoint
app.get('/greet', (req, res) => {
  const { name } = req.query;

  if (!name || name.trim() === '') {
    return res.status(400).json({
      error: 'Name parameter is required and cannot be empty'
    });
  }

  res.json({
    message: `Hello, ${name}!`
  });
});

// 404 handler for unknown routes
function notFoundHandler(req, res) {
  res.status(404).json({
    error: 'Not Found'
  });
}

// Global error handler
function errorHandler(err, req, res, next) {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal Server Error'
  });
}

app.use(notFoundHandler);
app.use(errorHandler);

// Export handlers for testing
module.exports = app;
module.exports.errorHandler = errorHandler;
module.exports.notFoundHandler = notFoundHandler;
