---
layout: paper
title: Noncollapsed cscK surfaces and $K$-stability via special test configurations
title_ja: 非崩壊cscK曲面と特殊試験配置によるK安定性
authors: Junsheng Zhang, Keshu Zhou
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.AG
arxiv_abstract: We develop a compactness theory for non-collapsed conical cscK surfaces. As an application, using the conical continuity method of Chen-Donaldson-Sun, we prove that for any polarized surface $(X,L)$ with $c_1(L)$ contained in the controlled cone, there exists a cscK metric in $c_1(L)$ if and only if it is K-polystable with respect to special test configurations.
topic: differential-geometry
tags:
- csck-extremal-kahler-metrics
- k-stability
- metric-limits
- singularities
arxiv_id: 2612.23416v1
arxiv_url: https://arxiv.org/abs/2612.23416
arxiv_submitted: '2026-12-14'
arxiv_updated: '2026-12-14'
summary: 偏極曲面の交点数に二つの条件を課すと、特殊試験配置だけで定スカラー曲率Kähler計量の存在を判定できる。錐角を変える連続法で生じる極限を、軌道体を中心ファイバーとする退化に結びつける。
abstract_en: ''
summary_en: For a range of surface polarizations, special degenerations suffice to detect the existence of a metric of constant scalar curvature. The authors control sequences in which cone angles vary and identify their metric limits algebraically. The resulting test also detects uniform stability modulo automorphisms.
abstract_ja: 錐特異点をもつ曲面の計量列について、角度が平滑な極限に向かう場合と、角度の欠損が残る場合のコンパクト性を示す。反標準因子を使った連続法に適用し、所定の偏極の範囲で特殊試験配置に関するK多重安定性から計量を構成する。
abstract_source_url: https://arxiv.org/abs/2612.23416
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.23416v1](https://arxiv.org/abs/2612.23416)
- **著者:** Junsheng Zhang, Keshu Zhou
- **初回投稿日:** 2026-12-14
- **最終更新日:** 2026-12-14
- **主分類・副分類:** math.DG（主分類）; math.AG
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

定スカラー曲率Kähler計量（cscK計量）が存在すれば、偏極多様体はK多重安定である。逆向きに、調べる退化を制限しても計量の存在が従うかが問題となる。

著者らは滑らかな偏極曲面について、標準因子と偏極の交点数から定まる範囲でこの問いに答える。中心ファイバーが対数的端末特異点しかもたない正規曲面となる特殊試験配置を使う。

解析側では錐角が $2\pi$ に近づくと特異因子が消える。その場合にも極限を偏極軌道体として取り出せることが、滑らかな計量の存在問題に戻る鍵である。

## 主結果

### 存在判定（Theorem 1.1）

滑らかな偏極曲面 $(X,L)$ で、偏極の類も $L$ と書く。論文でいうcontrolled coneの条件は

$$
K\_X^2-\frac{2}{3}\frac{(K\_X\cdot L)^2}{L^2}>0,\qquad -K\_X\cdot L>0
$$

である。このとき $c\_1(L)$ にcscK計量が存在することと、特殊試験配置に関してK多重安定であることは同値である。

### 自己同型を考慮した一様性（Theorem 1.4、Corollary 1.5）

同じ条件で、上のK多重安定性は $\operatorname{Aut}^\circ(X,L)$ に関する一様K安定性と同値である。後者が破れれば、中心ファイバーが軌道体である不安定化試験配置が存在する。自己同型群が離散的な滑らかな偏極族では、特殊試験配置に関するK安定性はZariski開である。

### 錐角の欠損が残る場合（Theorem 1.7）

単純正規交差因子 $D=\sum\_i(1-\beta\_i)D\_i$ に沿う錐角を $2\pi\beta\_i$ とする。体積を固定し、Sobolev定数、曲率の二乗積分、$\sum\_i L\cdot D\_i$ に一様上界を課す。$\beta\_i\leq\bar\beta<1$ なら、部分列の測度付きGromov–Hausdorff極限は、弱い錐特異性をもつcscK計量を備えた偏極klt対になる。

### 錐角が2πに近づく極限と正則性（Theorems 1.8、1.9）

同じ非崩壊条件で $\max\_i(1-\beta\_{j,i})\to0$ なら、極限は滑らかな軌道体cscK計量をもつ偏極軌道体曲面である。また弱い錐特異性をもつ計量は、空間が滑らかで境界の台が単純正規交差をなす点の近くでは通常の錐計量となる。

## 証明の見取り図

特殊試験配置に関するK半安定性から反標準モデルがkltとなる。Zariski分解 $-K\_X=P+N$ を使い、一般の $H\in|mP|$ で $D=N+H/m\sim\_{\mathbb Q}-K\_X$ を選ぶ（Theorem 1.10）。境界 $(1-t)D$ を動かし、Ricci平坦な錐計量から出発する。$t$ が正の下限をもつ範囲でTheorem 1.11が非崩壊条件を与える。

極限を共通のHilbertスキームで実現し、極限対の自己同型群の簡約性と対数Futaki不変量の消滅を用いる（Theorems 1.12、1.13）。これにより連続法の障害を特殊試験配置の問題に移す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.23416)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.23416v1) — §1, pp. 3–8
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.4, 1.7–1.13, Corollary 1.5
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.23416v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
