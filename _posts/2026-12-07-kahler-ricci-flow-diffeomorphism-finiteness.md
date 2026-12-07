---
layout: paper
title: Diffeomorphism Finiteness for Non-Collapsed Solutions to the Ricci Flow on Kähler Surfaces
title_ja: ケーラー曲面のリッチ流における局所微分同相型の有限性
authors: Harry Fluck
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: In this article, we prove a diffeomorphism finiteness result for non-collapsed solutions to the Ricci flow on K\"ahler surfaces. Our proof is via a neck decomposition type theorem for $P^\ast$-parabolic balls below the type-I scale. As a consequence of our decomposition, we recover certain sharp Minkowski estimates for the almost singular set originally due to Fang and Li.
topic: differential-geometry
tags:
- kahler-ricci-flow-solitons
- metric-limits
- curvature
arxiv_id: 2611.39141v2
arxiv_url: https://arxiv.org/abs/2611.39141
arxiv_submitted: '2026-11-28'
arxiv_updated: '2026-12-03'
summary: 閉ケーラー曲面のリッチ流で基点のエントロピーが下から有界なら、短い例外時刻集合を除いて、基点付近を包む開集合の微分同相型は有限個に限られる。証明は流れの局所領域を円環型部分と曲率制御部分に分解する。
abstract_en: ''
summary_en: Fluck studies the topology visible at a fixed parabolic scale in a four-dimensional Kähler Ricci flow. A lower entropy bound controls the number of diffeomorphism types outside a short exceptional set of times. The same decomposition bounds the spacetime volume of points with small curvature scale.
abstract_ja: 時刻ごとに曲率が一様に有界とは仮定せず、熱核に基づく放物的球の断面を調べる。領域の形状を有限個の型で記述できることと、曲率スケールが小さい時空点の体積の四次評価を示す。
abstract_source_url: https://arxiv.org/abs/2611.39141
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.39141v2](https://arxiv.org/abs/2611.39141)
- **著者:** Harry Fluck
- **初回投稿日:** 2026-11-28
- **最終更新日:** 2026-12-03
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

非崩壊なリッチ流でも小さなスケールに大きな曲率が集中しうる。著者が分類するのは全多様体ではなく、指定した基点の時空近傍を各時刻で囲む領域である。

基点の Nash エントロピーの下界と、除く時刻集合の許容長を固定する。すると残りの時刻で必要となる微分同相型の個数に、個々の流れに依存しない上界がつく。

同じ分解は曲率集中の量も制御する。空間が実四次元のケーラー曲面であることが、円環型のモデルを絞る場面に効く。

## 背景と問題設定

放物的球 $P^\ast$ は時間発展する計量と熱核に適合する近傍である。タイプ I のスケールより下で平坦錐の円環に近い場所と、半径に比例した曲率スケールを確保できる場所を区別する。

## 主結果

### 微分同相型の有限性（Theorem 1.1）

時間 $[-10,10]$ の閉ケーラー・リッチ流で基点の $\mathcal N\_{x\_0,0}(1)\ge-Y$ を仮定する。$\varepsilon>0$ に対して長さ $\varepsilon$ 未満の $K\subset[-1,1]$ があり、その外の各時刻で
$$
P\_t^\ast(x\_0,0;1)\subset\Omega\_t\subset P\_t^\ast(x\_0,0;\Lambda,2,2)
$$
となる開集合を選べる。その微分同相型は高々 $C(Y,\varepsilon)$ 通りである。

### 円環分解（Theorem 1.2）

パラメータを定理の順に選ぶと、単位放物的球が円環領域と曲率制御領域で覆われる。対応する半径には $\sum\_i r\_i^2+\sum\_j\sum\_{e\in E\_j}r\_e^2\le C(Y,\varepsilon)$ という総量評価がある。

### 曲率集中の体積（Theorem 1.4）

単位放物的球内で曲率スケール $r\_{\rm Rm}<\sigma$ となる時空点の体積は、任意の $\sigma>0$ に対し $C(Y)\sigma^4$ 以下である。

## 証明の見取り図

静的な平坦錐の円環で近似できる部分と、径に対して曲率が制御された部分を組み合わせる。半径の総量の評価を時間方向の被覆に移し、多数の小領域が同時に断面に現れる時刻を短い例外集合に集める。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.39141)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.39141v2) — Introduction の主定理とその証明方針。
- **Introduction中で言及された主要結果:** 微分同相型の有限性（Theorem 1.1）、円環分解（Theorem 1.2）、曲率集中の体積（Theorem 1.4）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.39141v2
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
