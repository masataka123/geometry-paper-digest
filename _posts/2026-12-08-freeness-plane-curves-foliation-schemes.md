---
layout: paper
title: Freeness of Plane Curves and Singular Schemes of Foliations
title_ja: 平面曲線の自由性を測る葉層の残余特異スキーム
authors: Aline Vilela Andrade, Arturo Fernández-Pérez
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: du Plessis and Wall proved that the total Tjurina number of a reduced plane curve is bounded in terms of its degree and of the minimal degree of a Jacobian syzygy, and the free curves are exactly the curves that attain the upper bound. In this paper, we are interested in the difference between this upper bound and the total Tjurina number of the curve, and we study it in terms of holomorphic foliations leaving the curve invariant. We prove that, for such a foliation, the difference between its Milnor number and its Tjurina number along the curve is determined by the degrees of the foliation and of the curve, the minimal degree of a Jacobian syzygy and the Bourbaki degree of the curve. Moreover, we prove that this difference is the length of the zero scheme of a vector field defining the foliation, seen as a section of a twist of the sheaf of Jacobian syzygies. When the foliation has minimal degree, this scheme is the Bourbaki scheme of the curve and we recover the numerical
  characterizations of free and nearly free curves. Using Carnicer's bound for the degree of an invariant curve, we are able to prove that if the foliation induced by a syzygy of the larger exponent of a free curve is non-dicritical along the curve, then the curve has a linear Jacobian syzygy and all its singularities are quasi-homogeneous. We also show, by means of examples, that there exist free curves with a linear Jacobian syzygy and a singularity which is not quasi-homogeneous.
topic: algebraic-geometry
tags:
- foliations
- singularities
- vector-bundles-sheaves
arxiv_id: 2612.07904v1
arxiv_url: https://arxiv.org/abs/2612.07904
arxiv_submitted: '2026-12-04'
arxiv_updated: '2026-12-04'
summary: 射影平面曲線の全Tjurina数とその上界の差を、不変曲線をもつ葉層の特異スキームから調べる。最小次数の関係式の場合、自由性とほぼ自由性の違いを残余スキームの長さで読み取れる。
abstract_en: du Plessis and Wall proved that the total Tjurina number of a reduced plane curve is bounded in terms of its degree and of the minimal degree of a Jacobian syzygy, and the free curves are exactly the curves that attain the upper bound. In this paper, we are interested in the difference between this upper bound and the total Tjurina number of the curve, and we study it in terms of holomorphic foliations leaving the curve invariant. We prove that, for such a foliation, the difference between its Milnor number and its Tjurina number along the curve is determined by the degrees of the foliation and of the curve, the minimal degree of a Jacobian syzygy and the Bourbaki degree of the curve. Moreover, we prove that this difference is the length of the zero scheme of a vector field defining the foliation, seen as a section of a twist of the sheaf of Jacobian syzygies. When the foliation has minimal degree, this scheme is the Bourbaki scheme of the curve and we recover the numerical
  characterizations of free and nearly free curves. Using Carnicer's bound for the degree of an invariant curve, we are able to prove that if the foliation induced by a syzygy of the larger exponent of a free curve is non-dicritical along the curve, then the curve has a linear Jacobian syzygy and all its singularities are quasi-homogeneous. We also show, by means of examples, that there exist free curves with a linear Jacobian syzygy and a singularity which is not quasi-homogeneous.
summary_en: ''
abstract_ja: Jacobian関係式が定めるベクトル場を階数2の束の切断として扱うと、その零点スキームが曲線に関する残余スキームと一致する。Bourbaki次数は最小次数の場合の長さとして現れる。
abstract_source_url: https://arxiv.org/abs/2612.07904
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.07904v1](https://arxiv.org/abs/2612.07904)
- **著者:** Aline Vilela Andrade, Arturo Fernández-Pérez
- **初回投稿日:** 2026-12-04
- **最終更新日:** 2026-12-04
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

還元平面曲線 $C=V(f)$ の自由性は、偏微分の間の関係式の加群に関する条件である。du PlessisとWallは、曲線の次数と最小関係式次数から全Tjurina数の上界を与え、自由曲線が上界を達成することを示した。

この論文は等号からのずれに幾何的な意味を与える。曲線を不変にする葉層 $\mathcal F$ の特異スキームから曲線に沿う部分を取り除く際、残る点を重複度付きで数える。

点集合だけでは見えない情報は、関係式を表すベクトル束の切断の零点として復元される。

## 主結果

### 長さを与える数式（Theorem 5.7）

$d=\deg C$、$d\_1$ を最小Jacobian関係式次数、$D$ を葉層の次数とする。論文の不変曲線に対する式は
$$
\mu(\mathcal F)-\tau(\mathcal F,C)=\operatorname{Bour}(C)+(D-d\_1)(D+d\_1+1-d)
$$
である。最小次数 $D=d\_1$ で補正項が消え、差は曲線自身のBourbaki次数となる。

### 残余スキームの同定（Theorem 5.11）

有限の固有スキームをもつ次数 $D$ の関係式 $X$ に対して、$\operatorname{Res}\_C(Z\_{\mathcal F})=W\_X$ がスキームとして成り立つ。右辺は関係式束 $E$ の捻り $E(D)$ の切断の零点で、長さは $c\_2(E(D))$ である。最小次数では、残余長が0なら自由、1ならほぼ自由という区別が得られる。

### 非dicritical性からの制約（Theorem 6.5）

自由曲線の大きい方の指数に対応する葉層が曲線に沿い非dicriticalであるとき、$d\_1=1$ となり、全特異点が準斉次となる。逆向きには一次の関係式だけでは準斉次性は従わない。

## 証明の見取り図

数値式には葉層の不変量の既知の恒等式とBourbaki次数の公式を用いる。さらにイデアル商を比較することで、二つの長さの一致を零次元スキーム自体の一致へ強める。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.07904)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.07904v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 5.7, 5.11, 6.5
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.07904v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
