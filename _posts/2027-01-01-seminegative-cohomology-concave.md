---
layout: paper
title: Cohomology Dimension Growth for Seminegative Line Bundles on $q$-Concave Manifolds
title_ja: q 凹多様体上の半負直線束のコホモロジー次元の増大
authors: Huan Wang
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: Let $X$ be a $q$-concave manifold of dimension $n$, and let $(L,h^L)$ and $(E,h^E)$ be holomorphic Hermitian line bundles on $X$. Assume that $L$ is seminegative on a superlevel set of the exhaustion function that contains the exceptional set. We prove that $\dim H^j(X,L^k\otimes E)\leq C\,k^j$ for $0\leq j\leq n-q-1$ and all $k\geq 1$, and the order $k^j$ cannot be improved in general. It is the $q$-concave counterpart of the corresponding estimate $O(k^{n-j})$ with $j\geq q$ for the cohomology dimension for semipositive line bundles on $q$-convex manifolds. These results can be viewed as an asymptotic version of the Andreotti-Grauert finiteness theorem and a refinement of weak holomorphic Morse inequalities.
topic: several-complex-variables
tags:
- positivity
- l2-methods
- multiplier-ideals-extension
arxiv_id: 2612.50229v1
arxiv_url: https://arxiv.org/abs/2612.50229
arxiv_submitted: '2026-12-31'
arxiv_updated: '2026-12-31'
summary: q 凹多様体上で例外集合を含む上位集合において直線束が半負なら、その高い冪のコホモロジー次元を次数に応じた最適な冪で抑えられる。代数的特異点のある計量でも乗数イデアルを用いた評価が成り立つ。
abstract_en: ''
summary_en: Wang gives a degree-dependent bound for the cohomology of powers of a line bundle on a concave manifold. The curvature sign is imposed on a superlevel set containing the exceptional set. For a metric with algebraic singularities, the estimate uses the multiplier ideal of the metric on each tensor power.
abstract_ja: 複素次元を n、コホモロジー次数を j とすると、0から n−q−1 までの範囲ではテンソル冪の指数 k に対する増大は高々 k の j 乗となる。特に大域切断の次元は一様有界である。凹端での基本評価と Bergman 密度の局所評価を組み合わせて証明する。
abstract_source_url: https://arxiv.org/abs/2612.50229
license_name: Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
license_url: http://creativecommons.org/licenses/by-nc-nd/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.50229v1](https://arxiv.org/abs/2612.50229)
- **著者:** Huan Wang
- **初回投稿日:** 2026-12-31
- **最終更新日:** 2026-12-31
- **主分類・副分類:** math.CV（主分類）、副分類なし
- **ライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)

## 要約

Andreotti–Grauert の有限次元性定理を漸近的に考える。直線束 $L$ の冪を大きくすると、有限次元であることが分かっているコホモロジー群はどれほど大きくなるか。

半負の条件のもとで、Wang は次数 $j$ ごとに増大の上限を $O(k^j)$ と決定する。とくに次数零ではテンソル冪を増やしても次元は一様に抑えられる。

曲率を制御する場所は例外集合を含む上位集合でよい。計量の特異集合もその中に収まる場合には、代数的特異点を許す形に拡張できる。

## 背景と問題設定

複素次元 $n$ の $q$ 凸多様体では適切な半正値性のもと、高次数 $j\ge q$ で $O(k^{n-j})$ の評価が知られていた。$q$ 凹の場合には低次数の評価が問題となる。既知の弱い正則 Morse 不等式からは半負の場合に $o(k^n)$ が得られていた。

## 主結果

### 滑らかな計量の場合（Theorem A）

$1\le q\le n-1$ とし、$q$ 凹多様体 $X$ の消耗関数を $\varrho:X\to(a,b]$、例外集合を $K$ とする。$L,E$ は正則 Hermitian 直線束とする。ある $c\in(a,b)$ に対し $X\_c=\lbrace x\in X:\varrho(x)>c\rbrace $ が $K$ を含み、$X\_c$ で $iR^L\le0$ ならば

$$
\dim H^j(X,L^k\otimes E)\le Ck^j\qquad(0\le j\le n-q-1,\ k\ge1).
$$

定数 $C$ は $k$ に依存しない。Example 4.4 によれば一般にこの次数は改善できない。

### 代数的特異点を許す場合（Theorem B）

$L$ の計量 $h^L$ が代数的特異点を持ち、その非滑らかな点の集合を $S(h^L)$ とする。$K\cup S(h^L)\subset X\_{c\_0}$ かつ $X\_{c\_0}\setminus S(h^L)$ 上 $iR^L\le0$ なら、同じ次数と冪の範囲で

$$
\dim H^j(X,L^k\otimes E\otimes\mathcal I(h^{L^k}))\le Ck^j
$$

が成り立つ。ここで用いる乗数イデアルは各冪の計量に付随する。

## 証明の見取り図

上位集合に完備計量を構成して凹端の近くで基本評価を得る。Hodge 星作用素による Bergman 密度の局所評価をこれと組み合わせる。特異計量の場合には Bonavero の方法の非コンパクト版を使って滑らかな計量の場合に帰着する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.50229)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.50229v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems A, B、式 (1.2), (1.3)
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.50229v1
- **確認したライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)
- **source\_scope:** Abstract and Introduction
