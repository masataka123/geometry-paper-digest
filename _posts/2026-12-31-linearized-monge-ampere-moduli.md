---
layout: paper
title: Moduli of Continuity for the Linearized Complex Monge--Ampère Equation on Compact Kähler Manifolds
title_ja: 線形化複素 Monge–Ampère 方程式の解の連続度
authors: Junhao Tian, Kai Zheng
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: We establish uniform estimates for the modulus of continuity of weak solutions $u$ of the linearized complex Monge--Amp\`ere equation on compact K\"ahler manifolds under two-sided bounds on the volume ratio. We characterize boundedness, continuity and H\"older continuity of \(u\) in terms of the size and decay of the approximation quantity \[ E_f(t)=\|u-(I-tL_\omega)^{-1}u\|_\infty, \] where \(L_\omega\) is the linearization of the volume ratio.
topic: several-complex-variables
tags:
- monge-ampere-equations
- pluripotential-theory
- l2-methods
arxiv_id: 2612.44063v1
arxiv_url: https://arxiv.org/abs/2612.44063
arxiv_submitted: '2026-12-28'
arxiv_updated: '2026-12-28'
summary: コンパクト Kähler 多様体で、体積比の上下界から線形化方程式の弱解の連続度を調べる。レゾルベントによる近似誤差の大きさ、零への収束、冪減衰がそれぞれ有界性、連続性、Hölder 連続性に対応する。
abstract_en: We establish uniform estimates for the modulus of continuity of weak solutions $u$ of the linearized complex Monge--Amp\`ere equation on compact K\"ahler manifolds under two-sided bounds on the volume ratio. We characterize boundedness, continuity and H\"older continuity of \(u\) in terms of the size and decay of the approximation quantity \[ E_f(t)=\|u-(I-tL_\omega)^{-1}u\|_\infty, \] where \(L_\omega\) is the linearization of the volume ratio.
summary_en: ''
abstract_ja: 体積比を線形化した作用素のレゾルベントを使い、背景計量に関する連続度を二つの尺度で評価する。混合 Monge–Ampère 測度による右辺の支配や対数的可積分性からも連続性が従い、複素次元が2以上では対数評価の閾値と指数は鋭い。
abstract_source_url: https://arxiv.org/abs/2612.44063
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.44063v1](https://arxiv.org/abs/2612.44063)
- **著者:** Junhao Tian, Kai Zheng
- **初回投稿日:** 2026-12-28
- **最終更新日:** 2026-12-28
- **主分類・副分類:** math.CV（主分類）、副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

体積比を上下から抑えても、複素次元 $2$ 以上では線形化作用素の一様楕円性は一般には従わない。この条件下で弱解がどれだけ連続かを背景計量の距離で測る。

著者らは解にレゾルベントを作用させたときの一様近似誤差を使う。正則性の異なる三つの問いを、一つの量の挙動から判定できる。

この判定は右辺が非有界な場合にも働く。例えば混合 Monge–Ampère 測度で右辺を抑えると、補助ポテンシャルの連続度を解の連続度に移せる。

## 背景と問題設定

コンパクト連結 Kähler 多様体 $(M^n,\omega\_0)$ 上で $\int\_M\omega\_0^n=1$、$d\nu=\omega\_0^n$ とする。滑らかな $\varphi$ について $\omega=\omega\_0+i\partial\bar\partial\varphi>0$ とし、$0<\lambda\le\rho=\omega^n/\omega\_0^n\le\Lambda$ を仮定する。$\int\_M f\omega^n=0$ を満たす実可積分関数に対して、$\Delta\_\varphi u=f$、$\int\_M u\thinspace d\nu=0$ の弱解 $u\in W^{1,2}(M)$ を考える。

$$
L\_\omega=\rho\Delta\_\varphi,\qquad R\_t=(I-tL\_\omega)^{-1},\qquad E\_f(t)=\Vert u-R\_tu\Vert \_\infty.
$$

$\Omega\_u(r)$ は背景距離が $r$ 以下の二点での値の差の絶対値の上限である。

## 主結果

### 近似による特徴付け（Theorem 1.4）

背景と $\lambda,\Lambda$ のみによる $\alpha,\eta\in(0,1)$ と $C>0$ があり、$C^{-1}E\_f(1)\le\Vert u\Vert \_\infty\le CE\_f(1)$ となる。連続性は $t\downarrow0$ で $E\_f(t)\to0$ と同値で、そのとき $0<t\le1$ で

$$
C^{-1}\Omega\_u(t^{1/\alpha})\le E\_f(t)\le C\Omega\_u(t^{\eta/2}).
$$

さらに $E\_f(t)\le At^\sigma$、$0<\sigma\le1$ なら $\Vert u\Vert \_{C^{\alpha\sigma}}\le CA$ となる。従って何らかの正の冪で減衰することと Hölder 連続性は同値である。

### 混合測度による評価（Theorem 1.7）

$|f|\le a+K\operatorname{tr}\_\omega\omega\_0+|g|$ とし、有界な $\omega\_0$ 多重劣調和関数 $\psi$ に対し $|g|\omega^n\le nB\omega\_\psi\wedge\omega^{n-1}$ を仮定する。ここで $a,K,B\ge0$ である。すると $\Vert u\Vert \_\infty\le C[a+K+B(1+\operatorname{osc}\_M\psi)]$ であり、$\psi$ が連続なら $0<d\le1$ で

$$
\Omega\_u(d)\le C[ad^\alpha+(K+B)d^{\alpha\eta}+B\Omega\_\psi(d^{\alpha\eta/2})].
$$

特に $\psi\in C^\gamma$、$0<\gamma\le1$ なら $u\in C^{\alpha\eta\gamma/2}$ となる。

### 可積分性の境界（Corollary 1.8）

$n\ge2$ で $\int\_M|f|^n\log^m(e+|f|)\thinspace d\nu\le K$、$m>n-1$ なら $\Omega\_u(d)\le C(\log(e/d))^{-(m-n+1)/n}$ となる。閾値と指数は平坦な複素トーラス上でも最良である。

## 証明の見取り図

$v\_t=R\_tu$ は $-L\_\omega v\_t=t^{-1}(u-v\_t)$ を満たすので、誤差が有限なら右辺が有界となる。補助計量を導入し、重み付き Bergman 密度と Hörmander の二乗可積分評価で距離を制御する障壁関数を作る。熱平均と Li–Yau 不等式で異なる尺度の球を比較し、振動評価の反復で $v\_t$ を制御する。対数的可積分性の場合には熱核の時間積分を用いて誤差を評価する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.44063)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.44063v1) — §1, pp. 1–7
- **Introduction中で言及された主要結果:** Theorems 1.4, 1.7、Corollaries 1.5, 1.8
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.44063v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
