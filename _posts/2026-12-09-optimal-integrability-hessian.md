---
layout: paper
title: Optimal integrability of m-subharmonic functions and complex Hessian equations
title_ja: m劣調和関数の最適可積分指数と複素Hessian方程式
authors: Kai Pang, Haoyuan Sun, Zhiwei Wang, Xiangyu Zhou
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: For $2\le m<n$, we prove that every $m$-subharmonic function on a domain in $\C^n$ belongs to $L^p_{\mathrm{loc}}$ for every $0<p<nm/(n-m)$, as conjectured by B{\l}ocki. The same result extends to $(\omega,m)$-subharmonic functions on any $n$-dimensional Hermitian manifold $(X,\omega)$. As an application, we solve complex Hessian equations in $(\omega,m)$-big classes on compact K\"ahler manifolds.
topic: several-complex-variables
tags:
- pluripotential-theory
- monge-ampere-equations
arxiv_id: 2612.11316v1
arxiv_url: https://arxiv.org/abs/2612.11316
arxiv_submitted: '2026-12-07'
arxiv_updated: '2026-12-07'
summary: 複素次元nでm劣調和関数の局所可積分性を保証する指数の最適な上端を求め、Błockiの予想を示す。局所評価はHermite多様体にも及び、コンパクトKähler多様体のbigな類におけるHessian方程式に応用される。
abstract_en: ''
summary_en: The paper asks how singular an m-subharmonic potential can be in a fixed complex dimension. A sharp local estimate on nested balls gives the full subcritical integrability range. The resulting capacity bounds also control the singularity type of solutions of global Hessian equations.
abstract_ja: 負のm劣調和関数の局所Lp量を、より大きい球上のL¹量から評価する。得られた指数を体積と容量の比較に使うと、特異な基準ポテンシャルからの解のずれを一様に制御できる。
abstract_source_url: https://arxiv.org/abs/2612.11316
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.11316v1](https://arxiv.org/abs/2612.11316)
- **著者:** Kai Pang, Haoyuan Sun, Zhiwei Wang, Xiangyu Zhou
- **初回投稿日:** 2026-12-07
- **最終更新日:** 2026-12-07
- **主分類・副分類:** math.CV（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

$2\le m<n$ とする。複素Hessianの最初の $m$ 個の対称式の正値性で定まる関数類について、負の特異性が許す積分指数を調べる。

指数の上端は $P\_{m,n}=nm/(n-m)$ である。著者らはすべての $0<p<P\_{m,n}$ を扱い、端点までの一様な改善が不可能であることを示す。

大域的な応用では、滑らかな正形式を含む類に限らず、基準ポテンシャル自体が特異となりうる類で解の存在と評価を得る。

## 主結果

### Euclid空間の最適指数（Theorem 1.1）

球 $B\Subset D\subset\mathbb C^n$ と非正の $u\in SH\_m(D,dd^c|z|^2)\cap L^1(D)$ に対して $(\int\_B |u|^p\thinspace dV)^{1/p}\le C\int\_D|u|\thinspace dV$ が成り立つ。定数は関数に依存しない。

### Hermite背景での局所評価（Theorem 1.2）

Hermite多様体 $(X,\omega)$、滑らかな実 $(1,1)$ 形式 $\chi$、$K\Subset W\subset X$ でも同じ指数が使える。非正のポテンシャルの $K$ 上の $L^p$ 量を $C(1+\int\_W|u|\omega^n)$ で抑える。

### 測度を右辺とする解（Theorem 1.3）

コンパクトKähler多様体で $[\chi]$ が $(\omega,m)$-bigとする。$m$ 極集合を荷わず、類の全質量 $M$ をもつ正Radon測度 $\mu$ について、$H\_{\chi,m}(u)=\mu$、$\sup\_Xu=0$ を満たす解がある。

### 体積と容量（Theorem 1.4）

$1<a<n/(n-m)$ に対し、任意のBorel集合 $E$ で $\operatorname{Vol}\_\omega(E)\le C\_a(\operatorname{Cap}\_{m,\chi,\omega}(E)/M)^a$ が成り立つ。

### 最小特異性をもつ解（Theorem 1.5）

非負の密度 $g\in L^p$ が積分1で $p>n/m$ なら、$H\_{\chi,m}(u)=Mg\thinspace dV$ の正規化解は $V-C\le u\le V$ を満たす範囲で一意である。$V$ は基準包絡である。

## 証明の見取り図

補助的な複素Hessian方程式から混合Hessian評価を導き、局所可積分性を得る。Hermite版から容量による体積評価を導き、これを基準包絡に対する相対的な有界性に用いる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.11316)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.11316v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.1–1.5
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.11316v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
