---
layout: paper
title: A Donaldson--Uhlenbeck--Yau correspondence for objects of the derived category
title_ja: 導来圏の対象に対する Donaldson–Uhlenbeck–Yau 対応
authors: Jacob Kryczka, Artan Sheshmani, Shing-Tung Yau
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math-ph
- math.DG
- math.MP
arxiv_abstract: We study and classify those perfect complexes on a connected compact K\"ahler manifold $X$ which admit a Hermitian--Yang--Mills (HYM) representative with projectively flat Chern superconnection for a pure graded Hermitian metric. Using Block's dg-category of cohesive modules, we formulate a scalar HYM equation for objects of $D^b_{\mathrm{coh}}(X)$. We prove that a nonzero object admits a solution for some Einstein constant if and only if its nonzero cohomology sheaves are slope-polystable vector bundles of a common slope. For every solution the differential is parallel with respect to an induced unitary connection and in dimension at least two, projective flatness requires equality in the Bogomolov--Gieseker-type inequality for the ordinary direct sum of the cohomology bundles. At nonzero virtual rank the remaining condition is formality of the object of $D_{\mathrm{coh}}^b(X)$. At virtual rank zero we parametrize the isomorphism classes admitting a projectively flat HYM
  representative by holonomy-invariant homogeneous ideals satisfying an exterior algebra condition. We reduce existence for a given object to a linear equation and a determinant condition which detects an obstruction invisible to the ideal alone. As an example of the results, for a K3 surface we classify the nonformal objects admitting such a HYM-representative.
