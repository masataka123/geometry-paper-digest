---
layout: paper
title: On a question of Kobayashi
title_ja: 完備Bergman計量と正則凸性に関する小林の問い
authors: Ming Xiao
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: A classical theorem states that a domain in $\mathbb{C}^n$ with a complete Bergman metric is holomorphically convex. Kobayashi asked whether the same holds for an arbitrary complex manifold. In this paper, we construct a disk bundle $D$ over each compact Riemann surface of genus at least five such that the Bergman metric of $D$ is complete and every holomorphic function on $D$ is constant. Building on these examples, we give counterexamples to Kobayashi's question in every complex dimension $n \geq 2$.
topic: several-complex-variables
tags:
- stein-geometry
- complex-analytic-spaces
arxiv_id: 2612.10288v1
arxiv_url: https://arxiv.org/abs/2612.10288
arxiv_submitted: '2026-12-07'
arxiv_updated: '2026-12-07'
summary: 完備Bergman計量をもつ複素多様体は正則凸か、という小林の問いに否定的に答える。反例の円板束では正則関数がすべて定数である一方、二乗可積分な正則最高次形式は計量を定める。
abstract_en: ''
summary_en: On a domain in complex Euclidean space, completeness of the Bergman metric implies holomorphic convexity. Xiao separates these properties on a disk bundle over a compact curve. The distinction hinges on the difference between global holomorphic functions and the square-integrable canonical forms used by the metric.
abstract_ja: 種数5以上のコンパクトRiemann面上の平坦直線束を選び、その双対の単位円板束を調べる。底上の直線束の非常に豊富という条件とBergman核の表示により、計量の非退化性と完備性を示す。
abstract_source_url: https://arxiv.org/abs/2612.10288
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.10288v1](https://arxiv.org/abs/2612.10288)
- **著者:** Ming Xiao
- **初回投稿日:** 2026-12-07
- **最終更新日:** 2026-12-07
- **主分類・副分類:** math.CV（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

複素Euclid空間の領域では、Bergman計量の完備性から正則凸性が従う。一般の複素多様体でも同じことが成り立つかが小林の問いである。

種数の高いコンパクト曲線を底にとると、非コンパクトな円板束でありながら正則関数が定数しかないことがある。その場合、非空コンパクト集合の正則凸包は空間全体になり、正則凸性は失われる。

難点は、そのような空間でBergman計量が存在し、しかも境界へ向かう長さが有限にならないことを同時に実現する点である。

## 主結果

### 円板束による反例（Theorem 1）

任意の種数 $g\ge5$ のコンパクト連結Riemann面 $C$ 上で、平坦Hermite計量 $h$ をもつ $L\in\operatorname{Pic}^0(C)$ を選べる。双対の円板束 $D=\lbrace v\in L^\ast :|v|\_{h^\ast }<1\rbrace $ は完備Bergman計量をもち、$\mathcal O(D)=\mathbb C$ である。

### 高次元への帰結（Corollary 1.1）

各複素次元 $n\ge2$ で、Bergman空間が点を分離し、計量は完備であるが正則凸でない多様体が存在する。ここで点の分離を与えるのはBergman空間の形式である。

## 証明の見取り図

非捩れの $L$ を用いると正則関数が定数となる。さらに $L\otimes K\_C$ と $L^2\otimes K\_C$ を非常に豊富に選び、正則形式の分解で計量の存在を確かめる。対応する核の公式を小林の完備性判定に適用する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.10288)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.10288v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorem 1, Corollary 1.1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.10288v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
