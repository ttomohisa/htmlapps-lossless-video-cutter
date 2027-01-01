# Lossless Video Cutter

[![GitHub Pages](https://github.com/ttomohisa/htmlapps-lossless-video-cutter/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/ttomohisa/htmlapps-lossless-video-cutter/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Single HTML](https://img.shields.io/badge/distribution-single%20HTML-0ea5e9)](https://ttomohisa.github.io/htmlapps-lossless-video-cutter/)

[English README](README.md)

動画をアップロードせず、必要な範囲だけを**再エンコードなし**で切り出す単一HTMLアプリです。圧縮済みの映像・音声ストリームをそのまま新しいファイルへコピーするため、再圧縮による画質・音質の劣化を増やさず高速に処理できます。

## 🚀 デモ

### [GitHub PagesでLossless Video Cutterを開く](https://ttomohisa.github.io/htmlapps-lossless-video-cutter/)

GitHub Pagesから最初のHTMLを読み込んだ後、動画プレビュー、サムネイル生成、範囲指定、FFmpeg処理、保存・共有は端末内で行われます。選択した動画をアプリがサーバーへアップロードすることはありません。

![動画の切り出し範囲をタイムライン上で指定したLossless Video Cutter](assets/screenshot.png)

<p align="center"><img src="assets/screenshot-mobile.png" alt="スマートフォン表示のLossless Video Cutter" width="390"></p>

## 主な機能

- 映像・音声を再エンコードせずに動画を切り出し
- MP4 / M4V / MOV / MKV / WebMコンテナに対応
- 動画編集アプリ風のサムネイル付きタイムライン
- S / Eハンドルで開始・終了を独立して指定
- 白い現在位置ラインを直接ドラッグしてプレビュー位置を移動
- 動画側の重複したネイティブシークバーは非表示
- 開始・終了時刻の直接入力と「現在位置」からの設定
- 動画の再生時間を取得できた場合は開始=0、終了=動画末尾を自動入力
- 音声だけを削除可能。映像は再エンコードしない
- 範囲を一度も変更せず動画全体を切り出す場合は確認を表示
- 「変更」やドロップで別の動画に切り替える前に確認を表示
- 「範囲をリセット」で音声設定や保存名を変えずに動画全体を選択
- 切り出し中は動画・範囲・音声の設定をロックし、キャンセル後はすぐに再試行可能
- 切り出し結果の保存ボタン近くで保存ファイル名を編集
- 切り出し完了後にアイコン付きの「保存」「共有」ボタンを表示
- スマホでは「動画 / 範囲 / 切り出す / 保存」の固定操作バーを表示
- キーフレーム都合で開始位置が変わった場合、処理後に実開始位置を表示
- 開始位置の詳細は初期状態では閉じて表示
- 1つのHTML内で日本語 / Englishを切り替え
- SVG faviconとFFmpeg WASM runtimeをHTMLへ内包
- 大きな入力はWORKERFSで扱い、処理開始前にファイル全体をMEMFSへコピーしない

## すぐに使う

### Webで使う

[デモを開く](https://ttomohisa.github.io/htmlapps-lossless-video-cutter/)だけで利用できます。インストールやアカウント登録は不要です。

### 単一HTMLをダウンロードして使う

1. このリポジトリの `lossless-video-cutter.html` をビルドまたはダウンロードします。
2. 最新のChromium系ブラウザで開きます。その他のモダンブラウザでも、media / container対応状況に応じて利用できます。
3. 対応動画を選べばそのまま利用できます。

生成HTMLには、実行に必要なFFmpeg JavaScript / WebAssemblyが内包されています。

### ビルドして完全オフラインで使う（advanced）

1. このリポジトリをダウンロードまたはクローンします。
2. Windowsで `build-standalone.bat` をダブルクリックします。
3. 初回だけ、`dependencies.json` で固定したFFmpeg WASM Builder Releaseを取得します。
4. Release archiveを `SHA256SUMS.txt` と照合してからHTMLへ内包します。
5. 生成された `dist/index.html` を任意の場所へコピーすれば、以降はネットワーク接続なしで単体起動できます。

Python、Node.js、ローカルWebサーバーは不要です。ビルドにはWindows PowerShellを使用します。

## 使い方

1. 対応動画を選択するか、画面へドロップします。スマホで目的の動画が一覧にないときは **ファイルから選択** を試してください。選択後は **変更** から別の動画に切り替えられます。
2. **S** と **E** のハンドルを動かして残したい範囲を決めます。
3. 白い現在位置ラインをドラッグすると、範囲を変えずにプレビュー位置だけを移動できます。
4. 必要なら開始・終了の時刻入力や「現在位置」ボタンで細かく調整します。
5. 音声を残したくない場合は **音声を削除** をONにします。
6. **切り出す** を押します。開始・終了が動画全体のままなら、そのまま処理するか確認が表示されます。
7. 処理完了後、必要な場合だけ **開始位置の詳細** を開いて自動調整内容を確認します。
8. 結果欄の保存ボタン近くでファイル名を編集し、**保存** または **共有** を選びます。

### 「無劣化」と開始位置

このツールでいう「無劣化」は、圧縮済みの映像・音声をデコードして再エンコードしない、という意味です。**任意の1フレームを必ず先頭にできるという意味ではありません。**

H.264 / HEVCなどのフレーム間圧縮では、出力の先頭に単独で復号できるキーフレームが必要になる場合があります。たとえば `00:13.400` を指定しても、実際の開始位置が `00:12.967` へ移ることがあります。

その場合、処理後のタイムラインに **K** マーカーを表示し、指定開始と実際の開始の詳細は折りたたみ内で確認できます。

### タイムライン操作

- **S**：切り出し開始位置
- **E**：切り出し終了位置
- **白い縦線**：現在のプレビュー位置。直接つかんでいる間だけ移動
- **K**：キーフレーム調整が入った場合の実際の開始位置

ブラウザが元動画をプレビューできる場合は、小さなサムネイルを端末内で生成してタイムラインに並べます。ブラウザでプレビューできない形式でも、時刻を直接入力して切り出しを試せます。

### 現在位置のキーボード操作

| ショートカット | 操作 |
| --- | --- |
| `←` / `→` | 0.5秒ずつ移動 |
| `Shift` + `←` / `→` | 5秒ずつ移動 |
| `Home` | 動画の先頭へ移動 |
| `End` | 動画の最後へ移動 |
| `I` | 現在のプレビュー位置を範囲の開始に設定 |
| `O` | 現在のプレビュー位置を範囲の終了に設定 |

`I` / `O` を使う前に、Tab キーで白い現在位置ラインへフォーカスします。処理中でなく、プレビューのメタデータが利用できる場合だけ設定できます。修飾キーとの同時押し、長押しの繰り返し、文字変換中の入力では範囲を変更しません。不正な範囲や変更のない指定では、保存済みの切り出し結果を保持します。「現在位置」ボタンにも同じ確認を適用し、ブラウザーでプレビューできない動画でも時刻の直接入力と「範囲をリセット」は利用できます。

## GitHub Pagesで公開する

このリポジトリには、FFmpeg WASMを内包した単一HTMLをビルドしてGitHub Pagesへ自動公開するワークフローが含まれています。

1. リポジトリ名を `htmlapps-lossless-video-cutter` としてGitHubへプッシュします。
2. **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選択します。
3. `main` へプッシュするか、Actions画面から **Deploy standalone app to GitHub Pages** を手動実行します。
4. 成功後、`https://ttomohisa.github.io/htmlapps-lossless-video-cutter/` で利用できます。

`main` へのプッシュ時には、固定したFFmpeg WASM Releaseから単一HTMLを再生成し、Release archiveのSHA-256、実行時通信の遮断、生成物の構成を検証してから `dist/` を公開します。

GitHub Pagesがまだ有効になっていない場合も、ビルド・検証までは成功させ、ActionsのSummaryへ有効化手順を表示してデプロイだけをスキップします。

## バージョンタグとGitHub Releaseの自動作成

PRを`main`へマージすると、`Publish versioned GitHub Release` が `app.config.json` のバージョンを確認します。未公開バージョンであれば、単一HTMLのビルド・検査に成功した後で `vX.Y.Z` の注釈付きタグとGitHub Releaseを作成します。Releaseには次の4ファイルを含めます。

- `htmlapps-lossless-video-cutter-vX.Y.Z.html`：オフラインでも利用できる単一HTML
- `htmlapps-lossless-video-cutter-vX.Y.Z.self-extract.html`：自己展開版HTML
- `htmlapps-lossless-video-cutter-vX.Y.Z.zip`：両HTML、日英README、ライセンス表記、FFmpeg依存関係・対応ソースの記録
- `SHA256SUMS.txt`：配布する3形式のSHA-256チェックサム

同じバージョンのReleaseが存在する場合は、タグや配布物を上書きしません。**次のバージョンを公開するときは、マージ前に`app.config.json`のバージョンを更新**してください。タグ作成後に公開が失敗した場合は、Actionsの `Publish versioned GitHub Release` から手動再実行できます（タグが現在のコミットを指す場合のみ）。ビルドは読み取り権限で行い、書き込み権限は公開専用ジョブに限定します。

## 開発とビルド

```text
.
├─ src/index.template.html          # アプリ本体のテンプレート
├─ dependencies.json                # 固定したFFmpeg WASM Builder Release
├─ app.config.json                  # アプリ情報・出力設定
├─ build-standalone.bat             # Windows用ビルド入口
├─ build-standalone.ps1             # 単一HTML生成処理
├─ update-ffmpeg.bat                # FFmpeg WASM更新用ヘルパー
├─ scripts/
│  ├─ check-repository.ps1          # リポジトリ全体・ビルド検証
│  ├─ verify-standalone.ps1         # 単一HTML・通信遮断検証
│  ├─ build-self-extract.ps1        # 自己解凍HTML生成
│  ├─ update-ffmpeg.ps1             # Release更新・失敗時ロールバック
│  └─ package-release.ps1           # 署名なしSHA-256照合付きRelease構成物
├─ dist/
│  ├─ index.html                    # 生成される単一HTML
│  ├─ index.self-extract.html       # 自己解凍形式
│  └─ dependency-manifest.json      # 依存SHA-256・対応ソースURL
└─ .github/workflows/
   ├─ preview.yml                   # main向けPRの検証結果をプレビューにも使用
   ├─ validate.yml                  # PRと手動実行で共通の検証
   ├─ deploy-pages.yml              # mainからPagesへ自動公開
   └─ release.yml                   # mainへのマージ後にタグ・GitHub Releaseを作成
```

通常のビルドでは、Browser Kittyや直接ダウンロード用として `dist/index.html` をリポジトリ直下の `lossless-video-cutter.html` にもコピーします。

### FFmpeg WASMを更新する

現在は **FFmpeg WASM Builder v1.10.8** の `lossless-video-cutter` profileを固定しています。

互換性のあるBuilder Releaseを公開したら、次のように更新できます。

```bat
update-ffmpeg.bat 1.10.8
```

`dependencies.json` の固定バージョンを変更 → Release取得 → SHA-256検証 → 再ビルドまで自動実行し、ビルドに失敗した場合は以前のバージョンへ戻します。

現在固定しているReleaseをキャッシュを破棄して取り直す場合：

```powershell
.\build-standalone.ps1 -ForceDownload
```

## プライバシーと通信防止

生成された単一HTMLには以下が含まれます。

- `connect-src 'none'` を含むContent Security Policy
- 外部runtime script / stylesheet / iframeに依存しない構成
- HTML内に埋め込んだ `ffmpeg.js` / `ffmpeg.wasm`
- Builder Release archiveのSHA-256記録
- `dist/dependency-manifest.json` に記録する対応ソースURLとSHA-256
- 選択したブラウザの `File` / `Blob` を読むWORKERFS

GitHub Pages版では最初のHTML配信は発生しますが、選択した動画の内容をアプリが外部へ送信することはありません。完全にネットワークを切って使う場合は、生成済みの `dist/index.html` をローカルで開いてください。オフライン確認手順は [VERIFY_OFFLINE.md](VERIFY_OFFLINE.md) を参照してください。

## 大きな動画とメモリ

入力と出力ではメモリの使い方が異なります。

- **入力:** WORKERFSでブラウザの `File` / `Blob` を必要な範囲だけ読むため、処理開始前に入力全体をMEMFSへコピーしません。
- **出力:** 完成ファイルは現在、ブラウザ / Emscriptenメモリ上に作ってからページへ返します。

そのため「1GBの動画から30秒だけ抜き出す」といった用途と特に相性がよい一方、非常に大きな動画のほぼ全編を切り出す場合は出力側で大きなメモリを使用します。

## 制限事項

- ストリームコピー方式のため、実際の開始位置が直前の復号可能なキーフレームへ移ることがあります。
- 任意フレーム完全一致のカットには境界付近の再エンコードが必要になるため、現在の設計対象外です。
- プレビューやサムネイルの可否は、ブラウザ自身のcodec / container対応状況に依存します。
- アプリprofileはMP4 / M4V / MOV / MKV / WebMに対応していますが、特殊なstreamとcontainerの組み合わせではremuxに失敗する場合があります。
- 出力はブラウザメモリ上に作成するため、非常に大きな出力は端末やブラウザのメモリ上限に達する場合があります。
- 共有はブラウザ / OSのWeb Share対応状況に依存します。共有できない場合は保存へフォールバックします。

## 使用コンポーネント

| コンポーネント | バージョン | ライセンス | 用途 |
| --- | ---: | --- | --- |
| FFmpeg WASM Builder | 1.10.8 | Builder/runtime sourceはMIT | 再現可能な小型WASMビルドとブラウザruntime |
| 生成FFmpeg core | Builder v1.10.8 `lossless-video-cutter` profile | LGPL-2.1-or-later | demux、seek、stream copy、remux |

生成するFFmpeg coreにはx264やVideo Compressor用のGPL profileは含めていません。詳細は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) を参照してください。正確なRelease archive / 対応ソースのSHA-256は `dist/dependency-manifest.json` に記録されます。

## コントリビューション

バグ報告や機能提案はGitHub Issuesからお願いします。

## ライセンス

Copyright © 2026 ttomohisa

このリポジトリ自身のアプリケーションソースは [MIT License](LICENSE) で公開しています。

生成される単一HTMLには上記のLGPL-2.1-or-later FFmpeg coreも内包されます。MIT Licenseがその第三者コンポーネントを再ライセンスするものではありません。

### 安全な切り出しと回帰テスト

切り出し中は動画・範囲・音声設定を固定します。キャンセル後はすぐに再試行でき、古い処理の結果は保存欄へ表示されません。不正な時刻や変更のない時刻入力では、直前の有効な結果を保持します。「範囲をリセット」で音声や保存名の設定を変えずに動画全体へ戻せます。動画の変更・ファイル選択・ドロップによる置き換えには確認が入り、取り消すと現在の作業を保持します。

Node.js 24以降とPowerShellで `./scripts/check-repository.ps1` を実行してください。テンプレートと生成HTMLのUI、実行時の通信制限、FFmpegの配布物、通常版と自己展開版のHTML、ルート配布HTMLと `dist/index.html` の一致を検証します。Workerとメディア情報を模擬したUIテストだけを実行するには `node --test tests/lossless-video-cutter.test.mjs` を使います。

PRの検証と `main` のPagesビルドでは、Chromiumで `scripts/mobile-label.browser.cjs` と `scripts/cutter-e2e.browser.cjs` も実行します。日本語・英語の表示、スマホでのファイル選択、内蔵FFmpegによる実際の切り出しと保存を確認します。

## 現在の出力上の制限（内蔵Builder v1.10.8）

保存した動画の再生時間をブラウザが取得できる場合は、その値を結果欄に表示します。読み取れない場合は、指定終了位置とキーフレームへ調整された開始位置から計算した概算を表示します。フレーム単位の正確な切り出しを保証する値ではありません。

内蔵のBuilder v1.10.8は、映像1本と音声の全トラックを出力します（「音声を削除」を選んだ場合は音声なし）。出力形式が対応する字幕も保持しますが、非対応の字幕は除外され、音声と出力形式の組み合わせによっては切り出しに失敗します。2本目以降の映像、チャプター、添付ファイルなどは保持しません。Bフレームの参照画像を残すため、完成動画の末尾が指定時刻をわずかに超えることがあります。入力は分割して読み込みますが、大きな出力ではメモリ不足になることがあります。

## バージョンとライセンス

ヘルプの「アプリ情報」で、このファイルの版、生成日時（UTC）、本体のライセンス全文とソースコードの入手先を確認できます。画面幅が820px以下のときも同じ場所から開けます。「バージョン情報をコピー」に含まれるのは公開ビルド情報だけです。入力内容やファイル名は含みません。同梱ソフトウェア・素材の利用条件は、各項目の原文と帰属表示をご確認ください。

各バージョンの変更点は[更新履歴](CHANGELOG.md)にまとめています。
