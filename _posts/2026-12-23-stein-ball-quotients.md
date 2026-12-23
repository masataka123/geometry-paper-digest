---
layout: paper
title: Stein ball quotients and the Dey-Kapovich conjecture
title_ja: 複素単位球の商のスタイン性とDey–Kapovich予想
authors: Xuanbo Gao
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
- math.DG
arxiv_abstract: 'Let $\Gamma\subset\mathrm{PU}(n,1)$ be a discrete, torsion-free subgroup acting on the unit ball $\mathbb{B}^n$ endowed with the Bergman metric of constant holomorphic sectional curvature $-4$. We prove the Dey--Kapovich conjecture in every dimension $n\ge 1$: if the critical exponent satisfies $\delta(\Gamma)<2$, then the quotient manifold $M=\mathbb{B}^n/\Gamma$ is Stein. In fact, $M$ is Stein whenever the Poincar\''e series of $\Gamma$ has finite first moment at $s=2$. When the injectivity radius of $M$ is bounded below by a positive constant, $M$ is also hyperconvex and Bergman complete. Our proof rests on an upper bound for the boundary measure that an analytic disc centered in a thick part of $M$ can map into a fixed compact set. Combined with Poletsky--Rosay disc envelopes and Chen''s orbital potential, this produces a smooth strictly plurisubharmonic function that is proper on every thick part; we then glue it with Stein exhaustions on the Margulis thin components.
  Independently of $\delta(\Gamma)$, we show that if $\Gamma$ preserves a totally real totally geodesic subspace $\mathbb{H}_{\mathbb{R}}^k\subset\mathbb{B}^n$ ($1\le k\le n$), then $M$ is Stein, hyperconvex, and Bergman complete, answering a question of B.-Y. Chen. An analogous criterion holds for quotients of bounded symmetric domains admitting an equivariant antiholomorphic self-map.'
topic: several-complex-variables
tags:
- stein-geometry
- pluripotential-theory
arxiv_id: 2612.32746v1
arxiv_url: https://arxiv.org/abs/2612.32746
arxiv_submitted: '2026-12-20'
arxiv_updated: '2026-12-20'
summary: 複素単位球の離散群による商がスタインとなる条件を調べる。臨界指数が2未満の場合のDey–Kapovich予想を解決し、指数が2でも軌道和に関する条件の下で同じ結論を得る。
abstract_en: 'Let $\Gamma\subset\mathrm{PU}(n,1)$ be a discrete, torsion-free subgroup acting on the unit ball $\mathbb{B}^n$ endowed with the Bergman metric of constant holomorphic sectional curvature $-4$. We prove the Dey--Kapovich conjecture in every dimension $n\ge 1$: if the critical exponent satisfies $\delta(\Gamma)<2$, then the quotient manifold $M=\mathbb{B}^n/\Gamma$ is Stein. In fact, $M$ is Stein whenever the Poincar\''e series of $\Gamma$ has finite first moment at $s=2$. When the injectivity radius of $M$ is bounded below by a positive constant, $M$ is also hyperconvex and Bergman complete. Our proof rests on an upper bound for the boundary measure that an analytic disc centered in a thick part of $M$ can map into a fixed compact set. Combined with Poletsky--Rosay disc envelopes and Chen''s orbital potential, this produces a smooth strictly plurisubharmonic function that is proper on every thick part; we then glue it with Stein exhaustions on the Margulis thin components.
  Independently of $\delta(\Gamma)$, we show that if $\Gamma$ preserves a totally real totally geodesic subspace $\mathbb{H}_{\mathbb{R}}^k\subset\mathbb{B}^n$ ($1\le k\le n$), then $M$ is Stein, hyperconvex, and Bergman complete, answering a question of B.-Y. Chen. An analogous criterion holds for quotients of bounded symmetric domains admitting an equivariant antiholomorphic self-map.'
summary_en: ''
abstract_ja: 解析円板の境界がコンパクト集合に戻る部分を評価し、商全体で強多重劣調和な排気関数を構成する。全実全測地的部分空間を保存する群については、指数条件なしに超凸性とベルグマン完備性も示す。
abstract_source_url: https://arxiv.org/abs/2612.32746
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.32746v1](https://arxiv.org/abs/2612.32746)
- **著者:** Xuanbo Gao
- **初回投稿日:** 2026-12-20
- **最終更新日:** 2026-12-20
- **主分類・副分類:** math.CV（主分類）、math.DG
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

単位球自体はスタインであるが、群で割るとコンパクトな複素部分多様体が現れることもある。軌道の増大をどこまで抑えれば商のスタイン性を保証できるかが問題となる。

著者は凸余コンパクト性を仮定せず、臨界指数が2より小さければ十分であることを示した。証明に必要な級数は臨界指数がちょうど2でも収束することがある。

これとは別に、群が全実全測地的部分空間を保てば、その幾何から直接に有界な排気関数を作れる。

## 背景と問題設定

正則断面曲率を $-4$ とした $\mathbb B^n$ に、離散的でねじれのない部分群 $\Gamma\subset\mathrm{PU}(n,1)$ が作用するとする。$o\in\mathbb B^n$ を固定し、$\ell\_\gamma=d(o,\gamma o)$ とおく。$\delta(\Gamma)$ は $\sum\_{\gamma\in\Gamma}e^{-s\ell\_\gamma}$ が収束する $s$ の下限である。

## 主結果

### 軌道和とスタイン性（Theorem A）

$n\ge1$ に対し、次の条件の下で $M=\mathbb B^n/\Gamma$ はスタインとなる。

$$
\sum\_{\gamma\in\Gamma}(1+\ell\_\gamma)e^{-2\ell\_\gamma}<\infty .
$$

$\delta(\Gamma)<2$ ならこの条件は自動的に成り立つ。さらに単射半径の下限が正なら $M$ は超凸かつベルグマン完備である。穴あき円板は指数が1でも超凸ではなく、追加仮定の役割が分かる。

### 全実部分空間を保つ場合（Theorem B）

$\Gamma$ が全実全測地的な $\mathbb H\_{\mathbb R}^k\subset\mathbb B^n$ を保つとする。$1\le k\le n$ の全範囲で、下に有界で無限遠で0に収束する滑らかな負の強多重劣調和排気関数が存在する。従って商はスタイン、超凸かつベルグマン完備である。

## 証明の見取り図

第一の定理では解析円板を球に持ち上げ、境界の戻りを軌道点ごとに評価する。Poletsky–Rosay の包絡と Chen のポテンシャルから厚い部分で固有な関数を作り、薄い部分にはその安定化群の商で得た排気関数を貼り合わせる。第二の定理では不変なケーラーポテンシャルと平滑化した距離を組み合わせる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.32746)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.32746v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems A, B, Corollary 5.1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.32746v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
