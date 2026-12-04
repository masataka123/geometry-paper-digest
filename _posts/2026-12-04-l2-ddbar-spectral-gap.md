---
layout: paper
title: An $L^2$-$\partial\overline\partial$-Lemma on a class of complete Kähler manifolds
title_ja: スペクトルギャップの下での完備ケーラー多様体の二乗可積分な二重微分補題
authors: Riccardo Piovani
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.CV
arxiv_abstract: We prove an $L^2$-$\partial\overline\partial$-Lemma involving smooth square integrable forms on complete K\"ahler manifolds, provided that the unique self-adjoint extension of the Hodge Laplacian on the Hilbert space of $L^2$-forms has a gap in its spectrum near zero. This generalises the classical $\partial\overline\partial$-Lemma on compact K\"ahler manifolds. We also prove that on complete K\"ahler manifolds the elliptic Aeppli and Bott-Chern Laplacians are essentially self-adjoint.
topic: differential-geometry
tags:
- l2-methods
- hodge-theory
- noncompact-kahler-geometry
arxiv_id: 2602.08831v2
arxiv_url: https://arxiv.org/abs/2602.08831
arxiv_submitted: '2026-02-09'
arxiv_updated: '2026-12-02'
summary: 完備ケーラー多様体でHodgeラプラシアンが対象次数にスペクトルギャップをもつとき、二乗可積分な閉形式の完全性を複素微分と二重微分のいずれでも判定できる。原始形式も二乗可積分に取れることが非コンパクトな場合の要点である。
abstract_en: ''
summary_en: On a noncompact space the existence of a primitive does not in itself give a square-integrable primitive. Piovani proves that several exactness tests coincide in a fixed degree under a gap in the Hodge spectrum. A related uniqueness result identifies the minimal and maximal realizations of the double differential.
abstract_ja: コンパクトケーラー幾何の二重微分補題を、二乗可積分形式の範囲で再構成する。零スペクトルと正のスペクトルとの分離を対象次数で仮定し、四階作用素のスペクトルと値域を調べて各種の完全性を結び付ける。
abstract_source_url: https://arxiv.org/abs/2602.08831
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2602.08831v2](https://arxiv.org/abs/2602.08831)
- **著者:** Riccardo Piovani
- **初回投稿日:** 2026-02-09
- **最終更新日:** 2026-12-02
- **主分類・副分類:** math.DG（主分類）; math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

非コンパクト多様体では、局所的な微分方程式を解けても解が無限遠まで二乗可積分とは限らない。そこで形式だけでなく、原始形式にも同じ積分条件を課して古典的な補題を問い直す。

完備性は微分作用素の定義域を比較する役割をもち、スペクトルギャップは閉包に入る解と実際に値域に入る解を比較する役割をもつ。二つの仮定の用途を区別するのが論文の構成である。

## 背景と問題設定

Bott–Chern および Aeppli コホモロジーは二つの複素微分を同時に扱う。一般のエルミート多様体では、これらに対応するラプラシアンの自己共役拡張を一意に選べるかも問題となる。

## 主結果

### 五つの完全性条件（Theorem 1.1）

完備ケーラー多様体の $k$ 次複素形式で自己共役 Hodge ラプラシアンがスペクトルギャップをもち、滑らかな二乗可積分 $k$ 形式 $\alpha$ が $\partial\alpha=\bar\partial\alpha=0$ を満たすとする。このとき
$$
\alpha=\partial\bar\partial\beta,\quad \alpha=\partial\gamma,\quad \alpha=\bar\partial\zeta,\quad \alpha=\partial\eta+\bar\partial\theta,\quad \alpha=d\lambda
$$
の五つの可解条件は同値である。ここで原始形式はすべて滑らかで二乗可積分であり、$\beta$ は次数 $k-2$、その他は $k-1$ である。

### 作用素の定義域（Theorem 1.2）

完備ケーラー多様体では、序論に挙げる四つの Aeppli・Bott–Chern 型ラプラシアンがコンパクト台の滑らかな形式からただ一つの自己共役拡張をもつ。特に $\partial\bar\partial$ の強閉拡張と弱閉拡張は一致する。この定理にはギャップを仮定しない。

## 証明の見取り図

ケーラー恒等式を利用して四階作用素と Dolbeault ラプラシアンの二乗を比較し、自己共役性を確保する。完全性条件を結ぶには Varouchas 型ラプラシアンのスペクトルギャップを示し、その値域についての情報を方程式の可解性に戻す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2602.08831)
- **Introduction:** [PDF](https://arxiv.org/pdf/2602.08831v2) — 序論、主定理とその証明方針。
- **Introduction中で言及された主要結果:** 五つの完全性条件（Theorem 1.1）、作用素の定義域（Theorem 1.2）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2602.08831v2
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
