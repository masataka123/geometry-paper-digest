---
layout: paper
title: K-unstable varieties with large alpha-invariants
title_ja: 大きなアルファ不変量をもつK不安定Fano超曲面
authors: Jihao Liu, Xian Wu
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: 'We answer a question of Liu and Zhuang on the sharpness of Tian''s criterion for K-stability: for any integer $n\geq 2$, there exists a K-unstable $\mathbb{Q}$-Fano hypersurface $X$ of dimension $n$ in a weighted projective space such that $\alpha(X)\in \left( \frac{n-1}{n},\frac{n}{n+1}\right) $.'
topic: algebraic-geometry
tags:
- fano-varieties
- k-stability
- singularities
arxiv_id: 2612.13662v1
arxiv_url: https://arxiv.org/abs/2612.13662
arxiv_submitted: '2026-12-08'
arxiv_updated: '2026-12-08'
summary: 各次元でTianの判定境界の下にあるK不安定な有理Fano超曲面を構成する。アルファ不変量が従来の不安定例より大きくなっても、デルタ不変量は1を下回る。
abstract_en: ''
summary_en: Two thresholds detect different features of an anticanonical linear series. The examples exploit this difference at a distinguished point of a weighted hypersurface. Computing the alpha invariant and bounding the delta invariant there gives unstable examples in every dimension at least two.
abstract_ja: 反標準因子が定める局所の特異点と、同じ付値に沿った切断の平均的消滅を比較する。重み付き射影空間内の例を用いると、アルファ不変量だけからK半安定性を推論できない区間が各次元で具体化される。
abstract_source_url: https://arxiv.org/abs/2612.13662
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.13662v1](https://arxiv.org/abs/2612.13662)
- **著者:** Jihao Liu, Xian Wu
- **初回投稿日:** 2026-12-08
- **最終更新日:** 2026-12-08
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

$n$ 次元の $\mathbb Q$-Fano多様体について、Tianの判定法はアルファ不変量を使ってK安定性を保証する。その境界の少し下で、不安定な多様体がどこまで存在するかが問題となる。

著者らは重み付き射影空間内で超曲面を作る。一つの点を中心とする付値で、アルファ不変量を計算するとともに不安定性を検出する。

鍵は比例関係にない二つの量を同時に評価することである。アルファ不変量が大きくても、デルタ不変量が1未満ならK不安定である。

## 主結果

### 全次元での存在（Theorem 1.2）

任意の $n\ge2$ に対し、K不安定な $n$ 次元 $\mathbb Q$-Fano多様体 $X$ で
$$
\frac{n-1}{n}<\alpha(X)<\frac{n}{n+1}
$$
を満たすものが存在する。

### 四次元以上（Theorem 1.3）

$n\ge4$ の構成では $\alpha(X)=(2n-1)/(2n+1)$、$\delta(X)=((n+1)/n)\alpha(X)<1$ となる。

### 曲面（Theorem 1.4）

二次元では $\alpha(X)=5/8$ かつ $15/16\le\delta(X)\le105/106$ の例を得る。デルタ不変量の上界だけで不安定性が分かる。

### 三次元（Theorem 1.5）

三次元では $\alpha(X)=7/10$ と $\delta(X)=14/15$ が同じ例で成り立つ。

## 証明の見取り図

超曲面の方程式を $xf=G$ とし、$x$ 以外の座標が消える点で重み付き爆発を行う。例外因子 $E$ 上の対を調べると、局所の二つのしきい値を $A\_X(E)/T\_X(E)$ と $A\_X(E)/S\_X(E)$ から計算できる。前者については他の点も制御して大域的な値を得る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.13662)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.13662v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.2–1.5
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.13662v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
