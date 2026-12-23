---
layout: paper
title: Ueda-type linearization of global complete intersections in compact Kähler manifolds
title_ja: コンパクトケーラー多様体の大域的完全交叉と上田型線形化
authors: Takayuki Koike, Masakazu Takakura
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: Let $Y$ be a positive-dimensional smooth connected complete intersection cut out transversely by global sections of a single line bundle $L$ on a compact K\"ahler manifold $X$. Assuming that $L|_Y$ is unitary flat and that $(Y,X)$ is of infinite type, we prove that $L$ is unitary flat on a neighborhood of $Y$. The proof reduces the problem to the hypersurface case and establishes an estimate for the constant terms of Laurent expansions that is uniform in both the pole order and the flat coefficient line bundle. As an application, we obtain semipositivity of the anticanonical bundle of a blow-up of a del Pezzo manifold of degree one at a point.
topic: several-complex-variables
tags:
- positivity
- vector-bundles-sheaves
arxiv_id: 2612.34962v1
arxiv_url: https://arxiv.org/abs/2612.34962
arxiv_submitted: '2026-12-21'
arxiv_updated: '2026-12-21'
summary: 同じ直線束の大域切断が横断的に定める完全交叉を扱う。制限束がユニタリ平坦で埋め込みが無限型なら、直線束は完全交叉の近傍でもユニタリ平坦になる。
abstract_en: ''
summary_en: A line bundle may be flat along a submanifold without an evident flat structure on any surrounding open set. Koike and Takakura study this issue when global sections of the bundle cut out the submanifold transversely. Infinite type in Ueda theory suffices to obtain flatness nearby, with an application to anticanonical metrics on blow-ups.
abstract_ja: 有限の各次数で定義関数の非線形項を消せるという上田理論の条件から、近傍上の平坦性を導く。超曲面への適用はコンパクトケーラー曲面内の曲線の分類に、より高い余次元への適用はブローアップの反標準束の半正値性につながる。
abstract_source_url: https://arxiv.org/abs/2612.34962
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.34962v1](https://arxiv.org/abs/2612.34962)
- **著者:** Takayuki Koike, Masakazu Takakura
- **初回投稿日:** 2026-12-21
- **最終更新日:** 2026-12-21
- **主分類・副分類:** math.CV（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

部分多様体上で法方向の座標変換を線形にできても、その近くでは高次の項が現れる。任意の有限次数までこの項を消せるという条件が無限型である。

次数ごとに座標を選び直せることから、実際の開近傍で使える平坦な構造が直ちに得られるわけではない。著者らはコンパクトケーラー多様体上で大域切断が与えられる場合にこの問題を解く。

超曲面の場合には因子に対応する直線束の平坦性が得られる。高余次元でも、全ての方程式が同じ直線束の切断なら一つの直線束の問題として扱える。

## 背景と問題設定

連結コンパクトケーラー多様体 $X$ 上の正則直線束 $L$ をとる。$s\_1,\ldots,s\_r\in H^0(X,L)$ の共通零点集合 $Y$ が正次元の連結な滑らかな部分多様体であり、切断は横断的に消えるとする。このとき $\mathrm{codim}\_X Y=r$ で、$N\_{Y/X}\simeq(L|\_Y)^{\oplus r}$ である。

## 主結果

### 近傍上の平坦性（Theorem 1.1）

$L|\_Y$ がユニタリ平坦で $(Y,X)$ が無限型なら、ある近傍 $V$ 上で $L|\_V$ はユニタリ平坦である。特に $r=1$ では $L=[Y]$ と取れる。従ってコンパクトケーラー曲面に埋め込まれたコンパクトリーマン面には上田のクラス $(\gamma)$ は現れない（Corollary 1.2）。

### 一点のブローアップ（Corollary 1.3）

滑らかな射影 $n$ 次元多様体 $V\_0$ と豊富な直線束 $F$ が $n\ge2$、$K\_{V\_0}^{-1}\simeq F^{\otimes(n-1)}$、$\int\_{V\_0}c\_1(F)^n=1$ を満たすとする。$|F|$ の一般の $n-1$ 個の元の滑らかな横断交叉を $C$ とすると、任意の $q\in C$ に対し $\mathrm{Bl}\_q V\_0$ の反標準束は滑らかな半正曲率のエルミート計量をもつ。

## 証明の見取り図

超曲面の場合に帰着し、ローラン展開の主要部から生じるチェッホ方程式を解いて局所的な定義関数の補正を制御する。鍵はチェッホコチェインに対する評価の定数を、極の位数やユニタリ平坦束に依存せずに取ることである。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.34962)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.34962v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorem 1.1, Corollaries 1.2, 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.34962v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
