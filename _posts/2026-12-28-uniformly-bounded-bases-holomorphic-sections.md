---
layout: paper
title: Uniformly bounded orthonormal bases of holomorphic sections
title_ja: 正則切断の一様有界な正規直交基底
authors: Jingzhou Sun
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: Let $X$ be a compact complex projective manifold and let $L\to X$ be a holomorphic line bundle with a smooth Hermitian metric $h$ of strictly positive curvature. Fix a smooth positive volume form $d\nu$ on $X$. We prove that for every integer $p\ge1$, the space $H^0(X,L^p)$ admits an orthonormal basis with respect to $h^p$ and $d\nu$ whose elements have supremum norms bounded by a constant depending only on $X,L,h$ and $d\nu$. This answers a question of Shiffman and gives a geometric solution to Rudin's homogeneous basis problem in every dimension. The key is to construct localized orthogonal blocks at successively larger scales. At each stage, we reduce the norms of the evaluation maps on the remaining subspace at the points of a finite mesh that controls the supremum norm. At the same time, we retain enough local dimension to repeat the construction. We then choose signs within each block and apply a single Fourier transform to all the blocks and the final remainder.
topic: several-complex-variables
tags:
- positivity
arxiv_id: 2612.40884v1
arxiv_url: https://arxiv.org/abs/2612.40884
arxiv_submitted: '2026-12-24'
arxiv_updated: '2026-12-24'
summary: 正の直線束の各テンソル冪について、すべての基底ベクトルの上限ノルムを次数によらず抑えた正規直交基底を構成する。従来は切断空間の大部分を占める正規直交系で得られていた一様評価を、基底全体で実現する。
abstract_en: ''
summary_en: The question is how evenly one can distribute the mass of every member of an orthonormal basis of holomorphic sections. Sun builds localized groups of sections while controlling point evaluations on the orthogonal complement. A signed Fourier transform combines these groups into a full basis with a bound independent of the tensor power.
abstract_ja: コンパクト複素射影多様体上で、正曲率の滑らかな計量をもつ直線束と滑らかな正の体積形式を固定する。各冪の正則切断空間で、二乗積分に関して正規直交し、点ごとの長さにも共通の上界がある基底が存在する。射影空間に適用すると球面上の斉次正則多項式に関する Rudin の問題の解が得られる。
abstract_source_url: https://arxiv.org/abs/2612.40884
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.40884v1](https://arxiv.org/abs/2612.40884)
- **著者:** Jingzhou Sun
- **初回投稿日:** 2026-12-24
- **最終更新日:** 2026-12-24
- **主分類・副分類:** math.CV（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

正の直線束の冪を高くすると正則切断の空間は大きくなる。二乗積分を 1 に規格化しても、切断の長さはある点の近くに集中し得る。基底の選び方によって、すべての基底ベクトルについてこの集中を避けられるだろうか。

著者は固定した計量と体積形式に対して、各次数で正規直交基底を選び、その全要素の上限ノルムを一つの定数で抑えられると述べる。これは Shiffman の問いに答える結果である。

射影空間の超平面束に特殊化すると、各次数の斉次正則多項式を単位球面上で測る問題になる。次数の異なる空間を混ぜずに、各次数で基底全体が得られる。

## 背景と問題設定

$A\_p=H^0(X,L^{\otimes p})$、$N\_p=\dim\_{\mathbb C} A\_p$ とする。Shiffman は次元の一定割合を占める一様有界な正規直交系を構成し、Marzo と Ortega-Cerdà は任意の固定した $\varepsilon>0$ に対し $(1-\varepsilon)N\_p$ 以上の個数に達した。残りの空間の基底を任意に足すと上界を失い得る。

## 主結果

### 全次数に共通する上界（Theorem 1.1）

連結コンパクト複素射影多様体 $X$ 上の豊富な直線束 $L$ に滑らかな正曲率計量 $h$ を入れ、滑らかな正の体積形式 $d\nu$ を固定する。定数 $C=C(X,L,h,d\nu)$ が存在し、すべての $p\ge 1$ で $A\_p$ の基底を
$$
\int\_X h^p(s\_{p,j},s\_{p,k})\thinspace d\nu=\delta\_{jk},\qquad
\sup\_{x\in X}|s\_{p,k}(x)|\_{h^p}\le C\quad(1\le k\le N\_p)
$$
となるように選べる。

$X=\mathbb P^{d-1}$、$L=\mathcal O(1)$ に Fubini–Study 計量と規格化した体積形式を入れる。斉次多項式 $F$ の定める切断の長さは $|F(z)|/\Vert z\Vert ^p$ であり、Hopf 写像を通じて球面上の上限ノルムも内積も保存される。これが Rudin の問題への応用である。

## 証明の見取り図

上限ノルムを制御する有限個の標本点を選び、Bergman 核の減衰を利用して局在した切断を群ごとに直交化する。直交補空間での各標本点の評価写像を小さくしながら、次の尺度で作業を続けられるだけの局所的な次元を残す。

最後に各群の内部で符号を選び、残りの空間を含めた全体に一度だけ Fourier 変換を施す。各段階の寄与は $0<q<1$ に対し定数倍を除いて $(j+1)q^{j/4}$ で抑えられるため、段階数が増えても和は有界に保たれる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.40884)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.40884v1) — §1, pp. 1–5
- **Introduction中で言及された主要結果:** Theorem 1.1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.40884v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
