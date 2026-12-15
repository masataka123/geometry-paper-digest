---
layout: paper
title: Smooth Monge-Ampère solutions in big cohomology classes
title_ja: 巨大なコホモロジー類におけるMonge–Ampère方程式の解の滑らかさ
authors: Antonio Trusiani
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.AG
- math.CV
arxiv_abstract: We establish Laplacian estimates for solutions of degenerate complex Monge-Amp\`ere equations in a big cohomology class $\alpha$. As a consequence, we prove that solutions are smooth on the ample locus when the Monge-Amp\`ere measure is a smooth volume form, thereby extending the regularity conclusion of Yau's Theorem to the big setting. In particular, we obtain closed and positive currents with minimal singularities representing $\alpha$ that are K\"ahler on the ample locus. We further study log K\"ahler-Einstein metrics in $\alpha$. In the negatively curved and flat case, we completely characterize their existence in terms of the singularities of the twisted pair $(X,\Delta+\lambda \alpha)$. In the positively curved case, we prove that the existence forces the twisted pair to be Klt, and that every weak log K\"ahler-Einstein metric is in fact a genuine log K\"ahler-Einstein metric. The main estimates are obtained by combining a prescribed singularities approach with a classical
  maximum principle and the existence of Special Fujita Approximations.
topic: differential-geometry
tags:
- monge-ampere-equations
- pluripotential-theory
- kahler-einstein-metrics
- positivity
- singularities
arxiv_id: 2612.18955v1
arxiv_url: https://arxiv.org/abs/2612.18955
arxiv_submitted: '2026-12-11'
arxiv_updated: '2026-12-11'
summary: 巨大な類で正の滑らかな体積形式を指定すると、複素Monge–Ampère方程式の解は豊富軌跡上で滑らかになる。ネフ性を要しない評価を用い、対数Kähler–Einstein計量の存在と捩れた対の特異性を結びつける。
abstract_en: ''
summary_en: Trusiani studies the regularity of potentials in a big class on a compact Kähler manifold. The ample locus is the open set where the solution for a smooth positive volume form is shown to be smooth. A second application describes how the singularities of the class enter the existence problem for log Kähler–Einstein metrics. The positive curvature case yields a necessary condition.
abstract_ja: 非多重極積で定めた方程式に対してラプラシアン評価を与え、巨大な類の豊富軌跡上でRicci形式を指定する。Einstein定数が零または負の場合には存在と一意性の判定を、正の場合には存在の必要条件と弱解の正則性を得る。
abstract_source_url: https://arxiv.org/abs/2612.18955
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.18955v1](https://arxiv.org/abs/2612.18955)
- **著者:** Antonio Trusiani
- **初回投稿日:** 2026-12-11
- **最終更新日:** 2026-12-11
- **主分類・副分類:** math.DG（主分類）; math.AG, math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

コンパクトKähler多様体 $(X,\omega)$ の複素次元を $n$ とし、巨大な類 $\alpha=\lbrace \theta\rbrace $ を固定する。$\theta\_u=\theta+dd^cu$ と書き、非多重極積による方程式
$$
\theta\_u^n=\mu,\qquad u\in\operatorname{PSH}(X,\theta),\quad \sup\_Xu=0
$$
を考える。$\mu$ は全質量が $\operatorname{Vol}(\alpha)$ の非多重極測度である。

弱解の存在と一意性は既知である。右辺が滑らかな正の体積形式の場合、巨大かつネフな類では豊富軌跡上の滑らかさも知られていた。一般の巨大な類では、類そのものに由来する特異性を扱う必要がある。

著者は特異性を指定した近似方程式で二階の評価を得る。応用として、実因子 $\Delta$ を伴うEinstein方程式を曲率の符号ごとに調べる。

## 主結果

### 豊富軌跡上の正則性（Theorem A）

$\mu$ が滑らかな正の体積形式ならば、$u\in C^\infty(\operatorname{Amp}(\alpha))$ である。特に $\alpha$ がKähler類なら全空間上の滑らかさが得られる。

### 特異な密度の評価（Theorem B）

$\mu=e^{\varphi^+-\varphi^-}\omega^n$ とし、$\varphi^\pm$ は準多重劣調和、密度はある $p>1$ で $L^p$ に属するとする。豊富軌跡上で滑らかな適切な $\theta$ 多重劣調和関数 $\psi$ と正定数 $A\_1,A\_2$ に対して
$$
\theta\_u\le A\_1 e^{-\varphi^- -A\_2\psi}\omega
$$
が豊富軌跡上で成り立つ。$\varphi^\pm$ が滑らかな開集合と豊富軌跡との共通部分で $u$ も滑らかである。

### Ricci平坦な場合（Theorem C）

$T\in\alpha$ が満たすべき条件は、$\operatorname{Ric}(T)=\lambda T+[\Delta]$、$\int\_X T^n=\operatorname{Vol}(\alpha)$、および $\operatorname{Amp}(\alpha)\setminus\operatorname{Supp}\Delta$ でKähler計量となることである。$c\_1(X,\Delta)=\lambda\alpha$ を仮定する。$\lambda=0$ なら一意な解の存在と $(X,\Delta)$ がkltであることは同値で、解は極小特異性をもつ。

### 正曲率の場合（Theorem D）

$\lambda>0$ でRicci方程式を満たす閉正カレントがあれば、捩れた対 $(X,\Delta+\lambda\alpha)$ はkltである。全質量をもつ弱い対数Kähler–Einstein計量は上の正則性も満たし、極小特異性をもつ。

### 負曲率の場合（Theorem E）

$\lambda<0$ では、捩れた対 $(X,\Delta+\lambda\alpha)$ が対数的標準であることが、一意な解が存在するための必要十分条件となる。

### 特異空間上の下界（Theorem F）

コンパクト正規Kähler空間 $(X,\omega\_X)$ 上で、有界な $\omega\_X$ 多重劣調和関数 $u$ が $\omega\_{X,u}^n=e^{v-w}\omega\_X^n$ を満たすとする。$u$ は特異集合を含む因子の外で滑らかで、$v$ は $C\_1\omega\_X$ 多重劣調和かつ極集合の外で滑らかとする。極集合が空でなければ特異集合を含み、因子の台に含まれるとする。$v-w\in L^1$、$e^{v-w}\in L^p$（$p>1$）のもと、正則部分で
$$
\operatorname{Ric}(\omega\_{X,u})\ge -A(\omega\_{X,u}+\omega\_X)-dd^c v
$$
ならば、ある $C\_2>0$ に対し $\omega\_{X,u}\ge C\_2e^v\omega\_X$ が成り立つ。

## 証明の見取り図

特殊な藤田近似と最大値原理を組み合わせる。近似空間上でTheorem Fによる下界を利用し、もとの空間で一様なラプラシアン評価を得る。負曲率では密度が $L^1$ にしか属さない場合があるため、近似解の一様な有界性も使う。滑らかな $\tau\in c\_1(X)$ を指定する応用では、豊富軌跡上で $\operatorname{Ric}(T)=\tau$ となる極小特異性の代表を得る（Corollary A）。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.18955)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.18955v1) — §1, pp. 1–7
- **Introduction中で言及された主要結果:** Theorems A–F, Corollaries A–B, 式 (1.1)–(1.5)
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.18955v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
