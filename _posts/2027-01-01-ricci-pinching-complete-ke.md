---
layout: paper
title: Ricci Pinching and Complete Kähler--Einstein Metrics
title_ja: Ricci 曲率のピンチングと完備 Kähler–Einstein 計量
authors: Hanzhang Yin
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: Let $(X^n,g)$ be a connected complete K\"ahler manifold of complex dimension $n\ge 2$, and let $R$ be its complex scalar curvature. Suppose that for some fixed constant $\kappa>0$, $-\operatorname{Ric}(g)\ge\kappa(-R)g\ge 0$ and $\operatorname{Ric}(g)\not\equiv 0$. Then $X$ admits a complete K\"ahler--Einstein metric $k$ with $\operatorname{Ric}(k)=-k$.
topic: differential-geometry
tags:
- kahler-einstein-metrics
- noncompact-kahler-geometry
- curvature
- monge-ampere-equations
arxiv_id: 2612.48618v1
arxiv_url: https://arxiv.org/abs/2612.48618
arxiv_submitted: '2026-12-30'
arxiv_updated: '2026-12-30'
summary: 各点で負の Ricci テンソルの固有値をそのトレースと比較することで、完備な負の Kähler–Einstein 計量を構成する。背景計量の Ricci 曲率が零に近づくことを許す存在定理である。
abstract_en: ''
summary_en: Yin asks whether a pointwise comparison of Ricci eigenvalues suffices to construct a complete negative Kähler–Einstein metric. The reference curvature may approach zero, so a uniform negative upper bound is unavailable. The construction includes a separate distance estimate for the metric obtained from the Monge–Ampère equation.
abstract_ja: 連結完備 Kähler 多様体で、Ricci 曲率が半負で恒等的には零でなく、その負の固有値の絶対値がスカラー曲率の絶対値の一定割合以上となる場合を扱う。非コンパクトな場合には、符号を指定せず全方向の絶対値を比較する条件からも結論が得られる。
abstract_source_url: https://arxiv.org/abs/2612.48618
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.48618v1](https://arxiv.org/abs/2612.48618)
- **著者:** Hanzhang Yin
- **初回投稿日:** 2026-12-30
- **最終更新日:** 2026-12-30
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

完備 Kähler 多様体上で、負の Kähler–Einstein 計量を作るために背景計量にどれほどの負曲率が必要かを考える。

Yin は同じ点での Ricci 曲率の固有値の比に着目する。各点で全方向の負曲率が同じ尺度にあれば、その尺度自体には一様な正の下限を課さずに済む。

さらに非コンパクトな場合、方向ごとの Ricci 曲率の絶対値が比較可能なら、Ricci 平坦な場合と負の Einstein 計量を持つ場合に帰着する。

## 背景と問題設定

従来の十分条件には $\operatorname{Ric}(g)\le-cg$（$c>0$）と実断面曲率の下限を組み合わせるものがある。ここでは $R=\operatorname{tr}\_g\operatorname{Ric}(g)$ を複素スカラー曲率とする。対応する実計量 $g\_{\mathbb R}$ のスカラー曲率は $2R$ である。

## 主結果

### 負の Einstein 計量の存在（Theorem A）

連結完備 Kähler 多様体 $(X^n,g)$ の複素次元を $n\ge2$ とする。ある定数 $\kappa>0$ について

$$
-\operatorname{Ric}(g)\ge\kappa(-R)g\ge0,\qquad \operatorname{Ric}(g)\not\equiv0
$$

ならば、$\operatorname{Ric}(k)=-k$ となる完備 Kähler 計量 $k$ が存在する。$-\operatorname{Ric}(g)$ の固有値は各点で $[\kappa|R|,|R|]$ に属し、$R=0$ の点ではすべて零となる。

### 絶対値による条件（Corollary 1.1）

さらに $X$ が非コンパクトとする。ある $K\ge1$ に対し、同じ点の任意の実単位ベクトル $v,w$ が

$$
|\operatorname{Ric}(g\_{\mathbb R})(v,v)|\le K|\operatorname{Ric}(g\_{\mathbb R})(w,w)|
$$

を満たせば、$\operatorname{Ric}(k)=0$ または $\operatorname{Ric}(k)=-k$ となる完備 Kähler 計量が存在する。

## 証明の見取り図

$dd^c=i\partial\bar\partial$ として求める方程式は

$$
k=-\operatorname{Ric}(g)+dd^c u>0,\qquad k^n=e^u g^n
$$

である。局所曲率評価を多重標準切断の構成に使い、それらから定まる開集合上で方程式を解く。比較原理で大域解を得た後、局所滑らかな収束だけでは保証されない完備性を第5節の距離評価によって示す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.48618)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.48618v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorem A、Corollary 1.1、式 (1.2)–(1.4)
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.48618v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
