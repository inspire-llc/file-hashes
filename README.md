# file-hashes

指定ディレクトリ内のファイルを走査して、SHA256ハッシュ値を計算し、テキストファイルに書き出すだけの簡易ツールです。

## 📦 インストール
```sh
git clone <リポジトリURL>
cd file-hashes
npm install
```

## 🚀 使い方

1. `target` ディレクトリにハッシュ化したいファイルを置く

2. 以下のコマンドを実行する
    ```sh
    npm run main
    ```

または Windows 環境では

`xxx_create-file-hashes.bat`

をダブルクリックで実行できます。

## 📝 出力結果

`dist/file-hashes.txt` に以下の形式で出力されます:

```
[1]
FileName : example.txt
Hash : e3b0c44298fc1c149afbf4c8996fb924...

[2]
FileName : image.png
Hash : 5d41402abc4b2a76b9719d911017c592...
```

## ⚙️ 構成

- index.mjs : メインスクリプト
- package.json : npm 管理用
- xxx_create-file-hashes.bat : Windows用の実行バッチファイル
- target/ : ハッシュ対象ファイルを置くディレクトリ
- dist/ : 出力結果を保存するディレクトリ
