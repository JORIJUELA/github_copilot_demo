const express = require('express');

const app = express();
const PORT = process.env.PORT || 8000;

const COUNTRIES = [
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'FR', name: 'France' },
  { code: 'DE', name: 'Germany' },
  { code: 'JP', name: 'Japan' },
  { code: 'AU', name: 'Australia' },
];

app.get('/countries', (req, res) => {
  res.json(COUNTRIES);
});

app.get('/', (req, res) => {
  res.json({ message: 'Countries API. Visit /countries' });
});

app.listen(PORT, () => {
  console.log(`Countries API running on http://127.0.0.1:${PORT}`);
});
