---
layout: paper
title: Kähler Hyperbolic Models of Surfaces
title_ja: 弱Kähler双曲曲面の退化集合と標準的な縮約
authors: Francesco Bei, Simone Diverio, Stefano Trapani
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.CV
arxiv_abstract: We show that every bimeromorphic class of weakly K\"ahler hyperbolic surfaces contains a unique distinguished normal surface, its K\"ahler hyperbolic model, obtained by contracting the degeneracy set of any smooth surface of the class. This is the analogue, for weak K\"ahler hyperbolicity, of the canonical model of a surface of general type, of which it is a further contraction. The K\"ahler hyperbolic model is Kobayashi hyperbolic, its canonical divisor is ample in the sense of Mumford, and it is characterized by a universal property; it is smooth precisely when the class contains a K\"ahler hyperbolic surface. We then discuss whether the model is a K\"ahler space, which we prove under additional assumptions on its singularities, and we show by examples that the degeneracy set can be a smooth curve of arbitrary genus at least two.
topic: algebraic-geometry
tags:
- hyperbolicity
- birational-geometry
- complex-analytic-spaces
- positivity
arxiv_id: 2612.19777v1
arxiv_url: https://arxiv.org/abs/2612.19777
arxiv_submitted: '2026-12-12'
arxiv_updated: '2026-12-12'
summary: 弱Kähler双曲曲面の退化集合を縮約すると、双有理同値類から一意に決まる正規曲面が得られる。この曲面は小林双曲的であり、標準因子はMumfordの意味で豊富となる。
abstract_en: ''
summary_en: Blowing up a point destroys Kähler hyperbolicity by introducing a rational curve. Bei, Diverio and Trapani identify a normal surface that is independent of the smooth weakly Kähler hyperbolic representative. They distinguish the numerical positivity of its canonical divisor from the existence of a Kähler structure on the singular model.
abstract_ja: 普遍被覆上で有界な原始形式をもつ閉形式に注目し、ネフかつ巨大な双曲的類が共通して消える曲線を縮約する。得られるモデルを正則写像の分解で特徴づけ、特異点の近傍におけるポテンシャルの存在からKähler空間となる条件を与える。
abstract_source_url: https://arxiv.org/abs/2612.19777
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.19777v1](https://arxiv.org/abs/2612.19777)
- **著者:** Francesco Bei, Simone Diverio, Stefano Trapani
- **初回投稿日:** 2026-12-12
- **最終更新日:** 2026-12-12
- **主分類・副分類:** math.AG（主分類）; math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

Gromovの意味のKähler双曲性は、普遍被覆に引き戻すと有界な原始形式をもつKähler形式の存在をいう。点をブローアップすると例外曲線が有理曲線となるため、この性質は失われる。

コンパクトKähler曲面 $X$ で、同じ有界性を満たす滑らかな閉形式で表されるネフかつ巨大な類の錐を $W\_X$ とする。$W\_X\ne\varnothing$ が弱Kähler双曲性であり、これは双有理に不変である。

各類の零軌跡の共通部分 $Z\_X=\bigcap\_{\alpha\in W\_X}\operatorname{Null}(\alpha)$ を退化集合という。著者らはこれを縮約して、一般型曲面の標準モデルをさらに縮約した正規曲面を得る。

## 主結果

### モデルの一意性（Theorem A）

滑らかな弱Kähler双曲曲面 $X$ には $\operatorname{Exc}(\pi\_X)=Z\_X$ を満たす双有理射 $\pi\_X:X\to S\_X$ が存在する。同じ双有理同値類の滑らかな曲面 $Y$ からも $S\_Y\simeq S\_X$ が得られる。この類にKähler双曲曲面が存在することと $S\_X$ が滑らかなことは同値で、その場合 $S\_X$ は極小モデルに一致する。

### 標準因子の正値性（Theorem B）

$S=S\_X$ は小林双曲的である。極小解消 $\pi:Y\to S$ に対するMumford引き戻し $\pi^\ast K\_S$ はネフかつ巨大で、
$$
\operatorname{Null}(\pi^\ast K\_S)=Z\_Y=\operatorname{Exc}(\pi).
$$
特に $S$ が $\mathbb Q$-Gorensteinならば $K\_S$ は豊富な $\mathbb Q$-Cartier因子となり、$S$ は射影的である。

### 正則写像の分解（Theorem C）

別のKähler双曲モデルまたは任意次元のコンパクトKähler双曲多様体への $X$ からの正則写像は、$\pi\_X$ を通じて一意に分解する。同じ双有理同値類で退化集合を縮約する正規曲面の中で、$S\_X$ は他のすべてに双有理射をもつ。

### Kähler性の判定（Theorem D）

$S$ がKähler空間となるための必要十分条件は、極小解消上で零軌跡が $Z\_Y$ であるネフかつ巨大な実 $(1,1)$ 類が存在し、$Z\_Y$ の近傍で $\partial\bar\partial$ 完全になることである。各特異点で標準因子が局所的に有理Cartierであるか、特異点が藤木の意味で非退化なら十分である。

### 退化曲線の種数（Theorem E）

任意の整数 $g\ge2$ に対し、$Z\_X$ が種数 $g$ の滑らかな曲線となる例がある。そこでは $\pi\_1(Z\_X)\to\pi\_1(X)$ の像は自明で、$S\_X$ は射影的である。

## 証明の見取り図

退化集合の既約成分の交点行列が負定値となることから縮約を得る。別の滑らかなモデルからの例外集合と退化集合の一致が、縮約の一意性を与える。特異モデル上のKähler性には、交点数だけでは捉えられない局所的な完全性を藤木の判定法によって調べる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.19777)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.19777v1) — §1, pp. 2–6
- **Introduction中で言及された主要結果:** Theorems A–E
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.19777v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
