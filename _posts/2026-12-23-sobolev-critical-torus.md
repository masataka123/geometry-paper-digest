---
layout: paper
title: A short proof of the uniform Sobolev inequality on Kahler spaces
title_ja: ケーラー空間の一様ソボレフ不等式と臨界指数
authors: Bin Guo, Jian Song, Jacob Sturm
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.AP
arxiv_abstract: The uniform Sobolev inequality of Guo, Phong, Song and Sturm is a basic tool for geometric analysis on singular Kahler spaces. We give a short proof of this inequality, based on an $L^\infty$-estimate for the Poisson equation. We also show that the Sobolev constants at the critical exponent can be arbitrarily large, in a fixed Kahler class on a complex torus with uniformly bounded volume densities.
topic: differential-geometry
tags: []
arxiv_id: 2612.34995v1
arxiv_url: https://arxiv.org/abs/2612.34995
arxiv_submitted: '2026-12-21'
arxiv_updated: '2026-12-21'
summary: 体積密度のエントロピーから曲率の仮定なしに一様ソボレフ不等式を導く。複素トーラス上の例により、密度を一様に上から抑えても臨界指数では最良定数が発散しうることを示す。
abstract_en: ''
summary_en: The authors use a Poisson estimate to control the oscillation of Sobolev functions in an integral norm without assuming a Ricci lower bound. The range of exponents depends on a moment of the logarithmic volume density. On a torus the endpoint constant can diverge even as the potentials converge in the first derivative norm.
abstract_ja: ポアソン方程式の一様評価を利用して、ケーラー計量に対する既知の不等式に短い証明を与える。固定された平坦なケーラー類の中で計量を変形し、臨界指数での対数補正の必要性も明らかにする。
abstract_source_url: https://arxiv.org/abs/2612.34995
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.34995v1](https://arxiv.org/abs/2612.34995)
- **著者:** Bin Guo, Jian Song, Jacob Sturm
- **初回投稿日:** 2026-12-21
- **最終更新日:** 2026-12-21
- **主分類・副分類:** math.DG（主分類）、math.AP
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

ケーラー計量を動かすとき、体積形式にどれだけの制限を課せば、同じ定数でソボレフ不等式を使えるだろうか。特異な空間を滑らかな計量で近似する場合にも必要となる問題である。

著者らはナッシュエントロピーの上界の下で成り立つ既知の評価を、ポアソン方程式から導き直す。体積密度に少し高い可積分性があれば、臨界指数にいくらでも近づける。

一方、臨界指数そのものでは、滑らかなトーラス上でも一様性が失われる。この相違は計量の属するコホモロジー類を固定しても残る。

## 背景と問題設定

コンパクトケーラー多様体 $(X,\omega\_X)$ の複素次元を $n\ge2$、$\int\_X\omega\_X^n=1$ とする。別のケーラー計量 $\omega$ に対し $d\mu=\omega^n/\int\_X\omega^n=f\omega\_X^n$、$I\_\omega=\int\_X\omega\wedge\omega\_X^{n-1}$、$\bar u=\int\_X u\thinspace d\mu$ とおく。

## 主結果

### エントロピーによる評価（Theorem 1.1）

$p>n$ とし、$N\_p(\omega)=\int\_X|\log f|^p d\mu\le K$ とする。$1<q<np/(np-p+n)$ なら全ての $u\in W^{1,2}(X,\omega)$ について

$$
\left(\int\_X|u-\bar u|^{2q}d\mu\right)^{1/q}\le C I\_\omega\int\_X|\nabla u|\_\omega^2 d\mu
$$

が成り立つ。$C$ は背景多様体、背景計量、次元と $p,K,q$ にしか依存しない。ある $p\_0>1$ で $\Vert f\Vert \_{L^{p\_0}}\le K$ なら $1<q<q\_\ast =n/(n-1)$ の全域で評価が得られる（Corollary 1.1）。

### 端点での発散（Theorem 1.2）

体積1の平坦な複素トーラス $(T^n,\omega\_T)$ 上に $\omega\_\varepsilon=\omega\_T+i\partial\bar\partial\varphi\_\varepsilon$ で

$$
\omega\_\varepsilon\le C\omega\_T,\qquad C\_{q\_\ast }(\omega\_\varepsilon)\ge c\log(1/\varepsilon)
$$

を満たす族が存在する。ここで $C\_{q\_\ast }$ は上の不等式の最良定数である。ポテンシャルは $C^{1,1}$ で一様有界であり $C^1$ で0に収束する。

## 証明の見取り図

ポアソン方程式の解の一様評価を改良し、平均を除いた関数に対する積分評価に用いる。端点の検討では計量を上から抑えたまま最良定数を下から評価することで、曲率を仮定しない結果の限界を示す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.34995)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.34995v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2, Corollary 1.1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.34995v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
