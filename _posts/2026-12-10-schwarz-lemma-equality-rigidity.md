---
layout: paper
title: Rigidity for Schwarz lemmas on Kähler manifolds
title_ja: Kähler多様体のSchwarz補題の等号と交点不等式
authors: Haojie Chen, Kefeng Liu, Xiaolan Nie
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.CV
arxiv_abstract: We study equality at a point in the Schwarz lemmas of Yau, Royden, and Ni for holomorphic maps between K\"ahler manifolds. In the trace estimates we determine the rank and the induced metric on the local image. In Ni's metric estimate, when the source curvature bound is negative, equality of the two Hermitian forms at one point forces a totally geodesic homothetic immersion. We give a uniform trace gap on a fixed compact source and describe the directions of equality on a complex hyperbolic ball. Examples show the role of the K\"ahler hypothesis. Finally, we integrate the Schwarz calculation to give an intersection inequality with a correction from the divisorial zeros of the maximal minors of the differential.
topic: differential-geometry
tags:
- curvature
- positivity
- hyperbolicity
arxiv_id: 2612.14664v1
arxiv_url: https://arxiv.org/abs/2612.14664
arxiv_submitted: '2026-12-09'
arxiv_updated: '2026-12-09'
summary: 負の曲率上界をもつKähler多様体への正則写像について、Schwarz補題で一点に等号が成立した場合の像と誘導計量を記述する。さらに最大階数の小行列式の零因子が補正項として現れる交点不等式を示す。
abstract_en: ''
summary_en: A sharp differential bound for a holomorphic map leaves open what its image looks like at equality. The paper identifies the induced metric on that image and distinguishes trace equality from equality of Hermitian forms. It also records the divisorial loss of rank in an integrated inequality.
abstract_ja: 微分のトレースが最大になることと、Hermite形式全体が上界に一致することを区別する。前者では水平成分の計量と写像の階数が、後者では写像全体の相似剛性が決まる。
abstract_source_url: https://arxiv.org/abs/2612.14664
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.14664v1](https://arxiv.org/abs/2612.14664)
- **著者:** Haojie Chen, Kefeng Liu, Xiaolan Nie
- **初回投稿日:** 2026-12-09
- **最終更新日:** 2026-12-09
- **主分類・副分類:** math.DG（主分類）; math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

$f:(M,g)\to(N,h)$ をKähler多様体間の正則写像とする。Schwarz補題は曲率の仮定から微分の大きさを抑える。著者らはその評価が一点で鋭くなるときに生じる剛性を調べる。

トレースの等号では、異なる階数の例がありうる。核の直交補空間への平行射影を用いると、それぞれの階数で同じ形の計量公式が得られる。

一方、二つのHermite形式自体の一致は、負の曲率境界のもとで全測地的な相似はめ込みを与える。コンパクトな場合には微分の零点の情報も保って評価を積分できる。

## 主結果

### Yauの評価の等号（Theorem 1.2）

$M$ は完備、$\operatorname{Ric}\_g\ge kg$、標的の正則双断面曲率は $K<0$ 以下、$k<0$ とする。一点で $\operatorname{tr}\_g f^\ast h=k/K$ なら階数は恒等的に1であり、局所像は曲率 $K$ の全測地的正則曲線となる。

### Roydenの評価の等号（Theorem 1.4）

標的の上界を正則断面曲率の上界に弱め、$d>0$ を微分の最大複素階数とする。一点で $\operatorname{tr}\_g f^\ast h=2dk/((d+1)K)$ なら階数は一定で、局所像は正則断面曲率 $K$ の全測地的部分多様体である。$P$ を $(\ker df)^\perp$ への平行直交射影とすると、$f^\ast h=(2k/((d+1)K))g(P\cdot,P\cdot)$ となる。

### Niの計量評価（Theorem 1.6）

完備な始域の正則双断面曲率が下に有界で、正則断面曲率が $H\_g\ge K\_1$、$H\_h\le K\_2$、$K\_1,K\_2<0$ を満たすとする。一点で $f^\ast h=(K\_1/K\_2)g$ なら全域で同じ等式が成立し、写像は全測地的なはめ込みとなる。

### 基本対称式（Theorem 1.7）

$m=\dim\_{\mathbb C}M$ とし、$S\_r$ を固有値の第 $r$ 基本対称式とする。同じ曲率条件で $S\_r(g^{-1}f^\ast h)\le\binom mr(K\_1/K\_2)^r$ であり、一つの $r$ について一点で等号なら前定理と同じ相似剛性を得る。

### 標準束との交点（Theorem 1.10）

$M$ がコンパクトで $K\_M$ がnef、$df$ の像に沿う標的の双断面曲率が非正、$H\_h\le K\_2<0$ とする。$R\_d$ を微分の最大階数の小行列式の共通零点の因子部分、$c\_d=-2/((d+1)K\_2)$ とすると
$$
K\_M^m\ge\left(\frac1{2\pi c\_d}\right)^d\binom md[f^\ast \omega\_h]^d\cdot K\_M^{m-d}+\frac md R\_d\cdot K\_M^{m-1}.
$$
$\operatorname{Ric}(\omega)=-\omega$ のKähler–Einstein計量があり、$d\ge2$ で等号なら、写像は階数 $d$ の全測地的写像である。

### 体積とHodge束への帰結（Corollaries 1.8, 1.11）

正則断面曲率 $-1$ の同次元コンパクト複素双曲多様体の間では、正の写像度について $\deg(f)\operatorname{Vol}(N)\le\operatorname{Vol}(M)$ であり、等号は等長被覆を特徴づける。Siegelモジュラー多様体への写像では、最大微分階数を $d$、その像に属する対称行列の階数の上界を $r$、$T=\min\lbrace 2dr/(d+1),g\rbrace $ とすると、Hodge直線束 $\lambda$ に対して
$$
K\_M^m\ge\binom md(2d/T)^d c\_1(f^\ast \lambda)^d\cdot K\_M^{m-d}+\frac md R\_d\cdot K\_M^{m-1}
$$
を得る。ここで $M$ はコンパクトKählerで $K\_M$ はnefとする。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.14664)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.14664v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.2, 1.4, 1.6, 1.7, 1.10, Corollaries 1.8, 1.11
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.14664v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
