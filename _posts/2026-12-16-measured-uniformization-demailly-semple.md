---
layout: paper
title: Measured uniformization on the Demailly-Semple tower
title_ja: Demailly–Semple塔上のカレントと測度による一意化
authors: Florian Rettaroli
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: Let $X$ be a compact complex manifold and $V\subset T_X$ a holomorphic subbundle of positive rank. We show how to recover a family of Riemann surfaces from a compatible system of positive directed $dd^c$-closed currents on the Demailly-Semple tower of $(X,V)$. The traces of the currents give a probability distribution on Taylor series of local graphs. If the tautological degrees are bounded above, almost every series converges. Moving the centre along a convergent graph and along its successive lifts gives a surface of immersed curve germs at each level. A cusp in $X$, for instance, may already be smooth on the first lift. Tangent lift embeds each surface as an open subset of the next. Their union is a Riemann surface over $X$. If, in addition, $(X,V)$ is hyperbolic, we take the universal covering disk of each such surface. We pass from base area to Poincar\'e area and average over rotations. This gives a stationary measure on the projected disks. Its mass is half the limiting
  degree. If the system is extreme, logarithmic averages of the lifts of a single disk recover all the currents simultaneously. The least limiting degree gives the optimal curvature bound for the dual tautological bundles in the directed directions. We deduce Demailly's conjecture on negative jet curvature for holomorphic subbundles. For $V=T_X$ and $X$ compact K\"ahler, we prove that hyperbolicity is equivalent to positivity of the geometric index of Dinh, Nguyen and Vu.
topic: several-complex-variables
tags:
- hyperbolicity
- curvature
- positivity
arxiv_id: 2612.22871v1
arxiv_url: https://arxiv.org/abs/2612.22871
arxiv_submitted: '2026-12-14'
arxiv_updated: '2026-12-14'
summary: Demailly–Semple塔の各段で整合する正カレントから、曲線の芽の確率分布を構成する。極限次数とジェット曲率を結びつけ、正則部分束に対する双曲性の判定を導く。
abstract_en: ''
summary_en: The traces of currents at successive jet levels determine a probability law on local power series. Finite limiting degree forces convergence almost everywhere. In the hyperbolic case a stationary distribution of covering disks relates this degree to a curvature optimization problem.
abstract_ja: トートロジカル束の次数が有界なら、カレント系から得る形式的グラフはほとんど確実に収束する。双曲的な場合にその一意化円板が定める定常測度を調べ、次数の最小化を円板の平均速度の最大化に移す。コンパクトKähler多様体では幾何学的指数の正値性が双曲性を特徴づける。
abstract_source_url: https://arxiv.org/abs/2612.22871
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.22871v1](https://arxiv.org/abs/2612.22871)
- **著者:** Florian Rettaroli
- **初回投稿日:** 2026-12-14
- **最終更新日:** 2026-12-14
- **主分類・副分類:** math.CV（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

コンパクト複素多様体 $X$ の正の階数の正則部分束 $V\subset T\_X$ に接する曲線を考える。階数が大きいと、一点で接線を指定しても曲線の芽は決まらない。

著者は接線を持ち上げ、その接線をさらに指定する操作を繰り返す。各段で与えられたカレントのトレースは形式的なグラフの係数に確率分布を与える。

次数の上界が収束半径の正値性をほとんど至る所で保証する。双曲的な場合には芽を延長して得るRiemann面の被覆円板から、ジェット曲率の下界を読み取れる。

## 背景と問題設定

$(X\_0,V\_0)=(X,V)$、$X\_i=\mathbb P(V\_{i-1})$ とし、$V\_i$ は射影で指定された直線に入る方向からなる。各段の $V\_i$ に沿う双次元 $(1,1)$ の正の $dd^c$ 閉カレント $R\_i$ を考える。垂直境界に質量を与えず、射影で押し出すと下の段のカレントに一致し、固定したHermite形式 $\omega$ に対し $R\_0(\omega)=1$ とする。$u\_i=\mathcal O\_{X\_i}(1)$ に対し $t\_\infty(R)=\lim\_i u\_i\cdot R\_i$ とおく。

## 主結果

### 円板の定常測度（Theorem A）

$t\_\infty(R)<\infty$ なら、整合系の誘導する確率 $\mu\_R$ に関してほとんどすべての形式的グラフが収束する。さらに $V$ に接する正則写像 $\mathbb C\to X$ がすべて定数なら、被覆円板の中心での速度 $s(J)$ と円板空間 $\mathcal D$ 上の定常測度 $m$ に対し

$$
t\_\infty(R)=2m(\mathcal D)=2\int s(J)^{-2}\thinspace d\mu\_R(J).
$$

### 次数の最小化（Theorem B）

双曲的な場合、$P=d$ または $dd^c$ に対し $PR\_i=0$ を満たす系の極限次数の下限を $H\_P$ とおく。このとき

$$
\frac{2}{H\_P}=\max\_{m\in S\_P}\int\_{\mathcal D}|f'(0)|\_\omega^2\thinspace dm(f).
$$

$S\_{dd^c}$ は中心を円周上で動かして回転平均しても変わらない確率測度の集合で、$S\_d$ は円板の全自己同型で不変な確率測度の集合である。直積に和の計量を入れると $1/H\_P$ は加法的である。

### 曲率との双対性（Theorem C）

有限段の連続実関数 $q$ に対し、$V\_i$ 方向で $\Theta(u\_i)\geq(q+\delta)(\pi\_0^i)^\ast \omega+b\_i\omega\_i$、$b\_i>0$ を満たす計量が存在するような $\delta$ の上限を $\kappa\_i(q)$ とする。重みは準多重劣調和で正則部分で滑らかとする。双曲性を仮定せず

$$
\lim\_i\kappa\_i(q)=\sup\_i\kappa\_i(q)=\inf\_R\left(t\_\infty(R)-\int q\thinspace d\mu\_R\right)
$$

が成り立つ。$q=0$ とすると、双曲性が十分高い次数での非退化な負のジェット曲率と同値になる。$V=T\_X$ で $X$ が正次元のコンパクトKähler多様体なら、Dinh–Nguyen–Vuの幾何学的指数が正であることとも同値である。

## 証明の見取り図

グラフの中心を動かすと次の係数が現れる関係を使い、全係数の増大を同時に抑える。各段で芽を延長し、接線の持ち上げを通じてRiemann面をつなぐ。次数公式にはグラフ上のStokes公式を用い、曲率の下界には可動部分の次数比較と分離定理を使う。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.22871)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.22871v1) — §1, pp. 1–8
- **Introduction中で言及された主要結果:** Theorems A–C, Corollaries 26, 28
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.22871v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
