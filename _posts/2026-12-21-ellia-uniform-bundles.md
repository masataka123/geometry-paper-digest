---
layout: paper
title: Ellia's conjecture on uniform vector bundles on projective space
title_ja: 射影空間上の一様ベクトル束に関するEllia予想
authors: Rong Du, Yun Gao, Dazhi Zhang
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $E$ be a uniform vector bundle on complex projective space of dimension $n$. We prove that $E$ splits if every degree in its restriction to a line occurs with multiplicity strictly less than $n-1$. For the two consecutive degrees $0,1$, we use the two incidence bundles on the Grassmannian of lines. We classify the rank conditions modulo two by a change of polynomial basis. The rank bounds modulo four and a single Schur coefficient modulo sixteen then force both total Chern classes to be $1$ modulo four. A $2$-adic argument gives the vanishing of their positive Chern classes. For three or more consecutive degrees, the relative second fundamental form gives a dimension bound through a conormal incidence argument. After dualizing $E$ if necessary, we use a secant argument to obtain a linear subspace in each projective fibre. We then determine the splitting types of the resulting subbundle and its quotient on every line by means of the relative second fundamental form. Induction
  on the rank reduces the general case to that of two consecutive degrees.
topic: algebraic-geometry
tags:
- vector-bundles-sheaves
- chern-classes
arxiv_id: 2612.30087v1
arxiv_url: https://arxiv.org/abs/2612.30087
arxiv_submitted: '2026-12-18'
arxiv_updated: '2026-12-18'
summary: 複素射影空間の各直線に制限したとき、同じ次数の直和因子が何個までなら大域的分解が従うかを調べる。各次数の重複度が射影空間の次元より2以上小さければ、全階数を制限することなく分解を得る。
abstract_en: ''
summary_en: A uniform bundle has the same splitting type on every line, yet the summands may vary with the line through a point. The authors control this variation using two bundles on the Grassmannian. Bounds on individual multiplicities suffice even when the total rank is large.
abstract_ja: 一様ベクトル束の分解を総階数から独立に判定するEllia予想を証明する。連続する二つの次数の場合に、直線のGrassmann多様体上の二つの束のChern類を合同式と2進的な議論で消滅させることが鍵となる。
abstract_source_url: https://arxiv.org/abs/2612.30087
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.30087v1](https://arxiv.org/abs/2612.30087)
- **著者:** Rong Du, Yun Gao, Dazhi Zhang
- **初回投稿日:** 2026-12-18
- **最終更新日:** 2026-12-18
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

複素射影空間 $\mathbb P^n$ 上のベクトル束 $E$ は各直線上で直線束の直和になる。その次数と重複度が直線によらないとき、$E$ を一様という。

直線ごとに分解の型が同じでも、一点を通る直線を動かすと最大次数の成分がその点のファイバー内で動く可能性がある。この動きを止める条件が問題となる。

著者らは各次数の重複度に対する上界だけで大域的分解を示す。接束の捻りが境界の反例を与えるため、この上界は鋭い。

## 主結果

### 重複度による分解（Theorem 1.1）

$n\geq3$、$e\_1<\cdots<e\_k$ とする。すべての直線 $L\subset\mathbb P^n$ 上で $E|\_L\simeq\bigoplus\_i\mathcal O\_L(e\_i)^{\oplus m\_i}$ かつ $1\leq m\_i\leq n-2$ ならば

$$
E\simeq\bigoplus\_{i=1}^k\mathcal O\_{\mathbb P^n}(e\_i)^{\oplus m\_i}
$$

である。これに対し $T\_{\mathbb P^n}(-1)|\_L\simeq\mathcal O\_L^{\oplus(n-1)}\oplus\mathcal O\_L(1)$ だが、$H=c\_1(\mathcal O(1))$ とすると $c\_2(T\_{\mathbb P^n}(-1))=H^2$ であり、この型の大域的直和にはならない。

### 連続する二次数（Theorem 1.2）

$n\geq3$、$0\leq a,b\leq n-2$ とする。全直線上で分解型が $(0^a,1^b)$ なら $E\simeq\mathcal O^{\oplus a}\oplus\mathcal O(1)^{\oplus b}$ となる。一般の証明はこの場合に帰着する。

## 証明の見取り図

点と直線の接続多様体を介して、直線のGrassmann多様体上に階数 $a,b$ の束 $A,B$ を作る。最大次数の成分の変動を測るPlücker次数は $c\_1(B)$ で決まる。階数制限から得る高次の消滅を低次へ移すため、法2、4、16での計算から $c(A)\equiv c(B)\equiv1\pmod4$ を示す。全Chern類の対数を取り、2進的な可除性を繰り返し強める。

三つ以上の連続する次数がある場合には相対第二基本形式を使い、部分束と商束の分解型を決定して階数に関する帰納法を適用する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.30087)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.30087v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.30087v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
