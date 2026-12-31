---
layout: paper
title: Alternative proof of Chen--Cheng's existence of cscK metrics
title_ja: 相対エントロピーによる定スカラー曲率 Kähler 計量の存在証明
authors: Yaxiong Liu
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.AP
- math.CV
arxiv_abstract: Motivated by \cite[Section~4.2]{LiuY26}, we provide an alternative proof of Chen--Cheng's existence for cscK metrics via Schauder's fixed point theorem. We develop a unified approach to the $C^0$ and $C^2$ estimates based on relative entropy. In particular, we establish a $C^0$-estimate with linear dependence on the entropy and the $C^2$-estimate without relying on $W^{2,p}$-estimates.
topic: differential-geometry
tags:
- csck-extremal-kahler-metrics
- monge-ampere-equations
arxiv_id: 2612.48167v1
arxiv_url: https://arxiv.org/abs/2612.48167
arxiv_submitted: '2026-12-30'
arxiv_updated: '2026-12-30'
summary: Mabuchi 汎関数の強圧性から定スカラー曲率 Kähler 計量を得る Chen–Cheng の定理に別証明を与える。ポテンシャルと計量の評価に共通の相対エントロピーの議論を用い、Schauder の不動点定理に結びつける。
abstract_en: ''
summary_en: Liu studies how bounds on the entropy of a Kähler potential control its metric. The argument uses probability measures weighted by different powers of a positive function to estimate its maximum. A fixed point construction then recovers the Chen–Cheng existence result under coercivity modulo automorphisms.
abstract_ja: 体積比の対数の Laplacian を計量のトレースで抑えると、ポテンシャルと対数体積比の上限ノルムはエントロピーに対して高々線形に増大する。さらにエントロピーが有界なら計量の一様同値性と Hölder 評価を得る。これを用いて定スカラー曲率計量の存在定理を再証明する。
abstract_source_url: https://arxiv.org/abs/2612.48167
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.48167v1](https://arxiv.org/abs/2612.48167)
- **著者:** Yaxiong Liu
- **初回投稿日:** 2026-12-30
- **最終更新日:** 2026-12-30
- **主分類・副分類:** math.DG（主分類）、math.AP, math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

コンパクト Kähler 多様体上で、与えられた Kähler 類にスカラー曲率が一定の計量（cscK 計量）が存在する条件を考える。自己同型群を法とした Mabuchi 汎関数の強圧性がその十分条件となることは Chen–Cheng による。

Liu が注目するのは、存在証明に必要なポテンシャルの振幅と計量の大きさを、どこまで同じ方法で制御できるかという点である。正関数の冪で体積形式を重み付けし、相対エントロピーの増大を調べる。

この方法で零階評価のエントロピー依存性を明示し、二階評価に直接進む。最後に Schauder の不動点定理を適用する。

## 背景と問題設定

複素次元 $n\ge 2$ の連結コンパクト Kähler 多様体 $(X,\omega)$ 上で、$dd^c=\frac{i}{2\pi}\partial\bar\partial$ とする。$\sup\_X u=0$ と正規化した滑らかなポテンシャルに対し、$\omega\_u=\omega+dd^cu>0$ とおく。平均スカラー曲率を $\bar s$ と書けば、問題は次の連立方程式に帰着する。

$$
\omega\_u^n=e^F\omega^n,\qquad \Delta\_u F=\operatorname{tr}\_u\operatorname{Ric}(\omega)-\bar s.
$$

ここで $\Delta\_u$ と $\operatorname{tr}\_u$ は $\omega\_u$ に関する作用素である。

## 主結果

### 存在定理の別証明（Theorem 1.1）

$G=\operatorname{Aut}\_0(X)$ とし、ある $\lambda\_c,C\_c>0$ に対し Mabuchi 汎関数が

$$
M(u)\ge \lambda\_c\inf\_{\sigma\in G}d\_1(0,\sigma\cdot u)-C\_c
$$

を満たすとする。このとき $[\omega]$ は cscK 計量を含む。右辺ではポテンシャルの $d\_1$ 距離を自己同型による移動の範囲で最小化する。

### 定量的な事前評価（Theorem 1.2）

$F\_u=\log(\omega\_u^n/\omega^n)$、$V\_\omega=\int\_X\omega^n$、$H(u)=V\_\omega^{-1}\int\_X F\_u\omega\_u^n$ とおく。ある $K>0$ について $|\Delta\_u F\_u|\le K(1+\operatorname{tr}\_u\omega)$ ならば、$\omega$ の $\alpha$ 不変量を用いて

$$
\Vert u\Vert \_{L^\infty}+\Vert F\_u\Vert \_{L^\infty}\le C(K,\alpha\_\omega)(1+H(u))
$$

を得る。さらに $H(u)\le H\_0$ なら、任意の $0<\gamma<1$ に対して $C=C(X,\omega,K,H\_0,\gamma)>0$ が存在し、

$$
C^{-1}\omega\le\omega\_u\le C\omega,\qquad
\Vert F\_u\Vert \_{C^\gamma}+\Vert u\Vert \_{C^{2,\gamma}}\le C
$$

が成り立つ。ノルムは背景計量に関するものである。

## 証明の見取り図

滑らかな正関数 $Q$ に対して $\nu\_{Q,q}=Q^q\omega\_u^n/\int\_X Q^q\omega\_u^n$ とおく。式 (3) は

$$
\log\frac{\Vert Q\Vert \_{L^\infty}}{\Vert Q\Vert \_{L^1(\omega\_u^n)}}
=\int\_1^\infty\frac{\operatorname{Ent}\_{\omega\_u^n}(\nu\_{Q,q})}{q^2}\thinspace dq
$$

と表す。従って右辺を抑えれば積分評価から最大値の評価に移れる。第2節で零階、第3節で二階の評価にこの原理を用いる。Chen–Cheng の議論で中間段階となる $W^{2,p}$ 評価を経ずに二階評価を導き、第4節で連続法に代えて不動点定理を用いる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.48167)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.48167v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2、式 (1)–(3)
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.48167v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
