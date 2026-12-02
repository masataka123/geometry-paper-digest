---
layout: paper
title: Maximal destabilization of direct image sheaves, Arakelov equality and Kobayashi geodesics
title_ja: 多重標準順像のArakelov等号とモジュライの測地線
authors: Tianzhi Hu, Xin Lü, Kang Zuo
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $f:X\to B$ be a projective semistable family of $n$-folds over a smooth projective complex curve with connected fibres. Put $E_\nu=f_*\omega_{X/B}^{\otimes\nu}$ and $d=\deg\omega_B(D)>0$, where $D$ is the reduced divisor of singular values. We prove the strict Arakelov inequality $\mu(W)<n\nu d/2$ for every subsheaf $W\subseteq E_\nu$ of $\rank W\ge2$. For families of curves of genus at least two, the Arakelov equality for a line bundle $L_\nu\subset E_\nu$ makes $B\setminus D$ a finite orbifold cover of a Teichm\"uller curve. The line $L_\nu$ is a power of a line in $E_1$ for odd $\nu$ and of a line in $E_2$ for even $\nu$. In higher dimension, the Arakelov equality for a line in $E_1$ shows that the classifying map $\varphi:B\setminus D\to\mathcal M$ is a Kobayashi totally geodesic curve where $\mathcal M$ is the moduli of the fibers of the smooth family $X^\circ:=f^{-1}(B\setminus D)\overset{f}{\to} B\setminus D$. For non-isotrivial fibrations of such curves over $\mathbb{P}^1$,
  we deduce that $\kappa(X)\ge1$ requires at least seven singular fibres and determine the graded canonical ring when there are six.
topic: algebraic-geometry
tags:
- vector-bundles-sheaves
- moduli
- hyperbolicity
- stability
arxiv_id: 2611.39609v1
arxiv_url: https://arxiv.org/abs/2611.39609
arxiv_submitted: '2026-11-29'
arxiv_updated: '2026-11-29'
summary: 半安定族の多重標準順像では、階数2以上の部分層がArakelov上界に達しないことを示す。等号を与える直線束を調べることで、曲線族のTeichmüller曲線と高次元のKobayashi測地線が現れる。
abstract_en: ''
summary_en: The Arakelov slope bound controls how fast pluricanonical forms vary in a family over a curve. Hu, Lü and Zuo determine the rank of a subsystem capable of attaining it. In relative dimension one the resulting line already comes from ordinary or quadratic differentials, with consequences for the classifying curve.
abstract_ja: 順像の傾きの上界をどの部分層が実現できるかを問う。最大傾きが上界に等しいとき最大不安定化部分束は一意な直線束となり、曲線族では多重標準形式の次数の偶奇に応じてその起源を特定できる。
abstract_source_url: https://arxiv.org/abs/2611.39609
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.39609v1](https://arxiv.org/abs/2611.39609)
- **著者:** Tianzhi Hu, Xin Lü, Kang Zuo
- **初回投稿日:** 2026-11-29
- **最終更新日:** 2026-11-29
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

曲線上の射影半安定族 $f:X\to B$ では、ファイバーの多重標準形式がつくるベクトル束の傾きに上界がある。著者らは等号に達する部分系の階数を決め、等号をモジュライ写像の幾何へ結びつける。

底は滑らかな射影曲線、ファイバーは連結で相対次元を $n$ とする。特異値の被約因子を $D$ とし、$d=\deg\omega\_B(D)>0$ と置く。対象は $E\_\nu=f\_\ast\omega\_{X/B}^{\otimes\nu}$ である。

## 背景と問題設定

傾き $\mu(W)=\deg(W)/\operatorname{rk}(W)$ は部分層に含まれる形式の変動を測る。上界の数値だけでは、等号を与える形式が複数独立に存在できるか、分類写像の像が特別な曲線になるかは分からない。

## 主結果

### 高階数における真の不等式（Theorem A）

$\nu\ge1$、$0\ne W\subset E\_\nu$ ならば
$$
\mu(W)\le\frac{n\nu d}{2},\qquad
\operatorname{rk}(W)\ge2\ \Longrightarrow\ \mu(W)<\frac{n\nu d}{2}.
$$
最大傾きが上界ならば、最大不安定化部分束がその次数をもつ唯一の直線束である。

### 曲線族で等号を与える微分（Theorem B）

滑らかなファイバーの種数が2以上の曲線族で $\mu\_{\max}(E\_\nu)=\nu d/2$ とする。奇数次なら最大部分束は $L\_1^{\otimes\nu}$ で $\deg L\_1=d/2$、偶数次 $\nu=2k$ なら $L\_2^{\otimes k}$ で $\deg L\_2=d$ である。いずれも滑らかな部分の分類像はTeichmüller曲線となる。

### 標準形式と測地線（Theorem C）

滑らかなファイバーの標準束は半豊富とし、偏極とヒルベルト多項式を固定した連結な精密モジュライ空間に普遍族があるとする。$L\subset E\_1$ が $\deg L=nd/2$ を満たせば分類像はKobayashi全測地的曲線である。相対次元も多重度も2以上の場合に同じ結論を予想するのがConjecture Dである。

### 特異ファイバーと標準環（Theorem E）

$\mathbb P^1$ 上の非等自明な半安定曲線族で種数が2以上なら、特異ファイバー数 $s\le5$ で $\kappa(X)=-\infty$ である。$s=6$ では標準環は $\mathbb C$、次数1の一変数多項式環、または次数2の一変数多項式環のいずれかであり、$\kappa(X)\ge1$ なら $s\ge7$ となる。

## 証明の見取り図

高階数の部分系から、ファイバー積の解消上にペンシルを構成し、多重標準形式の巡回被覆を用いて等号の可能性を制限する。曲線族の応用では、等号直線束のテンソル冪の記述が標準環の積に制約を与える。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.39609)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.39609v1) — §1、等号条件、Conjecture Dと標準環への応用。
- **Introduction中で言及された主要結果:** Theorems A, B, C, E。
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.39609v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
