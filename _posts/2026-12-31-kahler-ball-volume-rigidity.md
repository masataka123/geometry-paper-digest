---
layout: paper
title: Volume comparison and rigidity for Kähler balls
title_ja: 正則断面曲率の下限による Kähler 球の体積比較と剛性
authors: Jian Ge, Shimeng Zhang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: A lower bound for holomorphic sectional curvature on a ball in a closed K\"{a}hler manifold gives a sharp upper bound for its volume. Equality at one radius characterizes the model ball up to pointed holomorphic isometry. The complex Monge--Amp\`{e}re equation converts a Hessian estimate on one complex line into a volume bound.
topic: differential-geometry
tags:
- curvature
- monge-ampere-equations
arxiv_id: 2612.43689v1
arxiv_url: https://arxiv.org/abs/2612.43689
arxiv_submitted: '2026-12-27'
arxiv_updated: '2026-12-27'
summary: 閉 Kähler 多様体の測地球の内部で正則断面曲率に下限を課すと、同じ半径の複素空間形の球が体積を最大にする。ある一つの半径で上限に達すれば、中心を保つ正則等長写像が存在する。
abstract_en: ''
summary_en: Ge and Zhang ask how much volume a ball can enclose if its holomorphic sectional curvatures have a common lower bound. A complex space form attains their bound, and a single equality of volumes determines the pointed ball. In the positive curvature case this comparison also gives a global rigidity criterion.
abstract_ja: 比較に必要な曲率条件を測地球の中だけに課し、切断跡と交わる球にも適用できる体積上界を示す。複素一次元の方向で得られる Hessian の情報を、複素 Monge–Ampère 方程式を介して球全体の体積に結びつける。正曲率の場合には多様体全体の剛性も従う。
abstract_source_url: https://arxiv.org/abs/2612.43689
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.43689v1](https://arxiv.org/abs/2612.43689)
- **著者:** Jian Ge, Shimeng Zhang
- **初回投稿日:** 2026-12-27
- **最終更新日:** 2026-12-27
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

閉 Kähler 多様体の点 $q$ のまわりで、正則断面曲率の下限が分かっているとする。半径 $R$ の球の体積は、その下限を正則断面曲率とする複素空間形での値を超えない。

比較する球が切断跡と交わってもよい。しかも等号を一つの半径で仮定するだけで、開球の複素構造と計量が中心を含めて決まる。

曲率の下限が正で、半径がモデルの直径以上なら、等号から多様体全体の正則等長性が従う。

## 背景と問題設定

単位接ベクトル $v$ に対し $H(v)=\sec(v,Jv)$ と書く。Li–Wang は正則双断面曲率、Ni–Zheng は $H$ と直交 Ricci 曲率の下限のもとで相対体積比較を得た。本論文が扱うのは一つの球の体積そのものの上界であり、Ricci 曲率に追加の下限を課さない。

## 主結果

### 測地球の体積と等号条件（Theorem 1.1）

複素次元 $n$ の連結閉 Kähler 多様体 $(X,g,J,\omega)$ と $q\in X$、$0<R<\infty$ をとる。$B(q,R)$ 上で $H\ge 4\kappa$ ならば、正則断面曲率 $4\kappa$ の単連結複素空間形 $X\_\kappa^n$ に対し

$$
\operatorname{Vol}\_g B(q,R)\le\operatorname{Vol}B\_{X\_\kappa^n}(o,R)=\frac{\pi^n}{n!}h(R)^n
$$

が成り立つ。$s\_\kappa''+\kappa s\_\kappa=0$、$s\_\kappa(0)=0$、$s\_\kappa'(0)=1$ とする。モデルの直径 $D\_\kappa$ は $\kappa>0$ なら $\pi/(2\sqrt{\kappa})$、それ以外では無限大であり、$h(t)=s\_\kappa(\min(t,D\_\kappa))^2$ である。

等号は内在的な Riemann 計量を備えた二つの開球の間に $q$ を $o$ に送る正則等長写像が存在することと同値である。$\kappa>0$ かつ $R\ge D\_\kappa$ で等号なら $X$ 自体が $X\_\kappa^n$ に正則等長となる。

### 全体積への応用

完備な場合、全域で $H\ge 2$ なら直径は $\pi/\sqrt{2}$ 以下となる。$\kappa=1/2$ としてこれより大きい半径をとれば

$$
\int\_X\omega^n\le (2\pi)^n
$$

を得る。等号は $H=2$ の Fubini–Study 計量を持つ複素射影空間に限る。

## 証明の見取り図

一つの複素直線に沿って得られる Hessian の評価から、全次元の体積をどう制御するかが問題となる。著者らはこの二つを複素 Monge–Ampère 方程式によって結びつけると Abstract で説明している。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.43689)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.43689v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorem 1.1、式 (1.1)
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.43689v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
