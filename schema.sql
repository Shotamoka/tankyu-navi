CREATE TABLE IF NOT EXISTS board(id TEXT PRIMARY KEY,payload TEXT NOT NULL,fingerprint TEXT NOT NULL UNIQUE,search_text TEXT NOT NULL,pref TEXT NOT NULL,city_norm TEXT NOT NULL,org_norm TEXT NOT NULL,dept_norm TEXT NOT NULL,status TEXT NOT NULL,visibility TEXT NOT NULL CHECK(visibility IN ('pending','approved')),created_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS board_visible ON board(visibility,id DESC);
CREATE INDEX IF NOT EXISTS board_pref ON board(visibility,pref,id DESC);
CREATE TABLE IF NOT EXISTS board_rate(key TEXT PRIMARY KEY,day TEXT NOT NULL,n INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS forum_threads(id TEXT PRIMARY KEY,title TEXT NOT NULL,body TEXT NOT NULL,search_text TEXT NOT NULL,visibility TEXT NOT NULL CHECK(visibility IN ('pending','approved')),created_at TEXT NOT NULL,last_at TEXT NOT NULL,seq INTEGER NOT NULL DEFAULT 1,closed INTEGER NOT NULL DEFAULT 0,display_name TEXT NOT NULL DEFAULT '名無しの探究者');
CREATE INDEX IF NOT EXISTS forum_threads_visible ON forum_threads(visibility,id DESC);
CREATE INDEX IF NOT EXISTS forum_threads_activity ON forum_threads(visibility,last_at DESC);
CREATE TABLE IF NOT EXISTS forum_replies(id TEXT PRIMARY KEY,thread_id TEXT NOT NULL,body TEXT NOT NULL,search_text TEXT NOT NULL,visibility TEXT NOT NULL CHECK(visibility IN ('pending','approved')),created_at TEXT NOT NULL,num INTEGER, parent_num INTEGER,display_name TEXT NOT NULL DEFAULT '名無しの探究者',UNIQUE(thread_id,num));
CREATE INDEX IF NOT EXISTS forum_replies_thread ON forum_replies(thread_id,visibility,num);
CREATE INDEX IF NOT EXISTS forum_replies_pending ON forum_replies(visibility,id DESC);
CREATE TABLE IF NOT EXISTS forum_reports(id TEXT PRIMARY KEY,target TEXT NOT NULL,target_id TEXT NOT NULL,reason TEXT NOT NULL,created_at TEXT NOT NULL,UNIQUE(target,target_id,reason));
CREATE TABLE IF NOT EXISTS forum_rate(key TEXT PRIMARY KEY,day TEXT NOT NULL,n INTEGER NOT NULL);
CREATE TRIGGER IF NOT EXISTS forum_reply_approved AFTER UPDATE OF visibility ON forum_replies WHEN OLD.visibility='pending' AND NEW.visibility='approved' BEGIN UPDATE forum_threads SET seq=max(seq,NEW.num),last_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id=NEW.thread_id; END;

CREATE TRIGGER IF NOT EXISTS forum_reply_insert_approved AFTER INSERT ON forum_replies WHEN NEW.visibility='approved' BEGIN UPDATE forum_threads SET seq=max(seq,NEW.num),last_at=NEW.created_at WHERE id=NEW.thread_id; END;
