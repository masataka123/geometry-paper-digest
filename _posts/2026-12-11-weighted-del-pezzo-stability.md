---
layout: paper
title: Numerical Classification and K-Stability of Weighted del Pezzo Surfaces
title_ja: 重み付きdel Pezzo超曲面の重みとK安定性
authors: Dasol Jeong, In-Kyun Kim, Joonyeong Won
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Using normal forms for the defining equations, we give an explicit numerical classification of quasi-smooth well-formed del Pezzo hypersurfaces in weighted projective three-space for all positive indices. We also determine their K-stability.
topic: algebraic-geometry
tags:
- k-stability
- fano-varieties
- singularities
arxiv_id: 2612.16086v1
arxiv_url: https://arxiv.org/abs/2612.16086
arxiv_submitted: '2026-12-10'
arxiv_updated: '2026-12-10'
summary: 重み付き射影三次元空間の準滑らかでwell-formedなdel Pezzo超曲面を、すべての正の指数について数値的に分類する。同じ分類の上でK安定性も決定し、厳密に半安定となる系列を区別する。
abstract_en: ''
summary_en: The weights of the ambient space constrain which del Pezzo equations can be quasi-smooth. The authors turn those constraints into an explicit list for every positive index. They then distinguish stable, polystable, strictly semistable and unstable cases within the resulting families.
abstract_ja: 定義方程式の標準形から、どの重みと次数が曲面を実現するかを判定する。K多重安定性はオービフォールドKähler–Einstein計量の存在に対応するため、重みによる計算から計量の存在問題にも答えが出る。
abstract_source_url: https://arxiv.org/abs/2612.16086
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.16086v1](https://arxiv.org/abs/2612.16086)
- **著者:** Dasol Jeong, In-Kyun Kim, Joonyeong Won
- **初回投稿日:** 2026-12-10
- **最終更新日:** 2026-12-10
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

$S\_d\subset\mathbb P(a\_0,a\_1,a\_2,a\_3)$ を次数 $d$ の超曲面とする。指数 $I=\sum\_i a\_i-d$ が正なら、随伴公式で反標準類が正となる。

重みだけを選んでも、座標軸に沿った特異性のために準滑らかさが成立しないことがある。著者らは定義式に現れうる単項式からこの障害を調べる。

こうして存在を確認した曲面に対し、安定性しきい値 $\delta(S)$ や既知の判定を用いてK安定性を定める。

## 主結果

### 数値的な存在判定（Theorem 1）

正の指数をもつ許容組は、線形錐、分裂次数の系列、$d=2a\_3$ の系列、$d=a\_0+2a\_3=a\_1+2a\_2$ の系列、および表に載る例外からなる。例えば分裂次数の場合には、重みの並べ替え後に $d=a\_2+a\_3=r\operatorname{lcm}(a\_0,a\_1)+\epsilon\_0a\_0+\epsilon\_1a\_1$ となる。ここで $r\ge0$ は整数、$\epsilon\_i\in\lbrace 0,1\rbrace $ であり、前二つと後二つの重みは交差する各組で互いに素である。

### K安定性の区別（Theorem 2）

線形錐では $\mathbb P^2$ だけがK多重安定である。Class 1の $S\_{2n}\subset\mathbb P(a,b,n,n)$ では $(a,b)=(1,1)$ がK多重安定、$(1,2)$ が厳密にK半安定である。他の許容組では
$$
6an>(a+b)(a+2n)
$$
がK多重安定性と同値で、成立しなければK不安定となる。Class 2と3は全てK不安定である。Class 6では $\delta(S)\ne1$ が従い、1との大小だけでK安定性を判定できる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.16086)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.16086v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1–2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.16086v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
