CREATE TABLE IF NOT EXISTS reports (
  id TEXT PRIMARY KEY,
  text TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  language TEXT,
  media_path TEXT,
  created_at TIMESTAMP
);

CREATE TABLE IF NOT EXISTS event_pins (
  id TEXT PRIMARY KEY,
  category TEXT,
  trust_score DOUBLE PRECISION,
  summary TEXT,
  lat DOUBLE PRECISION,
  lon DOUBLE PRECISION,
  reports JSONB,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
