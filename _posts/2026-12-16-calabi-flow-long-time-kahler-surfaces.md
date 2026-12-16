---
layout: paper
title: Long-time existence of the Calabi flow on compact Kähler surfaces
title_ja: コンパクトKähler曲面上のCalabi流の長時間存在
authors: Xiuxiong Chen, Haozhao Li, Bing Wang, Kai Zheng
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We prove that on every compact K\"ahler surface the Calabi flow starting from an arbitrary smooth K\"ahler metric has a unique smooth solution for all time. This settles the long-time existence conjecture of the first author in complex dimension two. As applications, we characterize smooth convergence in fixed symplectic coordinates and realize polarized limits as central fibers of test configurations.
topic: differential-geometry
tags:
- csck-extremal-kahler-metrics
- curvature
- metric-limits
- k-stability
arxiv_id: 2612.22487v1
arxiv_url: https://arxiv.org/abs/2612.22487
arxiv_submitted: '2026-12-14'
arxiv_updated: '2026-12-14'
summary: コンパクトKähler曲面では、任意の滑らかなKähler計量から出発したCalabi流が全時間で滑らかに存在する。曲率の二乗積分に対数の重みを加えた評価により、有限時間で計量が退化する可能性を排除する。
abstract_en: ''
summary_en: On a compact Kähler surface, the metric along the Calabi flow stays comparable to its initial value on every finite time interval. A logarithmic improvement of the critical curvature estimate is the key step. The authors also give a separate criterion for smooth convergence as time tends to infinity.
abstract_ja: 複素次元二で初期エネルギーの小ささや対称性を課さずに長時間存在を示す。さらに固定したシンプレクティック座標での滑らかな収束を特徴づけ、偏極があるときには滑らかな極限を試験配置の中心ファイバーとして実現する。
abstract_source_url: https://arxiv.org/abs/2612.22487
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.22487v1](https://arxiv.org/abs/2612.22487)
- **著者:** Xiuxiong Chen, Haozhao Li, Bing Wang, Kai Zheng
- **初回投稿日:** 2026-12-14
- **最終更新日:** 2026-12-14
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

Calabi流はKähler類を保ちながら計量を変形する。短時間の解が存在しても、有限時間で曲率が発散しないことは別に示す必要がある。

曲面ではスカラー曲率の二乗積分が計量の定数倍で変わらない。この量に上界があっても、小さい領域に曲率が集中する可能性が残る。

著者らは大きな曲率をもつ部分のエネルギーを時間尺度ごとに調べる。こうして得る対数重み付きの積分評価から、任意の有限時間区間で初期計量との一様な比較を導く。

## 主結果

### 全時間での滑らかな解（Theorem 1.1）

コンパクトKähler曲面 $(M,J)$ と滑らかなKähler形式 $\omega\_0$ に対し、スカラー曲率を $R(\omega)$ と書く。方程式

$$
\partial\_t\omega=\sqrt{-1}\partial\bar\partial R(\omega),\qquad \omega(0)=\omega\_0
$$

は $[0,\infty)$ 上で一意な滑らかな解をもつ。実Kähler類は任意で、流に沿うSobolev定数の上界を仮定しない。

### 滑らかな極限の条件（Theorem 7.2）

同じ類のある流で、無限大に向かう時刻列に沿って曲率と直径がともに有界となることが、Calabiエネルギーの下限を達成する滑らかな隣接構造の存在と同値になる。隣接構造とは同じ類の計量と複素構造の組を微分同相で引き戻して得る滑らかな極限である。この条件のもとで、同じ類のすべての流がシンプレクティック形式を固定する座標で滑らかに収束し、極限は互いに同型な極値構造となる。

### 偏極された極限（Theorem 7.5）

偏極曲面では、誘導される偏極の適切な冪をとると、滑らかな極限を豊富な試験配置の中心ファイバーとして実現できる。長時間存在だけから滑らかな収束を結論することはできない。

## 証明の見取り図

有限の最大存在時刻 $T$ を仮定する。ポテンシャルの時間変化を抑え、弱測地線との比較とエネルギー散逸を組み合わせる。確率測度に正規化した体積を $\nu\_t$ とすると、任意の $q>0$ に対し

$$
\sup\_{0\leq t<T}\int\_M R^2\log^q(e+|R|)\thinspace d\nu\_t\leq C(q,\omega\_0,T).
$$

$q=12$ の評価を用いて体積密度を上下から抑え、さらに背景計量のトレースを抑える。従って $C^{-1}\omega\_0\leq\omega(t)\leq C\omega\_0$ が成り立ち、Heの延長定理が最大性に矛盾する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.22487)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.22487v1) — §1, pp. 2–6
- **Introduction中で言及された主要結果:** Theorem 1.1, 式 (1.1)–(1.3), Theorems 7.2, 7.5
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.22487v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
