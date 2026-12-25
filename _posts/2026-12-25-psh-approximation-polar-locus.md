---
layout: paper
title: Smooth Approximation of \(ω\)-Plurisubharmonic Functions and the Polar Locus of a Big Class
title_ja: ω多重劣調和関数の滑らかな近似と巨大類の極集合
authors: Xiangsen Qin
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
- math.AG
- math.DG
arxiv_abstract: We give negative answers to two questions of Eyssidieux, Guedj and Zeriahi by constructing counterexamples on projective manifolds of any dimension \(n\geq 3\). First, we show that a H\"older continuous $\omega$-plurisubharmonic function need not be the pointwise limit of a sequence of smooth $\omega$-plurisubharmonic functions when $\omega$ is a smooth closed semipositive and big $(1,1)$-form. Second, we construct a nef and big $(1,1)$-class whose polar locus is not closed.
topic: several-complex-variables
tags:
- pluripotential-theory
- positivity
- monge-ampere-equations
arxiv_id: 2612.39721v1
arxiv_url: https://arxiv.org/abs/2612.39721
arxiv_submitted: '2026-12-23'
arxiv_updated: '2026-12-23'
summary: 半正かつ巨大な形式に関する滑らかな近似と、巨大類の極集合の閉性を考える。非 Kähler 軌跡が高々一次元なら肯定的な結論を得る一方、任意の三次元以上で二つの反例を構成する。
abstract_en: We give negative answers to two questions of Eyssidieux, Guedj and Zeriahi by constructing counterexamples on projective manifolds of any dimension \(n\geq 3\). First, we show that a H\"older continuous $\omega$-plurisubharmonic function need not be the pointwise limit of a sequence of smooth $\omega$-plurisubharmonic functions when $\omega$ is a smooth closed semipositive and big $(1,1)$-form. Second, we construct a nef and big $(1,1)$-class whose polar locus is not closed.
summary_en: ''
abstract_ja: Eyssidieux–Guedj–Zeriahi の二つの問いを非 Kähler 軌跡の近傍での条件に帰着する。射影多様体上で、滑らかな近似列が二点の値を区別できない例と、極集合が閉でないネフかつ巨大な類の例を別々に与える。
abstract_source_url: https://arxiv.org/abs/2612.39721
license_name: Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)
license_url: http://creativecommons.org/licenses/by-sa/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.39721v1](https://arxiv.org/abs/2612.39721)
- **著者:** Xiangsen Qin
- **初回投稿日:** 2026-12-23
- **最終更新日:** 2026-12-23
- **主分類・副分類:** math.CV（主分類）、math.AG, math.DG
- **ライセンス:** [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](http://creativecommons.org/licenses/by-sa/4.0/)

## 要約

滑らかな半正形式 $\omega$ のもとで、$\omega$ 多重劣調和関数を同じ正値条件を保って滑らかに近似できるか。Qin は Hölder 連続な関数でも、各点収束する近似列すら存在しない例を構成する。

もう一つの問いは、最小特異性を持つポテンシャルの値が有限なら、その点の近くで局所有界かというものである。ネフかつ巨大な類でも、値が $-\infty$ になる集合が閉でない例がある。

いずれの反例も任意の複素次元 $n\ge3$ で得られる。一方、非 Kähler 軌跡の次元が高々一なら両方の問いに肯定的に答えられる。この条件は曲面で自動的に成り立つ。

## 背景と問題設定

$X$ を連結コンパクト Kähler 多様体とする。巨大類 $\alpha=[\theta]$ の滑らかな代表 $\theta$ について、$V\_\theta$ を零以下の $\theta$ 多重劣調和関数の上限とする。極集合と非有界軌跡は

$$
P(\alpha)=\lbrace V\_\theta=-\infty\rbrace ,\qquad
NB(\alpha)=\lbrace x\in X\mid V\_\theta\text{ is not locally bounded at }x\rbrace
$$

である。$Z$ のある開近傍で定義された $\theta$ 多重劣調和関数全体を $\mathcal P\_\theta(Z)$ と書く。

## 主結果

### 滑らかな減少近似（Theorem A）

滑らかな閉半正かつ巨大な $\omega$ について、大域的な減少近似がすべての $\omega$ 多重劣調和関数に対して可能であるための必要十分条件は次である。$E\_{\mathrm{nK}}([\omega])$ の各連結成分 $Z$ と有界な $v\in\mathcal P\_\omega(Z)$ ごとに、ある近傍で一様有界な滑らかな $\omega$ 多重劣調和関数列が $v$ に各点収束する。

三次元以上の射影的反例では、任意の滑らかな候補 $v$ に対して $v(o)=v(p)$ となる二点がある。構成した Hölder 連続な関数は $u(p)-u(o)=\log 2$ を満たすので、減少性を外しても近似はできない。

### 極集合と非有界軌跡（Theorem B）

$P(\alpha)=NB(\alpha)$ となる必要十分条件は、各連結成分 $Z\subset E\_{\mathrm{nK}}(\alpha)$ の各点 $x$ で、$v(x)>-\infty$ となる $v\in\mathcal P\_\theta(Z)$ があれば、$Z$ 上で $x$ の近くで有界な制限を持つ $w\in\mathcal P\_\theta(Z)$ が存在することである。

反例では $P(\alpha)$ が射影束の切断の稠密な真部分集合になる。$NB(\alpha)$ は閉なので両者は一致しない。滑らかな正の体積形式に対応する最小特異性の解 $u$ についても、$e^u$ の零点集合が閉でなく、連続性が破れる。

## 証明の見取り図

§3 では Kiselman の最小値原理と三円定理を使い、包絡の連続性と局所有界性を非 Kähler 軌跡上で判定する。§4 の二点の構成には稠密なモノドロミーを持つ平坦直線束と曲線の接触を使う。§5 ではファイバー方向の平行移動と Baire の定理を使い、曲面上のネフ類の極集合を射影束上の巨大類の例へ移す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.39721)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.39721v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems A, B、Questions 41–42、Corollary 4.1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.39721v1
- **確認したライセンス:** [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](http://creativecommons.org/licenses/by-sa/4.0/)
- **source\_scope:** Abstract and Introduction
