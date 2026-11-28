-- Braço Aberto — banco de dados SQL (SQLite)
-- Cadastros, sessões de estudo e resultado das provas.

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  name          TEXT NOT NULL,
  instrument    TEXT NOT NULL,
  church        TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT NOT NULL,
  avatar        TEXT,
  bio           TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS progress (
  user_id          INTEGER NOT NULL,
  module_id        TEXT NOT NULL,
  practice_correct INTEGER NOT NULL DEFAULT 0,
  practice_total   INTEGER NOT NULL DEFAULT 0,
  exam_score       INTEGER,
  exam_total       INTEGER NOT NULL DEFAULT 10,
  passed           INTEGER NOT NULL DEFAULT 0,
  updated_at       TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, module_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_progress_user ON progress(user_id);
