---
layout: paper
title: A structure theory for steady Kähler--Ricci soliton surfaces
title_ja: 定常ケーラー・リッチソリトン曲面の簡約と無限遠構造
authors: Hung Tran
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We develop a structure theory for complete steady K\"ahler--Ricci soliton surfaces $(M,g,J)$ with proper potential $f$ via a dimension-reduction scheme using level sets. When $J\nabla f$ generates a circle, $f$ is a moment map, and we derive a Ricci-flow-type equation for the induced metrics on the symplectic reductions at the regular values. Under simple connectivity and finite second Betti number, we determine the asymptotic structures using the Gauss--Bonnet theorem and Morse theory, and classify the complex surface. Its end is either paraboloidal, on a resolution of $\C^2/G$, or cylindrical, on an isotrivial elliptic surface. When the scalar curvature $S$ tends to zero, we prove its linear decay, via a uniform isoperimetric inequality for the reduced metrics, and identify the limiting shrinking or flat orbifold metric, with a convergence rate. Then, Bryant's holomorphic volume form and a drift-harmonic Liouville argument determine the connected isometry group as a maximal
  compact subgroup of the holomorphic automorphisms commuting with the soliton field. This characterizes metric toricity by the reduced orbifolds and the end link. Moreover, the Hamiltonian torus of a non-degenerate system $(f,S)$ is isometric, even when the flow of $J\nabla f$ is not periodic.
topic: differential-geometry
tags:
- kahler-ricci-flow-solitons
- noncompact-kahler-geometry
- curvature
arxiv_id: 2612.02051v1
arxiv_url: https://arxiv.org/abs/2612.02051
arxiv_submitted: '2026-12-01'
arxiv_updated: '2026-12-01'
summary: 固有なポテンシャルをもつ完備定常ケーラー・リッチソリトン曲面を、等位集合の円作用による商から解析する。位相と曲率減衰の仮定の下で、複素構造・無限遠の形・等長対称性を分類する。
abstract_en: ''
summary_en: Tran studies a four-dimensional soliton by taking quotients of regular potential levels. The quotient metrics evolve by a curvature equation with an extra scalar term. Under topological and decay assumptions this gives a description of the end and a test for toric symmetry.
abstract_ja: 正則値でのシンプレクティック簡約により、四次元の計量に曲面上の発展方程式を対応させる。無限遠の商オービフォールドのEuler数が、放物面型の端と円筒型の端を区別する。
abstract_source_url: https://arxiv.org/abs/2612.02051
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.02051v1](https://arxiv.org/abs/2612.02051)
- **著者:** Hung Tran
- **初回投稿日:** 2026-12-01
- **最終更新日:** 2026-12-01
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

定常ソリトンはRicci流の自己相似解だが、その無限遠の形は一様ではない。勾配に複素構造を施したベクトル場が円作用を生成すると、ポテンシャルがモーメント写像になる。

そこで等位集合を三次元のまま扱わず、円で割った曲面の計量を追跡する。分類と減衰評価にはそれぞれ追加仮定がある。

## 背景と問題設定

実次元4で $X=\nabla f$ とし、ソリトン恒等式を $S+|X|^2=D$ と書く。正則値 $c$ の簡約は $M\_c=f^{-1}(c)/S^1$ である。

## 主結果

### 正則値での簡約（Theorem 1.1）

固有な $f$ と有効円作用の下、正則値の区間上の商はオービフォールドとして双正則に同定される。簡約計量は
$$
D\thinspace \partial\_c g\_c=-2\operatorname{Ric}(g\_c)+(\Delta\_{g\_c}\log(D-S))g\_c
$$
を満たし、面積は $A\_0-4\pi\chi c/D$ である。

### 複素構造（Theorem 1.2）

単連結、非平坦、$b\_2(M)<\infty$、ポテンシャルは固有かつ非定数とする。円作用の下、無限遠の簡約の $\chi$ は非負である。正の場合は有限群 $G\subset\mathrm{SU}(2)$ に対する $\mathbb C^2/G$ の極小解消、ゼロの場合は等自明楕円曲面が現れる。

### 曲率減衰と端（Theorem 1.3）

さらに無限遠で $S\to0$ とし、$D=1$、$\max f=0$、$t=-f$ と正規化する。コンパクト集合の外で $S\le C/t$、$|\operatorname{Rm}|\le C/t$ となる。正のEuler数に対応する極限基底は縮小ソリトン、ゼロの場合には平坦な基底が現れる。

### 対称性（Theorem 1.4）

上の減衰条件と周期性の下で、連結等長群はソリトン場と可換な正則自己同型群の極大コンパクト部分群となる。計量がトーリックであることは、無限遠の簡約が高々二つの錐点をもつことと同値である。

## 証明の見取り図

Gauss–Bonnet公式により商の面積の変化をEuler数に結びつけ、Morse理論で臨界等位集合を通じて位相を追う。商上の等周評価が曲率減衰を支え、最後に正則体積形式と調和関数の剛性を対称群の同定に用いる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.02051)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.02051v1) — Introduction（Theorems 1.1–1.4）。
- **Introduction中で言及された主要結果:** 正則値での簡約（Theorem 1.1）、複素構造（Theorem 1.2）、曲率減衰と端（Theorem 1.3）、対称性（Theorem 1.4）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.02051v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
