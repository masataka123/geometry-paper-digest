---
layout: paper
title: Arakelov inequalities over higher-dimensional bases and the Kodaira-Spencer map
title_ja: 高次元の底上のArakelov不等式と小平–Spencer写像
authors: Claudio Pfammatter
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We establish an Arakelov inequality for semistable families of varieties over higher-dimensional bases whose logarithmic canonical divisor is nef and big. Our inequality incorporates the generic rank of the logarithmic Kodaira-Spencer map through a study of Hilbert functions arising from the Viehweg-Zuo construction. We further establish a strict version of this inequality for non-birationally isotrivial families by developing an argument based on semistability and algebraic group actions. For arbitrary prescribed fiber and base dimensions, we construct families of variation one showing that the coefficient for a logarithmic Kodaira-Spencer map of generic rank one is optimal and that its strict counterpart is asymptotically optimal. As applications, we obtain an explicit upper bound on the volume of the relative canonical divisor and derive inequalities for the degree, mixed intersection numbers, and volume of the CM line bundle.
topic: algebraic-geometry
tags:
- hodge-theory
- vector-bundles-sheaves
- positivity
- stability
arxiv_id: 2612.23865v1
arxiv_url: https://arxiv.org/abs/2612.23865
arxiv_submitted: '2026-12-15'
arxiv_updated: '2026-12-15'
summary: 半安定な族の相対多重標準束の直像に対する傾きの上界を、小平–Spencer写像の一般階数で精密化する。双有理写像を与える部分層には非等自明性の仮定のもとで狭義不等式が成り立つ。
abstract_en: ''
summary_en: The logarithmic Kodaira–Spencer map detects the base directions in which a family changes. Pfammatter uses its rank to bound the slope of subsheaves of pluricanonical direct images. For subsystems giving a birational map, equality would force birational isotriviality. Examples with one varying direction test the sharpness of the estimate.
abstract_ja: 底の対数標準因子がネフかつ巨大なとき、変形に寄与する方向の数に応じてArakelov不等式の係数が小さくなる。階数1では任意の底次元とファイバー次元で等号例があり、狭義不等式の係数にも漸近的に到達できる。
abstract_source_url: https://arxiv.org/abs/2612.23865
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.23865v1](https://arxiv.org/abs/2612.23865)
- **著者:** Claudio Pfammatter
- **初回投稿日:** 2026-12-15
- **最終更新日:** 2026-12-15
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

曲線上の古典的なArakelov不等式は、相対標準束の直像の次数を底の対数標準因子の次数で抑える。高次元の底では族がすべての方向で変形するとは限らない。

著者は対数的小平–Spencer写像の一般階数を使って、変形が起こる方向だけを係数に反映する。写像が一般点で単射でないとき、底次元のみを使う評価より強くなる。

さらに、ある部分線形系がファイバーを双有理に復元する場合、等号の成立から一般ファイバー同士が双有理になることを導く。

## 主結果

### 階数を含む上界（Theorem 1.1）

$m$ 次元の底上の半安定族 $f:X\to Y$ のファイバー次元を $n$ とする。$S$ を判別因子、$H=K\_Y+S$ をネフかつ巨大とし、$r=\operatorname{rank}(\mathrm{KS}\_f)$ とおく。正整数 $\nu$ と零でない捩れのない連接部分層 $W\subset(f\_\ast \omega\_{X/Y}^{\otimes\nu})^{\vee\vee}$ に対し、

$$
\mu\_H(W)\leq\frac{n\nu r}{m(r+1)}H^m
$$

が成り立つ。一般ファイバーを $F$ とすれば、Corollary 1.2は

$$
\operatorname{vol}(\omega\_{X/Y})\leq
\left(\frac{n(n+1)r}{m(r+1)}\right)^m\operatorname{vol}(\omega\_F)H^m
$$

を与える。CM直線束の交点数や体積にも応用される。

### 等号の排除（Theorem 1.5）

族が双有理的に等自明でないとする。$W$ が局所自由で直像が反射包と一致する余次元2以上の集合の補集合上で、評価写像が像への双有理写像を誘導すれば、上の傾きの不等号は狭義になる。

### 定数の最適性（Theorem 1.6）

任意の $n,m>0$ に対し $H$ が豊富で $r=\operatorname{var}(f)=1$ となる族が存在する。各 $\nu$ で $\mu\_H(W)=n\nu H^m/(2m)$ を実現する部分層があり、狭義不等式の仮定を満たす別の列でも $\mu\_H(W)/\nu\to nH^m/(2m)$ となる。

## 証明の見取り図

Viehweg–Zuoの構成に現れるHilbert関数を調べて階数への依存を取り出す。等号が成り立つときは高次の乗法写像の核をGrassmann多様体の点とみなす。傾き零の半安定反射層の大域切断を一般点で評価し、基底変換による軌道が一定であることを示す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.23865)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.23865v1) — §1, pp. 1–6
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.5, 1.6、Corollaries 1.2–1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.23865v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
