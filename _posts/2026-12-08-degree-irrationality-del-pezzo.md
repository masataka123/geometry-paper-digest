---
layout: paper
title: The Degree of Irrationality of del Pezzo Surfaces
title_ja: 基礎体に依存するdel Pezzo曲面の非有理性次数
authors: Adam Logan, Anthony Várilly-Alvarado, David Zureick-Brown
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.NT
arxiv_abstract: 'For an irreducible variety $X$ over a field $k$, the degree of irrationality $\operatorname{irr}_k X$ is the minimal degree of a dominant rational map $X \dashrightarrow \mathbb{P}_k^{\operatorname{\dim} X}$. When $X$ is a curve, this is simply the gonality of $X$. We determine the possible degrees of irrationality of del Pezzo surfaces over an assortment of field types: number fields, local fields, finite fields, and arbitrary fields.'
topic: algebraic-geometry
tags:
- birational-geometry
- fano-varieties
arxiv_id: 2510.24665v2
arxiv_url: https://arxiv.org/abs/2510.24665
arxiv_submitted: '2025-10-28'
arxiv_updated: '2026-12-04'
summary: 体 $k$ 上のdel Pezzo曲面から射影平面への支配的有理写像の最小次数を調べる。可能な値を五つに絞り、基礎体の種類と曲面の次数ごとに実現可能性を整理する。
abstract_en: ''
summary_en: A surface may become rational after extending the ground field even when no birational plane parametrization exists over the original field. This paper measures that obstruction using the least degree of a dominant rational map to the plane. Del Pezzo surfaces admit just five possible values across all fields, with further restrictions at fixed degree and field type.
abstract_ja: 代数閉体上では有理な曲面でも、基礎体上で定義できる写像に限ると最小次数が上がる。著者らはdel Pezzo曲面について、その上昇に一様な制限を与える。
abstract_source_url: https://arxiv.org/abs/2510.24665
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2510.24665v2](https://arxiv.org/abs/2510.24665)
- **著者:** Adam Logan, Anthony Várilly-Alvarado, David Zureick-Brown
- **初回投稿日:** 2025-10-28
- **最終更新日:** 2026-12-04
- **主分類・副分類:** math.AG（主分類）; math.NT
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

曲線のgonalityは、射影直線への支配的写像の最小次数である。次元を上げたときの対応物が、同次元の射影空間への支配的有理写像の最小次数 $\operatorname{irr}\_k X$ である。

写像を定義する体を指定することが本質的である。種数0の曲線でも、基礎体上で射影直線と同型なら値は1、そうでない滑らかな円錐曲線なら2になる。

del Pezzo曲面は代数閉体上では有理なので、この不変量は1である。著者らは一般の基礎体へ移り、どの値まで増えうるかを問う。

## 主結果

### 可能な値の制限（Theorem 1.1）

任意の体 $k$ 上の次数 $d$ のdel Pezzo曲面 $X\_d$ に対して
$$
\operatorname{irr}\_k X\_d\in\lbrace 1,2,3,4,6\rbrace
$$
となる。一様上界6に加え、5が現れないことまで主張している。ここで $d$ は反標準類の自己交叉数で、写像の最小次数とは別の量である。

基礎体と $d$ を先に固定すれば選択肢はさらに減る。論文のTable 1は一般の体、数体、局所体、有限体を区別して可能な値を整理する。

## 背景と問題設定

幾何学的に有理な滑らかな射影曲面の双有理分類では、del Pezzo曲面と有理円錐束が基本的な場合として現れる。本結果はこのうち前者の算術的な非有理性を、有理写像の次数という双有理不変量で記述する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2510.24665)
- **Introduction:** [PDF](https://arxiv.org/pdf/2510.24665v2) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorem 1.1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2510.24665v2
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
