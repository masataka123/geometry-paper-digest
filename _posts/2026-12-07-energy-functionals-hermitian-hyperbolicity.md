---
layout: paper
title: Energy Functionals on SKT, Balanced and Hermitian-Symplectic Hyperbolic Manifolds
title_ja: 有界な原始形式で測るエルミート計量の双曲性
authors: Samir Marouani
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: Dinew and Popovici introduced energy functionals on SKT, balanced and Hermitian-symplectic (H-S) manifolds whose critical points are K\"ahler metrics. We adapt them to the hyperbolic setting of Gromov and of Marouani--Popovici. We first note, as a reformulation of a theorem of Li and Zhang, that on a compact K\"ahler manifold the Aeppli class of every SKT or H-S metric is a K\"ahler class. We then restrict the functionals to cones of hyperbolic metrics, give an exact criterion for K\"ahler hyperbolicity, and introduce a defect functional and a functional on pairs whose critical points are K\"ahler hyperbolic metrics. We also show that an SKT hyperbolic metric forces a non-amenable fundamental group without any balanced metric, and we compare H-S hyperbolicity with K\"ahler hyperbolicity, in particular on surfaces.
topic: differential-geometry
tags:
- hyperbolicity
- fundamental-groups
- noncompact-kahler-geometry
arxiv_id: 2612.05341v1
arxiv_url: https://arxiv.org/abs/2612.05341
arxiv_submitted: '2026-12-03'
arxiv_updated: '2026-12-03'
summary: 普遍被覆上の有界なポテンシャルを使い、SKT計量やエルミート・シンプレクティック計量とケーラー双曲性の関係を調べる。計量とポテンシャルの組の汎関数によりケーラー双曲計量を特徴付け、基本群の非従順性も導く。
abstract_en: ''
summary_en: A bounded primitive on the universal cover is the extra information needed for Kähler hyperbolicity. Marouani studies which part of that information survives under weaker Hermitian conditions. Varying a metric together with a potential gives a variational criterion, and an isoperimetric argument constrains the fundamental group.
abstract_ja: 正のエルミート形式が被覆上で持つ原始形式の有界性に着目する。二重複体の成分別に取ったポテンシャルを、一つの有界な外微分の原始形式にまとめられるかどうかを欠損量で表す。
abstract_source_url: https://arxiv.org/abs/2612.05341
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.05341v1](https://arxiv.org/abs/2612.05341)
- **著者:** Samir Marouani
- **初回投稿日:** 2026-12-03
- **最終更新日:** 2026-12-03
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

Gromov のケーラー双曲性では、ケーラー形式が普遍被覆上で有界な一形式の外微分になることを要求する。より弱いエルミート計量条件では、微分の型ごとに有界なポテンシャルが存在しても、それらを一つにまとめられるとは限らない。

本論文では既存のエネルギーを双曲的な計量の錐に制限し、さらにその不足を測る汎関数を導入する。計量だけを動かす問題と、原始形式も一緒に動かす問題とでは臨界点の記述が異なる。

解析的条件は位相にも影響する。特に SKT 双曲計量の存在から基本群の非従順性が従い、ここでは別に balanced 計量の存在を仮定しない。

## 背景と問題設定

SKT 計量の基本形式は $\partial\bar\partial\omega=0$ を満たす。エルミート・シンプレクティック計量では正の $(1,1)$ 成分をもつ閉実二形式を考える。Aeppli 類はこの二種類の計量をケーラー類と比較する共通の場所になる。

## 主結果

### Aeppli 類の正値性（Theorem 1.1）

コンパクトケーラー多様体上では、SKT 計量またはエルミート・シンプレクティック計量の Aeppli 類はケーラー計量を含む。これは Li–Zhang の結果を Aeppli 類で述べたものである。

### 双曲的な錐とエネルギー（Theorem 1.2）

SKT 双曲計量と balanced 双曲計量の $(n-1)$ 乗がそれぞれ作る集合は凸錐である。有界原始形式の大きさで正規化した $F/\tau^{2n}$ と $G/\tau\_B^{2(n+1)}$ はスケール不変で、その零点は各錐のケーラー計量に対応する。

### 有界原始形式の判定（Theorem 1.3）

SKT 双曲なケーラー計量が Gromov の意味で双曲である必要十分条件は、普遍被覆上で有界な $(0,1)$ 形式 $a$ を選び
$$
\widetilde\omega=\partial a+\bar\partial\bar a,\qquad \bar\partial a=0
$$
とできることである。組の汎関数 $E(\omega,a)=\operatorname{Vol}\_\omega(X)\Vert \bar\partial a\Vert \_\infty^2$ の臨界点の計量成分はちょうどケーラー双曲計量である。計量だけの欠損量が零の場合は、有界な原始形式が極限で実現するかに注意が要る。

### 三次元の最小完備化（Theorem 1.4）

エルミート・シンプレクティック計量を閉二形式に補う最小完備化が普遍被覆上で有界原始形式をもつ性質は、複素三次元では Aeppli 類にのみ依存し、小林双曲性を導く。

### 基本群（Theorem 1.5）

$\widetilde\omega=\partial\alpha+\bar\partial\beta$ を有界な形式で実現できれば基本群は非従順で、群の Cheeger 定数には $\tau(\omega)h\_S(\pi\_1(X))\ge c\_0/2>0$ が成り立つ。

### 類の射影による比較（Theorem 1.6）

被覆上で有界原始形式をもつ実二次類の空間を $W\_X$、$(1,1)$ 成分への射影を $\pi$ とする。コンパクトケーラー多様体上のケーラー双曲性は $\mathcal K\_X\cap W\_X\ne\varnothing$、エルミート・シンプレクティック双曲性は $\mathcal K\_X\cap\pi(W\_X)\ne\varnothing$ と同値である。

## 証明の見取り図

被覆上の原始形式を型に分解し、閉性を妨げる項の一様ノルムを計る。汎関数のスケール変化と臨界点を調べることで欠損量とケーラー双曲性を結び付け、最後に有界性をコホモロジーの条件に移して比較する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.05341)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.05341v1) — Introduction の主定理とその証明方針。
- **Introduction中で言及された主要結果:** Aeppli 類の正値性（Theorem 1.1）、双曲的な錐とエネルギー（Theorem 1.2）、有界原始形式の判定（Theorem 1.3）、三次元の最小完備化（Theorem 1.4）、基本群（Theorem 1.5）、類の射影による比較（Theorem 1.6）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.05341v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
