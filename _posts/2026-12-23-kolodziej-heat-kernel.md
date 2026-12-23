---
layout: paper
title: An elementary proof of Kolodziej's $L^\infty$-estimate
title_ja: 熱核を使ったKołodziejの一様評価の初等的証明
authors: Bin Guo, Jian Song, Jacob Sturm
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.AP
- math.CV
arxiv_abstract: Kolodziej's $L^\infty$-estimate for the complex Monge-Ampere equation is one of the fundamental theorems in complex analysis and geometry. We give a short and elementary proof of this estimate, based on the heat flow of the linearized equation.
topic: differential-geometry
tags:
- monge-ampere-equations
- pluripotential-theory
arxiv_id: 2612.34180v1
arxiv_url: https://arxiv.org/abs/2612.34180
arxiv_submitted: '2026-12-21'
arxiv_updated: '2026-12-21'
summary: 複素モンジュ・アンペール方程式の解の最小点に熱核を置き、解の一様評価を導く。右辺の測度に関する正規化ポテンシャルのモーメントが、解の振幅を直接制御する。
abstract_en: ''
summary_en: The argument starts at a point where a normalized Monge–Ampère potential attains its minimum. A time average of the heat kernel there converts a moment bound for test potentials into a bound for the oscillation. Exponential integrability then gives an explicit estimate in terms of the density.
abstract_ja: コンパクトケーラー多様体上で線形化方程式の熱核を時間平均し、補助方程式の解を試験関数として使う。密度の可積分性から出発する古典的評価についても、ノルムへの依存性を明示する。
abstract_source_url: https://arxiv.org/abs/2612.34180
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.34180v1](https://arxiv.org/abs/2612.34180)
- **著者:** Bin Guo, Jian Song, Jacob Sturm
- **初回投稿日:** 2026-12-21
- **最終更新日:** 2026-12-21
- **主分類・副分類:** math.DG（主分類）、math.AP, math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

解の上限を0に固定すると、解の一様評価に必要な情報は最小値に集約される。著者らはこの最小点を線形化方程式の熱核の基点に選ぶ。

右辺の密度に直接条件を課す代わりに、その測度で測った全ての滑らかな正規化ポテンシャルの大きさを一つの量にまとめる。

この量が有限なら有界解の存在と一意性が得られる。密度がある $p>1$ に対し $L^p$ に入る場合には、Kołodziej の評価が具体的な定数付きで従う。

## 背景と問題設定

複素次元 $n\ge2$ のコンパクトケーラー多様体 $(X,\omega)$ で $\int\_X\omega^n=1$ とする。$\mu=f\omega^n$ を確率測度とし、

$$
(\omega+i\partial\bar\partial\varphi)^n=\mu,\qquad \varphi\in\mathrm{PSH}(X,\omega),\qquad\sup\_X\varphi=0
$$

を考える。滑らかで正の密度についての Yau の理論から、密度の可積分性だけで何が残るかが問題となる。

## 主結果

### モーメントによる上界（Theorem 1.1）

滑らかな $\omega$ 多重劣調和関数で上限が0のもの全体を $\mathcal H\_\omega$ とする。$A(\mu)=\sup\_{u\in\mathcal H\_\omega}\Vert u\Vert \_{L^{2n}(\mu)}<\infty$ なら、一意な有界解が存在し、

$$
\Vert \varphi\Vert \_{L^\infty(X)}\le26 A(\mu)
$$

が成り立つ。

### 密度による評価（Corollary 1.1）

$1<p<\infty$、$p'=p/(p-1)$ とする。Tian の不変量より小さい $\alpha>0$ について $\int\_X e^{-\alpha u}\omega^n\le C\_\alpha$ が一様に成り立つ。$f\in L^p$ なら

$$
\Vert \varphi\Vert \_\infty\le\frac{26}{\alpha}\left(\log C\_\alpha+p'\log\Vert f\Vert \_{L^p(X,\omega^n)}+2np'\right).
$$

## 証明の見取り図

補助的な複素モンジュ・アンペール方程式を解き、その解を用いて最小点を基点とする熱核の時間平均を評価する。これがモーメントと最小値を結び付ける。密度を用いた形への移行には指数可積分性を使う。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.34180)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.34180v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorem 1.1, Corollary 1.1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.34180v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
