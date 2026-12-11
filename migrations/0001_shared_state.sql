CREATE TABLE IF NOT EXISTS simrs_shared_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  revision INTEGER NOT NULL DEFAULT 0,
  state_json TEXT NOT NULL DEFAULT '{}'
);

INSERT OR IGNORE INTO simrs_shared_state (id, revision, state_json)
VALUES (1, 0, '{}');
