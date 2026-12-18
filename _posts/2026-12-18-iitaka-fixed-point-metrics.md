---
layout: paper
title: Iitaka subadditivity for log-general-type fibers via fixed-point metrics
title_ja: 不動点計量を用いた対数的一般型ファイバーの飯高次元の劣加法性
authors: Jixiang Fu, Yunyang Xiao
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.CV
arxiv_abstract: Let $f:X\to Y$ be an algebraic fiber space between smooth connected projective varieties. Suppose $(X,\Delta)$ is an effective rational klt pair such that $K_F+\Delta_F$ is big on a general fiber $F$. We construct a linear subsystem of $N(K_{X/Y}+\Delta)$ for some $N>0$ so that the induced rational map is generically finite on a general fiber $F$. By constructing a birational classifying family for log pairs and descending the metric induced by the fixed-point metric, we obtain the desired linear subsystem from a big rational line bundle on a projective compactification of the classifying family. From this, we obtain an analytic proof of the Iitaka subadditivity for algebraic fiber spaces with log-general-type fibers.
topic: algebraic-geometry
tags:
- birational-geometry
- positivity
arxiv_id: 2612.25061v1
arxiv_url: https://arxiv.org/abs/2612.25061
arxiv_submitted: '2026-12-15'
arxiv_updated: '2026-12-15'
summary: 一般ファイバーが対数的一般型である射影射について、相対対数標準因子の大域切断がファイバーの次元を捉えることを示す。不動点計量を使い、族の変動も含めた飯高次元の下界を導く。
abstract_en: ''
summary_en: The issue is whether pluricanonical sections on the total space detect all directions of a general fiber. Fu and Xiao construct a subsystem with this property by studying metrics on a space of birational models. They then account for variation of the fibers and for the contribution of a divisor on the base.
abstract_ja: klt対の相対多重対数標準系から、一般ファイバー上で像の次元を落とさない部分線形系を取り出す。底からの因子を加えた場合には、その飯高次元と族の変動の大きい方がファイバー次元に上乗せされる。
abstract_source_url: https://arxiv.org/abs/2612.25061
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.25061v1](https://arxiv.org/abs/2612.25061)
- **著者:** Jixiang Fu, Yunyang Xiao
- **初回投稿日:** 2026-12-15
- **最終更新日:** 2026-12-15
- **主分類・副分類:** math.AG（主分類）; math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

一般ファイバーの対数標準因子が巨大ならば、その十分な倍数の切断はファイバーの次元を検出する。この性質を全空間上の切断で実現できるかは別の問題である。

著者らは、相対対数標準因子のある倍数に対して、一般ファイバー上で定まる有理写像が像の一般点上で有限となるような切断を構成する。

さらに、ファイバーの双有理型が底の上でどれだけ変わるかを測る変動量を取り込む。KollárやKovács–Patakfalviの仕事に連なる結果に、不動点計量を用いる解析的な証明を与える。

## 主結果

### 相対対数標準系（Theorem 1.1）

滑らかな連結複素射影多様体の間の連結ファイバーをもつ全射射影射 $f:X\to Y$ を考える。有効有理因子 $\Delta$ に対して $(X,\Delta)$ はkltとし、一般ファイバー $F$ 上で $(F,\Delta\_F)$ はklt、$K\_F+\Delta\_F$ は巨大とする。

$n=\dim F$、$D=K\_{X/Y}+\Delta$ とおく。ある正整数 $N$ に対し $ND$ はCartierで、零でない有限次元部分空間

$$
V\_N\subset H^0(X,\mathcal O\_X(ND))
$$

が存在し、対応する有理写像による一般ファイバーの像の次元は $n$ である。

### 底からの寄与（Theorem 1.2）

$Y$ 上の有理Cartier因子 $L$ が $\kappa(Y,L)\geq0$ を満たすならば、

$$
\kappa(X,D+f^\ast L)\geq n+\max\lbrace \operatorname{Var}(f),\kappa(Y,L)\rbrace
$$

となる。底の因子の寄与と族の変動は、それぞれ独立に下界を与える。

### 対数標準因子（Corollary 1.3）

$L=K\_Y$ として $\kappa(Y)\geq0$ のとき $\kappa(X,K\_X+\Delta)\geq n+\max\lbrace \operatorname{Var}(f),\kappa(Y)\rbrace $ を得る。$\kappa(Y)=-\infty$ の場合は右辺を $-\infty$ とする約束である。

## 証明の見取り図

多重対数標準像のRosenlicht商に不動点計量から得たFubini–Study計量を降ろす。曲率の零方向に沿う射影的なBergman測度の不変性から、ある点での狭義正値性を導く。滑らかな射影コンパクト化の境界で補正して巨大な有理直線束を得た後、切断を引き戻す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.25061)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.25061v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2、Corollary 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.25061v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
