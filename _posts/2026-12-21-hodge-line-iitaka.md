---
layout: paper
title: Positivity of Hodge line bundles and an analytic proof of Iitaka subadditivity
title_ja: Hodge直線束の正値性と飯高次元の劣加法性の解析的証明
authors: Jixiang Fu, Yunyang Xiao
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.CV
arxiv_abstract: We give an analytic proof of the subadditivity of Kodaira dimension for algebraic fiber spaces over $\mathbb{C}$. For a polarized integral pure variation of Hodge structure whose highest step is a line, we prove that the parabolic extension of this line descends along its nef reduction. We establish adjoint bigness on the reduction base by interpolation and a boundary estimate. The resulting comparison of sections reduces the problem to Iitaka subadditivity for fibers of log general type, which we established previously using fixed-point metrics. Our proof follows the strategy of OpenAI while establishing the required properties of the highest Hodge line bundle without involving $o$-minimal geometry.
topic: algebraic-geometry
tags:
- hodge-theory
- positivity
- birational-geometry
- l2-methods
arxiv_id: 2612.28601v1
arxiv_url: https://arxiv.org/abs/2612.28601
arxiv_submitted: '2026-12-17'
arxiv_updated: '2026-12-17'
summary: 代数的ファイバー空間に対する飯高次元の劣加法性を解析的に証明する。最高次Hodge直線束のネフ簡約を使って、全空間の多重標準切断を中間空間上の切断と比較する。
abstract_en: ''
summary_en: Fu and Xiao separate the directions detected by the highest Hodge line from those on which it has degree zero. They construct the base for descent by nef reduction and estimate the cost of removing a boundary divisor. The section comparison then lets them use their earlier theorem on fibers of log general type.
abstract_ja: 偏極純Hodge構造の変動から得られる最高次の直線束を放物的に延長し、ネフ簡約の底へ降下させる。底上の随伴因子の巨大性を補間と境界での切断数の評価から導き、対数的一般型ファイバーについての先行結果を適用する。
abstract_source_url: https://arxiv.org/abs/2612.28601
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.28601v1](https://arxiv.org/abs/2612.28601)
- **著者:** Jixiang Fu, Yunyang Xiao
- **初回投稿日:** 2026-12-17
- **最終更新日:** 2026-12-17
- **主分類・副分類:** math.AG（主分類）; math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

全空間の小平次元は一般ファイバーと底の小平次元の和以上になるか。一般ファイバーが一般型の場合はKollárの定理がある。任意のファイバーに対しては、相対飯高ファイブレーションの途中に小平次元零の部分が現れる。

著者らはOpenAIによる証明の帰着法を踏まえ、最高次Hodge直線束の降下先をネフ簡約から直接構成する。これによって周期写像の代数的分解に用いられたo-minimal幾何を介さずに議論を進める。

中間空間上の多重標準切断に対する境界の寄与を評価した後、著者らが不動点計量を使って示した対数的一般型の場合に帰着する。

## 主結果

### 飯高の劣加法性（Theorem 1.1）

滑らかな連結複素射影多様体の間の連結ファイバーをもつ全射 $f:X\to Y$ に対し、一般ファイバーを $F$ とすると

$$
\kappa(X)\geq\kappa(F)+\kappa(Y)
$$

が成り立つ。実質的な場合は $k=\kappa(F)$ と $\ell=\kappa(Y)$ がともに非負のときである。

### 最高次Hodge直線束の降下（Theorem 1.2）

滑らかな連結複素射影多様体 $Z\_0$ から単純正規交差因子を除いた開集合上で、平坦な有理偏極をもつ整純Hodge構造の変動を考える。$F^{q+1}=0$ かつ $F^q$ が直線束なら、その有理放物的延長 $H$ はネフである。

滑らかな射影的変更 $\mu:Z\to Z\_0$ の後、ネフ簡約は滑らかな射影多様体への連結ファイバーをもつ全射 $p:Z\to S$ で表される。あるネフ有理直線束 $P$ について

$$
\mu^\ast H\sim\_{\mathbb Q}p^\ast P,\qquad n(H)=\dim S=n(P)
$$

となる。$S$ が点なら $H\sim\_{\mathbb Q}0$ であり、そうでなければ十分大きい有理数 $c$ に対して $K\_S+cP$ は巨大である。

## 証明の見取り図

相対飯高ファイブレーションで $f$ を $X\to Z\to Y$ に分解する。Hodge計量を与えるファイバー積分の増大から有効境界 $B$ を定め、十分割り切れる $m$ に対して

$$
H^0(X,mK\_X)\simeq H^0(Z,m(K\_Z+B+p^\ast P))
$$

を得る。$P$ に豊富な摂動を加え、一般ファイバー上で代数的に独立な $k$ 個の切断比を作る。$K\_S+cP$ の巨大性と $L^2$ 拡張で摂動を消去し、底からの $\ell$ 個の切断比と合わせる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.28601)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.28601v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2、Corollary 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.28601v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
