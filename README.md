# Z Image Turbo Prompt Adapter

スマホで使える、Z Image Turbo 向けの日本語プロンプト変換ツールです。

## 使い方

1. `index.html` をブラウザで開きます。
2. 日本語プロンプトを入力します。
3. 画風、比率、強さを選びます。
4. `Prompt` と `Negative` をコピーして Z Image Turbo に貼り付けます。

## 出力順

英語プロンプトは常に次の順番へ自動整形されます。

```text
[撮影タイプ] of [被写体の詳細] + [服装・アクセサリー] + [メイク・髪型] + [表情・ポーズ] + [背景・環境] + [ライティング] + [カメラ・レンズ] + [スタイル] + [解像度]
```

入力内の語句は、カンマや読点で区切られた要素ごとに自動分類されます。

## ファイル

- `index.html`: アプリ本体
- `styles.css`: スマホ対応の画面スタイル
- `app.js`: 日本語から英語プロンプトへの置換・分類ロジック
- `manifest.webmanifest`, `sw.js`, `icon.svg`: PWA 用ファイル

## 辞書の追加

よく使う日本語を増やす場合は、`app.js` の `replacements` に次の形式で追加します。

```js
["日本語", "English prompt words"]
```

分類先を増やす場合は、`app.js` の `categoryMatchers` に日本語キーワードを追加してください。
