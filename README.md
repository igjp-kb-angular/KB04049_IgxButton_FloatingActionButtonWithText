# アイコンとテキストを組み合わせたフローティング アクション ボタンを作成する

`igxButton` ディレクティブを使った、フローティング アクション ボタンのサンプルです。
ボタンに `igxButton="fab"` を指定するとフローティング アクション ボタンになり、`igx-icon` の前に任意のテキストを置くと、アイコンとテキストを組み合わせたボタンになります。

詳しい解説は、KB 記事「[アイコンとテキストを組み合わせたフローティング アクション ボタンを作成する](https://kb.jp.infragistics.com/?p=4049)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): アイコンだけのボタンと、`<span>` のテキストと `igx-icon` を組み合わせたボタンの 2 つを、どちらも `igxButton="fab"` で配置しています。
- [src/app/home/home.ts](src/app/home/home.ts): `IgxButtonDirective` と `IgxIconComponent` を import しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
