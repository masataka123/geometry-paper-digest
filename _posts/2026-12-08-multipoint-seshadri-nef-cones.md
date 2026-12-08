---
layout: paper
title: Maximal multipoint Seshadri constants and non-polyhedral nef cones
title_ja: 多点Seshadri定数の最大性とブローアップのnef錐
authors: Antonio Laface, Luca Ugaglia
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: 'We give a self-contained account of the recent proof, due to OpenAI, that multipoint Seshadri constants of an ample line bundle at very general points are maximal once the number of points is large enough. Our aim is to make the ideas of the proof as transparent as possible. Along the way we obtain a uniform argument for all dimensions $n\ge2$, with an explicit bound on the number of points that improves the original one in higher dimension. We then apply this result to show that the blow-up of a smooth complex projective variety of dimension $n\ge2$ at sufficiently many very general points has a nef cone that is not polyhedral. In dimension three we obtain sharp thresholds: the nef cone of the blow-up of $\mathbb P^3$ at $r$ very general points is polyhedral if and only if $r\le8$, and that of $(\mathbb P^1)^3$ if and only if $r\le6$. We also deduce non-polyhedrality of cones of codimension-two cycles in higher dimension.'
topic: algebraic-geometry
tags:
- positivity
- birational-geometry
arxiv_id: 2612.07738v1
arxiv_url: https://arxiv.org/abs/2612.07738
arxiv_submitted: '2026-12-04'
arxiv_updated: '2026-12-04'
summary: 非常に一般の多点で豊富な直線束のSeshadri定数がいつ体積上界に達するかを調べる。著者らは次元によらず使える明示的な十分条件を与え、ブローアップのnef錐の非多面性に応用する。
abstract_en: 'We give a self-contained account of the recent proof, due to OpenAI, that multipoint Seshadri constants of an ample line bundle at very general points are maximal once the number of points is large enough. Our aim is to make the ideas of the proof as transparent as possible. Along the way we obtain a uniform argument for all dimensions $n\ge2$, with an explicit bound on the number of points that improves the original one in higher dimension. We then apply this result to show that the blow-up of a smooth complex projective variety of dimension $n\ge2$ at sufficiently many very general points has a nef cone that is not polyhedral. In dimension three we obtain sharp thresholds: the nef cone of the blow-up of $\mathbb P^3$ at $r$ very general points is polyhedral if and only if $r\le8$, and that of $(\mathbb P^1)^3$ if and only if $r\le6$. We also deduce non-polyhedrality of cones of codimension-two cycles in higher dimension.'
summary_en: ''
abstract_ja: 点での消滅次数をどれだけ大きく指定しても正値性が残るかを数値化する。多数点に対する上界の達成を補間で証明し、三次元の二つの例でnef錐が多面錐となる点数を決定する。
abstract_source_url: https://arxiv.org/abs/2612.07738
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.07738v1](https://arxiv.org/abs/2612.07738)
- **著者:** Antonio Laface, Luca Ugaglia
- **初回投稿日:** 2026-12-04
- **最終更新日:** 2026-12-04
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

滑らかな射影多様体 $Y$ の異なる $r$ 点をブローアップし、射影を $\pi$、例外因子を $E\_i$ とする。豊富な直線束 $L$ の多点Seshadri定数は、$\pi^\ast L-t\sum E\_i$ がnefとなる最大の $t$ である。

次元を $n$ とすると、この因子の最高自己交叉は $L^n-rt^n$ である。nefなら非負なので、$(L^n/r)^{1/n}$ が上界となる。点が多ければこの上界が達成されるというOpenAIの結果を、著者らは指数集合とジェット補間から導き直す。

この局所的な正値性の計算は、ブローアップ上の全nef類を有限個の半直線で生成できるかという大域的な問いにも答える。

## 主結果

### 最大性の閾値（Theorem 1）

$n\ge2$ とし、$qL$ が非常に豊富となる正整数 $q$ を選ぶ。$C=2q$ と置き、$q=L^n=1$ の場合だけ $C=3$ と置く。$r>C^nL^n$ なら、非常に一般の $r$ 点について
$$
\varepsilon(L;p\_1,\ldots,p\_r)=(L^n/r)^{1/n}.
$$
高次元で従来用いられた係数 $100q$ を小さくできる。

### nef錐の非多面性（Theorem 2）

滑らかな複素射影多様体では、十分多数の非常に一般の点をブローアップするとnef錐は多面錐にならない。次数 $\delta\ge2$ の射影埋め込みがあれば $r\ge2^n\delta+1$、射影空間では $r\ge3^n+1$ が十分である。

### 三次元の境界（Theorem 3）

$\mathbb P^3$ では $r\le8$、$(\mathbb P^1)^3$ では $r\le6$ が多面性の必要十分条件である。それぞれ最初に多面性を失う場合には、曲線錐に露出しない端射線が存在する。

### 余次元2への波及（Theorem 4）

$n\ge3$ とする。$\mathbb P^n$ の場合 $r\ge n+6$、$(\mathbb P^1)^n$ の場合 $r\ge7$ なら、ブローアップの次元 $n-2$ の擬有効サイクル錐も非多面的となる。

## 証明の見取り図

旗に沿う付値で切断の指数集合を取り出し、トーラス上の補間に移す。最大性の証明で整数座標を扱う段階を整理したことが明示的な閾値につながる。次に最大性を非多面性の判定と組み合わせる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.07738)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.07738v1) — Introduction, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1–4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.07738v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
