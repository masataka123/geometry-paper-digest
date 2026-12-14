---
layout: paper
title: About top-degree $L^2$- and $L^{2,\mathrm{loc}}$-Dolbeault cohomologies of complex spaces with pseudoconvex boundaries
title_ja: 擬凸境界をもつ複素空間の最高正則次数における二つのDolbeaultコホモロジー
authors: Martin Sera
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
- math.AG
- math.DG
arxiv_abstract: Let $X$ be a complex space of pure-dimension $n$. For a pseudoconvex relatively compact domain in $X$ with $\mathscr{C}^3$-smooth boundary and embedded in a domain of the complex number space, we prove that the $L^2$- and $L^{2,\mathrm{loc}}$-Dolbeault $(n,q)$-cohomology groups are vanishing for $q>0$. Thereby, we include the case that the forms have values in a Nakano semi-positive holomorphic vector bundle. Using this local vanishing theorem, we also prove the equivalence of the $L^2$- and $L^{2,\mathrm{loc}}$-Dolbeault $(n,q)$-cohomology groups of relatively compact domains $\Omega=\{\rho<0\}$ in $X$ which are defined by a $\mathscr{C}^3$-smooth function $\rho$ which is strictly plurisubharmonic on a neighbourhood of $\partial\Omega$ except of finitely many points.
topic: several-complex-variables
tags:
- l2-methods
- complex-analytic-spaces
- vector-bundles-sheaves
arxiv_id: 2605.26700v3
arxiv_url: https://arxiv.org/abs/2605.26700
arxiv_submitted: '2026-05-26'
arxiv_updated: '2026-12-11'
summary: 特異点をもつ複素空間で、領域全体で二乗可積分な形式と局所的に二乗可積分な形式のDolbeaultコホモロジーを比較する。最高正則次数では、境界の強擬凸性に有限個の例外を許しても、係数束の局所半正値性と対応する層の連接性のもとで両者が一致する。
abstract_en: ''
summary_en: On a singular complex space, an integrability requirement near the boundary can change the domain of the Dolbeault operator. Sera studies the induced comparison map for forms of highest holomorphic degree with bundle coefficients. A vanishing theorem on analytic sets in a ball supplies the local input. The comparison result distinguishes the assumptions used for surjectivity from those for injectivity.
abstract_ja: 単位球内の純次元解析集合では、中野半正値な束を係数とする最高正則次数の消滅定理が得られる。さらに一般のHermite複素空間上で比較写像の全射性と単射性を分け、前者には連接性を仮定せずに済むことを示す。
abstract_source_url: https://arxiv.org/abs/2605.26700
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2605.26700v3](https://arxiv.org/abs/2605.26700)
- **著者:** Martin Sera
- **初回投稿日:** 2026-05-26
- **最終更新日:** 2026-12-11
- **主分類・副分類:** math.CV（主分類）; math.AG, math.DG
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

純次元 $n$ の複素空間 $X$ から特異集合を含む薄い解析部分集合を取り除き、残った $X'$ 上で束に値をとる $(n,q)$ 形式を考える。$\bar\partial$ には分布の意味で定める極大拡張を使い、添字 $w$ で表す。

領域全体での二乗可積分性を課すと、境界に近づく際の振る舞いも制限される。局所的に二乗可積分という条件では、この制限がない。両者がコホモロジーの段階で同じ情報を与えるかを調べる。

特異点が境界上にある場合も含めるため、まず単位球内の解析集合で消滅を示す。一般の空間に移るときには、除いた集合の近くで係数束の計量を制御することが重要となる。

## 主結果

### 擬凸領域での消滅（Theorem 1.1）

$X$ を $\mathbb C^N$ の単位球内の純 $n$ 次元解析集合、$D\Subset X$ を $C^3$ 級境界をもつ擬凸領域とする。$D\cap X'$ 上の正則ベクトル束 $E$ が中野半正値なら、すべての $q>0$ で

$$
H\_w^{n,q}(D,E)=0=H\_{w,\mathrm{loc}}^{n,q}(D,E)
$$

が成り立つ。基底の計量には周囲の標準Hermite計量の制限を用いる。

### 二つの可積分条件の比較（Theorem 1.3）

$X$ を純 $n$ 次元のHermite複素空間、$\Omega\Subset X$ を $C^3$ 級境界をもつ領域とする。境界の近傍で有限個の点を除いて狭義多重劣調和となる定義関数が存在すると仮定する。

$X'$ 上の正則束 $E$ が $X$ に関して局所中野半正値で、局所二乗可積分かつ弱い意味で正則な $E$ 値 $n$ 形式の層 $\mathcal K\_E$ が $X$ 上連接なら、自然な包含は $q>0$ で同型

$$
H\_w^{n,q}(\Omega,E)\xrightarrow{\ \simeq\ }H\_{w,\mathrm{loc}}^{n,q}(\Omega,E)
$$

を誘導する。全射性には $\mathcal K\_E$ の連接性を要しない。

局所中野半正値とは、十分小さい開集合 $U\subset X$ ごとに、$U\cap X'$ 上で与えられた計量と同値な中野半正値計量を選べることをいう（Definition 1.2）。同値性により計量を取り替えても二乗可積分な形式の空間が保たれる。

## 証明の見取り図

PardonとSternの局所消滅の議論を束係数と境界を含む状況に広げる。比較定理では滑らかな場合の手法を応用し、局所二乗可積分な類に大域的に二乗可積分な代表を選ぶ問題と、大域的な類が局所二乗可積分な複体で消える場合に原始形式を選ぶ問題を分けて扱う。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2605.26700)
- **Introduction:** [PDF](https://arxiv.org/pdf/2605.26700v3) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.3, Definition 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2605.26700v3
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
