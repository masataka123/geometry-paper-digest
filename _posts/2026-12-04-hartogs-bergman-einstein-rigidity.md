---
layout: paper
title: Bergman--Einstein Rigidity for Hartogs Domains over Bounded Homogeneous Domains
title_ja: 等質領域上のHartogs領域におけるBergman計量の剛性
authors: Roberto Mossa
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.CV
arxiv_abstract: 'We prove a rigidity theorem for the Bergman metric on Hartogs domains over bounded homogeneous domains. Let $\Omega\subset\mathbb{C}^n$ be a bounded homogeneous domain and let $K_\Omega$ denote its Bergman kernel. For $m\ge 1$ and $s>0$, consider the Hartogs domain $\Omega_{m,s}:=\{(z,\zeta)\in\Omega\times\mathbb{C}^m : \|\zeta\|^2 < K_\Omega(z,\bar z)^{-s}\}$. We show that the Bergman metric of $\Omega_{m,s}$ is K\"ahler-Einstein if and only if $\Omega_{m,s}$ is homogeneous. These conditions are equivalent to $\Omega_{m,s}$ being biholomorphic to $\mathbb{B}^{n+m}$, and they hold precisely when $\Omega$ is biholomorphic to $\mathbb{B}^n$ and $s=1/(n+1)$. This gives a positive answer to Yau''s question within this class and may be viewed as a Cheng-type rigidity phenomenon beyond the smoothly bounded strictly pseudoconvex setting. The proof combines the explicit formula for the Bergman kernel of $\Omega_{m,s}$ with the structural invariants of the bounded homogeneous base.'
topic: differential-geometry
tags:
- kahler-einstein-metrics
- curvature
arxiv_id: 2604.15880v3
arxiv_url: https://arxiv.org/abs/2604.15880
arxiv_submitted: '2026-04-17'
arxiv_updated: '2026-12-03'
summary: 有界等質領域上のHartogs領域について、Bergman計量がアインシュタインとなる条件を決定する。正の指数では全空間は球に限られ、底も球、指数も底の次元から決まる。
abstract_en: ''
summary_en: The Bergman kernel of a homogeneous base specifies a family of Hartogs fibres of variable radius. Mossa determines exactly which total spaces inherit an Einstein Bergman metric. Both the base and the exponent are forced, and the resulting domain is a ball.
abstract_ja: 底のBergman核の負冪をファイバー半径の二乗とする領域では、全空間の等質性とBergman計量のアインシュタイン性が一致する。対称領域に限定せず、有界等質な底すべてについて両条件の成立範囲を特定する。
abstract_source_url: https://arxiv.org/abs/2604.15880
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2604.15880v3](https://arxiv.org/abs/2604.15880)
- **著者:** Roberto Mossa
- **初回投稿日:** 2026-04-17
- **最終更新日:** 2026-12-03
- **主分類・副分類:** math.DG（主分類）; math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

有界領域の Bergman 計量は複素構造に内在する。これがアインシュタインという曲率条件を満たすとき、領域にどの程度の対称性が現れるかを、半径が底に依存する具体的な族で問う。

定理は等質性を示すだけでなく、全空間の双正則型と、構成に使った指数まで一意にする。正の指数という仮定は、底と球の直積になる指数零の例を除く。

## 背景と問題設定

この構成には有界対称領域上の Cartan–Hartogs 領域が含まれる。対称性を仮定しない等質な底でも、核の明示式には底の構造不変量が残る。

## 主結果

### 球を特徴付ける四条件（Theorem A）

有界等質領域 $\Omega\subset\mathbb C^n$、$m\ge1$、$s>0$ に対し、
$$
\Omega\_{m,s}=\lbrace (z,\zeta)\in\Omega\times\mathbb C^m:\ \Vert \zeta\Vert ^2<K\_\Omega(z,\bar z)^{-s}\rbrace
$$
とおく。この領域の Bergman 計量がケーラー・アインシュタインであること、領域が等質であること、$\Omega\_{m,s}\simeq\mathbb B^{n+m}$ であること、そして $\Omega\simeq\mathbb B^n$ かつ $s=1/(n+1)$ であることが同値である。

### ソリトンへの応用（Corollary 1.2）

同じ仮定で Bergman 形式 $\omega$ が $\operatorname{Ric}(\omega)+\mathcal L\_V\omega=\lambda\omega$ を満たすなら、全空間は球に双正則である。ここで $V$ は実正則ベクトル場である。

## 証明の見取り図

核の明示式でアインシュタイン方程式を半径に依存する一変数の恒等式に帰着する。底の構造を記録する多項式の零点と照合すると、核の動径部分は単一の極の形に限られ、指数と底の型が決まる。ソリトンへの応用には全空間の Bergman 完備性も使う。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2604.15880)
- **Introduction:** [PDF](https://arxiv.org/pdf/2604.15880v3) — 序論、主定理とその証明方針。
- **Introduction中で言及された主要結果:** 球を特徴付ける四条件（Theorem A）、ソリトンへの応用（Corollary 1.2）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2604.15880v3
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
