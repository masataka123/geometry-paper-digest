---
layout: paper
title: Debarre's ampleness conjecture for rational homogeneous spaces
title_ja: 有理等質空間に対する Debarre の豊富性予想
authors: Rong Du, Xinyi Fang
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $f\colon X\to Y$ be a finite surjective morphism of degree $d\geq 2$ from a smooth connected complex projective variety onto a rational homogeneous space of dimension $n$. We prove Debarre's ampleness conjecture for rational homogeneous spaces of Picard number one. More precisely, we show that the Tschirnhausen bundle $E_f$ twisted by the inverse of the ample generator of $\operatorname{Pic}(Y)$ is globally generated. As a consequence, the pullback $f^*\colon H^r(Y,\mathbb C)\to H^r(X,\mathbb C)$ is an isomorphism for $r\leq n-d+1$, extending Lazarsfeld's theorem for projective space to all generalized Grassmannians. For rational homogeneous spaces of arbitrary Picard number, we prove that $E_f$ is a quotient of a direct sum of fundamental line bundles. This establishes the $k$-ampleness conjecture of Kim and Manivel and yields a Barth-Lefschetz-Lazarsfeld type theorem.
topic: algebraic-geometry
tags:
- positivity
- vector-bundles-sheaves
- hodge-theory
arxiv_id: 2612.41786v1
arxiv_url: https://arxiv.org/abs/2612.41786
arxiv_submitted: '2026-12-25'
arxiv_updated: '2026-12-25'
summary: 有理等質空間の有限被覆に付随する Tschirnhausen 束の正値性を調べる。Picard 数が一なら豊富な生成元の逆で捻っても大域生成され、被覆の低次コホモロジーが底から決まる。
abstract_en: ''
summary_en: A finite cover gives a vector bundle by removing the trace summand from the direct image of its structure sheaf and taking the dual. Du and Fang generate this bundle using fundamental line bundles on the homogeneous base. For Picard number one the result gives a cohomological comparison in a range determined by the degree of the cover.
abstract_ja: 完全旗多様体に引き戻した有限被覆を Hodge 加群の直像から調べる。基本直線束の直和から Tschirnhausen 束への全射を構成し、Picard 数に応じて Debarre と Kim–Manivel の予想に答える。
abstract_source_url: https://arxiv.org/abs/2612.41786
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.41786v1](https://arxiv.org/abs/2612.41786)
- **著者:** Rong Du, Xinyi Fang
- **初回投稿日:** 2026-12-25
- **最終更新日:** 2026-12-25
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかな連結複素射影多様体から有理等質空間への有限全射 $f:X\to Y$ を考える。$f\_\ast \mathcal O\_X$ から底の関数を除いた部分の双対が Tschirnhausen 束 $E\_f$ である。

著者らは、底の Picard 数が一の場合に $E\_f$ が豊富であるという Debarre の予想を示す。実際には豊富な生成元を一つ差し引いても切断で全体を生成できる。

Picard 数が大きい場合には、射影の底から引き戻した被覆で $E\_f$ がファイバー上自明となり得る。この場合は複数の基本直線束を使って正値性を記述する。

## 背景と問題設定

$\dim Y=n$、$\deg f=d\ge 2$ とする。正規化したトレースにより $f\_\ast \mathcal O\_X\simeq\mathcal O\_Y\oplus E\_f^\vee$ と分解し、$E\_f$ の階数は $d-1$ となる。射影空間上の Lazarsfeld の定理を一般の $G/P$ に拡張する際には、$E\_f$ 自体が等質束とは限らないことが問題となる。

## 主結果

### Picard 数一の場合（Theorem 1.1）

豊富な生成元を $\mathcal O\_Y(1)$ とすると $E\_f(-1)$ は大域生成される。従って $E\_f$ は豊富である。

### コホモロジーの比較（Corollary 1.2）

同じ仮定のもとで、引き戻しは次の範囲で同型となる。
$$
f^\ast :H^r(Y,\mathbb C)\xrightarrow{\sim}H^r(X,\mathbb C),\qquad 0\le r\le n-d+1.
$$

### 一般の Picard 数（Theorem 5.2）

$Y=G/P\_I$ の各射影 $Y\to G/P\_i$ に対応する基本直線束を $L\_{\lambda\_i}$ とする。評価写像

$$
\bigoplus\_{i\in I} H^0(Y,E\_f\otimes L\_{-\lambda\_i})\otimes L\_{\lambda\_i}\longrightarrow E\_f
$$

は全射である。従って $k\_Y=\max\_{i\in I}\dim(P\_i/P\_I)$ に対し $E\_f$ は $k\_Y$-豊富となる。

## 証明の見取り図

完全旗多様体 $\pi:G/B\to Y$ に引き戻した被覆で、定数 Hodge 加群の直像の最低 Hodge 部分は $\mathcal O\_{G/B}\oplus\pi^\ast E\_f$ となる。半単純性によって分解し、各成分の行列式からどの基本直線束の逆で捻れば大域生成されるかを判定する。Picard 数が一なら全成分に同じ捻りを使える。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.41786)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.41786v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorem 1.1, Corollary 1.2, Theorem 5.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.41786v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
