---
layout: paper
title: Extension of twisted pluricanonical sections on smooth Kähler families
title_ja: 滑らかな Kähler 族における捻った多重標準切断の延長
authors: Chenghao Qing, Xiangyu Zhou, Langfeng Zhu
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
- math.AG
- math.DG
arxiv_abstract: In this paper, we prove an extension theorem of pluricanonical sections twisted by holomorphic line bundles equipped with semi-positive singular Hermitian metrics on smooth K\"ahler families, which gives an affirmative answer to a conjecture of Demailly.
topic: several-complex-variables
tags:
- multiplier-ideals-extension
- l2-methods
- positivity
- monge-ampere-equations
arxiv_id: 2612.49095v1
arxiv_url: https://arxiv.org/abs/2612.49095
arxiv_submitted: '2026-12-30'
arxiv_updated: '2026-12-30'
summary: 半正の特異 Hermitian 計量を持つ直線束で捻った多重標準切断を、滑らかな Kähler 族の一つのファイバーから延長する。乗数イデアルを含む Demailly の予想に肯定的な解答を与える。
abstract_en: ''
summary_en: Qing, Zhou and Zhu study sections on a fibre of a smooth family with Kähler total space near that fibre. They allow one of the twisting metrics to impose a multiplier ideal condition on the section. Uniform control of auxiliary potentials on a fixed neighbourhood makes it possible to pass to a semipositive metric and apply an extension theorem.
abstract_ja: 捻りを与える直線束のうち一つについては、ファイバー上の乗数イデアルが非自明でも、そのイデアルに属する切断を延長できる。他の計量にはファイバー上での乗数イデアルの自明性を課す。底が Stein なら族全体に延長できる。
abstract_source_url: https://arxiv.org/abs/2612.49095
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.49095v1](https://arxiv.org/abs/2612.49095)
- **著者:** Chenghao Qing, Xiangyu Zhou, Langfeng Zhu
- **初回投稿日:** 2026-12-30
- **最終更新日:** 2026-12-30
- **主分類・副分類:** math.CV（主分類）、math.AG, math.DG
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

多重種数の変形不変性を示す一つの方法は、各ファイバー上の多重標準切断を近傍に延ばすことである。直線束で捻る場合には、その計量の特異性が切断の可積分性に影響する。

著者らは特異 Hermitian 計量を持つ複数の直線束で捻った場合を扱う。最初の一つの計量については、切断の側に乗数イデアル条件を課す。

この延長定理は Demailly の予想に答える。底の一点の近くで全空間が Kähler であれば局所延長が得られ、底が Stein の場合には大域延長まで得られる。

## 背景と問題設定

射影族に対する Siu の多重種数の不変性定理と Păun の簡略化に続き、滑らかな Kähler 族でも極小モデル理論と解析的手法を組み合わせた結果が得られてきた。本論文では、捻りの計量の特異性を残したまま切断を延長する。

## 主結果

### 捻った多重標準切断の延長（Theorem 1.1）

被約複素空間の間の固有滑らかな全射 $p:\mathcal X\to S$ をとる。$o\in S\_{\rm reg}$ のある近傍 $B\subset S\_{\rm reg}$ で $p^{-1}(B)$ は Kähler とする。$X\_o=p^{-1}(o)$ とし、正整数 $m$ に対し $L=\sum\_{j=0}^{m-1}L\_j$ とおく。

各 $L\_j$ の特異 Hermitian 計量 $h\_j$ は $i\Theta\_{L\_j,h\_j}\ge0$ をカレントの意味で満たし、$X\_o$ への制限が定義されるとする。$1\le j<m$ で $\mathcal I(h\_j|\_{X\_o})=\mathcal O\_{X\_o}$ なら、任意の

$$
s\in H^0(X\_o,\mathcal O\_{X\_o}(mK\_{X\_o}+L|\_{X\_o})\otimes\mathcal I(h\_0|\_{X\_o}))
$$

は、ある近傍 $U\ni o$ 上の $p^{-1}(U)$ における $mK\_{\mathcal X/S}+L$ の正則切断に延びる。$S$ が Stein なら $U=S$ とできる。

## 証明の見取り図

円板上で $\chi$ を中心ファイバー上の切断の二乗ノルムの対数を $m$ で割ったもの、$\theta$ を $K\_{\mathcal X}+\frac1m L$ の滑らかな背景曲率形式とする。式 (1.4) の目標は固定した近傍で

$$
\theta+dd^c U\ge0,\qquad U|\_{X\_0}\ge\chi-C
$$

を満たす重みを作ることである。強開性と Hölder 不等式で必要な可積分性を得る。

軌道体上の解析円板の変形と二乗可積分延長により、曲率に小さな負の誤差を許した重みを作る。ファイバーごとの Monge–Ampère 質量を比較して下界の定数を誤差に依存しないようにし、極限をとる。一般の底への移行には $L^{2/m}$ 延長定理を使う。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.49095)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.49095v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorem 1.1、式 (1.1)–(1.4)
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.49095v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
