---
layout: paper
title: A sharp integral criterion for Ricci pinching at infinity on complete Kähler manifolds
title_ja: 完備 Kähler 多様体の無限遠における Ricci 曲率の挟撃と積分条件
authors: Pang Xu
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: Let $M^n$, $n\ge2$, be a complete noncompact K\"ahler manifold with nonnegative Ricci form $\rho$ and $\int_M\rho^n<\infty$. Suppose that outside a ball the smallest and largest Ricci eigenvalues satisfy $\lambda_{\min}\ge\kappa(r)\lambda_{\max}$, where $r$ is the distance from the center and $\kappa$ is positive and nonincreasing. We prove that this condition forces $\rho$ to vanish on the same exterior region for every such manifold if and only if $\int^\infty\kappa(t)\,dt/t=\infty$. In the convergent case we construct metrics on ${\mathbb C}^n$ satisfying this lower bound near infinity, with positive holomorphic bisectional curvature and any prescribed asymptotic volume ratio in $(0,1)$. For slowly varying $\kappa$ the bound is asymptotically attained. For $\kappa(r)=c(\log r)^{-\gamma}$, $c>0$, we prove that the sharp exponent in the rigidity theorem of Liu--Ni is $\gamma=1$ for $n\ge3$, extending their result for $n=2$. The key estimate holds under nonnegative Ricci
  curvature alone. For every smooth closed semipositive $(1,1)$-form $\alpha$ positive definite at one point, the integral of $|\alpha^{n-1}|^{n/(n-1)}$ over balls grows at least logarithmically. We also prove that the finiteness assumption is automatic under nonnegative holomorphic bisectional curvature. For divergent weights we then classify the nonflat manifolds as unitary flat line bundles over compact flat K\"ahler manifolds with fiber a complete plane of nonnegative, compactly supported Gaussian curvature.
topic: differential-geometry
tags:
- noncompact-kahler-geometry
- curvature
arxiv_id: 2612.41072v1
arxiv_url: https://arxiv.org/abs/2612.41072
arxiv_submitted: '2026-12-24'
arxiv_updated: '2026-12-24'
summary: 完備非コンパクト Kähler 多様体の無限遠で、Ricci 曲率の最小固有値を最大固有値の関数倍で下から抑える。非負の Ricci 形式の最高次積分が有限な場合に、外部での Ricci 平坦性を強制する重みを一変数の積分で特徴付ける。
abstract_en: ''
summary_en: The pinching factor for the Ricci eigenvalues is allowed to decay with distance from a fixed point. Xu identifies which decay profiles force the Ricci form to vanish throughout the region where the estimate holds. Rotationally invariant metrics realize the other profiles with a prescribed asymptotic volume ratio.
abstract_ja: 挟撃の強さを測る重みを対数半径について積分すると、その発散が剛性の境界を与える。収束側には正の正則双断面曲率をもつ例がある。正則双断面曲率が非負ならば、発散側に残る非平坦な例も平坦な底空間と曲がった一次元のファイバーから記述できる。
abstract_source_url: https://arxiv.org/abs/2612.41072
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.41072v1](https://arxiv.org/abs/2612.41072)
- **著者:** Pang Xu
- **初回投稿日:** 2026-12-24
- **最終更新日:** 2026-12-24
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

複素次元 $n\ge 2$ の連結な完備非コンパクト Kähler 多様体 $M$ で、基点からの距離を $r$ とする。球の外で Ricci 曲率の固有値に

$$
\lambda\_{\min}\ge\kappa(r)\lambda\_{\max}
$$

を仮定する。正の非増加関数 $\kappa$ が零に近づく場合に、どこまで剛性が残るかを問う。

Ricci 形式 $\rho$ が半正で $\int\_M\rho^n<\infty$ ならば、すべてのこのような多様体で球の外の Ricci 平坦性が従う条件は、$\kappa$ の対数半径に関する積分が発散することである。

外部の消滅から内部の消滅が直ちに従うわけではない。非平坦な場合に、曲率が残る方向の数と体積の増大度が制限される。

## 背景と問題設定

$\kappa(r)=c(\log(2+r))^{-\gamma}$ に対する Liu–Ni の結果では、Euclid 的体積増大のもとで $\gamma=1/(n-1)$ の剛性と $\gamma>1$ の反例が知られていた。複素次元三以上ではこの間に隔たりがあった。

## 主結果

### 対数型の重み（Theorem 1.1）

Euclid 的体積増大を仮定し、$c>0$、$0\le\gamma\le 1$ とする。正則双断面曲率が非負なら平坦であり、$\operatorname{Ric}\ge 0$ かつ $|\operatorname{Rm}|=O(r^{-2})$ なら Ricci 平坦である。$\gamma>1$ には両方の結論に対する反例がある。

### 一般の重み（Theorem 1.2）

$\rho\ge 0$、$\int\_M\rho^n<\infty$ のもとで、外部の挟撃から同じ外部での消滅が常に従う必要十分条件は

$$
I(\kappa)=\int\_{r\_0}^\infty\kappa(t)\frac{dt}{t}=\infty
$$

である。収束すれば、任意の $v\in(0,1)$ を漸近体積比とし、正則双断面曲率が正の $U(n)$ 不変な例が $\mathbb C^n$ 上に存在する。

### 台がコンパクトな形式（Theorem 1.3）

$\operatorname{Ric}\ge 0$ のもとで、コンパクトな台をもつ非零の滑らかな閉半正実 $(1,1)$ 形式 $\alpha$ があれば、$\operatorname{rank}\_{\mathbb C}\alpha\le 1$ かつ $\operatorname{Vol}(B\_R)=O(R^2)$ である。

### 非平坦な場合の分類（Theorem 1.4）

正則双断面曲率が非負で $I(\kappa)=\infty$ なら、外部の挟撃が成り立つのは平坦な場合と、次の商に正則等長な場合に限る。
$$
(\mathbb C^{n-1}\times(\mathbb C,h))/\Gamma,\qquad
\gamma(x,z)=(A\_\gamma x+b\_\gamma,\chi(\gamma)z).
$$
底はコンパクトな平坦 Kähler 多様体で、$\chi$ は計量を保つ回転を与える。完備計量 $h$ の Gauss 曲率は非負で恒等的には零でなく、台はコンパクトである。

## 証明の見取り図

大きい方から $n-1$ 個の固有値の幾何平均を $\Lambda\_\rho$ とすると $\det\_\omega\rho\ge\kappa(r)\Lambda\_\rho^n$ となり、重みの指数を 1 に保てる。閉半正形式が一点で正定値なら、対応する $\Lambda\_\rho^n$ の球上の積分は少なくとも対数的に増大する。この下界を重みの上位集合に適用し、最高次積分の有限性と照らし合わせる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.41072)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.41072v1) — §1, pp. 1–5
- **Introduction中で言及された主要結果:** Theorems 1.1–1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.41072v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
