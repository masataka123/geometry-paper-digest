---
layout: paper
title: Nagata's conjecture and multipoint Seshadri constants via Newton--Okounkov bodies
title_ja: Newton–Okounkov体から見た永田予想と多点Seshadri定数
authors: Atsushi Ito
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We give an exposition of OpenAI's papers on multipoint Seshadri constants from the viewpoint of Newton--Okounkov bodies. In arbitrary dimension and characteristic, we give an explicit bound $r_0$ such that the $r$-point Seshadri constant attains the volume bound for every $r\geq r_0$. In particular, we deduce Nagata's conjecture in every characteristic.
topic: algebraic-geometry
tags:
- positivity
- birational-geometry
arxiv_id: 2612.12634v1
arxiv_url: https://arxiv.org/abs/2612.12634
arxiv_submitted: '2026-12-08'
arxiv_updated: '2026-12-08'
summary: 多点Seshadri定数が体積から来る上界に達するというOpenAIの結果を、Newton–Okounkov体の立場で整理する。任意標数で点数の明示的閾値を与え、平面曲線の重複度に対する永田の狭義不等式を導く。
abstract_en: ''
summary_en: For a polarized variety the top self-intersection sets a ceiling on simultaneous local positivity at many points. Ito tracks the numerical conditions in OpenAI’s interpolation arguments through Newton–Okounkov bodies. The resulting threshold applies in arbitrary characteristic and leads to the strict plane-curve inequality in Nagata’s conjecture.
abstract_ja: 幾何学的一般点でのジェット補間に必要な情報を、切断の付値の指数集合に移す。体積上界との等号から得る非狭義不等式と、平面曲線についての狭義不等式を区別する。
abstract_source_url: https://arxiv.org/abs/2612.12634
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.12634v1](https://arxiv.org/abs/2612.12634)
- **著者:** Atsushi Ito
- **初回投稿日:** 2026-12-08
- **最終更新日:** 2026-12-08
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

$X$ を代数閉体上の射影多様体、$L$ を豊富な直線束とする。$r$ 点で同時に課す消滅条件をどこまで正値性と両立させられるかを測るのが多点Seshadri定数である。

点を吹き上げて最高自己交叉を計算すると、上界 $(L^n/r)^{1/n}$ が現れる。論点はこの必要条件を、何点以上で等号として実現できるかである。

本稿では元の証明の数値条件を追跡し、次元・標数をまたいで使える閾値を記す。点の一般性は幾何学的生成点で定式化され、体が可算の場合にも意味をもつ。

## 主結果

### 最大性が成立する点数（Theorem 1.1）

$n=\dim X\ge2$ とし、$m\_0L$ が非常に豊富となる整数 $m\_0\ge1$ をとる。$X\simeq\mathbb P^n$ なら $r\_0=3^n$、それ以外では $r\_0=2^n m\_0^n L^n$ とおく。すべての $r\ge r\_0$ について $\varepsilon(X,L;r)=(L^n/r)^{1/n}$ である。標数0では $m\_0L$ の基点自由性で足りる。

### 平面での狭義不等式（Theorem 1.2）

任意の代数閉体 $K$ 上で $r\ge10$ とし、$(p\_1,\ldots,p\_r)$ を平面内の相異なる順序付き点の配置空間の幾何学的生成点とする。その点の体上で定義された非零有効平面曲線 $D$ は
$$
\sum\_{i=1}^r\operatorname{mult}\_{p\_i}D<\sqrt r\thinspace \deg D
$$
を満たす。$K$ が非可算なら非常に一般の $K$ 値の組にも適用できる。

## 証明の見取り図

切断に旗付値を適用し、その指数集合の漸近形をNewton–Okounkov体で読む。点と線形系を段階的に退化させて補間問題を単項式の問題に移し、元の証明が要求する点数を追跡する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.12634)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.12634v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.1–1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.12634v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
