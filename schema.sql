CREATE TABLE IF NOT EXISTS board(id TEXT PRIMARY KEY,payload TEXT NOT NULL,fingerprint TEXT NOT NULL UNIQUE,search_text TEXT NOT NULL,pref TEXT NOT NULL,city_norm TEXT NOT NULL,org_norm TEXT NOT NULL,dept_norm TEXT NOT NULL,status TEXT NOT NULL,visibility TEXT NOT NULL CHECK(visibility IN ('pending','approved')),created_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS board_visible ON board(visibility,id DESC);
CREATE INDEX IF NOT EXISTS board_pref ON board(visibility,pref,id DESC);
CREATE TABLE IF NOT EXISTS board_rate(key TEXT PRIMARY KEY,day TEXT NOT NULL,n INTEGER NOT NULL);
