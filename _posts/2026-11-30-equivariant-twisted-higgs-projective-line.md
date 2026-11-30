---
layout: paper
title: $G$-equivariant structures of twisted Higgs bundles
title_ja: 射影直線上のねじれHiggs束と群作用の持ち上げ
authors: Kuntal Banerjee
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: In this paper we characterize $G$-equivariant structures of twisted Higgs bundles on $\mathbb{CP}^1$ where $G\subset SL(2, \mathbb{C})$ is a closed reductive subgroup. Also for a reductive group $H\subset PGL(2, \mathbb{C})$ we characterize $H$-equivariant structures of co-Higgs bundles particularly for the case where $H$ does not admit a splitting for the quotient map $SL(2, \mathbb{C})\to PGL(2, \mathbb{C})$.
topic: algebraic-geometry
tags:
- higgs-nonabelian-hodge
- vector-bundles-sheaves
arxiv_id: 2611.36513v1
arxiv_url: https://arxiv.org/abs/2611.36513
arxiv_submitted: '2026-11-26'
arxiv_updated: '2026-11-26'
summary: 射影直線上のねじれHiggs束に群が作用するとき、束の分解とHiggs場の各成分を表現論的なデータで記述する。射影線形群の部分群については、特殊線形群への持ち上げの有無と直線束の次数の偶奇が効く。
abstract_en: In this paper we characterize $G$-equivariant structures of twisted Higgs bundles on $\mathbb{CP}^1$ where $G\subset SL(2, \mathbb{C})$ is a closed reductive subgroup. Also for a reductive group $H\subset PGL(2, \mathbb{C})$ we characterize $H$-equivariant structures of co-Higgs bundles particularly for the case where $H$ does not admit a splitting for the quotient map $SL(2, \mathbb{C})\to PGL(2, \mathbb{C})$.
summary_en: ''
abstract_ja: 束を直線束の和に分けるだけでは、分解と群作用が両立するかは分からない。著者は同変分解をとり、Higgs場を多重度空間間の写像と射影直線上の切断のテンソル積の不変部分で表す。
abstract_source_url: https://arxiv.org/abs/2611.36513
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.36513v1](https://arxiv.org/abs/2611.36513)
- **著者:** Kuntal Banerjee
- **初回投稿日:** 2026-11-26
- **最終更新日:** 2026-11-26
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

射影直線上ではベクトル束を直線束の直和に分解できる。群作用を備えたHiggs束を調べるには、その分解が作用と両立するか、さらにHiggs場が分解のどの成分を結べるかを知る必要がある。

特殊線形群の閉簡約部分群については、同じ次数の直線束をまとめた多重度空間に群表現が現れる。Higgs場の成分は、多項式の切断と多重度空間の間の写像を合わせた不変テンソルとして読める。

射影線形群の作用の場合、特殊線形群の中心元が障害になり得る。直線束の次数が奇数のときにどの表現を組み合わせれば符号が相殺するかを追うことで、co-Higgs束を記述する。

## 背景と問題設定

射影直線の接束は次数2の直線束であり、co-Higgs場は $E$ から $E(2)$ への束写像である。基底の自己同型が次数1の直線束に群として作用するかどうかで、同変構造に異なる記述が必要になる。

## 主結果

### 特殊線形群の部分群の場合（Theorem 2.7）

$G\subset\mathrm{SL}(2,\mathbb C)$ を閉簡約部分群とする。次数 $d$ のねじれについて、同変束の次数 $a\_i$ の成分を $\mathcal O(a\_i)\otimes M\_i$ と書くと、Higgs場の $i$ から $j$ への成分は
$$
\bigl(H^0(\mathbb P^1,\mathcal O(a\_j-a\_i+d))\otimes\mathrm{Hom}(M\_i,M\_j)\bigr)^G
$$
に属する。したがって、許される成分は次数差と二つの表現の両方で決まる。

### 射影線形群によるco-Higgs構造（Theorems 3.1・3.2）

$H\subset\mathrm{PGL}(2,\mathbb C)$ の作用が持ち上がる場合には同様の記述を使える。持ち上がらない場合は逆像群の中心元 $-I$ の作用を追う。偶数次数では多重度空間に $H$ 表現を使い、奇数次数では $-I$ が負の恒等写像として作用する逆像群の表現を使う。テンソル積で符号が打ち消され、束への作用が降下する。

## 証明の見取り図

簡約群の極大コンパクト部分群上でHaar測度を用いた平均化を行い、同変な正則分解を得る。分解後は、群作用とHiggs場が可換である条件を各行列成分の不変性として読む。次数2の直線束については中心の符号が自明になるため、射影群の場合にもHiggs場の降下を扱える。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.36513)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.36513v1) — 第1節、pp. 1–2
- **Introduction中で言及された主要結果:** Theorems 2.7、3.1、3.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.36513v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
