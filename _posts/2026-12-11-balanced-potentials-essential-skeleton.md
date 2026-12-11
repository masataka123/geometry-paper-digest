---
layout: paper
title: Balanced metric potentials at the large complex structure limit
title_ja: 大複素構造極限におけるbalanced計量のポテンシャル
authors: Per Berglund, Tristan Hübsch, Vishnu Jejjala, Viktor Mirjanić, Challenger Mishra
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- hep-th
- math.AG
arxiv_abstract: We show that semi-discrete optimal transport on the essential skeleton determines the logarithmic exponents of the diagonal entries of the balanced matrix for almost all Calabi-Yau hypersurfaces in projective space at the large complex structure limit. We consider the family $\prod_i z_i=\tau P(z)$ in $\mathbb{P}^{n-1}$, where $P$ is homogeneous of degree $n$ and its zero locus is transverse to every coordinate stratum. At fixed monomial degree $k$, we prove that the monomial basis becomes asymptotically orthogonal as $\tau\to0$ and that the diagonal entries of the normalised balanced matrix satisfy $H_{\alpha\alpha}=|\tau|^{k f_\alpha+o(1)}$. The weights $f_\alpha$ are uniquely determined by requiring that their minimum be zero and that the Laguerre cells indexed by the monomials have equal volume on the skeleton. They are independent of $P$ and can be computed without solving the balanced equation on a smooth fibre. For elliptic curves, this construction proves the conjectured
  formula for the exponents. As $k\to\infty$, the weights converge uniformly to the Legendre dual of the semi-flat metric potential.
topic: differential-geometry
tags:
- calabi-yau-geometry
- monge-ampere-equations
- metric-limits
arxiv_id: 2612.10751v1
arxiv_url: https://arxiv.org/abs/2612.10751
arxiv_submitted: '2026-12-07'
arxiv_updated: '2026-12-07'
summary: 射影空間内のCalabi–Yau超曲面の退化で、balanced行列の成分が何次で消えるかを求める。次数を固定するとその指数は本質的骨格上の等体積分割で決まり、次数を上げると半平坦計量のポテンシャルの双対に収束する。
abstract_en: We show that semi-discrete optimal transport on the essential skeleton determines the logarithmic exponents of the diagonal entries of the balanced matrix for almost all Calabi-Yau hypersurfaces in projective space at the large complex structure limit. We consider the family $\prod_i z_i=\tau P(z)$ in $\mathbb{P}^{n-1}$, where $P$ is homogeneous of degree $n$ and its zero locus is transverse to every coordinate stratum. At fixed monomial degree $k$, we prove that the monomial basis becomes asymptotically orthogonal as $\tau\to0$ and that the diagonal entries of the normalised balanced matrix satisfy $H_{\alpha\alpha}=|\tau|^{k f_\alpha+o(1)}$. The weights $f_\alpha$ are uniquely determined by requiring that their minimum be zero and that the Laguerre cells indexed by the monomials have equal volume on the skeleton. They are independent of $P$ and can be computed without solving the balanced equation on a smooth fibre. For elliptic curves, this construction proves the conjectured
  formula for the exponents. As $k\to\infty$, the weights converge uniformly to the Legendre dual of the semi-flat metric potential.
summary_en: ''
abstract_ja: 退化する滑らかなファイバー上の行列方程式を、単体の境界から有限個の単項式への輸送問題に移す。座標部分空間との横断性があれば、対角成分の指数は超曲面を定める多項式の係数によらない。
abstract_source_url: https://arxiv.org/abs/2612.10751
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.10751v1](https://arxiv.org/abs/2612.10751)
- **著者:** Per Berglund, Tristan Hübsch, Vishnu Jejjala, Viktor Mirjanić, Challenger Mishra
- **初回投稿日:** 2026-12-07
- **最終更新日:** 2026-12-07
- **主分類・副分類:** math.DG（主分類）; hep-th, math.AG
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

$n\ge3$ とし、$\mathbb P^{n-1}$ 内の超曲面 $\prod\_i z\_i=\tau P(z)$ を考える。$P$ は次数 $n$ で、各座標射影部分空間への制限が恒等的に零でなく、その零点集合が滑らかであると仮定する。

balanced計量は切断空間上のHermite形式から得られる。退化の際には同じ次数の単項式でも尺度が異なる。著者はこの差を、骨格上のどこで各単項式が寄与するかに結びつける。

まず次数を固定して退化させ、次に次数を無限大に送る。この順序により、有限個の重みで表された情報から連続な計量ポテンシャルが得られる。

## 主結果

### 固定次数の極限（Theorem A）

次数 $k$ の基底単項式を $z^{k\alpha}$ と書き、その個数を $N$ とする。骨格 $B=\partial\Delta^{n-1}$ 上で $2\alpha\cdot y+f\_\alpha$ が最小となる各領域の測度を $1/N$ とし、$\min\_\alpha f\_\alpha=0$ とすると重みは一意である。$\max\_\alpha H\_{\alpha\alpha}=1$ と正規化したbalanced行列 $H$ と $G=H^{-1}$ に対し、
$$
H\_{\alpha\alpha}=|\tau|^{kf\_\alpha+o(1)},\qquad G\_{\alpha\alpha}=|\tau|^{-kf\_\alpha+o(1)}
$$
が成り立つ。$G$ の相関行列は単位行列に収束し、指数は $n,k$ だけで決まる。

### 次数を上げた極限（Theorem B）

次数 $k$ の単項式の格子点集合を $A\_k$ とする。双対単体境界上に連続関数 $f^\infty$ が存在し、$\max\_{\alpha\in A\_k}|f\_\alpha^{(k)}-f^\infty(\alpha)|\to0$ となる。この関数は骨格の半平坦計量のポテンシャルのLegendre双対である。

## 証明の見取り図

対数座標でCalabi–Yau測度を骨格上の測度に弱収束させる。balanced方程式が各単項式に割り当てる質量が等しいことを使い、極限で各領域が占める体積を決定する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.10751)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.10751v1) — §1.1–1.2, 特に式 (1.4), (1.6)–(1.9)
- **Introduction中で言及された主要結果:** Theorems A, B
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.10751v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
