---
layout: paper
title: Plurisubharmonicity and $L^p$ extension indices on balanced domains
title_ja: 均衡領域上の多重劣調和性と Lp 拡張指数
authors: Shitong Wang, Wang Xu
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: We study the relation between plurisubharmonicity and $L^p$ extension indices on a family of bounded balanced domains having the same shape. For a smooth real-valued function $\varphi$ on a bounded balanced domain $D$, we establish a third-order expansion of the $L^p$ extension index $L_\varphi^{(p)}(0,tD)$ as $t\to0^+$, and interpret the second-order coefficient in terms of $\sqrt{-1}\partial\bar{\partial}\varphi$ and the Bergman metric of $D$. As an application, we obtain a quantitative characterization of the positivity of $\sqrt{-1}\partial\bar{\partial}\varphi$ via $L^p$ extension indices.
topic: several-complex-variables
tags:
- pluripotential-theory
- multiplier-ideals-extension
- positivity
arxiv_id: 2612.41911v1
arxiv_url: https://arxiv.org/abs/2612.41911
arxiv_submitted: '2026-12-25'
arxiv_updated: '2026-12-25'
summary: 一点からの正則関数の拡張に必要な重み付き積分の最小値を調べる。均衡領域を縮小したときの二次の係数を Bergman 計量で表し、重みの Levi 形式の下界を読み取る。
abstract_en: ''
summary_en: A holomorphic function normalized to equal one at the centre has a minimum weighted integral on a balanced domain. Wang and Xu relate its normalized value on shrinking domains to the Bergman metric at the centre. Varying the domain then detects lower bounds for the Levi form of the weight.
abstract_ja: 固定した有界均衡領域を方向ごとに伸縮し、ユニタリ変換を施して得られる族を考える。この族上の平均値不等式は多重劣調和性を特徴付ける。滑らかな重みについては拡張指数の漸近展開から Levi 形式の正値性を定量的に判定できる。
abstract_source_url: https://arxiv.org/abs/2612.41911
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.41911v1](https://arxiv.org/abs/2612.41911)
- **著者:** Shitong Wang, Wang Xu
- **初回投稿日:** 2026-12-25
- **最終更新日:** 2026-12-25
- **主分類・副分類:** math.CV（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

領域の中心で値 1 を取る正則関数を選び、その重み付き積分を最小にする。中心での重みと領域の体積で割ると、領域の大きさを変えて比較できる。

著者らは有界均衡領域を相似に縮小し、最小値が 1 からどれだけずれるかを調べる。二次の係数は重みの Levi 形式を領域の Bergman 計量で測ったトレースとなる。

一つの領域だけではトレースしか見えない。方向別の伸縮と回転も許すことで、各方向の下界を判定できる。

## 背景と問題設定

$B\subset\mathbb C^n$ は $|\lambda|\le 1$ で $\lambda B\subset B$ となる有界領域とする。正の対角行列 $A$ とユニタリ行列 $U$ で得られる $D=UAB$ 全体を考える。$x+D\Subset\Omega$、$\varphi(x)>-\infty$、$p>0$ に対し、
$$
L\_\varphi^{(p)}(x,D)=\inf\_{f\in\mathcal O(x+D),\thinspace f(x)=1}
\frac{\int\_{x+D}|f|^p e^{-\varphi}\thinspace dV}{\operatorname{Vol}(D)e^{-\varphi(x)}}
$$
と定める。

## 主結果

### 平均値による判定（Theorem 1.2）

上半連続な $\varphi$ が多重劣調和であることは、上記の全領域で $\varphi(x)\le\operatorname{Vol}(D)^{-1}\int\_{x+D}\varphi\thinspace dV$ となることと同値である。

### 最適拡張からの逆向き（Theorem 1.4）

$p>0$ を固定し、上半連続な $\varphi$ に対し上記の族で常に $L\_\varphi^{(p)}(x,D)\le 1$ ならば、$\varphi$ は多重劣調和である。Guan–Zhou の拡張定理を用いて逆向きを得るときは擬凸性と $0<p\le 2$ を仮定する。

### 縮小による展開（Theorem 1.5）

$D$ 上の滑らかな実関数 $\varphi$ と Bergman 計量 $g$ に対し、$t\to 0^+$ で
$$
L\_\varphi^{(p)}(0,tD)=1-\alpha t^2+O(t^4),\qquad
\alpha=\operatorname{Tr}\_g(\sqrt{-1}\partial\bar\partial\varphi)(0)
$$
を得る。二次の係数には $p$ が現れない。

### 点ごとの下界（Theorem 1.6）

$\omega=\sqrt{-1}\partial\bar\partial |z|^2$ とする。滑らかな重みに対し、$x$ で $\sqrt{-1}\partial\bar\partial\varphi\ge c\omega$ となることは、任意の $\varepsilon>0$ に対して直径が十分小さい上記の全領域で

$$
L\_\varphi^{(p)}(x,D)\le 1-(c-\varepsilon)\frac{\int\_D |z|^2\thinspace dV}{\operatorname{Vol}(D)}
$$

が成り立つことと同値である。

## 証明の見取り図

二次の係数は $\varphi\_{z\_j\bar z\_k}(0)$ と領域上の $z\_j\bar z\_k$ の平均との積を足し合わせた形でも表せる。著者らはこの展開を使い、領域の二次モーメントと比較することで点ごとの評価に移る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.41911)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.41911v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.2, 1.4–1.6
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.41911v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
