---
layout: paper
title: Compact Kähler manifolds with nonpositive holomorphic sectional curvature
title_ja: 正則断面曲率が非正のコンパクトKähler多様体の平坦因子
authors: Yashan Zhang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: In this paper, we prove that for an $n$-dimensional compact K\"ahler manifold $X$ of nonpositive holomorphic sectional curvature and intermediate numerical dimension $\nu$, its universal cover splits off a flat factor $\mathbb C^{n-\nu}$ and it has a finite unramified cover which is a holomorphic torus bundle over a $\nu$-dimensional compact K\"ahler manifold of ample canonical line bundle; in particular, $X$ has a semi-ample canonical line bundle.
topic: differential-geometry
tags:
- curvature
- positivity
- vector-bundles-sheaves
arxiv_id: 2612.42748v1
arxiv_url: https://arxiv.org/abs/2612.42748
arxiv_submitted: '2026-12-26'
arxiv_updated: '2026-12-26'
summary: 正則断面曲率が非正で標準束の数値次元が中間にあるとき、普遍被覆の平坦因子をどう検出するか。ZhangはWu–Yauの連続方程式から平行射影を構成し、有限被覆上のトーラス束構造と標準束の半豊富性を導く。
abstract_en: ''
summary_en: Zhang studies a degenerating family of endomorphisms because the Ricci kernel need not detect flat directions. Its limiting projection gives a Euclidean factor on the universal cover. Auxiliary metrics on the other factor make a finite-cover argument possible.
abstract_ja: 数値次元が零でも最大でもない場合を扱う。普遍被覆は数値次元を余次元とするEuclid因子をもち、有限不分岐被覆上の標準束は底の豊富な標準束の引き戻しになる。
abstract_source_url: https://arxiv.org/abs/2612.42748
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.42748v1](https://arxiv.org/abs/2612.42748)
- **著者:** Yashan Zhang
- **初回投稿日:** 2026-12-26
- **最終更新日:** 2026-12-26
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

正則双断面曲率が非正なら、Ricci曲率の核を調べることで平坦な方向を探せる。正則断面曲率だけが非正の場合、Ricci曲率が非正とは限らず、核も曲率テンソルの核とは限らない。

Zhangは計量を動かし、二つの計量を比較する自己準同型の極限から平坦な方向を取り出す。極限の階数を決めるのは標準束の数値次元である。

さらに同じ計量族を有限被覆の構成にも使う。極限をとる前の計量が、平坦因子以外の部分のRicci曲率を制御する。

## 背景と問題設定

$n$ 次元コンパクトKähler多様体 $(X,\omega)$ の正則断面曲率を非正とする。標準束 $K\_X$ はネフである。射影的な場合に知られていた積分解だけでは、非平坦因子の標準束が豊富かどうかが残っていた。

## 主結果

### 普遍被覆の分解と半豊富性（Theorem 1.1）

$\nu=\nu(K\_X)$ が $1\le\nu\le n-1$ を満たすとき、普遍被覆は正則等長に
$$
(\mathbb C^{n-\nu},\omega\_E)\times(Y,\omega\_Y)
$$
と分解する。$Y$ は正則断面曲率が非正の完備な $\nu$ 次元Kähler多様体である。

有限不分岐被覆 $Z\to X$ と正則かつ計量的なトーラス束 $f\colon Z\to B$ が存在し、$K\_B$ は豊富で $K\_Z=f^\ast K\_B$ となる。したがって $K\_X$ は半豊富である。端の値 $\nu=0,n$ は既知の場合として定理の対象から外している。

### 数値次元一の場合（Remark 1.2）

非平坦側が複素一次元ならば正則双断面曲率も非正になる。数値次元が二以上ではこの帰結は一般には成立しない。

## 証明の見取り図

Wu–Yauの方程式
$$
\operatorname{Ric}(\omega\_t)=-\omega\_t+t\omega,\qquad 0<t\le1
$$
を使う。$\omega,\omega\_t$ に対応する計量を $g,\widetilde g\_t$ とすると、$A(t)=t\widetilde g\_t^{-1}g$ の部分列は階数 $n-\nu$ の滑らかな平行射影に弱収束する。その像は平坦な正則部分束となる。

同じ普遍被覆上で $\omega\_t$ は $t\omega\_E$ と $\eta\_t$ の積に分かれ、小さい $t$ で $\eta\_t$ は負のRicci曲率をもつ。ここでWu–Zhengの有限被覆の議論を適用できる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.42748)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.42748v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorem 1.1, Remarks 1.2, 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.42748v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
