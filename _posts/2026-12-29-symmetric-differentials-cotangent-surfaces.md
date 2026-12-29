---
layout: paper
title: Symmetric Differentials and Cotangent Positivity on Algebraic Surfaces
title_ja: 代数曲面の対称微分と余接束の正値性
authors: Frank Gounelas, Christian Liedtke, Wan-Yuan Xu
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $X$ be a smooth projective surface of Kodaira dimension $\kappa(X)\leq0$, over an algebraically closed field of arbitrary characteristic. We prove that the graded algebra of symmetric differentials on $X$ is finitely generated and determine its transcendence degree. We also show that $\Omega_X^1$ is big precisely when the minimal model of $X$ is an exceptional Enriques surface of hyperbolic type in characteristic two. Finally we construct surfaces of Kodaira dimension one for which this algebra is not finitely generated, showing that our result is optimal.
topic: algebraic-geometry
tags:
- positivity
- positive-characteristic
- vector-bundles-sheaves
arxiv_id: 2612.42049v1
arxiv_url: https://arxiv.org/abs/2612.42049
arxiv_submitted: '2026-12-25'
arxiv_updated: '2026-12-25'
summary: 小平次元が非正の滑らかな射影曲面について、任意標数で対称微分の環の有限生成性を示す。余接束が巨大となる例は標数二の特殊な Enriques 曲面に限られる。
abstract_en: ''
summary_en: The authors classify the growth of symmetric differentials on surfaces of nonpositive Kodaira dimension. Exceptional Enriques surfaces in characteristic two account for the maximal growth rate. The paper also identifies the first Kodaira dimension where finite generation can fail.
abstract_ja: 対称微分の環の超越次数を曲面の双有理型ごとに計算する。小平次元零の曲面に限っても標数二では酒井次元が取り得る五つの値がすべて現れる。小平次元一に移ると複素数体上でも有限生成性が破れる。
abstract_source_url: https://arxiv.org/abs/2612.42049
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.42049v1](https://arxiv.org/abs/2612.42049)
- **著者:** Frank Gounelas, Christian Liedtke, Wan-Yuan Xu
- **初回投稿日:** 2026-12-25
- **最終更新日:** 2026-12-25
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

曲面上で対称微分を掛け合わせて得られる環を考える。余接束の対称冪をすべて調べると、標準束の冪だけでは区別できない曲面の違いが現れる。

小平次元が非正ならば、この環は有限生成である。ただし生成元の間にどれだけ代数的に独立なものがあるかは、曲面の型と基礎体の標数に依存する。

特に標数二では、小平次元零の曲面でも余接束が巨大になり得る。著者らはこの現象を極小モデルの分類と結び付ける。

## 背景と問題設定

代数閉体 $k$ 上の滑らかな射影曲面 $X$ に対して
$$
R(X)=\bigoplus\_{m\ge 0}H^0(X,\operatorname{Sym}^m\Omega\_X^1),\qquad
\sigma(X)=\operatorname{trdeg}\_k R(X)-2
$$
とおく。$R(X)$ は $\mathbb P(\Omega\_X^1)$ 上のトートロジカル直線束 $\mathcal O(1)$ の切断環である。従って酒井次元 $\sigma(X)$ が最大値 2 を取ることと余接束の巨大性は同値である。

## 主結果

### 余接束が巨大な場合（Theorem A）

$\kappa(X)\le 0$ とする。$\Omega\_X^1$ が巨大となる必要十分条件は、標数が二で、極小モデルが双曲型の例外的 Enriques 曲面となることである。

### 有限生成性（Theorem B）

$\kappa(X)\le 0$ ならば標数によらず $R(X)$ は有限生成である。

### 境界を越えた例（Theorem C）

複素数体上では $\kappa(X)=1,2$ の各々で有限生成でない滑らかな極小射影曲面がある。小平次元一の例は標数二を除く任意の非可算代数閉体上にも存在する。

### 対称微分の増大度（Theorem D）

線織曲面では底の種数が $0,1,2$ 以上の場合に順に $\sigma=-2,-1,0$ となる。アーベル曲面と双楕円曲面では $0$、準双楕円曲面では $1$ である。K3 曲面では標数二で Artin 不変量 1 の超特異な場合が $-1$、残りが $-2$ となる。

Enriques 曲面では標数二以外と標数二の通常型で $-2$ となる。標数二の非通常型では非例外的な場合が $-1$、例外的な放物型が $1$、双曲型が $2$ となる。

## 証明の見取り図

双有理不変性を使って極小モデルごとに考察する。著者らは Theorems B, D に必要な局所計算の一部を別稿に委ねている。小平次元一の反例では、対称微分の局所的な延長条件と非捩れ直線束を使って有限生成性を妨げる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.42049)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.42049v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems A–D, Table 1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.42049v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
