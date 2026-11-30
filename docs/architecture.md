# アーキテクチャ設計

## 目的と前提

非エンジニアのジャーナリストがmicroCMSで記事や写真を更新し、読者・編集者が実績や取材姿勢を確認できるサイトを作ります。
Astroで静的生成し、Cloudflare Pagesから配信する方針です。5ページと記事詳細・404の画面を実装済みです。CMS取得処理は未実装で、既存の固定データを使っています。未提供の本文は準備中、実績・連絡先などは非表示です。

## 全体構成

```text
編集者 → microCMSで公開・更新
              ↓ Webhook POST
         Cloudflare PagesのDeploy Hook
              ↓ GitHubのコード取得・CMSデータ取得
         Astroの静的ビルド → dist/ → CDN → 読者
```

CMS APIへのアクセスはビルド時に限定します。APIキーはブラウザに渡しません。
静的配信ではCloudflare用SSRアダプターを導入しません。

## ページ構成

| URL | 内容 |
| --- | --- |
| `/` | 全面写真、ステートメント、掲載媒体、Vision抜粋、記事・写真抜粋、プロフィール |
| `/vision/` | 取材哲学、長文ステートメント、現場写真、3つの原則 |
| `/reports/` | 記事一覧。日付・取材地・掲載媒体・カテゴリを表示 |
| `/reports/[id]/` | 記事詳細。公開中の記事を全件静的生成 |
| `/gallery/` | 写真、撮影地、撮影時期、現場メモ |
| `/about/` | 氏名、肩書き、プロフィール、略歴・実績、連絡先（`#contact`） |
| `/404.html` | 存在しない記事などの案内 |

検索、問い合わせフォーム、多言語化、下書きプレビューは初期範囲に含めません。必要性が確認できた段階で検討します。

## 実装時の配置案

```text
src/
  layouts/BaseLayout.astro
  components/
    Header.astro
    Footer.astro
    ReportCard.astro
    PhotoFrame.astro
  pages/
    index.astro
    reports/index.astro
    reports/[id].astro
    gallery/index.astro
    vision.astro
    about.astro
    404.astro
  lib/microcms.ts
  styles/global.css
astro.config.mjs
.env.example
package.json
```

取得処理は `src/lib/microcms.ts` に集約し、型定義、応答検証、全件取得を扱います。
件数がAPIの取得上限を超えても欠落しないよう、ページ単位で取得します。
取得失敗時はビルドを失敗させ、空データで公開中のサイトを置き換えません。

## ビジュアル方針

2026-12-01、案2の構図と案1の配色を採用しました。

- 全面写真の表紙と横長の記事リストを基本に、装飾を抑えて写真・余白・文字で構成します。
- 背景 `#101311`、本文 `#e6e8df`、補助情報 `#a5ada3`、罫線 `#3b433b`、アクセント `#c9ad74`。
- 見出し・引用・ステートメントは明朝体と欧文セリフ体、メタ情報はサンセリフ体。
- 共通ナビゲーションは Vision / Reports / Field Notes / About。Field NotesのURLは既存設計の `/gallery/` を維持します。
- Visionと記事本文は1カラム。日本語の本文幅は文字数を基準にし、行間を広く取ります。
- 掲載媒体、経歴、受賞歴、連絡先は確認済みの内容のみを表示し、未登録のセクションは省略します。
- スマートフォン、キーボード操作、動きを減らす設定に対応します。
- カテゴリ絞り込みと写真のライトボックスは任意機能とし、初回の画面実装には含めません。

## 未決事項

- 公開名、英語表記、実際のプロフィール、記事、写真とその利用権。
- メインビジュアルの利用許可、フォントの最終確認、Vision本文と3つの原則の原稿。
- 外部掲載記事へのリンクが必要か。必要なら `reports` にURLフィールドを追加。
- 公開する連絡先とSignal・PGP案内の範囲。
- ドメイン、GitHub連携先、Cloudflare・microCMSの管理者。
開発環境はNode.js 26.13.0、Astro 7.4.13、pnpm 11.6.0を採用しています。

## 参考

- [Cloudflare PagesのAstroガイド](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)
- [microCMSのコンテンツ一覧取得](https://document.microcms.io/content-api/get-list-contents)
