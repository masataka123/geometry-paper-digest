---
layout: paper
title: Uniform finite determination for smooth minimal rational curves on Fano manifolds
title_ja: Fano多様体上の滑らかな極小有理曲線の一様有限決定性
authors: Baohua Fu, Cenhao Li, Qifeng Li
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: 'We show that for every $n$ there is an integer $c(n)$ with the following property: if $X$ is a Fano $n$-fold and $H$ is a minimal rational component on $X$ whose general member is smooth, then the $c(n)$-th infinitesimal neighborhood of a general member of $H$ already determines its analytic neighborhood among reduced curves on Fano $n$-folds. Our argument combines the boundedness of Fano manifolds with Malgrange''s uniform involutivity theorem. As a complementary result, we show that on a projective manifold, a general member of a minimal rational component is smooth as soon as the members through a general point form a positive-dimensional family.'
topic: algebraic-geometry
tags:
- fano-varieties
arxiv_id: 2612.22097v1
arxiv_url: https://arxiv.org/abs/2612.22097
arxiv_submitted: '2026-12-14'
arxiv_updated: '2026-12-14'
summary: Fano多様体の一般の滑らかな極小有理曲線について、解析的近傍を決める無限小近傍の次数を次元だけで抑える。比較する二つの曲線の近傍が有限次まで同型であればよく、族全体の対応を仮定しない。
abstract_en: ''
summary_en: A single pair of curves can encode an analytic equivalence through finite order data. For general smooth minimal rational curves on Fano manifolds the required order is uniform in the dimension. The paper also establishes smoothness when the curves through a general point move in a positive dimensional family.
abstract_ja: 一般点を通る極小有理曲線が正の次元の族をなすと、一般の曲線は滑らかになる。さらにFano多様体の有界性と微分方程式の一様な対合性を組み合わせ、近傍の同値を有限次で判定する。Picard数が一で既約性の条件もあれば、この判定は周囲の多様体の同型を与える。
abstract_source_url: https://arxiv.org/abs/2612.22097
license_name: Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
license_url: http://creativecommons.org/licenses/by-nc-nd/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.22097v1](https://arxiv.org/abs/2612.22097)
- **著者:** Baohua Fu, Cenhao Li, Qifeng Li
- **初回投稿日:** 2026-12-14
- **最終更新日:** 2026-12-14
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)

## 要約

曲線 $C\subset X$ の周囲を有限次まで厚くした空間から、解析的近傍の芽は決まるだろうか。Hwangの先行結果では、族の開集合の間に対応があり、対応する各曲線の有限次近傍が同型であることを仮定した。

著者らはFano多様体の極小有理曲線に対し、一組の曲線の比較から結論を得る。必要な次数も族に依存せず、周囲の次元で決まる。

別の問題は一般の曲線の滑らかさである。一般点を通る曲線の族が一次元の場合にも、追加の次数条件を外せることを示す。

## 主結果

### 近傍の有限決定性（Theorem 1.4）

各 $n\geq1$ に対して整数 $c(n)\geq1$ が存在する。Fano多様体 $X$ の次元を $n$、一般の元が滑らかな極小有理曲線族を $H$ とする。ある稠密Zariski開集合 $H^\circ\subset H$ の任意の $[C]$ と、別のFano $n$ 次元多様体 $X'$ の任意の被約閉曲線 $C'$ に対し、

$$
(C/X)\_{c(n)}\simeq(C'/X')\_{c(n)}
\quad\Longleftrightarrow\quad
(C/X)\_{\mathrm{an}}\simeq(C'/X')\_{\mathrm{an}}.
$$

左辺は無限小近傍、右辺は解析的近傍の芽の同型を表す。比較先が一般の複素 $n$ 次元多様体でも、滑らかな有理曲線の自由な族の稠密開集合上で同じ判定が成り立つ。

### 一般の曲線の滑らかさ（Theorem 1.5）

射影多様体 $X$ を滑らかとする。極小有理曲線族 $H$ について、一般点 $x\in X$ を通る部分族 $H\_x$ が $\dim H\_x\geq1$ を満たせば、一般の元は滑らかである。零次元の場合には節点をもつ例がある。

### 大域的な同型（Corollary 1.6）

$X,X'$ がPicard数一のFano多様体で、一般の $x$ について $H\_x$ が既約なら、一般の元は滑らかである。$[C]\in H^\circ$ と $X'$ の極小有理曲線 $C'$ の上記有限次近傍が同型なら、$C$ を $C'$ に移す双正則写像 $X\to X'$ が存在する。

## 証明の見取り図

普遍族上の二つの射が定める幾何構造の同値問題をジェットの方程式に移す。Malgrangeの定理で方程式の延長次数を抑え、Fano多様体の有界性で有限次の消滅から芽の消滅を導くための次数を抑える。大域化には極小有理接線の多様体とCartan–Fubini型延長定理を用いる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.22097)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.22097v1) — §1, pp. 1–5
- **Introduction中で言及された主要結果:** Theorems 1.4, 1.5, Corollary 1.6
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.22097v1
- **確認したライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)
- **source\_scope:** Abstract and Introduction
