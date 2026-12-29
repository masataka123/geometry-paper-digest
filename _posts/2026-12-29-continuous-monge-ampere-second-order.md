---
layout: paper
title: Second order estimates for complex Monge--Ampère equations with continuous right-hand side on compact Kähler manifolds
title_ja: コンパクト Kähler 多様体上の複素 Monge–Ampère 方程式の二階評価
authors: Reza Seyyedali
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.AP
arxiv_abstract: 'Let $(M,\omega)$ be a compact K\"ahler manifold of dimension $n\geq2$, and let $\varphi$ be the solution of $(\omega+\ddbar\varphi)^n=e^F\omega^n$ with $\sup_M\varphi=0$, where $\int_Me^F\omega^n=\int_M\omega^n$. We prove that $\varphi\in W^{2,p}$ for every $p<\infty$ if $F$ is continuous. In particular, the gradient of $\varphi$ is bounded for every continuous $F$. If $F$ is only bounded, we prove a $W^{2,p}$ estimate when $\sup|F|\leq\epsilon(p,n)$, where $\epsilon(p,n)$ is explicit and depends only on $p$ and $n$. More generally, it suffices that the distance in $L^{\infty}$ of $F$ to some continuous function is at most $\frac{1}{3}\epsilon(p,n)$. The proofs use a parabolic flow, the maximum principle and integration by parts. The same method gives different proofs of two known estimates: the uniform equivalence of $\omega+\ddbar\varphi$ and $\omega$ when the modulus of continuity of $F$ satisfies the Dini condition, which is contained in a recent theorem of Miao and
  Shen (\cite{MS}), and the $C^{2,\alpha}$ estimate of Li, Wang and Zheng (\cite{LWZ}) for H\"older continuous $F$. Finally, for $n\geq3$ we give examples of bounded functions $F$ for which $\varphi$ is not Lipschitz continuous; such examples are also given in a recent paper of Jin, Liu and Zhang (\cite{JLZ}).'
topic: differential-geometry
tags:
- monge-ampere-equations
- pluripotential-theory
arxiv_id: 2612.42415v1
arxiv_url: https://arxiv.org/abs/2612.42415
arxiv_submitted: '2026-12-25'
arxiv_updated: '2026-12-25'
summary: コンパクト Kähler 多様体上の複素 Monge–Ampère 方程式で、体積比の対数が連続ならば解の二階微分は任意の有限指数で可積分となる。右辺が不連続でも、連続関数からのずれが小さい場合には指数を指定した評価が得られる。
abstract_en: ''
summary_en: Seyyedali studies how the modulus of continuity of a volume density controls the trace of a Kähler metric. The trace has every finite moment when the logarithm of the density is continuous. A quantitative result for discontinuous data allows a prescribed exponent if the logarithm is uniformly close to a continuous function.
abstract_ja: 連続な対数密度に対して、解の勾配は1 未満の任意の正の指数で Hölder 連続性をもつ。計量の一様同値性には Dini 条件を用いる。有界な対数密度については次元と積分指数だけで決まる小ささの条件を与え、三次元以上で有界性だけでは Lipschitz 連続性が従わない例も示す。
abstract_source_url: https://arxiv.org/abs/2612.42415
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.42415v1](https://arxiv.org/abs/2612.42415)
- **著者:** Reza Seyyedali
- **初回投稿日:** 2026-12-25
- **最終更新日:** 2026-12-25
- **主分類・副分類:** math.DG（主分類）、math.AP
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

コンパクト連結 Kähler 多様体 $(M,\omega)$ 上で体積形式の比を指定したとき、計量の各固有値をどこまで制御できるかを考える。比の対数 $F$ が連続であっても、一般には最大固有値の一様な上界は得られない。

著者は、計量のトレースには任意の有限次数の積分評価が成り立つことを示す。この結果からポテンシャルの勾配が有界となり、その連続性の強さも分かる。

一つの指数を固定すれば、$F$ が不連続でも評価を保てる。許される誤差を次元と指数で明示する点が重要である。

## 背景と問題設定

$n=\dim\_{\mathbb C}M\ge 2$、$\int\_M e^F\omega^n=\int\_M\omega^n=V$ とし、連続な $\omega$ 多重劣調和関数 $\varphi$ が Bedford–Taylor の意味で

$$
\omega\_\varphi^n=(\omega+\sqrt{-1}\partial\bar\partial\varphi)^n=e^F\omega^n,\qquad \sup\_M\varphi=0
$$

を満たすとする。Chen–Cheng による連続な $F$ のもとでの勾配の積分評価を、二階微分まで進められるかが問題となる。

## 主結果

### 連続な場合（Theorem 1.1）

任意の有限な $p\ge 1$ について $\Vert \operatorname{tr}\_\omega\omega\_\varphi\Vert \_{L^p}\le C$ となる。定数は背景計量、$p$、$\Vert F\Vert \_\infty$ の上界と凹な連続度 $\varpi$ に依存する。従って $\varphi\in W^{2,p}(M)$ であり、任意の $0<\beta<1$ について $\varphi\in C^{1,\beta}(M)$ となる。

### Dini 条件（Theorem 1.2）

$\int\_0^1\varpi(r)\thinspace dr/r<\infty$ ならば $C^{-1}\omega\le\omega\_\varphi\le C\omega$ である。これは Miao–Shen の結果に含まれる。$F\in C^\alpha$ ならば $\varphi\in C^{2,\alpha}$ という Li–Wang–Zheng の評価にも別証明を与える（Corollary 1.1）。

### 有界な場合（Theorem 1.3）

$2\le p<\infty$ とする。次の条件でトレースの $L^p$ 評価が成り立つ。

$$
\Vert F\Vert \_\infty\le\epsilon(p,n)=\min\left\lbrace \frac1{9p},\frac1{676(n-1)^2}\right\rbrace .
$$

正則双断面曲率が非負ならば、$\Vert F\Vert \_\infty\le\epsilon\le 1/(9p)$ のもとで $\int\_M(\operatorname{tr}\_\omega\omega\_\varphi)^p\omega\_\varphi^n\le(1+8p^2\epsilon^2)n^pV$ を得る。

### 連続関数との距離（Theorem 1.4）

連続な $F\_1$ が存在し $\Vert F-F\_1\Vert \_\infty\le\epsilon(p,n)/3$ ならば同じ指数の評価が得られる。一方、$n\ge 3$ では有界な $F$ で解が Lipschitz 連続にならない例がある。

## 証明の見取り図

平滑化した $\widehat F$ を用い、$\varphi$ を初期値として $\partial\_t\Phi=\log(\omega\_\Phi^n/\omega^n)-\widehat F$ を解く。時間微分が熱方程式を満たすため、最大値原理で時刻 $T$ の近似誤差を $T\Vert F-\widehat F\Vert \_\infty$ で抑えられる。尺度ごとのトレースの比較と部分積分による積分評価を組み合わせる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.42415)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.42415v1) — §1, pp. 1–7
- **Introduction中で言及された主要結果:** Theorems 1.1–1.4, Corollary 1.1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.42415v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
