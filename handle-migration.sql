-- Existing D1 only. Check PRAGMA table_info for each table first. Apply only missing columns.
ALTER TABLE forum_threads ADD COLUMN display_name TEXT NOT NULL DEFAULT '名無しの探究者';
ALTER TABLE forum_replies ADD COLUMN display_name TEXT NOT NULL DEFAULT '名無しの探究者';
