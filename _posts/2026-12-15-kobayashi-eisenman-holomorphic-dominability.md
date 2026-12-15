---
layout: paper
title: The Kobayashi--Eisenman Pseudovolume and Holomorphic Dominability
title_ja: 小林–Eisenman擬体積と正則支配可能性
authors: Jingcao Wu, Chunhuizi Zhou
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We give a counterexample to Kobayashi's volume conjecture in the form stated by Voisin. For every $n\ge1000$ we construct a smooth projective modification $X$ of an abelian $n$-fold with $\kappa(X)=0$ and positive Kobayashi--Eisenman pseudovolume on a dense Zariski open set. On the same set Yau's meromorphic pseudovolume vanishes. A uniform Jacobian bound rules out holomorphic dominability of $X$ by $\mathbb{C}^n$. The variety $X$ is special in the sense of Campana and is Oka-1 but not Oka. This disproves a conjecture of An, Du, Guo, Wang and Xie. Thus neither the Oka property nor holomorphic dominability is a birational invariant of smooth projective varieties. We also give dominability criteria for varieties of maximal Albanese dimension and fibrations over curves, and treat symmetric powers of genus-three curves and split cyclic quintic threefolds.
topic: algebraic-geometry
tags:
- hyperbolicity
- oka-theory
- birational-geometry
arxiv_id: 2612.19985v1
arxiv_url: https://arxiv.org/abs/2612.19985
arxiv_submitted: '2026-12-12'
arxiv_updated: '2026-12-12'
summary: 高次元のアーベル多様体を双有理に変更すると、標準次元を零に保ったまま小林–Eisenman擬体積を一般点で正にできる。得られる滑らかな射影多様体はOka-1であるがOkaではなく、複素数空間から正則に支配できない。
abstract_en: ''
summary_en: Wu and Zhou construct a projective modification of an abelian variety on which holomorphic maps from balls obey a uniform Jacobian estimate after projection. The estimate obstructs a holomorphic parametrization of full rank even though a meromorphic one exists. The paper also gives positive criteria for dominability when the Albanese variety has suitable factors.
abstract_ja: 有限個の中心に沿うブローアップを利用して、単位球からの正則写像のJacobianを一様に抑える。これにより正則写像と有理型写像で定義した二つの擬体積を区別し、正則支配可能性とOka性がともに双有理不変性を失う例を与える。
abstract_source_url: https://arxiv.org/abs/2612.19985
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.19985v1](https://arxiv.org/abs/2612.19985)
- **著者:** Jingcao Wu, Chunhuizi Zhou
- **初回投稿日:** 2026-12-12
- **最終更新日:** 2026-12-12
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

複素 $n$ 次元多様体 $X$ を正則に支配するとは、ある点で階数 $n$ をもつ正則写像 $\mathbb C^n\to X$ が存在することである。アーベル多様体には普遍被覆写像があるが、双有理に変更した先にこの写像が正則に持ち上がるとは限らない。

著者らは、持ち上げ可能な正則写像の微分に一様な制約を課すようにブローアップの中心を選ぶ。こうして、一般型でない滑らかな射影多様体で小林–Eisenman擬体積が稠密開集合上正になる例を構成する。

この例はVoisinの定式化による小林の体積予想への反例を与える。一方、低次元の因子をもつAlbanese多様体に対しては、双有理性から正則支配可能性を回復する条件も得る。

## 主結果

### 正則球のJacobian（Theorem 1.2）

任意の $n\ge1000$ に対し、主偏極アーベル多様体 $A$ と滑らかな連結射影多様体からの射影双有理射 $\pi:X\to A$ で、任意の正則写像 $h:B^n\to X$ に対して
$$
|\det d(\pi\circ h)\_0|\le C
$$
を満たすものがある。$A$ の平行移動不変な枠を固定し、$C$ は $h$ に依存しない。$X$ はCampanaの意味で特殊で、$\kappa(X)=0$ である。$\Delta^{n-1}\times\mathbb C$ から $X$ への正則写像の階数は至る所 $n$ 未満である。

### 二つの擬体積とOka性（Corollaries 1.3–1.4）

$\pi$ が同型となる稠密開集合の各点 $x$ と $0\ne\xi\in\bigwedge^n T\_xX$ について
$$
\Psi\_{X,x}(\xi)\ge C^{-1}|(\bigwedge^n d\pi\_x)\xi|>0,\qquad
\widetilde\Psi\_{X,x}(\xi)=0.
$$
右の量はYauの有理型擬体積である。$X$ はOka-1である。Okaなら一次ジェット補間で正則支配可能となるので、$X$ はOkaではない。

### Albanese写像の判定（Theorem 1.6）

滑らかな連結複素射影多様体 $X$ が最大Albanese次元をもち、$\operatorname{Alb}(X)$ が $\dim A\_0\le2$ のアーベル多様体 $A\_0$ と楕円曲線の積に同種であるとする。このとき正則支配可能性は $a\_X:X\to\operatorname{Alb}(X)$ が双有理であることと同値である。

### 三次元の場合（Theorem 1.7）

主偏極アーベル三次元多様体 $(A,\Theta)$ の被約有効曲線 $D$ が類 $c\_1(\Theta)^2/2$ をもてば $A\setminus D$ は正則に支配でき、$D$ が滑らかなら $\operatorname{Bl}\_D A$ も同様である。種数三の滑らかな射影曲線 $B$ の対称積 $\operatorname{Sym}^m B$ が正則に支配できるのは $m\ge3$ のときに限る。

## 証明の見取り図

ブローアップに持ち上がる写像は中心の滑らかな点で中心と横断的に交われない。十分長いアフィン複素円板が必ずいずれかの中心に近づくように有限個の中心を配置する。Jacobianが大きければもう一つの方向を使って横断的交点を作れるので、共通解消上で一様上界が従う。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.19985)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.19985v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.2, 1.6, 1.7, Corollaries 1.3–1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.19985v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
