---
layout: paper
title: Classification of Fano Manifolds with Nef Tangent Bundle
title_ja: 接束がネフな Fano 多様体の分類
authors: Tianshu Jiang, Jiayu Li
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We propose a proof of the Campana-Peternell conjecture that every complex Fano manifold with nef tangent bundle is rational homogeneous. Our approach rests on two results concerning the rational cohomology rings of these manifolds. In Part I, we show that the graded rational cohomology ring of every such manifold $X$ is isomorphic to that of a rational homogeneous space $G/P$. We proceed by induction on the Picard number. In Picard number one, integration along minimal rational curves associates cohomology classes on $X$ with classes on the space $F_x$ of minimal rational curves through a general point $x$. A trace identity relates the failure of these classes to generate the even cohomology of $F_x$ to the presence of nilpotents in a specialization of its quantum cohomology. We overcome this obstruction by combining variations of quantum multiplication with the geometry of lifts of minimal rational curves to the cotangent bundle of $X$. In Part II, we show that the existence
  of such a ring isomorphism suffices to conclude that $X$ is rational homogeneous. We recover the faces of the nef cone from the top intersection polynomial and use the corresponding contractions to reduce the problem to Picard number one. Relations in the cohomology ring of $G/P$ then impose restrictions on the geometry of minimal rational curves on $X$ and their tangent directions, from which we deduce homogeneity.
topic: algebraic-geometry
tags:
- fano-varieties
- positivity
- vector-bundles-sheaves
arxiv_id: 2612.40929v1
arxiv_url: https://arxiv.org/abs/2612.40929
arxiv_submitted: '2026-12-24'
arxiv_updated: '2026-12-24'
summary: 接束がネフな複素 Fano 多様体は有理等質空間か。Jiang と Li は有理コホモロジー環の同型をまず構成し、その同型から等質性を導くという二段階の証明を提案する。
abstract_en: ''
summary_en: Jiang and Li propose a solution to the Campana–Peternell conjecture. Their first step identifies the cup product algebra with that of a flag variety. A separate recognition argument uses the geometry of contractions and minimal rational curves on the original Fano manifold.
abstract_ja: Campana–Peternell 予想を、次数付き有理コホモロジー環に関する二つの問題に分ける。第一部では Picard 数に関する帰納法と極小有理曲線の空間を使って環の構造を求める。第二部では最高次交点多項式から収縮を取り出し、極小有理曲線の接方向を調べて等質性を判定する。
abstract_source_url: https://arxiv.org/abs/2612.40929
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.40929v1](https://arxiv.org/abs/2612.40929)
- **著者:** Tianshu Jiang, Jiayu Li
- **初回投稿日:** 2026-12-24
- **最終更新日:** 2026-12-24
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

有理等質空間 $G/P$ では群の無限小作用が接束を大域生成する。従って接束はネフである。Campana と Peternell は、複素 Fano 多様体の中でこの数値的条件が有理等質空間を特徴付けると予想した。

Jiang と Li はこの予想に対する証明を提案している。最初に取り出すのは群作用ではなく、カップ積を含む有理コホモロジー環の情報である。Betti 数が一致しても原始類の間の関係式の係数は決まらないため、乗法の決定が一つの独立した問題になる。

次に、環の同型があるという仮定から出発し、元の多様体の等質性を導く。以下は著者らが提示した二段階の論証の概要であり、長い証明や付属の計算を独立に検証したものではない。

## 背景と問題設定

連結複素 Fano 多様体 $X$ で $T\_X$ がネフなものを CP 多様体と呼ぶ。すなわち、滑らかな射影曲線からの任意の射 $f\colon C\to X$ と商直線束 $f^\ast T\_X\twoheadrightarrow L$ に対して $\deg L\ge0$ が成り立つ。比較対象の $G$ は連結複素半単純代数群、$P$ は放物型部分群である。

## 主結果

### 有理コホモロジー環の同型（Theorem I）

著者らは、各 CP 多様体 $X$ に対し、ある有理等質空間 $G/P$ と次数付き単位的 $\mathbb Q$ 代数の同型

$$
H^\ast (X,\mathbb Q)\simeq H^\ast (G/P,\mathbb Q)
$$

が存在すると述べる。これが式 (M) である。等質空間の積も許し、整数係数への持ち上げや反標準類の像の指定は要求しない。

### 環からの等質性の判定（Theorem II）

式 (M) を満たす CP 多様体は有理等質空間である、というのが第二部の主張である。ここでも $X$ の Fano 性と接束のネフ性を仮定する。与えた環同型そのものを多様体の同型で実現するという主張とは区別する必要がある。

### Campana–Peternell 予想（Theorem III）

Theorem I が与える同型に Theorem II を適用すると、接束がネフな任意の複素 Fano 多様体が有理等質空間であるという結論になる。

## 証明の見取り図

Picard 数が一のとき、一般点 $x$ を通る極小有理曲線の空間 $F\_x$ に、曲線に沿う積分で $X$ の類を移す。これらが $F\_x$ の偶数次コホモロジーを生成するかという問題を、トレース恒等式により量子コホモロジーの特殊化における冪零元の問題に結び付ける。量子積の変分と余接束への曲線の持ち上げを併用するのが著者らの方針である。

Picard 数が二以上なら収縮の底とファイバーに帰納法を使える。ただし加群構造からはファイバーに由来する類同士の積が決まらない。二つの収縮の比較とネフ錐の面に対応する部分環の貼り合わせがこの段階を担う。

第二部では逆に最高次交点多項式からネフ錐の面を復元する。収縮を用いて Picard 数一に帰着し、環の関係式で極小有理曲線とその接方向を制約する。序論は二つの収縮の列挙と $E\_8$ の階数・正値性の判定に計算機を用いたことも明記している。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.40929)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.40929v1) — Introduction, p. 1、Part I 冒頭の概説, pp. 6–7
- **Introduction中で言及された主要結果:** Theorems I, II, III、式 (M)
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.40929v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
