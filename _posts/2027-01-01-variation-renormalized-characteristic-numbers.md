---
layout: paper
title: Variation of characteristic numbers of strictly pseudoconvex domains
title_ja: 強擬凸領域の繰り込み特性数の変分
authors: Kengo Hirachi
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
- math.DG
arxiv_abstract: Using Fefferman's ambient metric, we derive a first variation formula for renormalized characteristic numbers of strictly pseudoconvex domains with pseudo-Einstein boundary. For deformations of the unit ball, we prove Takeuchi's conjecture that the Burns--Epstein invariant is a universal linear combination of generalized total $Q$-prime curvatures. In dimension 7, we show that the characteristic number of $c_2^2$ is not such a linear combination.
topic: several-complex-variables
tags:
- cr-geometry
- chern-classes
- curvature
arxiv_id: 2612.45057v1
arxiv_url: https://arxiv.org/abs/2612.45057
arxiv_submitted: '2026-12-28'
arxiv_updated: '2026-12-28'
summary: 擬 Einstein 接触形式を持つ強擬凸領域の境界を動かしたときの特性数の変分を、Fefferman の周囲計量を使って計算する。単位球の変形に対して Burns–Epstein 不変量に関する Takeuchi 予想を証明する。
abstract_en: ''
summary_en: Hirachi computes the boundary density governing the change of a renormalized curvature integral. Cancellation across successive degrees gives a deformation invariant and determines its value for deformations of the ball. A separate calculation on seven-dimensional boundaries shows that the characteristic number associated with the square of the second Chern class cannot be recovered in the same way.
abstract_ja: 繰り込んだ特性数の第一変分を境界上の密度で表し、次数の異なる Chern 形式に由来する項の相殺を示す。この関係から単位球の変形で Burns–Epstein 不変量を一般化全 Q プライム曲率の線形結合として記述する。一方、実7次元の境界では第二 Chern 形式の平方に由来する特性数には同様の表示がない。
abstract_source_url: https://arxiv.org/abs/2612.45057
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.45057v1](https://arxiv.org/abs/2612.45057)
- **著者:** Kengo Hirachi
- **初回投稿日:** 2026-12-28
- **最終更新日:** 2026-12-28
- **主分類・副分類:** math.CV（主分類）、math.DG
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

強擬凸領域の内部で曲率多項式を積分すると、境界で積分が発散することがある。境界の近くを切り取って得る積分の定数項から、繰り込んだ特性数を取り出す。

Hirachi は境界の変形に対する第一変分を共通の公式で表す。次数をまたいで特定の係数で足すと、変分がすべて打ち消し合う。

単位球を出発点とすれば、この和の値まで決まる。そこから Burns–Epstein 不変量の積分表示が従うが、すべての最高次の特性数が同じ形で書けるわけではない。

## 背景と問題設定

複素次元 $n+1\ge2$ の複素多様体 $X$ と滑らかな強擬凸領域 $\Omega\Subset X$ をとり、$M=\partial\Omega$ とする。$\tau\_j(A)=\operatorname{tr}((iA)^j)$ と書く。次数 $k\le n+1$ の斉次不変多項式 $F$ に対し、繰り込んだ接続の曲率の $(1,1)$ 成分 $W$ を用いて

$$
\mathcal I\_F(\Omega)=\operatorname{fp}\int\_\Omega\omega^{n+1-k}\wedge F(W)
$$

と定める。有限部分 $\operatorname{fp}$ は切断積分の展開の定数項である。$k\le n$ の場合には $\mathcal I\_F=\int\_M Q'\_F$ と表せる。

## 主結果

### 第一変分の密度（Theorem 1.1）

各境界が擬 Einstein 接触形式を持つ滑らかな強擬凸領域の族 $\Omega\_t$ で $\Omega\_0=\Omega$ とする。斉次 Fefferman 定義関数 $\boldsymbol r\_t$ を滑らかに選ぶ。$\tau\_1$ を含まない次数 $2\le k\le n+1$ の $F$ について

$$
\left.\frac{d}{dt}\right|\_{t=0}\mathcal I\_F(\Omega\_t)
=\frac{1}{n!(n+2)!}\int\_M\dot{\boldsymbol r}\thinspace \mathcal V\_F.
$$

$\mathcal N$ は標準束の零切断を除いた空間での $M$ の逆像とする。チルダを周囲計量の作用素に付け、$\widetilde\Lambda$ を周囲 Kähler 形式との外積の随伴とすると、式 (1.4) は

$$
\mathcal V\_F=\left.\widetilde\Delta^{n-k+2}\widetilde\Lambda^{k-1}
\left(\widetilde\Lambda F+\widetilde\Delta F'\_A{}^A-k\thinspace \widetilde\nabla^B{}\_A F'\_B{}^A\right)\right|\_{\mathcal N}.
$$

ここで $F,F'$ は周囲曲率で評価し、$\partial\_s F(T+sY)|\_{s=0}=iY\_A{}^B F'\_B{}^A(T)$ とする。積分は接触形式の選択に依存しない。

### 変形不変な和（Theorem 1.2）

$\widehat c\_j=(-2\pi)^{j-n-1}c\_j$、$\mathcal C=\sum\_{j=0}^{n+1}\mathcal I\_{\widehat c\_j}$ とおくと

$$
\frac{d}{dt}\mathcal C(\Omega\_t)=0,\qquad \sum\_{j=0}^{n+1}\mathcal V\_{\widehat c\_j}=0.
$$

### 単位球の変形（Corollary 1.3）

$\mathbb C^{n+1}$ の単位球から滑らかな強擬凸領域の族で到達できる $\Omega$ では $\mathcal C(\Omega)=\chi(\Omega)$ となる。最高次の項が $\chi(\Omega)+\mu(M)$ なので、Burns–Epstein 不変量は

$$
\mu(M)=-\sum\_{j=0}^n\int\_M Q'\_{\widehat c\_j}
$$

となる。これが単位球の変形に対する Takeuchi 予想の結論である。

### 実7次元での独立性（Theorem 1.4）

境界が実7次元のとき $\mathcal V\_1,\mathcal V\_{\tau\_2},\mathcal V\_{\tau\_3},\mathcal V\_{\tau\_2^2}$ は複素数体上で一次独立である。従って $c\_2^2$ の特性数は定数を加える自由を認めても一般化全 $Q$ プライム曲率の線形結合では表せない。

## 証明の見取り図

動く境界の寄与と内部の変分を対数項の係数として取り出し、部分積分で密度を得る。Bianchi 恒等式によって隣り合う次数の項が相殺する。独立性の証明では球を $2\operatorname{Re}w>|z|^2$ と表し、実調和多項式による変形で密度の主要項を比較する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.45057)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.45057v1) — §1, pp. 1–6
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2, 1.4、Corollary 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.45057v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
