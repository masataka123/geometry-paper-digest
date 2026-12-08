---
layout: paper
title: On Weyl divisors on blow-ups of products of projective spaces
title_ja: 射影空間の積のブローアップにおけるWeyl因子
authors: Olivia Dumitrescu, Yuqian Zhang
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: In this paper we study divisors on blow-ups of homogeneous products of projective spaces in general points. We introduce $(i)$ Weyl divisors and divisorial $(i)$ classes for $i\in \{-1,0,1\}$ using the theory of Dolgachev and Mukai of root systems and intersection pairing of divisors on such spaces. We generalize Noether's inequality, and following Nagata's original approach, we prove that the two concepts we introduce are equivalent for $i\in\{-1,0\}$. Moreover, we prove that the irreducibility condition from the definition of divisorial $(-1)$ classes can be replaced by the numerical condition of having non-negative intersection with all divisorial $(-1)$ classes of smaller degree via the Dolgachev-Mukai pairing.
topic: algebraic-geometry
tags:
- birational-geometry
arxiv_id: 2612.08319v1
arxiv_url: https://arxiv.org/abs/2612.08319
arxiv_submitted: '2026-12-04'
arxiv_updated: '2026-12-04'
summary: 一般の点で射影空間の積をブローアップした多様体で、Weyl群の軌道として定める因子と数値条件から定める因子類を比較する。型が−1または0のとき両者が一致し、低い多重次数の類との交点による判定も得られる。
abstract_en: In this paper we study divisors on blow-ups of homogeneous products of projective spaces in general points. We introduce $(i)$ Weyl divisors and divisorial $(i)$ classes for $i\in \{-1,0,1\}$ using the theory of Dolgachev and Mukai of root systems and intersection pairing of divisors on such spaces. We generalize Noether's inequality, and following Nagata's original approach, we prove that the two concepts we introduce are equivalent for $i\in\{-1,0\}$. Moreover, we prove that the irreducibility condition from the definition of divisorial $(-1)$ classes can be replaced by the numerical condition of having non-negative intersection with all divisorial $(-1)$ classes of smaller degree via the Dolgachev-Mukai pairing.
summary_en: ''
abstract_ja: 平面の例外曲線に関するNagataの対応を、高次元の積の因子に広げる。Cremona変換で次数を下げる不等式とDolgachev–Mukaiの対を用いて軌道を追跡する。
abstract_source_url: https://arxiv.org/abs/2612.08319
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.08319v1](https://arxiv.org/abs/2612.08319)
- **著者:** Olivia Dumitrescu, Yuqian Zhang
- **初回投稿日:** 2026-12-04
- **最終更新日:** 2026-12-04
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

$X$ を $(\mathbb P^{a-1})^{p-1}$ の一般の $s$ 点におけるブローアップとする。因子の類は各因子方向の次数と、中心にした各点での重複度をもつ。Weyl群はこれらのデータに作用する。

一つの定義は基本的な因子にWeyl群を作用させて得る軌道に基づく。もう一つは交点と有効性・既約性に着目する。一見異なる二つの定義をいつ交換できるかが論点である。

著者らは型 $i=-1,0$ で対応を証明する。その先にあるMori室と安定基底軌跡の室の一致は、序論では問いとして提示されている。

## 主結果

### Noether不等式の一般化（Theorem 1.2）

$d=\sum d\_i$、$d\_k=\max d\_i$ とし、$d\_i\ge0$、$d\ge m\_1\ge\cdots\ge m\_s\ge0$ とする。
$$
(a-1)d^2-\sum d\_i^2-\sum m\_j^2=c+e,\qquad ad-\sum m\_j=c+2
$$
を満たす整数 $-2\le c\le0$、$-2\le e\le1$ があり、$d=1$ の場合は $c+e<0$ とする。このとき $m\_1+\cdots+m\_a>(a-1)d-d\_k$ となる。足りない重複度は0とする。これによりCremona変換で次数を下げる段階が得られる。

### 二つの定義の一致（Theorem 1.3）

$i=-1,0$ について、divisorial $(i)$ classであることと $(i)$ Weyl因子であることは同値である。特に型 $-1$ の類は例外因子の軌道として記述できる。

### 軌道のたどり方（Theorem 1.4）

各 $(-1)$ Weyl因子は例外因子からWeyl群の元を順次作用させて得られ、中間の多重次数を狭義増加に選べる。

### 小さい次数との交点（Theorem 1.5）

$i=-1,0$ に対し、有効性と所定の数値条件に加え、より小さい正の多重次数のすべてのdivisorial $(-1)$ class $D'$ に対して $\langle D,D'\rangle\ge0$ を課せば必要十分となる。この対はDolgachev–Mukaiの対であり、既約性を直接調べる代わりに使える。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.08319)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.08319v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.2–1.5
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.08319v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
