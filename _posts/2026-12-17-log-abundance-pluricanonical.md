---
layout: paper
title: Log abundance via pluricanonical nonvanishing
title_ja: 多重標準切断の非消滅から対数的豊富性へ
authors: Zhengyu Hu, Yunkai Ji, Kefeng Liu
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We give a short proof of the good minimal model theorem over $\mathbb{C}$, combining OpenAI's nonvanishing argument with the Cao-P\u{a}un extension theorem for dlt pairs. A log canonical pair $(X,B)$ with an $\mathbb{R}$-boundary, projective over a quasi-projective variety $Z$, has a good minimal model over $Z$ if $K_X+B$ is pseudo-effective over $Z$. For smooth projective varieties $X$ with $K_X$ pseudo-effective, we deduce pluricanonical nonvanishing from the existence of good minimal models in lower dimensions. If $\kappa(X)=-\infty$, ordinary jets on a projective bundle over $X\times X$ give divisors on $X$ whose multiplicities exceed a volume bound.
topic: algebraic-geometry
tags:
- minimal-model-program
- birational-geometry
- positivity
- singularities
arxiv_id: 2612.25116v1
arxiv_url: https://arxiv.org/abs/2612.25116
arxiv_submitted: '2026-12-15'
arxiv_updated: '2026-12-15'
summary: 擬有効な対数標準因子をもつ対に対し、良い極小モデルの存在をどう導くか。著者らは滑らかな射影多様体上の多重標準切断の存在を通常のジェットで示し、境界からの延長を用いて相対的な主張につなげる。
abstract_en: ''
summary_en: For a log canonical pair projective over a quasi-projective base, the authors obtain a good minimal model under relative pseudo-effectivity. The induction turns the absence of pluricanonical sections on a smooth variety into incompatible bounds on multiplicities. Ordinary jet determinants and extension from the boundary play distinct roles in this argument.
abstract_ja: 複素数体上の実境界をもつ対数的標準対について、相対的に対数標準因子が擬有効なら良い極小モデルが存在し、ネフなら半豊富であると示す。低次元の結果から非消滅を導く際に、直積上の射影束でのジェット分離をもとの多様体での重複度評価へ変換する。
abstract_source_url: https://arxiv.org/abs/2612.25116
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.25116v1](https://arxiv.org/abs/2612.25116)
- **著者:** Zhengyu Hu, Yunkai Ji, Kefeng Liu
- **初回投稿日:** 2026-12-15
- **最終更新日:** 2026-12-15
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

標準因子が擬有効であるという数値条件から、正の整数倍に実際の切断が存在することを導くのが非消滅の問題である。

本論文では滑らかな射影多様体に対する非消滅を次元に関する帰納法の中心に置く。多重標準切断がすべて消えると仮定すると、ある線形系の元の重複度には体積から来る上限が生じる。

これと矛盾する因子を、二点での標準束のファイバーを比較する射影束上で構成する。さらに境界上の切断を延長する定理を組み合わせ、一般の対に対する良い極小モデルの存在に進む。

## 背景と問題設定

著者らはOpenAIによる良い極小モデル定理の証明を組み替える。ジェット分離では被覆の有限性に代えて二つの分岐因子を比較し、非消滅の段階ではFrobeniusを直接使わず通常のジェットを用いる。

## 主結果

### 良い極小モデルと半豊富性（Theorem 1.1）

複素数体上で、実境界 $B$ をもつ対数的標準対 $(X,B)$ と準射影多様体への射影射 $X\to Z$ を考える。$K\_X+B$ が $Z$ 上擬有効なら $(X,B)$ は $Z$ 上良い極小モデルをもつ。さらに $K\_X+B$ が $Z$ 上ネフなら、$Z$ 上半豊富である。

### 滑らかな場合の非消滅（Theorem 1.2）

滑らかな射影多様体 $X$ で $K\_X$ が擬有効なら、ある整数 $m>0$ に対して

$$
H^0(X,\mathcal O\_X(mK\_X))\neq 0
$$

が成り立つ。帰納法では、この主張を一つ低い次元までの良い極小モデル定理から導く。

## 証明の見取り図

$\dim X=n$ として $\kappa(X)=-\infty$ を仮定する。$X\times X$ 上で二つの標準束のファイバー間の同型をパラメータとする空間をコンパクト化し、対角線上の恒等写像が定める切断を使う。

ジェット束の階数を $R$、ジェット行列式の切断に沿う消滅次数を $a$ とする。一般の点 $x\in X$ に対し、行列式の係数から作る因子 $A\_x$ とスライスのジェットの外積から作る因子 $T\_x$ を組み合わせると、

$$
\operatorname{mult}\_x(nA\_x+2T\_x)\geq 2na+2(\ell R/2-na)=\ell R
$$

となる。未知の消滅次数が消えるため、体積による上界と矛盾する重複度を得られる。最後にCao–Păunのdlt対に対する延長定理を使い、小平次元0の場合に被約境界の成分が極小モデル上に残る可能性を排除する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.25116)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.25116v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.25116v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
