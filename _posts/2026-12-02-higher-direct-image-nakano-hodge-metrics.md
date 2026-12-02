---
layout: paper
title: Positivity of higher direct images for pseudo-effective line bundles
title_ja: 擬有効直線束に伴う高次順像の中野半正値性
authors: Yuta Watanabe
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: This paper investigates higher direct image sheaves twisted by pseudo-effective line bundles with their multiplier ideal sheaves. Over a Zariski open subset of the base, these higher direct image sheaves are locally free and admit suitable Hodge-type metrics that are smooth and Nakano semi-positive. Furthermore, we establish that any extension of these metrics as singular Hermitian metrics on torsion-free coherent sheaves satisfies Nakano semi-positivity and the minimal extension property, and that these metrics extend uniquely with respect to Griffiths semi-positivity.
topic: several-complex-variables
tags:
- positivity
- vector-bundles-sheaves
- multiplier-ideals-extension
- hodge-theory
arxiv_id: 2611.40494v1
arxiv_url: https://arxiv.org/abs/2611.40494
arxiv_submitted: '2026-11-30'
arxiv_updated: '2026-11-30'
summary: 特異エルミート計量の乗数イデアルを含む高次順像に対し、底の開集合上に中野半正値なHodge計量を構成する。開集合の外への延長では、中野半正値性・最小延長性とGriffiths半正値な延長の一意性を区別する。
abstract_en: ''
summary_en: A multiplier ideal changes the fibrewise cohomology used to construct a Hodge metric. Watanabe identifies an open set where this construction yields a smooth metric with Nakano semipositivity. The results distinguish the measurable extension relevant to Nakano positivity from the unique Griffiths-semipositive extension.
abstract_ja: 曲率カレントが半正値な直線束を相対標準束に掛け、乗数イデアルで特異性を記録する。この層の各次数の順像に対し、計量の滑らかさが成り立つ場所と、特異計量として正値性が残る場所を調べる。
abstract_source_url: https://arxiv.org/abs/2611.40494
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.40494v1](https://arxiv.org/abs/2611.40494)
- **著者:** Yuta Watanabe
- **初回投稿日:** 2026-11-30
- **最終更新日:** 2026-11-30
- **主分類・副分類:** math.CV（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかな族のファイバー上のコホモロジーに内積を入れると、底にHodge計量を作れる。直線束の計量が特異な場合、可積分性を記録する乗数イデアルを無視すると、調べるべきコホモロジー自体が変わる。

著者は高次順像が局所自由な場所をさらに縮め、そこで曲率を中野の意味で制御する。開集合の外では滑らかさを主張する代わりに、特異エルミート計量に適した正値性と延長性を示す。

## 背景と問題設定

$f:X\to Y$ は複素多様体間の滑らかで固有、全射、連結ファイバーをもつケーラー射である。$L$ の計量 $h$ は滑らかな関数を法として解析的特異点をもち、$i\Theta\_{L,h}\ge0$ がカレントとして成り立つ。

## 主結果

### 高次順像の三つの計量的性質（Main Theorem）

任意の $q\ge0$ に対し、対象は
$$
E^q=R^q f\_\ast\bigl(K\_{X/Y}\otimes L\otimes\mathcal I(h)\bigr)
$$
である。その局所自由部分のあるZariski開集合 $Y^\circ$ 上で、$E^q$ は滑らかな中野半正値Hodge計量をもつ。残る局所自由部分で可測なエルミート形式を任意に補って得る特異計量には、中野半正値性と最小延長性がある。一方、Griffiths半正値な特異計量としてはHodge計量の延長が一意に定まる。

## 証明の見取り図

計量の特異点を対数解消し、例外因子が底に対して相対単純正規交差となる範囲を選ぶ。そこでは乗数イデアルのファイバーへの制限と、制限した計量の乗数イデアルが一致する。これがファイバーごとのHodge計量を族の曲率計算につなぐ。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.40494)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.40494v1) — §1、Main Theoremとその直後の構成。
- **Introduction中で言及された主要結果:** Main Theorem（三つの結論）。
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.40494v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
