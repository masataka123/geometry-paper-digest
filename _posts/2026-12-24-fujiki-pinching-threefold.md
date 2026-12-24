---
layout: paper
title: A Threefold in Fujiki class $\mathcal C$ That Admits no Algebraic Approximation
title_ja: 代数的近似をもたない藤木クラスの三次元空間
authors: Zhiyuan Jiang
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.CV
arxiv_abstract: We study a class of $3$-dimensional analytic varieties in Fujiki's class $\mathcal C$ that admit no algebraic approximation, which shows that the Fujiki class $\mathcal C$ version of Kodaira's problem does not extend to slc threefolds. The example comes from a pinching construction, and we prove that it admits no algebraic approximation by explicitly constructing its Kuranishi family. We also prove that the equivariant deformation problem of a compact K\"ahler manifold with a trivial canonical bundle equipped with an automorphism is unobstructed.
topic: algebraic-geometry
tags:
- complex-analytic-spaces
- singularities
arxiv_id: 2612.38331v1
arxiv_url: https://arxiv.org/abs/2612.38331
arxiv_submitted: '2026-12-23'
arxiv_updated: '2026-12-23'
summary: K3曲面の自己同型による貼り合わせから、標準束がネフでも代数的近似をもたない三次元空間を構成する。正規化が近似可能であっても、貼り合わせを保つ変形に制約が生じる。
abstract_en: ''
summary_en: The normalization of Jiang's threefold can be approximated by algebraic varieties. The obstruction appears when two copies of a surface must be identified in a manner compatible with the deformation. Computing the Kuranishi space isolates the role of the automorphism used in this identification.
abstract_ja: 正規交叉特異点をもつ藤木クラスの空間について、小平の問題の半対数標準版に反例を与える。倉西空間を自己同型との同時変形と貼り合わせに由来する一変数の因子に分け、同時変形の非障害性も示す。
abstract_source_url: https://arxiv.org/abs/2612.38331
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.38331v1](https://arxiv.org/abs/2612.38331)
- **著者:** Zhiyuan Jiang
- **初回投稿日:** 2026-12-23
- **最終更新日:** 2026-12-23
- **主分類・副分類:** math.AG（主分類）、math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

コンパクトケーラー多様体と双有理型同値な三次元空間が、射影的な空間で近似できるかを考える。特異点を正規交叉まで許すと、標準束がネフでも答えは否定的である。

構成に用いるのは曲面 $S$ と自己同型 $\sigma$ である。$S\times\mathbb P^1$ の二つのファイバーを $\sigma$ で同一視して $X(\sigma)$ を作る。

正規化だけを見れば代数的近似は存在する。問題は、二つのファイバーを同一視するためのデータが変形の際にどう振る舞うかにある。

## 背景と問題設定

終端特異点を仮定する Peternell の予想を半対数標準特異点まで広げられるかが一つの動機である。著者は貼り合わせで生じる空間の局所自明な変形と、特異点を変化させる方向を区別する。

## 主結果

### 三次元の反例（Theorem 1）

藤木クラス $\mathcal C$ に属し、正規交叉特異点とネフな標準束をもつコンパクト解析的三次元空間で、代数的近似をもたないものが存在する。

### 倉西空間の積表示（Theorem 2）

$S$ がコンパクトケーラー多様体で $\omega\_S\simeq\mathcal O\_S$、$H^0(S,T\_S)=0$ とする。自己同型 $\sigma$ に対し、円板を $\Delta$ と書けば

$$
\mathrm{Def}(X(\sigma))\simeq\mathrm{Def}(S,\sigma)\times\Delta
$$

となる。第一因子は自己同型とともに変形する方向、第二因子は貼り合わせに由来する方向である。

### 同時変形の非障害性（Theorem 3）

標準束が自明なコンパクトケーラー多様体 $X$ とその自己同型 $\sigma$ に対し、$\mathrm{Def}(X,\sigma)$ は滑らかである。ここでは正則ベクトル場の消滅を課さない。

## 証明の見取り図

周期写像を用いて $\mathrm{Def}(X)$ 内の自己同型の固定点集合を調べる。K3曲面で $H^{2,0}(S)$ への作用が無限位数なら $\mathrm{Def}(S,\sigma)$ は一点となる。積表示によって残る変形を明示でき、そこで代数的近似を排除する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.38331)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.38331v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1–3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.38331v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
