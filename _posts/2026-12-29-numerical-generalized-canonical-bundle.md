---
layout: paper
title: A numerical generalized canonical bundle formula
title_ja: 数値的同値による一般化標準束公式
authors: Cheng Zhang
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We introduce the notion of a numerical generalized lc-trivial fibration and establish a numerical analogue of Filipazzi's canonical bundle formula when the base is $\mathbb{Q}$-factorial. We work in the relative setting and allow real coefficients. As a key step in the proof, we establish a descent theorem for relatively nef divisors, which may be of independent interest.
topic: algebraic-geometry
tags:
- birational-geometry
- minimal-model-program
- positivity
- singularities
arxiv_id: 2606.09087v3
arxiv_url: https://arxiv.org/abs/2606.09087
arxiv_submitted: '2026-06-08'
arxiv_updated: '2026-12-25'
summary: 一般化対の対数標準因子が底の上で数値的に自明なとき、底が Q 分解的ならば数値的同値の意味で標準束公式が成り立つ。相対的にネフな因子を底に降ろす定理が鍵となる。
abstract_en: ''
summary_en: Zhang studies a canonical bundle formula in which the input is numerical triviality along a contraction. The main difficulty is to find a divisor class downstairs whose pullback gives the required class. A relative descent result for nef divisors supplies this step over a Q-factorial base.
abstract_ja: 実係数を許した相対的な設定で、判別因子とモジュライ部分を底に構成する。全空間の一般化対の特異点に関する条件も底に引き継がれる。降下の議論では特殊な曲線上でも交点数を比較する必要がある。
abstract_source_url: https://arxiv.org/abs/2606.09087
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2606.09087v3](https://arxiv.org/abs/2606.09087)
- **著者:** Cheng Zhang
- **初回投稿日:** 2026-06-08
- **最終更新日:** 2026-12-25
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

収縮射 $f:X\to V$ のファイバー上で対数標準因子が自明なとき、標準束公式はその因子を底の標準因子、判別因子、モジュライ部分で記述する。

著者は一般化対について、曲線との交点数だけから出発する。相対的な数値的自明性を仮定しても、底から引き戻すべき因子が初めから与えられているわけではない。

底が $\mathbb Q$ 分解的な場合にこの降下を扱い、Filipazzi の一般化標準束公式に対応する数値的な等式を得る。係数には実数を許す。

## 背景と問題設定

$X$ と $V$ を共通の基礎 $Z$ の上で考える。$D\equiv\_V0$ は $f$ で一点に写る全曲線に対する条件である。一方、$D\equiv\_Z f^\ast L$ を示すには、$V$ 上では曲線に写るが $Z$ 上で一点に写る曲線とも交点数を比較しなければならない。

## 主結果

### 数値的な標準束公式（Theorem 1.1）

一般化劣対 $(X/Z,B,\mathbf M)$ から正規な $\mathbb Q$ 分解的準射影多様体 $V$ への $Z$ 上の収縮射 $f$ をとる。$V$ の生成点上で一般化対数的標準であり、$K\_X+B+\mathbf M\_X\equiv\_V0$ ならば、底に一般化劣対 $(V/Z,B\_V,\mathbf N)$ が存在し、

$$
K\_X+B+\mathbf M\_X\equiv\_Z f^\ast (K\_V+B\_V+\mathbf N\_V)
$$

が成り立つ。全空間で一般化対、一般化 lc、一般化 klt という条件を課すと、それぞれ底でも成り立つ。

### 相対ネフ因子の降下（Theorem 1.2）

正規準射影多様体間の収縮射 $f:X\to V$ で $V$ は $\mathbb Q$ 分解的、$V\to Z$ は射影的とする。$Z$ 上ネフな実 Cartier 因子 $D$ が $D\equiv\_V0$ を満たせば、$V$ 上の実 Cartier 因子 $L$ で $D\equiv\_Z f^\ast L$ となるものが存在する。

## 証明の見取り図

$Z$ 上縮約される曲線 $R\subset V$ を固定し、$R$ を支配する曲線 $C\subset X$ について $(D\cdot C)/\deg(f|\_C)$ を比較する。相対ネフ性が制限で保たれることから、特殊な $R$ に対してもこの値が $C$ によらないことを示す。

$\mathbf M$ が生成ファイバー上で数値的に自明な場合は平坦化を経て降下定理を適用する。他の場合は森ファイバー空間の構造を使って相対次元に関する帰納法を行い、モジュライ部分の b-ネフ性も導く。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2606.09087)
- **Introduction:** [PDF](https://arxiv.org/pdf/2606.09087v3) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.1–1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2606.09087v3
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
