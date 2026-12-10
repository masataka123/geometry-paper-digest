---
layout: paper
title: Complete asymptotics of the Kähler-Ricci flow on K-semistable Fano manifolds
title_ja: K半安定Fano多様体上のKähler–Ricci流を記述する反復対数
authors: Shing Tak Lam
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.AG
arxiv_abstract: We prove that the asymptotics of the K\"ahler-Ricci flow on a K-semistable Fano manifold with smooth K-polystable degeneration are determined by a sequence of test configurations, induced from the iterated balancing filtration of Haiden-Katzarkov-Kontsevich-Pandit and Ib\'a\~nez N\'u\~nez. This proves an algebro-geometric refinement of a conjecture of La Nave-Tian in this setting. We prove the analogous result for the inverse Monge-Amp\`ere flow, introduced by Collins-Hisamoto-Takahashi, using the moment map interpretation of the Ding functional due to Donaldson. The result for the K\"ahler-Ricci flow follows from a comparison between the two flows on K-semistable Fano manifolds, using Perelman's estimates for the K\"ahler-Ricci flow and an inequality due to Donaldson relating the Ding functional and the $H$-functional. As an application, we describe the asymptotics of the K\"ahler-Ricci flow on certain deformations of the Mukai-Umemura threefold studied by Tian.
topic: differential-geometry
tags:
- fano-varieties
- k-stability
- kahler-ricci-flow-solitons
- kahler-einstein-metrics
arxiv_id: 2612.13494v1
arxiv_url: https://arxiv.org/abs/2612.13494
arxiv_submitted: '2026-12-08'
arxiv_updated: '2026-12-08'
summary: 滑らかなK多重安定退化をもつK半安定Fano多様体上で、Kähler–Ricci流の長時間挙動を試験配置の列で記述する。最初の試験配置は極限を与え、残りは極限上の積型試験配置となる。
abstract_en: ''
summary_en: The limiting Fano manifold records where the flow goes, but does not record all its rates of escape. Lam identifies those rates through successive algebraic degenerations when the polystable limit is smooth. A comparison in the space of potentials transfers the asymptotic description from the inverse Monge–Ampère flow to the Ricci flow.
abstract_ja: 計量の退化には複数の速さがある。Lamは、ポテンシャルの軌道をMabuchi距離の有界誤差で表すと、対数とその反復が現れ、その各方向が代数的に決まることを示す。
abstract_source_url: https://arxiv.org/abs/2612.13494
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.13494v1](https://arxiv.org/abs/2612.13494)
- **著者:** Shing Tak Lam
- **初回投稿日:** 2026-12-08
- **最終更新日:** 2026-12-08
- **主分類・副分類:** math.DG（主分類）; math.AG
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

Fano多様体 $X$ 上で $\omega(t)\in 2\pi c\_1(X)$ が $\partial\_t\omega=-\operatorname{Ric}(\omega)+\omega$ を満たすとする。$X$ がK半安定なら、流れにはK多重安定な退化先がある。

退化先が滑らかな場合、著者は計量がそこに近づく過程を記述する。先頭の一つの測地線方向だけを見ると、より遅く発散する方向は区別できない。

そこでポテンシャル空間のMabuchi距離 $d$ で有界な誤差まで軌道を追う。必要なすべての方向は初期計量に依存しない試験配置の列に対応する。

## 主結果

### Kähler–Ricci流の軌道（Theorem 1.1）

極限のHamilton等長変換群のLie代数に $\xi\_1,\ldots,\xi\_k$ がある。$\log^{(j)}$ を $j$ 回反復した対数、$F$ を極限の対称空間からポテンシャル空間への局所等長埋め込みとする。ある時刻 $T$ とシンプレクト同相 $f$ を選ぶと、大きな $t$ に対し
$$
d\left(\varphi(t),\varphi(T)+f^\ast F\left(\exp\left(i\sum\_{j=1}^k\log^{(j)}(t)\xi\_j\right)\right)\right)<C .
$$
$\xi\_1$ の試験配置の中心ファイバーは極限 $X\_\infty$ であり、後続のものは $X\_\infty$ 上の積型である。

### 逆Monge–Ampère流の局所安定性（Theorem 1.2）

Kähler–Einstein Fano計量の複素構造に十分近い可積分複素構造から出発すると、逆Monge–Ampère流はKähler–Einstein複素構造へ多項式速度で収束する。Hamilton微分同相による調整後には滑らかな収束を得る。

### 反復平衡化フィルトレーション（Theorem 1.3）

この局所変形に対する逆Monge–Ampère流でも、同じ反復対数のモデルが有界誤差で軌道を記述する。方向 $\xi\_j$ は極限の一次変形空間上の変形点に付随する反復平衡化フィルトレーションで決まる。

### 二つの流れの比較（Theorem 1.6）

K半安定Fano多様体上で同じ初期値から始まる二つのポテンシャルは、すべての時刻で $d(\varphi(t),\psi(t))<C$ を満たす。この比較自体には極限の滑らかさを仮定しない。

## 証明の見取り図

Ding汎関数の勾配流として逆Monge–Ampère流を調べ、有限次元の群作用とフィルトレーションからそのモデルを得る。Perelmanの評価とDing汎関数を $H$ 汎関数に結ぶDonaldsonの不等式により、流れの比較を通じてこのモデルをKähler–Ricci流に移す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.13494)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.13494v1) — §1, pp. 1–4 の主定理と応用
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2, 1.3, 1.6
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.13494v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
