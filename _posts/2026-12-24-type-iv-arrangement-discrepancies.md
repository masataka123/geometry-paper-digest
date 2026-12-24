---
layout: paper
title: 'The MMP singularities of GIT versus Baily-Borel compactifications, II: locally symmetric varieties of type IV'
title_ja: IV型領域の配置のコンパクト化と対数標準性
authors: Dali Shen
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We compare the logarithmic singularities of Baily-Borel compactifications and Looijenga compactifications of arithmetic arrangement complements in type IV domains. For an arithmetic quotient of dimension at least three, it is well-known that its Baily-Borel compactification, equipped with the full divisorial orbifold boundary, is log canonical with Kawamata log terminal interior. Assuming that the complement of the arrangement open set in its Looijenga compactification has codimension at least two, we show that every nonempty arrangement produces a non-log-canonical pair, although the pair remains Kawamata log terminal on the common open set. Whenever a period map identifies the arrangement compactification with a GIT quotient, the birational transformation from the GIT quotient to the Baily-Borel compactification turns a non-log-canonical GIT pair to a log canonical Baily-Borel pair. Applications include the plane sextic model of degree two K3 surfaces, the Shah-Sterk model
  of degree two numerically polarized Enriques surfaces, and the unigonal-hyperelliptic arrangement models of degree six and degree eight K3 surfaces.
topic: algebraic-geometry
tags:
- singularities
- birational-geometry
- moduli
arxiv_id: 2612.38639v1
arxiv_url: https://arxiv.org/abs/2612.38639
arxiv_submitted: '2026-12-23'
arxiv_updated: '2026-12-23'
summary: IV型領域の算術商について二つのコンパクト化の対数差異を比較する。超平面配置に由来する因子の差異を分岐指数まで含めて計算し、対数標準性が失われる場所を特定する。
abstract_en: ''
summary_en: An arrangement changes the polarization used to compactify an arithmetic quotient of a type IV domain. Shen computes the resulting discrepancy of each divisor over an interior intersection. The formula detects failure of log canonicity even though the common open locus remains klt.
abstract_ja: 配置補集合のLooijengaコンパクト化で境界が余次元2以上なら、空でない配置は対数標準でない対を与える。共通開集合での分岐係数を保ち、Baily–Borel側の対数標準対との違いを示す。
abstract_source_url: https://arxiv.org/abs/2612.38639
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.38639v1](https://arxiv.org/abs/2612.38639)
- **著者:** Dali Shen
- **初回投稿日:** 2026-12-23
- **最終更新日:** 2026-12-23
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

周期写像が与えるコンパクト化と幾何学的不変式論によるコンパクト化は同じ開集合を含んでいても、境界で異なる特異性を示す。

著者はIV型領域で超平面配置の交わりに対応する付値に注目し、二つのモデルの差異を明示的に比較する。

比較には分岐因子を所定の係数で付ける必要がある。結論が述べているのはこの境界を含めた対の特異性である。

## 背景と問題設定

次元 $n\ge3$ の算術商の Baily–Borel コンパクト化を $X^\ast $、配置補集合を $X^\circ$、その Looijenga コンパクト化を $\widehat X^\circ$ とする。$\Delta^\ast $ は分岐に由来するオービフォールド境界で、$\widehat\Delta$ は共通開集合に残る分岐因子の係数を保った閉包である。

## 主結果

### 配置因子の差異（Theorem 1.1）

$\widehat X^\circ\setminus X^\circ$ の余次元が2以上なら $K\_{\widehat X^\circ}+\widehat\Delta\sim\_{\mathbb Q} n\widehat A$ である。ここで $\widehat A$ は配置の偏極である。領域内部に交わる真の配置交叉 $L$ の余次元を $r\_L$ とし、対応する因子 $E\_L$ の一般点での分岐指数を $e\_L$ とすると

$$
a(E\_L,\widehat X^\circ,\widehat\Delta)=-1-\frac{n-r\_L}{e\_L},\qquad\dim g(E\_L)=r\_L-1
$$

となる。$g$ は共通モデルから配置のコンパクト化への射である。$r\_L\le n-1$ なので、配置が空でなければ差異は $-1$ を下回る。

## 証明の見取り図

Baily–Borel 側の差異は $r\_L/e\_L-1$ である。局所一意化被覆上で超平面に沿う一位の極を許すと偏極の引き戻しの差に係数 $1/e\_L$ が生じ、差異から $n/e\_L$ が引かれる。偏極付き周期写像によって配置側がGIT商と同定される場合、これがGIT側から対数標準な対への変化を説明する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.38639)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.38639v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorem 1.1, Corollary 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.38639v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
