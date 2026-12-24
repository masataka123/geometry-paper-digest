---
layout: paper
title: Green function estimates and local volume noncollapsing under $L^p$ volume density condition
title_ja: グリーン関数とケーラー計量の局所体積の最適下界
authors: Weiqi Zhang, Yashan Zhang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We prove an optimal local volume noncollapsing estimate, with a logarithmic correction, for compact K\"ahler manifolds under $L^p$ volume density condition.
topic: differential-geometry
tags:
- monge-ampere-equations
arxiv_id: 2612.37308v1
arxiv_url: https://arxiv.org/abs/2612.37308
arxiv_submitted: '2026-12-22'
arxiv_updated: '2026-12-22'
summary: コンパクトケーラー多様体で正規化体積密度の可積分性と混合交叉数から測地球の体積を評価する。対数補正の指数は密度が一様有界な場合にも改善できない。
abstract_en: ''
summary_en: The size of a small metric ball can be controlled through the distribution of the normalized Green function. Zhang and Zhang obtain a logarithmic loss at the Euclidean volume exponent without requiring a Ricci lower bound. Examples with bounded densities show why that loss persists.
abstract_ja: グリーン関数の絶対値が指定した閾値を超える集合の体積を抑え、そこから小さな測地球の体積下界を得る。コンパクト多様体上の計量列を構成し、二つの評価の鋭さを示す。
abstract_source_url: https://arxiv.org/abs/2612.37308
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.37308v1](https://arxiv.org/abs/2612.37308)
- **著者:** Weiqi Zhang, Yashan Zhang
- **初回投稿日:** 2026-12-22
- **最終更新日:** 2026-12-22
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

複素次元 $n$ のケーラー計量で半径 $R$ の球の体積を下から評価したい。計量を動かすとき、ユークリッド空間の次数 $2n$ にどこまで近づけるかが問題である。

著者らは $R^{2n}$ に対数因子を組み合わせて一様下界を得る。密度の可積分指数を大きくしても、この因子は一般には除けない。

証明の中心はグリーン関数の分布の評価である。体積の反例から逆にグリーン関数の評価の改善にも限界があると分かる。

## 背景と問題設定

連結コンパクトケーラー多様体 $(X,\omega\_X)$ の複素次元を $n\ge2$ とする。$V\_\omega=\int\_X\omega^n$、$d\mu\_\omega=\omega^n/V\_\omega=f\omega\_X^n$ とおく。$A,K>0$、$1<p\le\infty$ を固定し、$\int\_X\omega\wedge\omega\_X^{n-1}\le A$、$\Vert f\Vert \_{L^p(X,\omega\_X^n)}\le K$ を仮定する。

## 主結果

### 局所体積の下界（Theorem 1.1）

任意の $x\in X$ と $0<R\le1$ について

$$
\mu\_\omega(B\_\omega(x,R))\ge c\frac{R^{2n}}{(\log(e/R))^n}
$$

となる。$c>0$ は背景多様体と計量、次元、$A,p,K$ にのみ依存する。密度が一様有界でも、ある計量列と $R\_j\to0$ で同じオーダーの上界が成立する。

### グリーン関数の分布（Theorem 1.2）

$\Delta\_\omega G\_\omega(x,\cdot)=-\delta\_x+V\_\omega^{-1}$ と平均0で正規化する。同じ仮定の下で、$t>0$ に対し

$$
\mu\_\omega(\lbrace y\in X:|V\_\omega G\_\omega(x,y)|>t\rbrace )\le C t^{-n/(n-1)}(\log(t+e))^{n/(n-1)}
$$

となる。定数は $x$ に依存しない。

## 証明の見取り図

補助的な複素モンジュ・アンペール方程式の一様評価を利用して第二の定理を先に証明する。次にグリーン関数の上位集合の評価から局所体積下界を導く。分布の指数を改善すると、構成した計量列に反する体積下界が従う。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.37308)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.37308v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.37308v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
