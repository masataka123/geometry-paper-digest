---
layout: paper
title: Birational critical slopes and cone duality
title_ja: Hessian商の双有理臨界スロープと錐の双対性
authors: Gao Chen, Junbang Liu, Sijie Nie, Santai Qu
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.AG
- math.CV
arxiv_abstract: We study generalised Hessian quotient equations associated to two right-Noetherian polynomials in strict proper position. We prove that the critical Hessian quotient for currents can be computed using intersection numbers on all of its birational models. As a corollary, we extend Tosatti's transcendental Morse inequality to the $d$-volume and prove a duality theorem for the $d$-pseudoeffective cone.
topic: differential-geometry
tags:
- positivity
- pluripotential-theory
- birational-geometry
arxiv_id: 2612.19755v1
arxiv_url: https://arxiv.org/abs/2612.19755
arxiv_submitted: '2026-12-12'
arxiv_updated: '2026-12-12'
summary: 一般化された複素Hessian商について、カレントを用いる臨界スロープと双有理モデル上の交点数から求めるスロープの一致を示す。低い次数では最高次数の問題による近似を通して、擬有効錐と可動錐の双対性を拡張する。
abstract_en: ''
summary_en: The authors compute an analytic threshold for Hessian quotient equations from intersections on modifications. A separate approximation argument handles polynomials of degree below the dimension of the manifold. Applied to powers of a single variable, the comparison gives a formula for Hessian volume and leads to a duality of cones.
abstract_ja: 二つの多項式から定まる方程式に対し、正カレントによる臨界値の達成と、次数を引き上げた問題の臨界値の収束を調べる。特別な多項式を選ぶと、Hessian体積を絶対連続部分の密度の下界によって表せる。
abstract_source_url: https://arxiv.org/abs/2612.19755
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.19755v1](https://arxiv.org/abs/2612.19755)
- **著者:** Gao Chen, Junbang Liu, Sijie Nie, Santai Qu
- **初回投稿日:** 2026-12-12
- **最終更新日:** 2026-12-12
- **主分類・副分類:** math.DG（主分類）; math.AG, math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

Kähler多様体上のJ方程式では、滑らかな解を期待できない場合にも、双有理モデル上の類を動かしてスロープの下限を考えられる。本論文はこの考えを複素Hessian型の方程式に広げる。

複素次元 $n$ のコンパクトKähler多様体 $(X,\omega)$ と、同じ次数 $d$ のモニックなright-Noetherian多項式 $f\_1,f\_2$ をとる。両者には論文のDefinition 2.2の厳密な位置関係 $f\_2\prec f\_1$ を仮定する。

カレントを使う解析的な臨界値 $s\_{\mathrm{an}}$ と、変更上で交点数を使う臨界値 $s\_{\mathrm{bir}}$ が比較の対象となる。次数が次元より小さいとき、変更で縮約される曲線上の正値性の扱いが問題となる。

## 主結果

### 最高次数での達成（Theorem 1.1）

$d=n$ で $[\chi]$ が $(f\_2,\omega)$-bigならば $s\_{\mathrm{an}}=s\_{\mathrm{bir}}<1$ となる。さらに $[\chi]$ に属する正カレント $T$ で、絶対連続部分がほとんど至る所で $f\_1-s\_{\mathrm{an}}f\_2$ に対応するFang–Ma–Gårding成分に入るものが存在する。

### 次数を上げた近似（Theorem 1.2）

$2\le d<n$ で $[\chi]$ が論文のDefinition 2.7の意味でQP-$(f\_2,\omega)$-bigであるとする。最高次数に持ち上げた組 $(f\_{1,T},f\_{2,T})$ は、十分大きな $T$ に対し平行移動後に先の定理の条件を満たす。対応する臨界値について
$$
s\_T\nearrow s\_{\mathrm{an}}=s\_{\mathrm{bir}}<1\qquad(T\to\infty)
$$
が成り立つ。

### 体積の二つの表示（Corollary 1.3）

$f\_1=x^d-1$、$f\_2=x^d$ とし、上のQP条件を仮定する。変更 $\pi:Y\to X$ と有効実因子 $D$ で $L=[\pi^\ast \chi]-[D]$ が $(x^d,\pi^\ast \omega)$-nefとなるものを動かすと、
$$
\operatorname{Vol}\_{d,\omega}([\chi])=\sup\_{(\pi,D)}\int\_Y L^d[\pi^\ast \omega]^{n-d}
$$
は正かつ有限となる。これを $\int\_X\omega^n$ で割った値は、準正カレント $T\in[\chi]$ が存在してほとんど至る所で
$$
T\_{\mathrm{ac}}\in\Gamma\_d,\qquad T\_{\mathrm{ac}}^d\wedge\omega^{n-d}\ge v\omega^n
$$
を満たす実数 $v$ の上限に等しい。ここで $\Gamma\_d$ は第 $d$ 次までの基本対称式がすべて正となる領域である。

### 錐の双対性（Theorem 1.4）

$d$-擬有効錐 $\mathcal E\_{d,\omega}$ と $d$-可動錐 $\mathcal M\_{d,\omega}$ はPoincaré対に関して互いに双対である。

## 証明の見取り図

Bergman正則化で $s\_{\mathrm{an}}\le s\_{\mathrm{bir}}$ を得る。逆向きには罰則項を付けた方程式の評価とLamari型の判定法を使う。低次数ではモデルを取り替え、$0\le k\le d$ の交点数 $\int\_Y L^k(\pi^\ast \omega)^{n-k}$ を同時に近似する。最後に質量集中法を使ってHessian体積のMorse不等式を導き、双対性に適用する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.19755)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.19755v1) — §1, pp. 2–4
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2, 1.4, Corollary 1.3, 式 (1.1)
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.19755v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
