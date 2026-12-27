const express = require('express');
const app = express();

const client = require('prom-client');
const register = new client.Registry();
client.collectDefaultMetrics({ register });

app.use(express.json());

// (a) Health endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Application is running' });
});

// (b) Stock calculation endpoint
app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body;

  // Check if both are integers and non-negative
  if (
    !Number.isInteger(quantity) ||
    !Number.isInteger(sold) ||
    quantity < 0 ||
    sold < 0
  ) {
    return res.status(400).json({
      error: 'quantity and sold must be non-negative integers',
    });
  }

  // Check if sold exceeds quantity
  if (sold > quantity) {
    return res.status(400).json({
      error: 'sold cannot exceed quantity',
    });
  }

  const remaining = quantity - sold;
  return res.status(200).json({ remaining });
});

app.get('/metrics', async (req, res) => {
  res.setHeader('Content-Type', register.contentType);
  res.send(await register.metrics());
});

module.exports = app;