---
layout: paper
title: Griffiths Positivity and Optimal $L^2$ Extensions for $L^2$-Optimal Singular Hermitian Metrics
title_ja: 最適なL²評価を満たす特異Hermitian計量のGriffiths正値性と最適延長
authors: Zhuo Liu, Wang Xu, Xujun Zhang
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: A singular Hermitian metric on a holomorphic vector bundle is called $L^2$-optimal if $\bar{\pd}$-equations for bundle-valued $(n,1)$-forms are solvable with optimal $L^2$-estimates. We prove that $L^2$-optimal singular Hermitian metrics are Griffiths semi-positive under some mild regularity assumptions. We also establish an optimal $L^2$ extension theorem for holomorphic vector bundles equipped with $L^2$-optimal singular Hermitian metrics.
topic: several-complex-variables
tags:
- l2-methods
- positivity
- vector-bundles-sheaves
- multiplier-ideals-extension
arxiv_id: 2612.43309v1
arxiv_url: https://arxiv.org/abs/2612.43309
arxiv_submitted: '2026-12-27'
arxiv_updated: '2026-12-27'
summary: 特異Hermitian計量について、最適なL²評価からGriffiths半正値性が従うか。双対計量の正則性と一点での可積分性の下でこの問いを解き、さらにStein多様体上で最適定数をもつ延長定理を示す。
abstract_en: ''
summary_en: The paper separates a metric positivity condition from the estimate used to solve the d-bar equation. A local extension argument recovers Griffiths semipositivity under regularity and integrability assumptions. The authors then treat extension from a smooth complete intersection on a Stein manifold.
abstract_ja: ベクトル束値の方程式の可解性から、双対束の正則切断の対数ノルムが多重劣調和となることを導く。同じ枠組みで、正則関数の共通零点集合上の切断を余次元に応じた定数で延長できる。
abstract_source_url: https://arxiv.org/abs/2612.43309
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.43309v1](https://arxiv.org/abs/2612.43309)
- **著者:** Zhuo Liu, Wang Xu, Xujun Zhang
- **初回投稿日:** 2026-12-27
- **最終更新日:** 2026-12-27
- **主分類・副分類:** math.CV（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかなHermitian計量では、最適な $L^2$ 評価による $\bar\partial$ 方程式の可解性は中野半正値性を特徴づける。特異計量の場合にはGriffiths半正値性を定義に含める流儀がある。

著者らはその条件をどこまで可解性から導けるかを調べる。まず局所的な最適延長を証明し、双対束の切断の対数ノルムが多重劣調和になることを示す。

今度はこの正値性を利用して、Stein多様体上の部分多様体からの延長を扱う。延長するのは標準束とベクトル束のテンソル積の切断である。

## 背景と問題設定

$n$ 次元複素多様体 $X$ 上の正則ベクトル束 $E$ と特異Hermitian計量 $h$ を考える。$E$ が自明な任意のStein領域 $\Omega$、Kähler計量 $\omega$、滑らかな狭義多重劣調和関数 $\psi$ に対し、$\bar\partial$ 閉な滑らかな $E$ 値 $(n,1)$ 形式 $v$ に対する解 $\bar\partial u=v$ が
$$
\int\_\Omega |u|\_{\omega,h}^2 e^{-\psi}dV\_\omega
\le\int\_\Omega\langle[\sqrt{-1}\partial\bar\partial\psi\otimes\mathrm{Id}\_E,\Lambda\_\omega]^{-1}v,v\rangle\_{\omega,h} e^{-\psi}dV\_\omega
$$
を満たすようにとれることを、右辺が有限の場合に要求する。これが $L^2$ 最適性である。

## 主結果

### Griffiths半正値性（Theorem 1.3）

$X$ が連結で $h$ が $L^2$ 最適とする。双対計量 $h^\ast$ が強上半連続で、ある一点 $x\in X$ で乗数部分加群層が $\mathcal E(h)\_x=\mathcal O(E)\_x$ を満たせば、$h$ はGriffiths半正値である。強上半連続性を局所有界性に替えると、ほとんど至る所で $h$ と一致する半正値な代表の存在が得られる（Remark 1.4）。

### 最適延長（Theorem 1.5）

さらに $X$ をKähler計量 $\omega$ をもつStein多様体とし、$\psi$ を多重劣調和とする。正則関数の組 $s=(s\_1,\ldots,s\_m)$ が $1\le m\le n$、$|s|<1$ を満たし、空でない零点集合 $S$ 上で $ds\_1\wedge\cdots\wedge ds\_m\ne0$ とする。各連結成分上で $\det h$ は恒等的に無限大でないと仮定する。

$f\in H^0(S,(K\_X\otimes E)|\_S)$ に対し、右辺が有限ならば $F|\_S=f$ となる正則切断 $F$ が $X$ 上に存在し、
$$
\int\_X |F|\_{\omega,h}^2e^{-\psi}dV\_\omega
\le\frac{(2\pi)^m}{m!}\int\_S
\frac{|f|\_{\omega,h}^2e^{-\psi}}{|ds\_1\wedge\cdots\wedge ds\_m|\_\omega^2}dV\_S.
$$

## 証明の見取り図

Berndtsson–Lempertの方法を修正して局所延長を得た後、Deng–Ning–Wang–Zhouの特徴づけを使う。一般の延長では $\varphi=-\log\det h$ として $h=(h/\det h)e^{-\varphi}$ と分ける。多重劣調和な $\varphi$ を含む積分の極限をZhou–ZhuによるSiuの補題の一般化で評価する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.43309)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.43309v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.3, 1.5, Remark 1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.43309v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
