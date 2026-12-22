---
layout: paper
title: Termination of flips for uniruled generalized log canonical pairs with positive dimensional maximal rationally connected fibration
title_ja: 最大有理連結商の底が正次元である単線織な一般化対のフリップの終止
authors: Phan Quoc Bao Tran
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: In this paper, we study the termination of flips for a projective NQC generalized log canonical pair $(X,B+\mathbf{M})$ of dimension $n$, in the case that $X$ is uniruled and the maximal rationally connected fibration of $X$ is over a variety of positive dimension $d$. We assume the termination of flips in dimension at most $n-1$. When $d = 1$, we prove that every sequence of $(K_X+B+M_X)$-flips terminates. When $d \geq 2$, we use the foliation of the fibration to prove that the special termination of foliations and the termination of foliated flips imply the termination of these flips. For fivefolds with rational boundary and rational nef part, we prove these two statements for every $d \geq 2$, and thus every sequence of these flips terminates.
topic: algebraic-geometry
tags:
- minimal-model-program
- foliations
- singularities
- birational-geometry
arxiv_id: 2612.30994v1
arxiv_url: https://arxiv.org/abs/2612.30994
arxiv_submitted: '2026-12-18'
arxiv_updated: '2026-12-18'
summary: 単線織だが有理連結でない多様体について、最大有理連結ファイブレーションの葉層を使ってフリップの終止を調べる。五次元では境界とnef部分が有理な一般化対に対して任意のフリップ列が止まる。
abstract_en: In this paper, we study the termination of flips for a projective NQC generalized log canonical pair $(X,B+\mathbf{M})$ of dimension $n$, in the case that $X$ is uniruled and the maximal rationally connected fibration of $X$ is over a variety of positive dimension $d$. We assume the termination of flips in dimension at most $n-1$. When $d = 1$, we prove that every sequence of $(K_X+B+M_X)$-flips terminates. When $d \geq 2$, we use the foliation of the fibration to prove that the special termination of foliations and the termination of foliated flips imply the termination of these flips. For fivefolds with rational boundary and rational nef part, we prove these two statements for every $d \geq 2$, and thus every sequence of these flips terminates.
summary_en: ''
abstract_ja: 射影的NQC一般化対数的標準対について、低次元の終止を仮定し、最大有理連結商の底が曲線なら終止を得る。底が二次元以上なら葉層の特別終止と葉層フリップの終止に帰着する。五次元の有理な場合には底の小平次元に制限を課さず結論を得る。
abstract_source_url: https://arxiv.org/abs/2612.30994
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.30994v1](https://arxiv.org/abs/2612.30994)
- **著者:** Phan Quoc Bao Tran
- **初回投稿日:** 2026-12-18
- **最終更新日:** 2026-12-18
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

極小モデルプログラムで、一つのフリップ列を最後まで追いかける問題を扱う。多様体が有理曲線で覆われるとき、一般点を通る有理曲線をまとめたファイバーが終止の議論に使える。

底が曲線なら、底を支配するフリップと特定の点の上にあるフリップを分ける。底が高次元になると、ファイバーに沿う接方向が定める葉層に着目する。

一般次元では葉層に関する仮定が残る。五次元で境界とnef部分が有理な場合には、必要な終止を確かめて無条件の結論に至る。

## 背景と問題設定

$(X,B+\mathbf M)$ を $n$ 次元の射影的NQC一般化対数的標準対とする。$\mathbf M$ はnef Cartier b因子の非負実結合で、$M\_X$ はその $X$ 上の跡である。単線織な $X$ の最大有理連結ファイブレーション $\varphi\colon X\dashrightarrow S$ に対し、$d=\dim S>0$、$r=n-d$ とおく。一般ファイバーは有理連結で、$S$ は単線織でない。

## 主結果

### 葉層への帰着（Theorem 1.2）

$d=1$ ならば任意の $(K\_X+B+M\_X)$ フリップ列が終止する。ここでは次元 $n-1$ 以下の射影的NQCで $\mathbb Q$ 分解的な一般化klt対の終止を仮定する。

同じ仮定のもとで $d\geq2$ とする。さらに対が $\mathbb Q$ 分解的で一般化kltであり、階数 $r$ の葉層の特別終止が成り立つとする。有限回の後のフリップは

$$
K\_{\mathcal F}+B+M\_X+N\_X
$$

に関するフリップとなる。$\mathcal F$ は $\varphi$ に伴う葉層であり、底から来るnef部分 $\mathbf N$ は $\kappa(S)\geq0$ なら零である。一般化葉層対はフリップの中心付近で対数的標準となる。

次元 $n$、階数 $r$ で特別終止と葉層フリップの終止の両方を仮定すれば、当初の一般化対数的標準対について終止が従う。

### 五次元の場合（Theorem 1.3）

$n=5$ で $B$ が有理因子、$\mathbf M$ の係数も有理ならば、$1\leq d\leq4$ のすべてで任意のフリップ列が止まる。底の小平次元が非負という仮定は要らない。

## 証明の見取り図

曲線上では関数体上の終止で水平なフリップを処理する。垂直なものは因子的負部分を使って有限個の点の上に絞る。

高次元の底では随伴因子の線形同値類を保って葉層の寄与を増やす。各閾値で特別終止を適用し、閾値の一様な隔たりから有限回で葉層フリップに移る。五次元では四次元上の階数一、二または余階数一の葉層に対する議論と、既知の四次元の終止を組み合わせる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.30994)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.30994v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorems 1.2, 1.3, Construction 1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.30994v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
