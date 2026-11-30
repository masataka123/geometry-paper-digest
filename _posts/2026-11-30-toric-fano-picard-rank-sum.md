---
layout: paper
title: Toric Fano pairs with relatively large sum of Picard ranks
title_ja: Picard数の和が上界に迫る双対トーリックFano対
authors: Zhuang He
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.CO
arxiv_abstract: We classify polar pairs of Gorenstein toric Fano varieties of dimension $d$ whose Picard rank sum equals the minimum of the number of vertices and facets of the associated reflexive polytopes minus $d$. In view of the recently discovered upper bound on the Picard rank sum, these are the pairs closest to a simplicial-simple pair. We show that except for dimension three, one of the pair must have Picard rank one, which is an analogue to Eikelberg's result on simple polytopes. We show more properties of the facet complexity of a convex polytope under various polytope products.
topic: algebraic-geometry
tags:
- toric-geometry
- fano-varieties
arxiv_id: 2611.36446v1
arxiv_url: https://arxiv.org/abs/2611.36446
arxiv_submitted: '2026-11-26'
arxiv_updated: '2026-11-26'
summary: 反射的多面体とその極双対が与えるトーリックFano対で、Picard数の和が既知の上界より一つだけ小さい場合を分類する。三次元の特定の三角柱型を除くと、対の片側のPicard数は1になる。
abstract_en: ''
summary_en: He organizes polar Gorenstein toric Fano pairs by their distance from a Picard rank bound. The first step below equality severely restricts the nonsimplicial facets. A three-dimensional family accounts for the exceptional behavior of the Picard ranks.
abstract_ja: 上界で等号になると一方の多面体は単体的である。著者は等号から一段下がると単体でないファセットがどのように共存できるかを調べ、Picard数の条件をファセットの組合せ構造へ翻訳する。
abstract_source_url: https://arxiv.org/abs/2611.36446
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.36446v1](https://arxiv.org/abs/2611.36446)
- **著者:** Zhuang He
- **初回投稿日:** 2026-11-26
- **最終更新日:** 2026-11-26
- **主分類・副分類:** math.AG（主分類）; math.CO
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

反射的多面体を極双対に移すと、頂点とファセットの役割が入れ替わる。両側のトーリック多様体のPicard数を足すと、この二つの個数で決まる上界がある。

Heが着目するのは上界との差がちょうど1の場合である。この小さな差が、単体でないファセットの形と、複数のファセットが共有できる面の形を制限する。

その制約はPicard数にも戻ってくる。頂点数とファセット数の順序で対の向きを選べば、片側のPicard数が1を超えるのは三次元の明示的な組合せ型に限られる。

## 背景と問題設定

次元 $d$ の反射的多面体 $P$ のファセット数を $f$、頂点数を $v$ とする。極双対を $Q$ とし、二つの多様体のPicard数を $a,b$ とすると既知の上界は $a+b\le\min(f,v)-d+1$ である。本論文が分類するのはこの差が1の場合である。

## 主結果

### ファセットの形（Theorem 1.1）

$f\le v$ と向きを選ぶ。上界との差が1のとき、原論文の定理文は各ファセットの頂点数を $d+1$ または $d+2$ と記す。一方、同じ定理は三次元で三角形と一つの四角形をもつ型を明示する。頂点数の文言と列挙には整合しない点がある。分類の記述では、$d\ge4$ で非単体ファセットが二単体の自由和一つになる場合と、共通の面上の反復角錐となる場合に分かれる。

### Picard数と三次元の例外（Theorem 1.2）

$Q$ のファンで用いるアフィン関係の空間 $\mathrm{AD}(Q)$ の次元は通常1である。例外は三次元で、三角柱の一端または両端を三角錐でふさいだ組合せ型であり、その次元は2となる。$P$ 側のPicard数はこの例外で2、それ以外で1である。

## 証明の見取り図

ファン上のアフィン関係を用いると、上界との差は $\dim\mathrm{AD}(Q)+1-a$ に等しい。著者は各ファセットの複雑さとその重なりを調べ、この差が1のときに許される非単体ファセットを制限する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.36446)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.36446v1) — 第1節、pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.1–1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.36446v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
