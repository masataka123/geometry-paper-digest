---
layout: paper
title: Curvature decay and metric rigidity on complete noncompact Kähler manifolds
title_ja: 完備非コンパクトKähler多様体の曲率減衰と計量の剛性
authors: Pang Xu, Sha Yao, Xin-An Ren
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We prove that, under intrinsic bounds of order $(1+r)^{-2}$ on holomorphic sectional curvature, a complete K\"ahler metric on a noncompact complex manifold is uniquely determined by its positive unnormalized holomorphic sectional curvature $Q$. The bounds are two-sided for the given metric, whereas a Hermitian metric with the same $Q$ need only satisfy a lower bound of this order in its own distance. On $\C$, we construct two complete nonisometric metrics with the same $Q$ whose holomorphic sectional curvatures have lower bounds of order $(1+r)^{-3}$ and upper bounds of order $(1+r)^{-2}$. These metrics are not even uniformly equivalent. For two complete K\"ahler metrics with the same $Q$, however, rigidity persists if the upper bounds remain of order $(1+r)^{-2}$ and the lower bounds of that order are weakened by a single logarithmic factor. The proofs combine length comparison with Schwarz estimates obtained from logarithmic distance cutoffs and weighted gradient--Hessian
  exhaustions. We also give a compactness criterion for slowly decaying positive holomorphic sectional curvature and prove comparison and rigidity results under negative curvature bounds in every complex dimension.
topic: differential-geometry
tags:
- curvature
- noncompact-kahler-geometry
arxiv_id: 2612.30166v1
arxiv_url: https://arxiv.org/abs/2612.30166
arxiv_submitted: '2026-12-18'
arxiv_updated: '2026-12-18'
summary: 正規化前の正則断面曲率はどのような条件で計量を決めるか。完備Kähler計量で正則断面曲率が距離の二乗に反比例する場合の剛性と、下界の減衰を速めた場合の反例を与える。
abstract_en: ''
summary_en: The quartic obtained by evaluating the Chern curvature on one vector does not include normalization by its length. Xu, Yao and Ren recover the metric from this quartic using a decay condition measured separately in each metric. A pair of examples on the complex line demonstrates the effect of weakening the lower bound.
abstract_ja: 同じ曲率四次形式をもつ二つの計量を、それぞれの距離で測った曲率の上下界のもとで比較する。両方が完備Kähler計量なら、下界を対数因子で弱めても一意性が保たれる。複素直線上では三乗の減衰を許すと一様同値性さえ失われる。
abstract_source_url: https://arxiv.org/abs/2612.30166
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.30166v1](https://arxiv.org/abs/2612.30166)
- **著者:** Pang Xu, Sha Yao, Xin-An Ren
- **初回投稿日:** 2026-12-18
- **最終更新日:** 2026-12-18
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

連結複素多様体 $M$ 上のHermitian計量 $q$ に対して、Chern曲率を $R\_q$ と書く。正則接ベクトル $v\ne0$ に対し

$$
Q\_q(v)=R\_q(v,\bar v,v,\bar v),\qquad H\_q(v)=Q\_q(v)/|v|\_q^4
$$

とする。二つの計量の $Q$ が一致しても、長さが異なれば正則断面曲率 $H$ は異なる。

非コンパクトな場合には、正の $Q$ の一致だけから計量の一意性は従わない。著者らは基点 $o\in M$ からの距離 $r\_q=d\_q(o,\cdot)$ を使い、無限遠での曲率の減衰に条件を課す。

下界が $(1+r\_q)^{-2}$ の場合と $(1+r\_q)^{-3}$ の場合には違いがある。後者では上界を二乗のまま保っても、$\mathbb C$ 上に一様同値でさえない完備計量の対が存在する。

## 主結果

### 二乗の減衰（Theorem 1.1）

$g$ が完備Kähler計量、$h$ がHermitian計量で $Q\_g=Q\_h$ とする。すべての非零方向で正定数を用いて

$$
\frac{c\_g}{(1+r\_g)^2}\leq H\_g\leq\frac{C\_g}{(1+r\_g)^2},
\qquad H\_h\geq\frac{c\_h}{(1+r\_h)^2}
$$

と評価できれば $g=h$ となる。$h$ の完備性は仮定しない。

### 重み付きの比較（Theorem 1.2）

$Q\_g=Q\_h$ である二つのHermitian計量について、正の連続関数 $\sigma$ に対し $H\_g\geq c\sigma$、$c>0$ とする。$g$ に関する非負連続な汲み尽くし関数があり、各点でその $C^2$ 級の上側支持関数 $\widetilde\Psi$ が複素Hessianと勾配の評価 $L\widetilde\Psi\leq C\sigma g$、$|\partial\widetilde\Psi|\_g^2\leq C\sigma$ を満たせば $g\leq h$ である。さらに定数 $L>0$ に対し $h\leq Lg$ なら $g=h$ となる。

### 積分条件（Theorem 1.3）

$g,h$ が完備Kähler計量で $Q\_g=Q\_h$ とする。各 $q=g,h$ について正の非増加 $C^1$ 関数 $k\_q$ が

$$
\sup\_{t\geq0}(1+t)^2 k\_q(t)<\infty,\qquad
\int\_1^\infty t k\_q(t)\thinspace dt=\infty
$$

を満たし、$H\_q\geq c\_q k\_q(r\_q)$ かつ正則双断面曲率 $B\_q\geq-A\_q/(1+r\_q)^2$ なら $g=h$ である。ここで $c\_q>0$、$A\_q\geq0$ とする。Corollary 1.4では $H\_q$ の二乗減衰の下界を $\log(e+r\_q)$ で割り、上界を保つ場合にも剛性が従う。

## 証明の見取り図

長さの比較で $h\leq Lg$ を確保し、同じ完備計量 $g$ を背景に両方向のSchwarz型評価を行う。対数的な切断関数により曲率下界と同じ減衰因子を残したまま誤差を小さくする。一般の重みでは $\int\_0^{r\_q} t k\_q(t)\thinspace dt$ を使い、積分の発散によって各劣位集合のコンパクト性を得る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.30166)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.30166v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.1–1.3、Corollary 1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.30166v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
