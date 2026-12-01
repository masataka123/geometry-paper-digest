---
layout: paper
title: $\mathbb{E}_\infty$-Coherent Motivic Chern Classes
title_ja: モチヴィックChern類の高次整合的なEuler–Tate構成
authors: Amos Kaminski
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.AT
arxiv_abstract: In \cite[Corollary~4.5]{SL} Carmeli and Luecke constructed a Tate-valued $\mathbb E_\infty$-lift of the total Chern class of complex vector bundles. In this paper, we define a Tate construction for genuine $\mathbb G_m$-equivariant motivic spectra and use it to construct a motivic analogue of their lift. For integral motivic cohomology, we show that this lift recovers the motivic Chern classes.
topic: algebraic-geometry
tags:
- chern-classes
arxiv_id: 2611.37627v1
arxiv_url: https://arxiv.org/abs/2611.37627
arxiv_submitted: '2026-11-27'
arxiv_updated: '2026-11-27'
summary: ベクトル束の直和に対する全Chern類の乗法性を、モチヴィックな高次整合性を備えた写像として実現する。乗法群のTate構成を値域に用い、整係数では得られる多項式の係数が通常のモチヴィックChern類になる。
abstract_en: ''
summary_en: Kaminski replaces the circle in a topological Tate construction by the multiplicative group of algebraic geometry. Two projective orientations define a characteristic class with values in units. In integral motivic cohomology its Laurent coefficients recover the individual Chern classes.
abstract_ja: CarmeliとLueckeによる位相的構成で円周群が果たす役割を、代数幾何の乗法群に担わせる。二つの射影的向き付けの比から特性類を取り出し、Tate構成の双次数別の係数も計算する。
abstract_source_url: https://arxiv.org/abs/2611.37627
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.37627v1](https://arxiv.org/abs/2611.37627)
- **著者:** Amos Kaminski
- **初回投稿日:** 2026-11-27
- **最終更新日:** 2026-11-27
- **主分類・副分類:** math.AG（主分類）; math.AT
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

全Chern類はベクトル束の直和をコホモロジー環の積に移す。Kaminskiが扱うのは、この等式をコホモロジー類で確認するだけでなく、直和の交換や結合に伴う高次の整合性まで備えた写像を作る問題である。

位相的な場合にCarmeliとLueckeは円周群のTate構成を値域に使った。著者は乗法群 $\mathbb G\_m$ の真の同変モチヴィックスペクトルに対して対応物を作り、その単元に値をとる特性類を定める。

整係数モチヴィックコホモロジーに戻したとき、この構成が既知のChern類とどう結び付くかは係数の等式として確かめられる。その意味で、従来の類を保持したまま高次の乗法構造を付け加えている。

## 背景と問題設定

基底上で自明な作用を考え、Borel完備化の後、普遍直線束のEuler写像を可逆にしてTate構成を得る。向き付けられた環スペクトル $R$ に対して二つの射影的向き付けを比較し、$BGL\to GL\_1(R^{t\mathbb G\_m})$ という写像を作る。

## 主結果

### 整係数で得られるChern多項式（Theorem A）

滑らかな $S$ スキーム $X$ 上の階数 $r$ の束 $V$ と普遍直線束の第一Chern類 $t$ に対し、整係数でのEuler–Tate類は
$$
c\_{\mathrm{et}}^{H\mathbb Z}([V]-[\mathcal O\_X^r])=\sum\_{i=0}^{r} c\_i(V)t^{-i}
$$
を満たす。右辺の係数は $V$ のモチヴィックChern類である。

### Tateコホモロジーの双次数別表示（Theorem B）

滑らかで準コンパクトかつ準分離な $X$ について、向き付けられた $R$ と $t=c\_1^R(L)$ に対し
$$
(R^{t\mathbb G\_m})^{a,b}(X)\cong
\mathop{\mathrm{colim}}\_{m\ge0}\prod\_{j\ge-m}R^{a-2j,b-j}(X)t^j
$$
である。従って $t$ の負の次数は下に有界で、正の方向には積が現れる。

## 証明の見取り図

射影的向き付けから来る写像とEuler写像から来るものの比をとることが、総Chern類を単元値の写像にする構成上の要点である。序論ではさらにJacobi向き付けなどへの拡張を今後の問いとして区別している。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.37627)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.37627v1) — 冒頭のIntroduction、特にDefinitions A・BとTheorems A・B、pp. 1–4
- **Introduction中で言及された主要結果:** Theorems A・B
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.37627v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