topic: algebraic-geometry
tags:
- hermite-einstein-metrics
- stability
- vector-bundles-sheaves
- chern-classes
arxiv_id: 2612.39564v1
arxiv_url: https://arxiv.org/abs/2612.39564
arxiv_submitted: '2026-12-23'
arxiv_updated: '2026-12-23'
summary: 連接層の有界導来圏で Hermitian–Yang–Mills 方程式を解ける代表が存在する条件を、各コホモロジー層の傾きから読み取る。さらに射影平坦性を課すと、判別式に加えて次数の間を結ぶ拡大の情報が効く。
abstract_en: ''
summary_en: A choice of complex can obscure whether a derived object admits a solution of the scalar curvature equation. The authors put extension data in higher components of a superconnection and test the equation on the cohomology bundles. For projectively flat solutions they describe the remaining restrictions on these components using a graded exterior algebra.
abstract_ja: 連結コンパクト Kähler 多様体上で、スカラー方程式の可解性は非零のコホモロジー層が共通の傾きを持つ多重安定なベクトル束であることと同値になる。複素次元が二以上の場合、射影平坦な解を持つ対象の分類に、通常の直和の判別式とホロノミー作用を用いる。仮想階数が零のとき、形式的でない対象も現れる。
abstract_source_url: https://arxiv.org/abs/2612.39564
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.39564v1](https://arxiv.org/abs/2612.39564)
- **著者:** Jacob Kryczka, Artan Sheshmani, Shing-Tung Yau
- **初回投稿日:** 2026-12-23
- **最終更新日:** 2026-12-23
- **主分類・副分類:** math.AG（主分類）、math-ph, math.DG, math.MP
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

正則ベクトル束に対する Donaldson–Uhlenbeck–Yau 対応を導来圏に移す際には、どの代表に計量を入れるかが問題になる。例えば楕円曲線上の非分裂拡大の商写像を微分とする複体では、解が存在するとその拡大が分裂してしまう。一方、同じ対象を表す自明直線束には平坦計量がある。

著者らは代表を動かし、各コホモロジー層だけからスカラー方程式の可解性を判定する。この段階では対象がコホモロジー層のシフトの直和に分解する必要はない。

Chern 超接続に射影平坦性も要求すると事情が変わる。仮想階数が非零の場合にはこの分解が必要になり、零の場合には分解しない対象を外積代数の作用で記述できる。

## 背景と問題設定

連結コンパクト Kähler 多様体 $(X,\omega)$ 上で $0\ne F\in D^b\_{\mathrm{coh}}(X)$ をとる。Block の cohesive module で $F$ を表し、次数付き束 $D^\bullet$ の異なる次数を直交させる計量 $h$ を入れる。ファイバー方向の微分を $d$、誘導されるユニタリ接続を $\nabla\_h$ とする。

## 主結果

### スカラー方程式（Theorem 1.3）

実数 $c\_0,\lambda$ を固定する。次の方程式を満たす代表の存在は、すべての非零な $\mathcal H^j(F)$ が局所自由かつ傾き多重安定で、傾きが $\lambda\operatorname{Vol}\_\omega(X)/(2\pi)$ に等しいことと同値である。

$$
i\Lambda\_\omega F\_{\nabla\_h}^{1,1}+c\_0(dd\_h^\dagger+d\_h^\dagger d)=\lambda\operatorname{id}\_{D^\bullet}.
$$

どの解でも $d$ は平行になる。

### 射影平坦な代表の分類（Theorem 1.4）

$n=\dim X\ge2$ とし、上の条件を満たすコホモロジー束 $V^j$ を固定する。$V=\bigoplus\_j V^j$、$R=\operatorname{rk}V$ とおく。射影平坦性には

$$
\Delta\_\omega^+(F)=\int\_X\bigl(2R c\_2(V)-(R-1)c\_1(V)^2\bigr)\wedge\frac{\omega^{n-2}}{(n-2)!}=0
$$

が必要である。ここでは交代和でなく通常の直和を使う。

この等号の下で $U^\bullet=V\_x^\bullet$、$G=\operatorname{Hol}\_x(\nabla\_V)$ とする。普遍被覆に持ち上げた $\operatorname{End}V$ 値調和 $(0,p)$ 形式の成分が生成する代数を $B^\bullet$ と書く。射影平坦な解を持つ対象の同型類は、次の条件を満たす $G$ 不変斉次イデアル $I\subseteq\bigoplus\_{q\ge2}B^q$ と一対一に対応する。

$B^+$ を正次数部分とし、$W\_q(I)=((I/B^+I)^q)^\vee$ を次数 $1-q$ に置く。奇数 $q$ で $W\_q(I)=0$ となり、ある有限次元次数付き連続 $G$ 加群 $K^\bullet$ に対し

$$
U^\bullet\simeq\Lambda^\bullet W(I)\otimes K^\bullet,\qquad W(I)=\bigoplus\_{q\ge2}W\_q(I)
$$

が次数付き $G$ 加群として成り立つことが条件である。$\sum\_j(-1)^j\operatorname{rk}V^j\ne0$ なら零イデアルに対応する形式的対象しかない。

個別の対象では、対応するイデアルの条件に加え、外積作用と高次成分を結ぶ線形方程式に $\det(f\_0)\ne0$ を満たす解が必要になる。K3 曲面上の非形式的な例は、直線束 $L$ による $L[-1]$ の一つの非分裂拡大のシフトを有限個、少なくとも一つ直和したものに尽きる。

### 質量による評価（Theorem 1.5）

滑らかな射影多様体 $Y$ の解析化が $X$ の場合、豊富な類 $H\_Y$ に付随する指定成分の安定性条件を同値 $\alpha$ で移す。各 $A$ を固定すると、任意の $F$ に対し $\dim\_{\mathbb C}H^0\operatorname{Hom}^\bullet\_{\mathcal C\_X}(A,F)\le C\_{A,\sigma\_{\mathcal C\_X}}m\_{\sigma\_{\mathcal C\_X}}(F)$ が成り立ち、数値的 Grothendieck 群に関する台条件も得られる。

### 中心電荷の復元（Theorem 1.6）

射影埋め込みの超平面類を $H\_X$、法束の解析化を $N\_X$ とする。原論文指定の閾値 $a\_0$ に対し $a>a\_0$、$b\in\mathbb R$ なら、正規化した中心電荷

$$
-\int\_X e^{-(b+ia)H\_X}\operatorname{ch}\_{\mathrm{BC}}(E)\operatorname{td}\_{\mathrm{BC}}(N\_X)^{-1}
$$

は $\chi\_{\mathcal C\_X}(\alpha^{-1}\mathcal O\_Y(-m),E)$、$0\le m\le\dim Y$ から決まる。

## 証明の見取り図

Kähler 恒等式と方程式から $d$ の平行性を導き、調和部分束に古典的な対応を適用する。逆に切断三角の連結射を外次数二以上の成分に入れると、$d=0$ のまま対象を復元できる。§7 では射影平坦性から高次の奇数成分の消滅と偶数成分の係数の反交換性を導き、外積作用を取り出す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.39564)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.39564v1) — §1, pp. 1–7
- **Introduction中で言及された主要結果:** Theorems 1.3–1.6、Corollary 7.17
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.39564v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
