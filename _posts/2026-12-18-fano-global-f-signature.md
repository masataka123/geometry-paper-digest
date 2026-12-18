---
layout: paper
title: Effective boundedness of Fano varieties from global $F$-signature
title_ja: 大域的F符号数によるFano多様体の有効有界性
authors: Hongyu Luo
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.AC
arxiv_abstract: Let $X$ be a globally $F$-regular $\Q$-Fano variety over an algebraically closed field of positive characteristic. For a closed point $x\in X$, let $m_x$ be the least positive integer $m$ for which some member of $|-mK_X|$ avoids $x$. We prove that $m_xs(X)\leq 1$, where $s(X)$ denotes the global $F$-signature. As a consequence, globally $F$-regular $\Q$-Fano varieties of fixed dimension with $s(X)$ bounded away from zero form a bounded family over $\Z$. We give an explicit very ample multiple of $-K_X$ and a bound on its degree, both independent of the characteristic. This answers a question of Pande about the global $F$-alpha invariant and anticanonical volume.
topic: algebraic-geometry
tags:
- fano-varieties
- positive-characteristic
- positivity
arxiv_id: 2612.27458v1
arxiv_url: https://arxiv.org/abs/2612.27458
arxiv_submitted: '2026-12-16'
arxiv_updated: '2026-12-16'
summary: 正標数で大域的F正則な有理Fano多様体について、指定した点を避ける反標準因子の最小次数を大域的F符号数で抑える。次元と符号数の正の下界を固定すると、標数によらず一斉に射影埋め込みを与えられる。
abstract_en: ''
summary_en: A positive lower bound for the global F-signature controls the degrees needed to generate an anticanonical linear system. Luo turns a pointwise estimate into one very ample multiple for a family of fixed dimension. The resulting embedding bounds allow the characteristic to vary.
abstract_ja: 大域的F符号数と各閉点での反標準線形系の基点の関係から、反標準因子の非常に豊富な倍数とその次数の上界を明示する。Fアルファ不変量と反標準体積をそれぞれ下から抑えるというPandeの条件も同じ有界性を導く。
abstract_source_url: https://arxiv.org/abs/2612.27458
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.27458v1](https://arxiv.org/abs/2612.27458)
- **著者:** Hongyu Luo
- **初回投稿日:** 2026-12-16
- **最終更新日:** 2026-12-16
- **主分類・副分類:** math.AG（主分類）; math.AC
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

正標数の代数閉体上で、反標準因子が豊富な正規射影多様体を考える。反標準因子が有理Cartierであっても、その何倍を取れば各点を避ける因子が現れるかは多様体によって異なる。

著者は、点を避けるのに必要な最小次数と大域的F符号数の積が1以下であることを示す。これにより局所Cartier指数と基点を同時に制御できる。

各点で得た次数の公倍数を取ると、全体で使える線形系が得られる。さらに埋め込みの次数まで抑えることで、標数を動かした場合にも有界性が従う。

## 主結果

### 閉点での最小次数（Theorem A）

大域的F正則な $d$ 次元 $\mathbb Q$-Fano多様体 $X$ で $d\geq1$ とする。閉点 $x\in X$ ごとに

$$
m\_x=\min\lbrace m\geq1\mid\exists D\in|-mK\_X|,\ x\notin\operatorname{Supp}D\rbrace
$$

とおくと、大域的F符号数 $s(X)$ に対して $m\_xs(X)\leq1$ である。$m\_xK\_X$ は $x$ の近くで主因子となるので、局所指数は $m\_x$ を割る。

### 一様な埋め込み（Corollary B）

$s(X)\geq c>0$ とする。$N=\operatorname{lcm}\lbrace 1,\ldots,\max\lbrace 1,\lfloor1/c\rfloor\rbrace \rbrace $ とおけば、$-NK\_X$ は大域生成されるCartier因子で、$-dNK\_X$ は非常に豊富である。さらに

$$
2^d(d+1)!\thinspace c\leq(-K\_X)^d\leq\frac{d!}{c^d},\qquad
(-dNK\_X)^d\leq(dN)^d\frac{d!}{c^d}
$$

となる。次元と $c$ を固定した族は $\operatorname{Spec}\mathbb Z$ 上有限型の底をもつ射影族で記述できる。

### Pandeの問い（Corollary C）

$\alpha\_F(X)\geq a>0$ かつ $(-K\_X)^d\geq v>0$ なら、Pandeの評価により $c=2a^{d+1}v/(d+1)!$ を採用できる。逆に $s(X)\geq c$ なら $\alpha\_F(X)\geq c$ と体積の正の下界を得る。

## 証明の見取り図

反標準環で $x$ を避ける最小次数の切断 $f$ を取る。次数 $nm\_x$ を正の次数の $n+1$ 個の和に分けると、ある項が $m\_x$ より小さい。このため対応する積は $x$ で消え、頂点での $f^n$ の位数はちょうど $n$ となる。Luo–Polstraの局所不等式から $s(X)\leq\operatorname{fpt}(f)$ を得た後、Veronese部分環でFrobenius双対性を使い $m\_x\operatorname{fpt}(f)\leq1$ を示す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.27458)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.27458v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorem A、Corollaries B, C
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.27458v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
