---
layout: paper
title: Projective Realizations of Kähler Groups
title_ja: Kähler群を滑らかな射影曲面の基本群として実現する
authors: Tianshu Jiang, Jiayu Li
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We prove that every K\"ahler group is the fundamental group of a smooth connected complex projective surface. The main step concerns a surjective holomorphic map \(f\colon M\to B\) with connected fibres from a connected compact K\"ahler manifold to a smooth projective variety. If the fundamental group of a general smooth fibre has virtually abelian image in \(\pi_1(M)\), then \(\pi_1(M)\) is projective. A very general smooth fibre of the algebraic reduction is special in the sense of Campana. OpenAI recently proved that every special compact K\"ahler manifold has virtually abelian fundamental group, so the fibre hypothesis holds.
topic: algebraic-geometry
tags:
- fundamental-groups
- hodge-theory
arxiv_id: 2611.39577v2
arxiv_url: https://arxiv.org/abs/2611.39577
arxiv_submitted: '2026-11-29'
arxiv_updated: '2026-12-10'
summary: 任意の連結コンパクトKähler多様体の基本群を、滑らかな連結複素射影曲面の基本群として実現する。代数的還元のファイバーから来る部分群に着目し、有限指数の可換部分群をもつという条件から射影的な実現を構成する。
abstract_en: ''
summary_en: Jiang and Li construct a projective model for the fundamental group of a compact Kähler manifold fibred over a projective base. The hypothesis concerns only the image of the fibre group in the total space. Applied to an algebraic reduction, this construction gives a surface realization after taking a complete intersection.
abstract_ja: 射影多様体への正則写像について、一般ファイバーの基本群の像がほとんど可換なら、全空間の基本群を射影多様体上で実現できる。著者らはCampanaの特殊多様体に関する既知の定理を代数的還元に適用し、一般のKähler群をこの状況に帰着する。
abstract_source_url: https://arxiv.org/abs/2611.39577
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.39577v2](https://arxiv.org/abs/2611.39577)
- **著者:** Tianshu Jiang, Jiayu Li
- **初回投稿日:** 2026-11-29
- **最終更新日:** 2026-12-10
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

連結コンパクトKähler多様体の基本群をKähler群という。与えられたKähler群を滑らかな複素射影多様体の基本群として実現できるかが問題である。

元の多様体を滑らかな射影多様体へ変形できれば基本群は保たれる。しかしVoisinの例では、複素次元四以上で射影多様体と同じホモトピー型をもつことさえ妨げられる。

著者らは基本群の拡大に注目する。射影的な底とファイバーから来る群を別々に扱い、アーベルスキームの有限被覆として所望の基本群をもつ多様体を作る。

## 主結果

### ファイバーの基本群の像に関する条件（Theorem A）

連結コンパクトKähler多様体 $M$ から滑らかな連結複素射影多様体 $B$ への全射正則写像 $f:M\to B$ が連結ファイバーをもつとする。一般の滑らかなファイバー $F$ に対し
$$
G=\pi\_1(M),\qquad K=\operatorname{im}(\pi\_1(F)\to G)
$$
とおく。$K$ が有限指数の可換部分群をもてば、滑らかな連結射影多様体 $Y$ で $\pi\_1(Y)\simeq G$ を満たすものが存在する。

### 射影曲面による実現（Corollary B）

任意の連結コンパクトKähler多様体 $X$ に対し、滑らかな連結複素射影曲面 $Y$ で $\pi\_1(Y)\simeq\pi\_1(X)$ を満たすものが存在する。

## 証明の見取り図

Theorem Aでは軌道体の底と有限ジェルブを用い、$K$ の有限指数自由可換部分群 $A$ を取り出す。$E=G/A$ とすると $G$ は半直積 $A\rtimes E$ に有限指数で埋め込まれる。重さ一のHodge構造の変動からこの半直積を基本群にもつアーベルスキームを構成し、$G$ に対応する有限被覆をとる。

Corollary Bでは代数的還元の不定性を解消する。非常に一般の滑らかなファイバーがCampanaの意味で特殊であることと、特殊なコンパクトKähler多様体の基本群に関するOpenAIの定理を用いてTheorem Aの仮定を得る。得られた射影多様体 $Z$ に対し、$Z\times\mathbb P^2$ 内の一般の完全交叉曲面をとり、Lefschetzの超平面定理を適用する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.39577)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.39577v2) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorem A, Corollary B
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.39577v2
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
