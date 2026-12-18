# はるすけ TRPGプロフィール・シナリオ記録サイト

GitHub Pages でそのまま公開できる静的サイトです。サーバーの用意や保守は不要です。

## ファイル構成

```
index.html                  サイト本体（デザインと表示の仕組み）
js/data.js                  ★普段の更新はここだけ。シナリオ・探索者データ
assets/characters/          立ち絵画像を入れるフォルダ
.nojekyll                   GitHub Pages 用のおまじない（消さないでください）
README.md                   このファイル
```

## GitHub Pages で公開する手順

1. GitHub で新しいリポジトリを作ります（Public にしてください）。
   - リポジトリ名を `自分のユーザー名.github.io` にすると、URL が `https://自分のユーザー名.github.io/` になります。
   - それ以外の名前（例：`trpg-profile`）だと `https://自分のユーザー名.github.io/trpg-profile/` になります。
2. このフォルダの**中身**（`index.html`、`js`、`assets`、`.nojekyll`、`README.md`）をリポジトリのトップにアップロードします。
   - ZIPファイルそのものや、フォルダごとではなく、中身を置くのがポイントです。
   - GitHub のリポジトリ画面で「Add file」→「Upload files」からドラッグ＆ドロップできます。
3. リポジトリの **Settings → Pages** を開き、Source を「Deploy from a branch」、Branch を `main` / `/ (root)` にして保存します。
4. 数分待つと、Settings → Pages の上部に公開URLが表示されます。

## シナリオ記録を追加・更新する

`js/data.js` を開いて、`scenarios` の1行をコピーして書き換えるだけです。
GitHub 上でも、ファイルを開いて鉛筆アイコンから直接編集できます。

```js
{ status:"done", title:"シナリオ名", ho:"HO1", character:"探索者名", reading:"よみがな", image:"" },
```

- `status`：`"done"`（通過済み）／`"planned"`（通過予定）／`"dropped"`（抱え落ち）
- `ho` や `character` が未定のときは `""` のままにすると表示されません
- 継続シナリオは `note:"継続"` を付けるとバッジが付きます
- 行の最後のカンマ `,` を忘れないでください

保存（コミット）すると、数分でサイトに反映されます。

## 立ち絵を差し込む・差し替える

1. 立ち絵の画像（PNG／JPG／WebP、透過PNGがおすすめ）を `assets/characters/` フォルダに入れます。
   - ファイル名は半角英数字が安全です（例：`shinomiya-kazu.png`）
   - GitHub 上では `assets/characters` フォルダを開いて「Add file」→「Upload files」で追加できます
2. `js/data.js` で、そのシナリオの `image:""` にファイルの場所を書きます。

```js
image:"assets/characters/shinomiya-kazu.png"
```

カードには立ち絵の上部を中心に表示され、クリック（タップ）すると全身表示になります。
差し替えは、同じファイル名で画像を上書きするか、`image` のパスを新しいファイルに書き換えるだけです。
`image:""` のままなら「立ち絵未設定」の枠が表示されます。

## 注意

- 公開サイトなので、本名・住所・DiscordのIDなど、広く知られたくない情報は載せないでください。
- デザインや文章（自己紹介文など）を変えたいときは `index.html` を編集します。不安なときは Muse に相談してください。
- 反映されないときは、数分待ってからブラウザを再読み込み（スーパーリロード）してみてください。
