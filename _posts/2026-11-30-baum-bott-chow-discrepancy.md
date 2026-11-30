---
layout: paper
title: Baum-Bott residues and rational equivalence
title_ja: Baum–Bott留数の代数性とChow環におけるずれ
authors: Pedro P. Barbassa
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We study the Baum--Bott residue formula in the Chow ring of a smooth complex projective variety. Using the Nash modification and localized Chern classes, we prove that every Baum--Bott residue of a codimension-one foliation is represented by an algebraic cycle with complex coefficients on the singular locus. For foliations defined by closed rational one-forms, we compute the discrepancy between the square of the first Chern class of the normal sheaf and the Baum--Bott cycle. This discrepancy is algebraically trivial and vanishes modulo rational equivalence for every such form precisely when the variety has irregularity zero.
topic: algebraic-geometry
tags:
- foliations
- chern-classes
- algebraic-cycles-enumerative
arxiv_id: 2611.36300v1
arxiv_url: https://arxiv.org/abs/2611.36300
arxiv_submitted: '2026-11-26'
arxiv_updated: '2026-11-26'
summary: 滑らかな複素射影多様体の余次元一葉層について、各Baum–Bott留数を特異集合上の代数的サイクルで表せることを示す。閉有理一次形式が定める葉層では、法層の第一Chern類の平方と留数サイクルの差をChow環で計算する。
abstract_en: ''
summary_en: Barbassa asks what remains of the Baum–Bott formula before passing from cycles to cohomology. The singular set carries algebraic representatives for the individual residues of a codimension-one foliation. A product of divisor classes measures the remaining discrepancy for foliations arising from closed rational forms.
abstract_ja: コホモロジーで一致する二つのサイクルが有理同値とは限らない。著者は留数の差を極因子の交積として捉え、その差が常に代数的同値で零になること、さらにすべての形式に対して有理同値でも零になる条件が不正則数の消滅であることを示す。
abstract_source_url: https://arxiv.org/abs/2611.36300
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.36300v1](https://arxiv.org/abs/2611.36300)
- **著者:** Pedro P. Barbassa
- **初回投稿日:** 2026-11-26
- **最終更新日:** 2026-11-26
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

葉層の特異集合に局所化された特性類について、どの部分が代数的サイクルで見えるかを問う。余次元一の場合、各成分が担うBaum–Bott留数には代数的な代表がある。

ここで新たに生じる問いは、その代表を多様体に押し出して足すと元の特性類をChow環でも回収できるか、というものである。コホモロジーでの等式から有理同値までは従わない。

閉有理一次形式が定める葉層では、両者の差は極因子とその留数から計算できる。その計算により、差の消滅が多様体の不正則数を検出する。

## 背景と問題設定

古典的な局所化公式は葉層の法層の特性類を特異集合の寄与で表す。Chow環に持ち上げたときには、各局所項を代数的に表現できるかと、押し出した和が元の類と有理同値かは異なる問題である。

## 主結果

### 留数の代数性（Theorem A）

余次元一葉層について、次数 $2\le d\le\dim X$ の任意の斉次特性多項式の留数は、特異集合の各連結成分上で複素係数の代数的サイクルによって表される。

### ずれの積公式（Theorem B）

非零の閉有理一次形式 $\eta$ の極因子を $\sum p\_iD\_i$、極に沿う留数を $\lambda\_i$ とする。$\Delta$ を法層の第一Chern類の平方から余次元二成分のBaum–Bottサイクルを引いた差とすると、複素係数の $\mathrm{CH}^2(X)$ で

$$
\Delta(\mathcal F\_\eta)=\left(\sum\_i\lambda\_i[D\_i]\right)\left(\sum\_{p\_i=1}\lambda\_i^{-1}[D\_i]\right).
$$

第二因子に寄与するのは単純極だけである。この積は代数的同値で零である。

### 不正則数の判定（Corollary C）

すべての非零閉有理一次形式についてこの差が有理同値で零となることと、$h^1(X,\mathcal O\_X)=0$ は同値である。

## 証明の見取り図

Nash変更による留数とBaum–Bott留数を比較し、その補正項に局所化Chern類を用いてChow代表を作る。閉有理形式の場合は双有理モデルで極と零点の寄与を別々に計算し、押し出す。全形式を動かしたときの差が張る空間を求めることで不正則数の判定に至る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.36300)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.36300v1) — 第1節、pp. 1–3
- **Introduction中で言及された主要結果:** Theorems A・B、Corollary C
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.36300v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
