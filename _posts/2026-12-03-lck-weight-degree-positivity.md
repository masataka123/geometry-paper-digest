---
layout: paper
title: Weight-Degree Positivity for Strict Locally Conformally Kähler Manifolds
title_ja: 局所共形ケーラー構造の重み束と全Gauduchon計量に対する正値性
authors: Chen Pan, Li Sheng, Honghaojie You
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: Let M be a compact connected complex manifold of complex dimension n >= 2, carrying a locally conformally K\"ahler structure (omega, theta), and let L be the complex weight bundle. For every Gauduchon metric eta on M the degree deg_eta L = integral over M of Theta wedge eta^(n-1), with Theta = d^c theta, is nonnegative; it is positive whenever [theta] is nonzero, while an exact theta makes all these degrees vanish. This settles Question 47.18 of Ornea and Verbitsky [OVbook] and their Conjecture 4.14 [Ornea25a]. We combine an exact conformal volume identity with a minimum-eigenvalue equation to rule out a negative degree. As an application, the Bott-Chern class of the weight bundle is pseudoeffective on every compact LCK manifold, which is Conjecture 5.13 of [Ornea25b], and in the strict case it contains a nonzero positive exact (1,1)-current, so no strongly Gauduchon metric exists.
topic: differential-geometry
tags:
- positivity
- pluripotential-theory
arxiv_id: 2612.01497v1
arxiv_url: https://arxiv.org/abs/2612.01497
arxiv_submitted: '2026-12-01'
arxiv_updated: '2026-12-01'
summary: コンパクト局所共形ケーラー多様体の重み束について、任意のGauduchon計量での次数を決定する。Lee類が非零ならどの次数も正となり、強Gauduchon計量の存在を妨げる。
abstract_en: ''
summary_en: An LCK structure determines a line bundle whose degree can be measured using other Hermitian metrics. Pan, Sheng and You show that the sign detects whether the Lee class vanishes for every Gauduchon choice. Their argument converts a hypothetical negative degree into a contradiction for a conformal volume.
abstract_ja: 重み束自身を変えずに、次数を計算する計量を動かす。厳密な局所共形ケーラー構造なら、重み束のBott–Chern類に非零の正の完全カレントが存在する。
abstract_source_url: https://arxiv.org/abs/2612.01497
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.01497v1](https://arxiv.org/abs/2612.01497)
- **著者:** Chen Pan, Li Sheng, Honghaojie You
- **初回投稿日:** 2026-12-01
- **最終更新日:** 2026-12-01
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

ある共形類の中で次数が正であっても、別の共形類の代表で同じ符号になるとは限らない。著者らの定理はすべてのGauduchon計量に及ぶ。

これによって重み束の正値性が多様体上の別の計量の存在を制約する。

## 背景と問題設定

コンパクト連結な複素多様体の次元を $n\ge2$ とし、局所共形ケーラー構造の閉Lee形式を $\theta$、重み束を $L$ とする。

## 主結果

### 重み束の次数（Theorem 1.1）

$\Theta=d^c\theta$ と書くと、全てのGauduchon計量 $\eta$ に対して
$$
\deg\_\eta L=\int\_M\Theta\wedge\eta^{n-1}\ge0
$$
となる。$[\theta]\ne0$ なら常に真に正であり、$\theta$ が完全ならば全てゼロである。厳密な場合には重み束の類に属する非零の正の完全 $(1,1)$-カレントがあり、強Gauduchon計量は存在しない。

## 証明の見取り図

次数が負と仮定すると、トレース方程式で曲率代表が各点に負の固有値をもつよう調整できる。そこで最小固有値の非線形方程式を粘性解として解き、最高次冪が消える正カレントを構成する。共形体積の積分恒等式との矛盾から負の場合を排除する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.01497)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.01497v1) — Introduction（Theorem 1.1 と証明の概略）。
- **Introduction中で言及された主要結果:** 重み束の次数（Theorem 1.1）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.01497v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
