---
layout: paper
title: Optimal $L^2$ extension of cohomology classes and positivity of higher direct images
title_ja: コホモロジー類の最適延長と高次順像の正値性
authors: Chenghao Qing, Xiangyu Zhou, Langfeng Zhu
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: In this paper, we obtain an optimal $L^2$ extension theorem for cohomology classes on holomorphically convex K\"ahler manifolds. As an application, we show that each higher direct image of the twisted relative canonical line bundle with a multiplier ideal sheaf for K\"ahler fibrations admits a canonical singular Hermitian metric, which is singular Griffiths semi-positive and satisfies the geometric property of the optimal $L^2$ extension. Moreover, this metric is also singular Nakano semi-positive in the sense of optimal $L^2$ estimates. These give an affirmative answer to a question posed by Takayama and extend the results of Hacon-Popa-Schnell and Inayama-Matsumura-Watanabe.
topic: several-complex-variables
tags:
- l2-methods
- multiplier-ideals-extension
- positivity
- vector-bundles-sheaves
arxiv_id: 2612.01993v1
arxiv_url: https://arxiv.org/abs/2612.01993
arxiv_submitted: '2026-12-01'
arxiv_updated: '2026-12-01'
summary: 乗数イデアルの商に値をとる類を、ノルムを制御しながら全空間に延長する。得られた評価により、特異計量をもつ直線束の高次順像に中野半正値な計量を構成する。
abstract_en: ''
summary_en: Extending a class requires choosing a representative whose norm remains controlled on the ambient space. The authors obtain such representatives for multiplier-ideal quotients on holomorphically convex Kähler manifolds. They use the estimate to endow higher direct images with a metric that retains positivity across singularities.
abstract_ja: 部分空間上の正則切断の延長では、延長後の積分を元のデータから評価できる。本論文は高次コホモロジー類の代表元について対応する最適評価を与え、固有写像のファイバーから底空間上の計量を作る。
abstract_source_url: https://arxiv.org/abs/2612.01993
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.01993v1](https://arxiv.org/abs/2612.01993)
- **著者:** Chenghao Qing, Xiangyu Zhou, Langfeng Zhu
- **初回投稿日:** 2026-12-01
- **最終更新日:** 2026-12-01
- **主分類・副分類:** math.CV（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

延長写像の全射性だけでは、持ち上げた類を表す微分形式の大きさは分からない。著者らは正則凸ケーラー多様体で、特異重みの作る二つの乗数イデアルの差に測度を対応させ、延長形式の重み付き積分を評価する。

この評価をファイバー方向のコホモロジーに適用すると、高次順像がベクトル束でない点や元の計量の特異点を許しても、正値性を定式化できる。

## 背景と問題設定

滑らかな半正値計量をもつ直線束と滑らかな族では、高次順像のホッジ計量が出発点になる。本論文で扱うのは、ファイバーの退化と乗数イデアルが現れる場合である。

## 主結果

### 延長形式の評価（Theorem 1.2）

許容重み $R$、特異計量 $h$ と重み $\psi$ に対し、$i\Theta\_{L,h}+i\partial\bar\partial\psi\ge0$ および $(1+\alpha)^{-1}i\Theta\_{L,h}+i\partial\bar\partial\psi\ge0$ をカレントの意味で仮定する。定理の局所上界を満たす $\psi$ と有限な剰余量 $R\_\psi^q(f)$ をもつ商層の類 $f$ には、それを誘導する $\bar\partial$ 閉な $(n,q)$ 形式 $F$ が存在し、
$$
\int\_X\frac{|F|\_{h,\omega}^2}{e^\psi R(\psi)}\thinspace dV\_\omega\le\left(\frac{1}{\alpha R(\alpha\_0)}+C\_R\right)R\_\psi^q(f)
$$
が成り立つ。右辺は延長前の類から決まる。

### 高次順像の計量（Theorem 1.6）

連結ファイバーをもつ固有全射 $f:X^n\to Y^m$ で $X$ がケーラー、$Y$ が連結複素多様体、$(L,h)$ が擬有効のとき、
$$
E^q=R^q f\_\ast(K\_{X/Y}\otimes L\otimes\mathcal I(h)),\qquad 0\le q\le n-m
$$
には標準的な特異エルミート計量が入る。この計量は特異 Griffiths 半正値で、最小延長性をもち、さらに特異中野半正値である。

## 証明の見取り図

剰余量で制御された延長を先に構成する。負の多重劣調和な重みに特化した Corollary 1.5 をファイバーからの延長に用い、最小延長性と Griffiths 半正値性を得る。中野半正値性には高次順像に対する最適な二乗可積分評価が関わる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.01993)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.01993v1) — 序論、主定理とその証明方針。
- **Introduction中で言及された主要結果:** 延長形式の評価（Theorem 1.2）、高次順像の計量（Theorem 1.6）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.01993v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
