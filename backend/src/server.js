const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const db = require('./db');

const PORT = Number(process.env.PORT) || 4000;

db.initDatabase();

const app = express();
app.disable('x-powered-by');
app.use(
  cors(
    process.env.CORS_ORIGIN
      ? { origin: process.env.CORS_ORIGIN.split(',').map((s) => s.trim()) }
      : undefined
  )
);
app.use(express.json({ limit: '1mb' }));

function parseId(raw) {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function isNonEmptyString(val) {
  return typeof val === 'string' && val.trim().length > 0;
}

function isValidEmail(val) {
  return typeof val === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'ubaidullah-portfolio-api', timestamp: new Date().toISOString() });
});

app.get('/api/portfolio', (_req, res) => {
  res.json(db.getPortfolioSnapshot());
});

app.put('/api/profile', (req, res) => {
  const body = req.body || {};
  if (body.email !== undefined && !isValidEmail(body.email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  const updated = db.updateProfile(body);
  res.json({ profile: updated });
});

app.get('/api/experiences', (_req, res) => {
  res.json({ experiences: db.getExperiences() });
});

app.post('/api/experiences', (req, res) => {
  const { role, company, period } = req.body || {};
  if (!isNonEmptyString(role) || !isNonEmptyString(company) || !isNonEmptyString(period)) {
    return res.status(400).json({ error: 'Role, company, and period are required.' });
  }
  const created = db.createExperience(req.body);
  res.status(201).json({ experience: created });
});

app.put('/api/experiences/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'Invalid experience ID.' });
  const updated = db.updateExperience(id, req.body || {});
  if (!updated) return res.status(404).json({ error: 'Experience not found.' });
  res.json({ experience: updated });
});

app.delete('/api/experiences/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'Invalid experience ID.' });
  const deleted = db.deleteExperience(id);
  if (!deleted) return res.status(404).json({ error: 'Experience not found.' });
  res.json({ deleted: true });
});

app.get('/api/projects', (_req, res) => {
  res.json({ projects: db.getProjects() });
});

app.post('/api/projects', (req, res) => {
  const { title, summary } = req.body || {};
  if (!isNonEmptyString(title) || !isNonEmptyString(summary)) {
    return res.status(400).json({ error: 'Project title and summary are required.' });
  }
  const created = db.createProject(req.body);
  res.status(201).json({ project: created });
});

app.put('/api/projects/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'Invalid project ID.' });
  const updated = db.updateProject(id, req.body || {});
  if (!updated) return res.status(404).json({ error: 'Project not found.' });
  res.json({ project: updated });
});

app.delete('/api/projects/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'Invalid project ID.' });
  const deleted = db.deleteProject(id);
  if (!deleted) return res.status(404).json({ error: 'Project not found.' });
  res.json({ deleted: true });
});

app.get('/api/inquiries', (_req, res) => {
  res.json({ inquiries: db.getInquiries() });
});

app.post('/api/inquiries', (req, res) => {
  const { name, email, subject, message } = req.body || {};
  if (!isNonEmptyString(name) || !isValidEmail(email) || !isNonEmptyString(subject) || !isNonEmptyString(message)) {
    return res.status(400).json({
      error: 'Valid name, email, subject, and message are required.'
    });
  }
  const created = db.createInquiry(req.body);
  res.status(201).json({ inquiry: created });
});

app.patch('/api/inquiries/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'Invalid inquiry ID.' });
  const updated = db.updateInquiryStatus(id, req.body?.status);
  if (!updated) return res.status(400).json({ error: 'Inquiry not found or invalid status.' });
  res.json({ inquiry: updated });
});

app.delete('/api/inquiries/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: 'Invalid inquiry ID.' });
  const deleted = db.deleteInquiry(id);
  if (!deleted) return res.status(404).json({ error: 'Inquiry not found.' });
  res.json({ deleted: true });
});

// Return JSON 404 for unknown API routes before SPA fallback
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

// Serve built frontend when present
const frontendDist = path.resolve(__dirname, '..', '..', 'frontend', 'dist');
if (fs.existsSync(frontendDist)) {
  app.use(
    express.static(frontendDist, {
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('index.html')) {
          res.setHeader('Cache-Control', 'no-cache');
        } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        }
      }
    })
  );
  app.get('/{*splat}', (_req, res) => {
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile('index.html', { root: frontendDist });
  });
}

app.use((err, _req, res, _next) => {
  console.error('Unhandled API error:', err);
  res.status(500).json({ error: 'Internal server error.' });
});

if (require.main === module) {
  const server = app.listen(PORT, () => {
    console.log(`Portfolio backend listening on http://localhost:${PORT}`);
  });

  const shutdown = () => {
    server.close(() => {
      db.closeDatabase();
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

module.exports = app;
