---
layout: paper
title: The Coupled Hermitian-Einstein system on products of Sasakian manifolds
title_ja: Sasakian 多様体の直積上の連立 Hermitian–Einstein 方程式
authors: Henrique N. Sá Earp, Bernardo S. Vieira
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We construct and classify solutions of the coupled Hermitian--Einstein (CHE) system on products of two Sasakian manifolds, each of dimension at least three. Our Ansatz combines a two-parameter family of Hermitian structures with connections on trivial principal $T^m$-bundles, $m\geq 2$. The equations force both factors to be $\eta$-Einstein. For fixed Sasakian structures, Hermitian parameters and coupling constant, we determine all admissible pairs of connection parameters. We then vary the Hermitian parameters and allow independent $\mathcal{D}$-homotheties of the $\eta$-Einstein factors. For positive coupling, solutions exist if and only if every factor of dimension at least five is null. For negative coupling, they exist if and only if both factors are positive and three-dimensional. In either case, we can choose a non-flat connection with a nonzero central element. For even $m$, the induced structure on the total space has Bismut-parallel torsion. For CHE solutions, it
  is Bismut--Hermitian--Einstein for negative coupling and satisfies the corresponding pseudo-Hermitian equations for positive coupling.
topic: differential-geometry
tags:
- hermite-einstein-metrics
- symplectic-contact-geometry
- curvature
arxiv_id: 2612.47613v1
arxiv_url: https://arxiv.org/abs/2612.47613
arxiv_submitted: '2026-12-30'
arxiv_updated: '2026-12-30'
summary: 二つの Sasakian 多様体の直積で、接触形式から作るトーラス接続が連立 Hermitian–Einstein 方程式を解く条件を分類する。結合定数の符号により許される因子の次元と横断的な Ricci 曲率の符号が異なる。
abstract_en: ''
summary_en: Sá Earp and Vieira use the contact forms of two Sasakian factors to define a connection on a trivial torus bundle. They identify which factors can occur when the two transverse scales are allowed to vary independently. On the total space of an even-dimensional torus bundle, the parallelism of torsion follows from the construction itself.
abstract_ja: 各因子を独立に D ホモテティで変形してよいとき、正の結合では5次元以上の因子がすべて零型であることが存在条件となる。負の結合では両方とも正型の3次元多様体に限られる。トーラスの次元が偶数なら全空間の Bismut 捩率は平行となる。
abstract_source_url: https://arxiv.org/abs/2612.47613
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.47613v1](https://arxiv.org/abs/2612.47613)
- **著者:** Henrique N. Sá Earp, Bernardo S. Vieira
- **初回投稿日:** 2026-12-30
- **最終更新日:** 2026-12-30
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

Hermitian 計量と主束の接続を同時に求める連立 Hermitian–Einstein 方程式（CHE）を、Sasakian 多様体の直積上で考える。接続を二つの接触形式から構成すると、方程式が各因子の Ricci テンソルの形を制限する。

因子ごとに独立な変形を許すと、存在条件は各因子の次元と型、結合定数の符号で記述できる。解が存在するいずれの場合にも、非平坦な接続で中心元が零でないものを選べる。

偶数次元のトーラスを用いると、全空間にも複素構造と計量が入る。そこでの捩率の平行性は接続の構成自体に由来する。

## 背景と問題設定

$\dim S\_i=2n\_i+1\ge3$、$M=S\_1\times S\_2$、$n=n\_1+n\_2+1$ とする。$M$ 上の Hermitian 構造を実数 $a,b$（$b\ne0$）で動かし、$P=M\times T^m$ 上で Maurer–Cartan 形式の引き戻し $\theta\_0$ と各接触形式 $\eta\_i$ から

$$
\theta=\theta\_0+k\otimes\eta\_1+t\otimes\eta\_2,\qquad k,t\in\mathbb R^m
$$

を作る。内積を $\langle\cdot,\cdot\rangle\_{\mathfrak k}=\alpha\langle\cdot,\cdot\rangle\_0$ とし、中心元を $z$、Bismut–Ricci 形式を $\rho^B$ とすると、型 $(1,1)$ の曲率 $F\_\theta$ に対する方程式は

$$
F\_\theta\wedge\omega^{n-1}=\frac{z}{n}\otimes\omega^n,\qquad
\rho^B+\langle z,F\_\theta\rangle\_{\mathfrak k}=0,\qquad
dd^c\omega=\langle F\_\theta\wedge F\_\theta\rangle\_{\mathfrak k}.
$$

## 主結果

### 因子の次元と符号による存在判定（Theorem A）

各因子は $\eta$-Einstein でなければならない。次元 $2r+1$ で $\operatorname{Ric}=\lambda g+(2r-\lambda)\eta\otimes\eta$ と表し、$\lambda+2$ の符号で正型、零型、負型を区別する。

$m\ge2$、$\alpha\ne0$ を固定し、各因子の独立な $D$ ホモテティと $a,b$ の変更を許す。この構成で解が存在する必要十分条件は次の通りである。

- $\alpha>0$ なら、次元が $5$ 以上の因子はすべて零型である。
- $\alpha<0$ なら、両因子とも正型で次元が $3$ である。

### 全空間の Bismut 接続（Theorem B）

$m$ が偶数のとき、トーラスに直交左不変複素構造を選び、全空間で $g=\pi^\ast g\_{a,b}-\alpha\langle\theta,\theta\rangle\_0$ とおく。CHE 解から得る構造は

$$
\rho^B=0,\qquad dH^B=0,\qquad \nabla^B H^B=0
$$

を満たす。$\alpha<0$ なら正定値の Bismut–Hermitian–Einstein 計量となり、$\alpha>0$ では符号数 $(2n,m)$ の擬 Hermitian 計量となる。

## 証明の見取り図

第一式は接続の形から従い、第二式が因子に $\eta$-Einstein 条件を課す。まず構造と定数を固定して許される $(k,t)$ を求め、次に型を保つ変形で存在条件を整理する。全空間では捩率を構成する平行形式を同定して平行性を得る。閉性と Ricci 形式の消滅には CHE 解から全空間への既知の構成を使う。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.47613)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.47613v1) — Introduction, pp. 2–4
- **Introduction中で言及された主要結果:** Theorem A（Theorem 2.8）、Theorem B（Corollary 2.15）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.47613v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
