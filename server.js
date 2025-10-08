const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
app.use(helmet());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 60*1000, // 1 minute
  max: 60 // limit each IP to 60 requests per windowMs
});
app.use(limiter);

// Simple API key check (store real key in ENV var)
const API_KEY = process.env.API_KEY || 'dev-key';

function requireApiKey(req, res, next){
  const key = req.header('x-api-key');
  if(!key || key !== API_KEY){
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

// Example protected endpoint
app.post('/api/do-something', requireApiKey, (req, res) => {
  // IMPORTANT: Do NOT place code here that automates, scrapes, or otherwise interacts
  // with third-party websites in violation of their Terms of Service.
  // Use this endpoint only for lawful, ethical server-side logic (internal bookkeeping,
  // permitted API proxying, data processing, etc).
  const payload = req.body || {};
  res.json({ ok: true, received: payload });
});

// health
app.get('/health', (req, res) => res.json({ status: 'ok' }));

const port = process.env.PORT || 10000;
app.listen(port, () => {
  console.log(`Listening on ${port}`);
});
