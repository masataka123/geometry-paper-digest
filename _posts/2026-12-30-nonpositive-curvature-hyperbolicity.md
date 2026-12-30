---
layout: paper
title: Nonpositive curvature and hyperbolicity on compact Kähler manifolds
title_ja: 非正曲率のコンパクトKähler多様体の双曲性
authors: Yuxin Dong, Weike Yu
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: Let $(M^n,\omega)$ be a compact K\"ahler manifold of complex dimension $n$ with nonpositive sectional curvature. We prove that if $M$ is of general type, then $\omega$ can be smoothly deformed within its K\"ahler class to metrics of strictly negative holomorphic sectional curvature. We also construct a Hermitian metric conformal to $\omega$ with strictly negative Chern holomorphic sectional curvature. As a consequence, $M$ is Kobayashi hyperbolic. Furthermore, we show that $M$ is Kobayashi hyperbolic if and only if it is of general type.
topic: differential-geometry
tags:
- curvature
- hyperbolicity
- positivity
arxiv_id: 2612.46450v1
arxiv_url: https://arxiv.org/abs/2612.46450
arxiv_submitted: '2026-12-29'
arxiv_updated: '2026-12-29'
summary: 実断面曲率が非正のコンパクトKähler多様体で、一般型と小林双曲性が同値になる。著者らは一般型の仮定から、与えられたKähler類の中で正則断面曲率を負にできることも示す。
abstract_en: ''
summary_en: Dong and Yu prove Zheng’s conjecture in all dimensions and obtain its converse. Their construction keeps either the Kähler class or the conformal class fixed. The conformal metric yields a quantitative lower bound for the Kobayashi–Royden pseudometric.
abstract_ja: 実断面曲率の仮定の下で、一般型、標準束の豊富性、小林双曲性、二通りの負曲率計量の存在を結ぶ。共形なHermitian計量から正則円板の微分に対する一様評価を得る。
abstract_source_url: https://arxiv.org/abs/2612.46450
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.46450v1](https://arxiv.org/abs/2612.46450)
- **著者:** Yuxin Dong, Weike Yu
- **初回投稿日:** 2026-12-29
- **最終更新日:** 2026-12-29
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

負の正則断面曲率は小林双曲性を導く。曲率が零になる方向が残る場合に、一般型という代数幾何的な条件で双曲性を回復できるかがZhengの問いである。

本論文が出発点で仮定するのは、すべての実二次元平面についての断面曲率の非正性である。著者らはこの条件の下で、複素次元二で知られていた結論を任意次元に広げる。

さらに計量の選択に制約を加える。Kähler類を保つ方法と共形類を保つ方法で、それぞれ厳密な負曲率を得る。

## 背景と問題設定

連結コンパクトKähler多様体 $(M^n,\omega)$ が一般型であるとは $\kappa(M)=n$ となることである。小林双曲性は小林擬距離が距離となることで、コンパクトな場合には $\mathbb C\to M$ という正則写像がすべて定数になることと同値である。

## 主結果

### 五条件の同値性（Theorem 1.1）

$n\ge1$ で実断面曲率が非正なら次の五条件は同値となる。

1. $M$ は小林双曲的である。
2. $M$ は一般型である。
3. $K\_M$ は豊富である。
4. $\omega$ に共形でChern正則断面曲率が負のHermitian計量がある。
5. $[\omega]$ 内に正則断面曲率が負のKähler計量がある。

第2条件と第3条件の同値性はZhengの結果である。今回示すのは第2条件から第4、第5条件への含意と第1条件から第2条件への含意である。

### 円板に対する評価（Corollary 1.3）

一般型なら、ある $C>0$ が存在し、任意の正則写像 $f\colon\mathbb D\to M$ と $z\in\mathbb D$ に対して
$$
|f'(z)|\_\omega^2\le\frac{C}{(1-|z|^2)^2},\qquad
k\_M(x,V)\ge\frac{1}{\sqrt C}|V|\_\omega\quad(V\in T\_x^{1,0}M)
$$
が成り立つ。後者は小林–Royden擬計量についての評価である。

## 証明の見取り図

第4条件で得た計量にYauのSchwarz補題を適用すると、円板の微分を制御できる。Remark 1.2では双曲性だけを得る別証明も説明する。双曲性が破れると平坦な複素直線の全測地的正則等長はめ込みが生じ、Liuの分解定理から普遍被覆に平坦因子が出る。Ricciテンソルが至る所で退化し、一般型の場合のZhengの結果に反する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.46450)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.46450v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorem 1.1, Remark 1.2, Corollary 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.46450v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
