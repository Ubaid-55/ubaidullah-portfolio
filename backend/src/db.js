const path = require('path');
const fs = require('fs');
const { DatabaseSync } = require('node:sqlite');
const {
  SEED_VERSION,
  SEED_PROFILE,
  SEED_METRICS,
  SEED_VALUE_PILLARS,
  SEED_EXPERIENCES,
  SEED_PROJECTS,
  SEED_SKILL_GROUPS,
  SEED_CERTIFICATIONS,
  SEED_EDUCATION
} = require('./seedData');

const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : process.env.VERCEL
    ? '/tmp/data'
    : path.join(__dirname, '..', 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.join(DATA_DIR, 'portfolio.db');
const db = new DatabaseSync(DB_PATH);

function ensureColumn(tableName, columnName, columnDef) {
  const cols = db.prepare(`PRAGMA table_info(${tableName})`).all();
  if (!cols.some((c) => c.name === columnName)) {
    db.exec(`ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${columnDef}`);
  }
}

function initDatabase() {
  db.exec(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS app_meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      full_name TEXT NOT NULL,
      headline TEXT NOT NULL,
      sub_headline TEXT NOT NULL,
      location TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      linkedin TEXT NOT NULL,
      availability TEXT NOT NULL,
      summary_paragraphs TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS metrics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      value TEXT NOT NULL,
      label TEXT NOT NULL,
      detail TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS value_pillars (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      step TEXT NOT NULL,
      title TEXT NOT NULL,
      plain_summary TEXT NOT NULL,
      points TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS experiences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      role TEXT NOT NULL,
      company TEXT NOT NULL,
      location TEXT NOT NULL,
      period TEXT NOT NULL,
      duration TEXT NOT NULL,
      category TEXT NOT NULL,
      summary TEXT NOT NULL,
      focus_areas TEXT NOT NULL DEFAULT '[]',
      highlights TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      impact TEXT NOT NULL,
      challenge TEXT NOT NULL DEFAULT '',
      summary TEXT NOT NULL,
      outcome TEXT NOT NULL DEFAULT '',
      deliverables TEXT NOT NULL DEFAULT '[]',
      tags TEXT NOT NULL,
      featured INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS skill_groups (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      items TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS certifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      issuer TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS education (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      degree TEXT NOT NULL,
      institution TEXT NOT NULL,
      period TEXT NOT NULL,
      location TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      company TEXT DEFAULT '',
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // Safe migrations for pre-existing databases
  ensureColumn('experiences', 'focus_areas', "TEXT NOT NULL DEFAULT '[]'");
  ensureColumn('projects', 'challenge', "TEXT NOT NULL DEFAULT ''");
  ensureColumn('projects', 'outcome', "TEXT NOT NULL DEFAULT ''");
  ensureColumn('projects', 'deliverables', "TEXT NOT NULL DEFAULT '[]'");
  ensureColumn('skill_groups', 'description', "TEXT NOT NULL DEFAULT ''");
  ensureColumn('certifications', 'description', "TEXT NOT NULL DEFAULT ''");

  seedOrUpgrade();
}

function seedOrUpgrade() {
  const versionRow = db.prepare("SELECT value FROM app_meta WHERE key = 'seed_version'").get();
  const profileCount = db.prepare('SELECT COUNT(*) AS count FROM profile').get().count;

  if (profileCount === 0 || !versionRow || versionRow.value !== SEED_VERSION) {
    // Refresh portfolio content to latest seed version while preserving visitor inquiries
    db.exec(`
      DELETE FROM profile;
      DELETE FROM metrics;
      DELETE FROM value_pillars;
      DELETE FROM experiences;
      DELETE FROM projects;
      DELETE FROM skill_groups;
      DELETE FROM certifications;
      DELETE FROM education;
    `);

    db.prepare(
      `INSERT INTO profile (id, full_name, headline, sub_headline, location, phone, email, linkedin, availability, summary_paragraphs)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      1,
      SEED_PROFILE.fullName,
      SEED_PROFILE.headline,
      SEED_PROFILE.subHeadline,
      SEED_PROFILE.location,
      SEED_PROFILE.phone,
      SEED_PROFILE.email,
      SEED_PROFILE.linkedin,
      SEED_PROFILE.availability,
      JSON.stringify(SEED_PROFILE.summaryParagraphs)
    );

    const insertMetric = db.prepare(
      'INSERT INTO metrics (value, label, detail, sort_order) VALUES (?, ?, ?, ?)'
    );
    SEED_METRICS.forEach((m, index) => {
      insertMetric.run(m.value, m.label, m.detail, index + 1);
    });

    const insertPillar = db.prepare(
      'INSERT INTO value_pillars (step, title, plain_summary, points, sort_order) VALUES (?, ?, ?, ?, ?)'
    );
    SEED_VALUE_PILLARS.forEach((p, index) => {
      insertPillar.run(p.step, p.title, p.plainSummary, JSON.stringify(p.points), index + 1);
    });

    const insertExp = db.prepare(
      `INSERT INTO experiences (role, company, location, period, duration, category, summary, focus_areas, highlights, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    SEED_EXPERIENCES.forEach((exp) => {
      insertExp.run(
        exp.role,
        exp.company,
        exp.location,
        exp.period,
        exp.duration,
        exp.category,
        exp.summary,
        JSON.stringify(exp.focusAreas || []),
        JSON.stringify(exp.highlights),
        exp.sortOrder
      );
    });

    const insertProj = db.prepare(
      `INSERT INTO projects (title, category, impact, challenge, summary, outcome, deliverables, tags, featured, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    SEED_PROJECTS.forEach((proj) => {
      insertProj.run(
        proj.title,
        proj.category,
        proj.impact,
        proj.challenge || '',
        proj.summary,
        proj.outcome || '',
        JSON.stringify(proj.deliverables || []),
        JSON.stringify(proj.tags),
        proj.featured ? 1 : 0,
        proj.sortOrder
      );
    });

    const insertSkill = db.prepare(
      'INSERT INTO skill_groups (category, description, items, sort_order) VALUES (?, ?, ?, ?)'
    );
    SEED_SKILL_GROUPS.forEach((sg, index) => {
      insertSkill.run(sg.category, sg.description || '', JSON.stringify(sg.items), index + 1);
    });

    const insertCert = db.prepare(
      'INSERT INTO certifications (title, issuer, category, description, sort_order) VALUES (?, ?, ?, ?, ?)'
    );
    SEED_CERTIFICATIONS.forEach((c, index) => {
      insertCert.run(c.title, c.issuer, c.category, c.description || '', index + 1);
    });

    const insertEdu = db.prepare(
      'INSERT INTO education (degree, institution, period, location) VALUES (?, ?, ?, ?)'
    );
    SEED_EDUCATION.forEach((e) => {
      insertEdu.run(e.degree, e.institution, e.period, e.location);
    });

    db.prepare(
      `INSERT INTO app_meta (key, value) VALUES ('seed_version', ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`
    ).run(SEED_VERSION);
  }
}

function safeJsonParse(raw, fallback = []) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function getProfile() {
  const row = db.prepare('SELECT * FROM profile WHERE id = 1').get();
  if (!row) return null;
  return {
    id: row.id,
    fullName: row.full_name,
    headline: row.headline,
    subHeadline: row.sub_headline,
    location: row.location,
    phone: row.phone,
    email: row.email,
    linkedin: row.linkedin,
    availability: row.availability,
    summaryParagraphs: safeJsonParse(row.summary_paragraphs, []),
    updatedAt: row.updated_at
  };
}

function updateProfile(data) {
  const current = getProfile();
  const next = {
    fullName: (data.fullName ?? current.fullName).trim(),
    headline: (data.headline ?? current.headline).trim(),
    subHeadline: (data.subHeadline ?? current.subHeadline).trim(),
    location: (data.location ?? current.location).trim(),
    phone: (data.phone ?? current.phone).trim(),
    email: (data.email ?? current.email).trim(),
    linkedin: (data.linkedin ?? current.linkedin).trim(),
    availability: (data.availability ?? current.availability).trim(),
    summaryParagraphs: Array.isArray(data.summaryParagraphs)
      ? data.summaryParagraphs.map((s) => String(s).trim()).filter(Boolean)
      : current.summaryParagraphs
  };

  db.prepare(
    `UPDATE profile
     SET full_name = ?, headline = ?, sub_headline = ?, location = ?, phone = ?,
         email = ?, linkedin = ?, availability = ?, summary_paragraphs = ?, updated_at = datetime('now')
     WHERE id = 1`
  ).run(
    next.fullName,
    next.headline,
    next.subHeadline,
    next.location,
    next.phone,
    next.email,
    next.linkedin,
    next.availability,
    JSON.stringify(next.summaryParagraphs)
  );

  return getProfile();
}

function getMetrics() {
  return db.prepare('SELECT id, value, label, detail FROM metrics ORDER BY sort_order ASC, id ASC').all();
}

function getValuePillars() {
  const rows = db.prepare('SELECT * FROM value_pillars ORDER BY sort_order ASC, id ASC').all();
  return rows.map((r) => ({
    id: r.id,
    step: r.step,
    title: r.title,
    plainSummary: r.plain_summary,
    points: safeJsonParse(r.points, [])
  }));
}

function getExperiences() {
  const rows = db.prepare('SELECT * FROM experiences ORDER BY sort_order ASC, id DESC').all();
  return rows.map((r) => ({
    id: r.id,
    role: r.role,
    company: r.company,
    location: r.location,
    period: r.period,
    duration: r.duration,
    category: r.category,
    summary: r.summary,
    focusAreas: safeJsonParse(r.focus_areas, []),
    highlights: safeJsonParse(r.highlights, []),
    sortOrder: r.sort_order
  }));
}

function createExperience(payload) {
  const maxOrder = db.prepare('SELECT COALESCE(MAX(sort_order), 0) AS m FROM experiences').get().m;
  const highlights = Array.isArray(payload.highlights)
    ? payload.highlights.map((h) => String(h).trim()).filter(Boolean)
    : [];
  const focusAreas = Array.isArray(payload.focusAreas)
    ? payload.focusAreas.map((f) => String(f).trim()).filter(Boolean)
    : [];
  const result = db
    .prepare(
      `INSERT INTO experiences (role, company, location, period, duration, category, summary, focus_areas, highlights, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      payload.role.trim(),
      payload.company.trim(),
      (payload.location || '').trim(),
      payload.period.trim(),
      (payload.duration || '').trim(),
      (payload.category || 'Engineering Leadership').trim(),
      (payload.summary || '').trim(),
      JSON.stringify(focusAreas),
      JSON.stringify(highlights),
      Number.isFinite(payload.sortOrder) ? payload.sortOrder : maxOrder + 1
    );
  return getExperiences().find((e) => e.id === Number(result.lastInsertRowid));
}

function updateExperience(id, payload) {
  const existing = db.prepare('SELECT * FROM experiences WHERE id = ?').get(id);
  if (!existing) return null;

  const highlights = Array.isArray(payload.highlights)
    ? payload.highlights.map((h) => String(h).trim()).filter(Boolean)
    : safeJsonParse(existing.highlights, []);
  const focusAreas = Array.isArray(payload.focusAreas)
    ? payload.focusAreas.map((f) => String(f).trim()).filter(Boolean)
    : safeJsonParse(existing.focus_areas, []);

  db.prepare(
    `UPDATE experiences
     SET role = ?, company = ?, location = ?, period = ?, duration = ?, category = ?, summary = ?, focus_areas = ?, highlights = ?
     WHERE id = ?`
  ).run(
    (payload.role ?? existing.role).trim(),
    (payload.company ?? existing.company).trim(),
    (payload.location ?? existing.location).trim(),
    (payload.period ?? existing.period).trim(),
    (payload.duration ?? existing.duration).trim(),
    (payload.category ?? existing.category).trim(),
    (payload.summary ?? existing.summary).trim(),
    JSON.stringify(focusAreas),
    JSON.stringify(highlights),
    id
  );
  return getExperiences().find((e) => e.id === id);
}

function deleteExperience(id) {
  const result = db.prepare('DELETE FROM experiences WHERE id = ?').run(id);
  return result.changes > 0;
}

function getProjects() {
  const rows = db.prepare('SELECT * FROM projects ORDER BY sort_order ASC, id DESC').all();
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    category: r.category,
    impact: r.impact,
    challenge: r.challenge || '',
    summary: r.summary,
    outcome: r.outcome || '',
    deliverables: safeJsonParse(r.deliverables, []),
    tags: safeJsonParse(r.tags, []),
    featured: Boolean(r.featured),
    sortOrder: r.sort_order
  }));
}

function createProject(payload) {
  const maxOrder = db.prepare('SELECT COALESCE(MAX(sort_order), 0) AS m FROM projects').get().m;
  const tags = Array.isArray(payload.tags)
    ? payload.tags.map((t) => String(t).trim()).filter(Boolean)
    : [];
  const deliverables = Array.isArray(payload.deliverables)
    ? payload.deliverables.map((d) => String(d).trim()).filter(Boolean)
    : [];
  const result = db
    .prepare(
      `INSERT INTO projects (title, category, impact, challenge, summary, outcome, deliverables, tags, featured, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      payload.title.trim(),
      (payload.category || 'Industrial Engineering').trim(),
      (payload.impact || '').trim(),
      (payload.challenge || '').trim(),
      payload.summary.trim(),
      (payload.outcome || '').trim(),
      JSON.stringify(deliverables),
      JSON.stringify(tags),
      payload.featured ? 1 : 0,
      Number.isFinite(payload.sortOrder) ? payload.sortOrder : maxOrder + 1
    );
  return getProjects().find((p) => p.id === Number(result.lastInsertRowid));
}

function updateProject(id, payload) {
  const existing = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
  if (!existing) return null;

  const tags = Array.isArray(payload.tags)
    ? payload.tags.map((t) => String(t).trim()).filter(Boolean)
    : safeJsonParse(existing.tags, []);
  const deliverables = Array.isArray(payload.deliverables)
    ? payload.deliverables.map((d) => String(d).trim()).filter(Boolean)
    : safeJsonParse(existing.deliverables, []);

  db.prepare(
    `UPDATE projects
     SET title = ?, category = ?, impact = ?, challenge = ?, summary = ?, outcome = ?, deliverables = ?, tags = ?, featured = ?
     WHERE id = ?`
  ).run(
    (payload.title ?? existing.title).trim(),
    (payload.category ?? existing.category).trim(),
    (payload.impact ?? existing.impact).trim(),
    (payload.challenge ?? existing.challenge ?? '').trim(),
    (payload.summary ?? existing.summary).trim(),
    (payload.outcome ?? existing.outcome ?? '').trim(),
    JSON.stringify(deliverables),
    JSON.stringify(tags),
    payload.featured !== undefined ? (payload.featured ? 1 : 0) : existing.featured,
    id
  );
  return getProjects().find((p) => p.id === id);
}

function deleteProject(id) {
  const result = db.prepare('DELETE FROM projects WHERE id = ?').run(id);
  return result.changes > 0;
}

function getSkillGroups() {
  const rows = db.prepare('SELECT * FROM skill_groups ORDER BY sort_order ASC, id ASC').all();
  return rows.map((r) => ({
    id: r.id,
    category: r.category,
    description: r.description || '',
    items: safeJsonParse(r.items, [])
  }));
}

function getCertifications() {
  return db
    .prepare('SELECT id, title, issuer, category, description FROM certifications ORDER BY sort_order ASC, id ASC')
    .all();
}

function getEducation() {
  return db.prepare('SELECT id, degree, institution, period, location FROM education ORDER BY id ASC').all();
}

function getPortfolioSnapshot() {
  return {
    profile: getProfile(),
    metrics: getMetrics(),
    valuePillars: getValuePillars(),
    experiences: getExperiences(),
    projects: getProjects(),
    skillGroups: getSkillGroups(),
    certifications: getCertifications(),
    education: getEducation()
  };
}

function getInquiries() {
  return db.prepare('SELECT * FROM inquiries ORDER BY id DESC').all().map((r) => ({
    id: r.id,
    name: r.name,
    email: r.email,
    company: r.company,
    subject: r.subject,
    message: r.message,
    status: r.status,
    createdAt: r.created_at
  }));
}

function createInquiry(payload) {
  const result = db
    .prepare(
      `INSERT INTO inquiries (name, email, company, subject, message)
       VALUES (?, ?, ?, ?, ?)`
    )
    .run(
      payload.name.trim(),
      payload.email.trim(),
      (payload.company || '').trim(),
      payload.subject.trim(),
      payload.message.trim()
    );
  return getInquiries().find((i) => i.id === Number(result.lastInsertRowid));
}

function updateInquiryStatus(id, status) {
  const allowed = new Set(['new', 'reviewed', 'archived']);
  if (!allowed.has(status)) return null;
  const result = db.prepare('UPDATE inquiries SET status = ? WHERE id = ?').run(status, id);
  if (result.changes === 0) return null;
  return getInquiries().find((i) => i.id === id);
}

function deleteInquiry(id) {
  const result = db.prepare('DELETE FROM inquiries WHERE id = ?').run(id);
  return result.changes > 0;
}

function closeDatabase() {
  try {
    db.close();
  } catch {
    // Ignore if already closed
  }
}

module.exports = {
  initDatabase,
  closeDatabase,
  getPortfolioSnapshot,
  getProfile,
  updateProfile,
  getExperiences,
  createExperience,
  updateExperience,
  deleteExperience,
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  getInquiries,
  createInquiry,
  updateInquiryStatus,
  deleteInquiry
};
