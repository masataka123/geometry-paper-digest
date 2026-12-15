---
layout: paper
title: Picard ranks and Hodge numbers of Calabi-Yau varieties
title_ja: Calabi–Yau多様体のPicard数とHodge数の一様有界性
authors: Kai Xu
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.DS
arxiv_abstract: We give two proofs of uniform bounds for the Picard number and all Hodge numbers of smooth projective strict Calabi-Yau threefolds. The first reduces the problem to finding a face of one nef cone whose dimension and codimension are both bounded. We control its dimension by maximizing a perturbation of the second Chern pairing and its codimension by counting the curves contracted on the face. The second applies in every dimension to smooth complex projective varieties with numerically trivial canonical class. A lower bound for normalized Seshadri constants away from a set of codimension at least two gives a bound on the image of cohomology under restriction to the complementary open set. The proof compares two pairings of a tensor of primitive classes using jets along the diagonal. In fixed dimension this bounds the Picard number and all $h^{p,1}$. In dimensions at most four it bounds all Betti numbers.
topic: algebraic-geometry
tags:
- calabi-yau-geometry
- hodge-theory
- positivity
- chern-classes
arxiv_id: 2611.30618v2
arxiv_url: https://arxiv.org/abs/2611.30618
arxiv_submitted: '2026-11-23'
arxiv_updated: '2026-12-12'
summary: 狭義Calabi–Yau三次元多様体のPicard数と全Hodge数の一様有界性を二通りに示す。任意次元では標準類が数値的に自明な滑らかな射影多様体について、余次元二以上の集合を除いても残るコホモロジーの次元を抑える。
abstract_en: ''
summary_en: Kai Xu gives two approaches to bounding the topology of strict Calabi–Yau threefolds. One controls the size and codimension of a face of the nef cone. The other bounds the rank of restriction to an open set in arbitrary dimension and applies whenever the canonical divisor is numerically trivial.
abstract_ja: ネフ錐の一つの面を第二Chern類との交点で選ぶ方法と、余次元一での局所正値性を用いる方法を与える。後者からは、固定した次元でHodgeダイヤモンドの外側二列に当たる成分が有界となり、次元四以下ではすべてのBetti数が有界となる。
abstract_source_url: https://arxiv.org/abs/2611.30618
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.30618v2](https://arxiv.org/abs/2611.30618)
- **著者:** Kai Xu
- **初回投稿日:** 2026-11-23
- **最終更新日:** 2026-12-12
- **主分類・副分類:** math.AG（主分類）; math.DS
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかな複素射影三次元多様体 $X$ が $K\_X\simeq\mathcal O\_X$ と $H^1(X,\mathcal O\_X)=H^2(X,\mathcal O\_X)=0$ を満たすとき、本論文では狭義Calabi–Yau三次元多様体と呼ぶ。

このクラスの多様体でPicard数を抑えるために、著者は一つのネフ錐の面に着目する。面の次元と余次元をともに抑えれば、錐全体が入る数値的因子類の空間の次元も抑えられる。

もう一つの方法では、開集合に制限しても消えないコホモロジーを一括して扱う。どちらもフロップで現れる部屋の有限性やMorrison–川又の錐予想を仮定しない。

## 主結果

### 三次元の一様上界（Theorem 1.1）

絶対定数 $R$ が存在し、すべての狭義Calabi–Yau三次元多様体で $\rho(X)\le R$ が成り立つ。全Hodge数も一様有界となる（Corollary 1.2）。

### 開集合への制限（Theorem 1.3）

各 $n$ に対して定数 $C\_n$ が存在する。$K\_X\equiv0$ を満たす滑らかな連結複素射影 $n$ 次元多様体 $X$ に対し、稠密開集合 $U\subset X$ を一つ選んで
$$
\operatorname{codim}\_X(X\setminus U)\ge2,\qquad
\sum\_{k=0}^{2n}\operatorname{rank}\left(H^k(X,\mathbb Q)\longrightarrow H^k(U,\mathbb Q)\right)\le C\_n
$$
とできる。すべての次数で同じ $U$ を使う点が重要である。

### 有界となる双次数（Corollary 1.4）

余次元二以上の集合に台をもつ類では両方のHodge指数が二以上になる。このため第二、第三コホモロジーは制限で失われない。Picard数と $\min\lbrace p,q,n-p,n-q\rbrace \le1$ のすべての $h^{p,q}(X)$ が次元だけで抑えられる。$n\le4$ なら全Betti数に上界がある。

## 証明の見取り図

豊富な整因子 $J$ を固定し、巨大な整因子 $A$ の中で $J^{n-1}\cdot A$ を最小にする。第一の方法では第二Chern類との対を摂動して面を選び、縮約曲線を数えて余次元を制御する。第二の方法では余接束の商の行列式にも適用できる評価から局所正値性を得る。対角線に沿うジェットを使って原始コホモロジー類のテンソルに対する二つの対を比較する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.30618)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.30618v2) — §1, p. 2
- **Introduction中で言及された主要結果:** Theorem 1.1, Corollary 1.2, Theorem 1.3, Corollary 1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.30618v2
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
