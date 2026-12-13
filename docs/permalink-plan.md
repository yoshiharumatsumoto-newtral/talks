# 講師実績LP 個別URL改修設計

## 方針
既存 index.html の TALKS を唯一の実績データ源とする。CSS、文章、カルーセル計算、アニメーション、フォーム送信先を変更しない。
GitHub Pages の静的ディレクトリ index.html を生成し、直接アクセスで HTTP 200 を返す。相対アセットは base href="/talks/" で維持する。既存 ?view=ID を互換維持。

## 固定URL
machi: 2025-08-dialogue
sss: 2025-10-business
nice: 2025-12-rebranding
cci: 2026-01-ai-matsumoto
seiro: 2026-02-ai-seiro
aichi: 2026-11-community
dojo: 2026-12-mvp-lp

## 実装
- 各実績に固定slugを持たせ、重複をビルド時に検出。
- 既存詳細レンダラーを共用し、個別HTMLには同じ実績本文を事前出力。JSなしでも本文と内部リンクを利用可能にする。
- history.pushState/popstateで開閉を同期。直接アクセス時の閉じる操作、戻る/進む、連続操作、相談フォームへの移動を検証する。
- title、description、canonical、OGP、構造化データ、sitemapを生成。既存実績の数値や文言を改変しない。
- OGP画像は既存表紙を使用し、共有サービスの互換性を確認する。
- コピー機能は既存ボタンのスタイルを利用し、失敗時にURLを選択可能にする。
- 解析はイベント設計まで。GA測定ID未確認のため架空IDを設定しない。送信完了は実際の成功が確認できる場合のみ記録。
- 実績追加時の生成コマンドと検証手順を文書化する。

## 本番反映の条件
全7 URL、画像・PDF、JSなしの本文、既存クエリ、開閉と履歴、フォーム参照実績、PC/スマホ表示、アニメーション、OGP、sitemapを検証。未検証項目を明記し、本番mainは検証完了まで変更しない。
