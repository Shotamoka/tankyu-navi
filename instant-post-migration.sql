-- 既存DBに追加のみ。旧承認待ち投稿を公開しない。
CREATE TRIGGER IF NOT EXISTS forum_reply_insert_approved AFTER INSERT ON forum_replies WHEN NEW.visibility='approved' BEGIN UPDATE forum_threads SET seq=max(seq,NEW.num),last_at=NEW.created_at WHERE id=NEW.thread_id; END;
