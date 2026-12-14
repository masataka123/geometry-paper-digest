---
layout: paper
title: Hölder estimates for complex Monge--Ampère equations with $L^p$ densities on Kähler manifolds
title_ja: 複素Monge–Ampère方程式の最適なHölder指数の上限
authors: Yuxuan Hu, Bin Zhou
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We show that $\frac{2}{np^*}$ is the supremum of the exponents for which a uniform global H\"older estimate holds for solutions of the complex Monge--Amp\`ere equation with $L^p$ density on compact K\"ahler manifolds of complex dimension $n\geq 2$, where $p>1$ and $p^*=\frac{p}{p-1}$. To prove the estimate, we approximate the potential by the twisted K\"ahler--Ricci flow and combine a short-time trace estimate with spatial interpolation.
topic: differential-geometry
tags:
- monge-ampere-equations
- kahler-ricci-flow-solitons
- pluripotential-theory
arxiv_id: 2612.17031v1
arxiv_url: https://arxiv.org/abs/2612.17031
arxiv_submitted: '2026-12-10'
arxiv_updated: '2026-12-10'
summary: コンパクトKähler多様体上で右辺の密度がLᵖに属するとき、複素Monge–Ampère方程式の解に対する一様Hölder評価がどの指数まで成り立つかを調べる。既知の反例が与える上限未満の全指数で評価を証明する。
abstract_en: ''
summary_en: The integrability of the volume density places an upper bound on the possible spatial regularity of the potential. Hu and Zhou reach every exponent strictly below that bound by comparing successive time slices of a geometric flow. Their estimates also give a rate of convergence in Hölder norm at the initial time.
abstract_ja: ねじれたKähler–Ricci流で初期ポテンシャルを滑らかに近似し、短時間の変化と空間方向の二階微分を同時に評価する。これにより解の空間正則性と、流が初期値に戻る速さを結びつける。臨界指数そのものの成否は未解決である。
abstract_source_url: https://arxiv.org/abs/2612.17031
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.17031v1](https://arxiv.org/abs/2612.17031)
- **著者:** Yuxuan Hu, Bin Zhou
- **初回投稿日:** 2026-12-10
- **最終更新日:** 2026-12-10
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

連結コンパクトKähler多様体 $(X,\omega)$ の複素次元を $n\ge2$ とし、$\int\_X\omega^n=1$ とする。$p>1$ とし、非負関数 $f\in L^p(X,\omega^n)$ に対し $\int\_X f\omega^n=1$ を仮定する。

問題は、体積形式を指定する方程式
$$
(\omega+dd^c\varphi)^n=f\omega^n,\qquad \int\_X\varphi\omega^n=0
$$
の有界な $\omega$ 多重劣調和解が、どれだけ高いHölder正則性をもつかである。

Kołodziejによる連続性とHölder正則性の結果に続き、許される指数の範囲が研究されてきた。著者らは指数の上限を決定し、初期値がこの解である流についても時間方向の評価を得る。

## 主結果

### 空間方向の評価（Theorem 1.1）

$p^\ast =p/(p-1)$ とおく。$0<\alpha<2/(np^\ast )$ ならば
$$
\Vert \varphi\Vert \_{C^\alpha(X,g)}
\le C(X,g,n,p,\alpha,\Vert f\Vert \_{L^p(X,\omega^n)})
$$
が成り立つ。ここで $g$ は $\omega$ に対応する計量である。Pliśの例に由来する反例により $2/(np^\ast )$ を超える指数は排除される。等号の場合は残されている。

### 時間方向の評価（Corollary 1.2）

$\omega\_\psi=\omega+dd^c\psi$ とし、$\partial\_t\psi=\log(\omega\_\psi^n/\omega^n)$、$\psi(0)=\varphi$ とする。上の $\alpha$ と $0<\beta<1-np^\ast \alpha/2$ について、すべての $s\ge0$ と十分小さい $h>0$ に対し
$$
\Vert \psi(s+h)-\psi(s)\Vert \_{C^\alpha(X,g)}\le Ch^\beta
$$
となる。$\beta>1-np^\ast \alpha/2$ では同じ一様評価は一般には成立しない。

## 証明の見取り図

密度を切り詰めた方程式の解を安定性評価によって初期値と比較し、流の上側障壁を作る。短時間の上界に現れる $t\log(1/t)$ の係数を追跡し、$n+\Delta\_g\psi(t)$ を評価する。空間補間を用いると、時刻を半分ずつにした隣り合う解の差の $C^\alpha$ ノルムが総和可能になる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.17031)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.17031v1) — §1, pp. 1–2, 式 (1.1)–(1.3)
- **Introduction中で言及された主要結果:** Theorem 1.1, Corollary 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.17031v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
