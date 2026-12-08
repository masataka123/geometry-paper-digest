---
layout: paper
title: Kodaira-Spencer classes and stability of tangent bundle extensions
title_ja: 小平–スペンサー類による接束の拡大の安定性判定
authors: F. A. Bogomolov, V. S. Zhgoon
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We study slope stability of extensions of tangent and cotangent bundles on smooth complex projective varieties. For Fano varieties of index one and Picard rank one, we give an independent proof of the stability of the canonical extension. For varieties with ample canonical class and cyclic Picard group, we characterize stability of extensions of the tangent bundle by the trivial line bundle in terms of multiplication of Kodaira--Spencer classes by sections of effective divisors. This yields a sufficient criterion involving the rank of the infinitesimal period map, which we verify for general hypersurfaces of general type. We also establish stability and semistability criteria for extensions by trivial bundles of higher rank under a numerical Picard rank-one hypothesis. As applications, we obtain Chern number inequalities and bounds on the dimension of the space of infinitesimal deformations.
topic: algebraic-geometry
tags:
- stability
- vector-bundles-sheaves
- fano-varieties
arxiv_id: 2612.09301v1
arxiv_url: https://arxiv.org/abs/2612.09301
arxiv_submitted: '2026-12-06'
arxiv_updated: '2026-12-06'
summary: 滑らかな複素射影多様体上で、接束・余接束の拡大が傾き安定となる条件を調べる。標準類が豊富でPicard群が巡回群の場合には、変形類に因子の定義切断を掛ける操作が判定の鍵となる。
abstract_en: ''
summary_en: A bundle extension can increase rank while preserving Chern classes, making slope stability a tool for sharper numerical bounds. The canonical Fano extension and extensions attached to infinitesimal deformations supply two different settings for this idea. The authors relate the latter to divisors and period maps and test their criterion on hypersurfaces.
abstract_ja: 同じChern類を持つ高階数の束を構成すると、安定性から導く数値評価の係数を改善できる。著者らはFanoの場合と一般型の場合で拡大類の由来を区別し、後者では周期写像を通じて適用例を与える。
abstract_source_url: https://arxiv.org/abs/2612.09301
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.09301v1](https://arxiv.org/abs/2612.09301)
- **著者:** F. A. Bogomolov, V. S. Zhgoon
- **初回投稿日:** 2026-12-06
- **最終更新日:** 2026-12-06
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

分類によれば、反標準類がPicard群を生成する滑らかなFano三次元多様体では $c\_1(X)^3\leq64$ である。以前の束の安定性による議論は上界72を与えていた。この差を埋めるという問題から、著者らは余接束を自明な直線束で拡大する方法を考える。

一般型の場合には、無限小変形の類 $\xi\in H^1(X,T\_X)$ から余接束の拡大を作ることができる。このコホモロジー群は $\operatorname{Ext}^1(\Omega\_X^1,\mathcal O\_X)$ と同一視できるので、変形と束の拡大を結びつけられる。

本論文の中心は、一般型多様体上で拡大の安定性を判定し、それを実際の超曲面に適用する点にある。

## 背景と問題設定

自明束を加える拡大では全Chern類は変化しない。一方、Bogomolov不等式の係数には階数が入るので、拡大後も安定性が保てるかどうかが数値評価を左右する。

## 主結果

### Fano多様体の標準拡大

指数1、Picard数1の場合の標準拡大の安定性について独立の証明を与える。これは既知の安定性定理であり、三次元での上界64が動機である。

### 一般型の拡大と周期写像

標準類が豊富でPicard群が巡回群のとき、著者らは有効因子の定義切断を変形類に掛けたときの消滅を用いて安定性の必要十分条件を与える。そこから無限小周期写像の階数による十分条件を導く。次元3以上の一般の滑らかな一般型超曲面と、射影三次元空間の非常に一般の一般型曲面が適用例である。

### 高階数への拡張

Néron–Severi群を捩れで割った群が巡回群のとき、変形空間の部分空間で指定される拡大に安定性・半安定性の数値条件を与える。標準類が数値的に原始的なら、普遍拡大を使って無限小変形空間の次元をChern数で抑えられる。

## 証明の見取り図

超曲面の例では、Jacobian環の積によって無限小周期写像を記述する。単項式Artin完全交叉環の強Lefschetz性を利用して階数条件を確認する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.09301)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.09301v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Introductionで説明される安定性判定とChern数への応用
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.09301v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
