---
layout: paper
title: Kobayashi Hyperbolicity Conjecture
title_ja: 射影超曲面とその補集合の小林双曲性の次数境界
authors: Bin Guo, Lei Hou, Song-Yan Xie
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
- math.AG
arxiv_abstract: For sufficiently large $n$, almost every degree-$d$ hypersurface in $\mathbb P^n$ is Kobayashi hyperbolic for $d\ge2n-2$, and its complement is Kobayashi hyperbolic for $d\ge2n+1$. Here ``almost every'' refers to Fubini--Study volume on the space of equations at each fixed degree. Both degree thresholds are sharp. The corresponding exceptional loci have real Hausdorff codimensions $2(d-2n+3)$ and $2(d-2n)$, respectively, both in the full parameter space and in the smooth hypersurface locus. The proof compares analytic upper and algebraic lower bounds for the same projective height by varying the defining equation, without requiring the entire curves to vary smoothly.
topic: several-complex-variables
tags:
- hyperbolicity
arxiv_id: 2612.13488v1
arxiv_url: https://arxiv.org/abs/2612.13488
arxiv_submitted: '2026-12-08'
arxiv_updated: '2026-12-08'
summary: 十分大きな次元で、ほとんどすべての射影超曲面とその補集合が小林双曲的となる最小次数を求める。非双曲的な方程式の集合についても、実Hausdorff余次元を決定する。
abstract_en: ''
summary_en: The authors vary the equation of a projective hypersurface and measure the set where hyperbolicity fails. In sufficiently large dimension the exceptional set has an exact Hausdorff codimension that depends linearly on the degree. Passing from a hypersurface to its complement changes both the threshold and the codimension.
abstract_ja: 射影超曲面を定める方程式にFubini–Study体積を入れ、整曲線を許す方程式がどれだけ多いかを測る。超曲面内の直線と補集合に残る直線の部分が、それぞれ異なる次数境界を与える。
abstract_source_url: https://arxiv.org/abs/2612.13488
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.13488v1](https://arxiv.org/abs/2612.13488)
- **著者:** Bin Guo, Lei Hou, Song-Yan Xie
- **初回投稿日:** 2026-12-08
- **最終更新日:** 2026-12-08
- **主分類・副分類:** math.CV（主分類）; math.AG
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

$X\_F\subset\mathbb P^n$ を次数 $d$ の方程式 $F$ が定める超曲面、$U\_F=\mathbb P^n\setminus X\_F$ を補集合とする。著者らは、方程式のパラメータ空間において小林双曲性がどの範囲で成立するかを調べる。

ここで「ほとんどすべて」とは、各次数でFubini–Study体積に関して測度零の集合を除くという意味である。Zariski閉集合の可算和を除くという代数幾何的な意味の「非常に一般」とは区別される。

直線を含む超曲面は双曲的にならない。補集合についても、超曲面と二点でしか交わらない直線が整曲線を生む。これらは境界が鋭い理由を与える。

## 主結果

### 双曲性と例外集合の余次元（Theorem 1.1）

十分大きな $n$ について、$d\ge2n-2$ ならほとんどすべての $X\_F$ が、$d\ge2n+1$ ならほとんどすべての $U\_F$ が小林双曲的である。対応する非双曲的方程式の集合を $B\_{X,n,d},B\_{U,n,d}$ とすると、それぞれの次数範囲で
$$
\operatorname{codim}\_{H} B\_{X,n,d}=2(d-2n+3),\qquad
\operatorname{codim}\_{H} B\_{U,n,d}=2(d-2n).
$$
両式は滑らかな超曲面のパラメータ空間に制限しても成立する。Remark 1.2 は両結論に共通の十分条件として $n\ge9\cdot10^{13}$ を与える。

## 証明の見取り図

例外集合が大き過ぎると仮定し、点での評価を含む線形汎関数の空間を方程式とともに動かす。その射影的高さについて、整曲線から得る解析的上界と代数的下界が両立しないことを示す。整曲線自体が方程式に関して滑らかに動くという仮定を使わない。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.13488)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.13488v1) — §1 の定理と次数境界の説明、pp. 1–4
- **Introduction中で言及された主要結果:** Theorem 1.1, Remark 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.13488v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
