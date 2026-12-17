# 探究ナビ：順路型リニューアル

## すぐ確認する
`public/index.html` が本体です。ブラウザーで開くと、7工程の順路・依頼文作成・共有確認画面が使えます。保存はブラウザー内です。本番版は掲示板の接続先を設定済みです。掲示板に接続できない場合も探究を継続できます。文字PVの3本のスクリプトと既存のPV用CSSは元の学校共有対応版のままです。旧機能は設定から開けます。

## 全国共有の掲示板を管理する（学校の管理者向け）
- Cloudflare Workers と D1 の無料枠を利用する構成。契約・公開設定は利用規約を満たす学校の管理者が担当してください。無料枠・利用規約は将来変わり得ます。
- 本番Workerは `https://tankyu-navi-board.syota0816zz.workers.dev` です。専用の D1 `tankyu-navi-board` を `DB` に接続し、`ALLOWED_ORIGINS` は `https://shotamoka.github.io` に設定しています。
- Wrangler が利用可能な環境で、このフォルダをカレントディレクトリにして `npx wrangler d1 execute tankyu-navi-board --remote --file=schema.sql` を実行し、DBを初期化してください。
- `npx wrangler secret put ADMIN_TOKEN` および `npx wrangler secret put RATE_SECRET` で別々の十分長いランダムな秘密値（32文字以上）を設定。秘密値はHTMLやGitHubへ入れないこと。`npx wrangler deploy` で公開します。
- `public/index.html` の `id="n2"` を持つ要素に `data-board-api="https://実際のWorkersのURL"` を追加すると、全国の利用者の初期設定が不要になります。設定画面から個別に接続先を設定することもできます。
- 既存のGitHub Pagesの公開元に `index.html` を反映。既存の配信構成に応じたパスにしてください。`admin.html` は管理担当者だけが使う画面です。公開サイトと同一オリジンで配置するか、管理PCのローカルサーバーで利用してください。トークンはブラウザーに永続保存しません。
- 投稿には確認が必要です。管理画面から承認待ちを取得し、個人情報・秘密情報・不適切な情報・権利侵害がないか確認後に公開します。公開済みの投稿も削除可能です。未承認の投稿は一般検索に出ません。

## 無料で試す・代替運用する
Node.js 22.13以降（組み込みSQLite対応）が入った管理PCで `src/local.mjs` を起動すると、Cloudflareなしで同一APIとSQLite DBを利用できます。初期状態は管理PCだけからアクセス可能です。公開ネットワークに直接接続する構成ではありません。
PowerShell の例（値は管理者が安全に生成し、共有しないこと）:
```
$env:ADMIN_TOKEN = [Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
$env:RATE_SECRET = [Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
node src/local.mjs
```
`http://localhost:8787/` が本体、`http://localhost:8787/admin.html` が管理画面です。秘密値は管理者のみが保管してください。Nodeの版によってはSQLiteに関する実験的機能の警告が出ます。

## データ保護・運用
- 投稿に氏名・学校名・個人の連絡先・非公開の回答を含めないでください。公開の許可を得た情報だけを共有します。自動検出は完全ではないため必ず人による確認を行います。
- 投稿本文ではメールアドレス・代表的な電話番号・URLをサーバーでも拒否します。検索語に個人情報を入力しないでください。依頼文全体や署名は投稿データとして送信しません。ただし質問欄に自分で入力した情報は投稿前に確認してください。
- 公開済みデータは誰でも検索できます。コメント・個別連絡・アカウント・個人プロフィールはありません。
- 1日あたり投稿制限、承認待ち件数・総件数上限、重複拒否を実装。IPそのものはDBに保存せず日別の秘密付きハッシュで制限します。大規模運用の不正対策・監視は別途必要です。
- 管理画面から全投稿のJSONを保存できます。D1のSQLエクスポートも定期的に行い、学校の管理下で保管してください。SQLiteの場合はサーバー停止後に `board.sqlite` をコピーして保管。個人の探究データは本体の設定から別途バックアップしてください。
- 市区町村は自由入力、都道府県は全国の選択式です。検索は文字列・地域・施設・部署・状況で絞り込みます。意味的な類似や担当部署の適切性の完全判定はしません。
- サイトを戻すときは、`backup/pre-board-20261217` の内容を参照してください。管理画面のJSONとD1のSQLエクスポートは学校の管理下に保管してください。
