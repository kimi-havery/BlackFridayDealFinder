# ブラックフライデー本物値引き図鑑 2026

[![bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01.svg)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/kimi-havery/BlackFridayDealFinder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/kimi-havery/BlackFridayDealFinder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

Amazon ブラックフライデー（先行セール 11/27–11/29、本セール 11/30–12/7）とビックカメラのブラックフライデー（11/13–11/30）から、価格を1件ずつ確かめた本物の値引きだけを集めた静的サイト。24件のディールを掲載し、検索・カテゴリ・ストア・割引率・過去最安で絞り込める。

## 見方

- **過去最安** — セール前の値段や前回の大型セールより安い、今回の底値
- **大幅値引き** — セール前より 20%以上の値引き
- **ふつうのセール** — 割引は小さいか、ポイント込みだとセール前とほぼ同じ

各ディールには商品、ストア、ストアへのリンク、セール価格、通常価格、割引率、値引き額、確認時刻と出典が付いています。

## 確かめ方

- セール価格は、Amazon ブラックフライデーとビックカメラのブラックフライデーの発表・商品ページ・報道で確認（2026-11-27 16:48 JST）。
- 「通常価格」はセール前の値段を優先：Anker 製品は 11/24 時点の Amazon 表示価格、オーディオ製品は FUNQ が 11/27 8:00 に商品ページで確認した 11/24 時点の価格、ビックカメラ製品は通常販売価格。発表が割引率だけの製品は、メーカー希望小売価格を「セール価格 ÷ (1 − 割引率)」で算出しています。
- 価格は変動します。買う前に、必ずリンク先の販売ページで最新の価格と在庫を確認してください。このサイトのリンクにアフィリエイトは含まれていません。

## 動かし方

```sh
node serve.ts        # http://localhost:8080 で開く
```

## 手渡し

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` は `app/` と `screenshots/` を `/output` にコピーし、`vendor/makefun-frontend.ts` の `buildDossier` で `dossier.json` を書きます。
