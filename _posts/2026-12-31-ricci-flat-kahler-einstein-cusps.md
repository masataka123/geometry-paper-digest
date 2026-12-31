---
layout: paper
title: Complete Kähler--Einstein cusps over Ricci-flat manifolds
title_ja: Ricci 平坦な底の上の完備 Kähler–Einstein カスプ
authors: Longteng Chen, Zehao Sha
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.AG
- math.AP
- math.CV
arxiv_abstract: Let $D$ be a smooth divisor in a compact complex manifold $\overline{M}$. Suppose that each connected component of $D$ admits a Ricci-flat K\"ahler metric and a holomorphic tubular neighborhood. We prove that $\overline M\setminus D$ admits a complete K\"ahler--Einstein metric with negative scalar curvature if and only if $K_{\overline M}+(1-\varepsilon) D$ is ample for some rational $\varepsilon>0$. Near each end, such K\"ahler--Einstein metric is modelled on a K\"ahler--Einstein cusp metric defined on a negative holomorphic line bundle over a Ricci-flat K\"ahler manifold. On the model cusp, we establish the existence and uniqueness of complete solutions to the Dirichlet problem of complex Monge--Amp\`ere equations with arbitrary smooth boundary data, and determine their sharp asymptotics. Together, these results provide a complete quantitative description of the asymptotic geometry of canonical K\"ahler--Einstein metrics near isolated log canonical singularities obtained
  by contracting the components of $D$.
topic: differential-geometry
tags:
- kahler-einstein-metrics
- noncompact-kahler-geometry
- monge-ampere-equations
- metric-limits
- curvature
arxiv_id: 2612.48099v1
arxiv_url: https://arxiv.org/abs/2612.48099
arxiv_submitted: '2026-12-30'
arxiv_updated: '2026-12-30'
summary: Ricci 平坦な Kähler 計量と正則管状近傍を持つ滑らかな因子の補集合で、負の完備 Kähler–Einstein 計量の存在を豊富性で特徴付ける。端の曲率が有界となるかどうかまで底の計量から判定する。
abstract_en: Let $D$ be a smooth divisor in a compact complex manifold $\overline{M}$. Suppose that each connected component of $D$ admits a Ricci-flat K\"ahler metric and a holomorphic tubular neighborhood. We prove that $\overline M\setminus D$ admits a complete K\"ahler--Einstein metric with negative scalar curvature if and only if $K_{\overline M}+(1-\varepsilon) D$ is ample for some rational $\varepsilon>0$. Near each end, such K\"ahler--Einstein metric is modelled on a K\"ahler--Einstein cusp metric defined on a negative holomorphic line bundle over a Ricci-flat K\"ahler manifold. On the model cusp, we establish the existence and uniqueness of complete solutions to the Dirichlet problem of complex Monge--Amp\`ere equations with arbitrary smooth boundary data, and determine their sharp asymptotics. Together, these results provide a complete quantitative description of the asymptotic geometry of canonical K\"ahler--Einstein metrics near isolated log canonical singularities obtained by
  contracting the components of $D$.
summary_en: ''
abstract_ja: 負の直線束の零切断を除いた近傍で、任意の滑らかな境界値から完備解を一意に構成する。解は尺度を一意に選んだ Calabi モデルに任意の冪より速く近づく。この局所解析をコンパクト複素多様体の因子の補集合に適用し、完備性と体積公式を得る。
abstract_source_url: https://arxiv.org/abs/2612.48099
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.48099v1](https://arxiv.org/abs/2612.48099)
- **著者:** Longteng Chen, Zehao Sha
- **初回投稿日:** 2026-12-30
- **最終更新日:** 2026-12-30
- **主分類・副分類:** math.DG（主分類）、math.AG, math.AP, math.CV
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

滑らかな因子を取り除いたとき、その近くで完備な負の Kähler–Einstein 計量はどのような形になるか。著者らは Ricci 平坦な底の上の負の直線束を局所モデルとし、端の幾何を調べる。

計量のポテンシャルの主要項が同じでも、曲率の挙動は異なり得る。例えば複素三次元では、平坦なアーベル曲面を底とする例で曲率は有界である一方、四次 K3 曲面を底とする例では非有界となる。

この局所的な解析は、コンパクト複素多様体の因子の補集合上での存在を有理因子の豊富性から判定するためにも使われる。

## 背景と問題設定

複素次元 $n-1$ のコンパクト連結 Ricci 平坦 Kähler 多様体 $(D,\omega\_D)$ と負の正則直線束 $\pi:L\to D$ をとる。$n\ge2$ とし、双対計量の曲率形式が $\omega\_D$ となる二乗ノルム $h$ を固定する。零切断の近くで

$$
x=(-\log h)^{-1},\qquad \omega\_0=-(n+1)i\partial\bar\partial\log(-\log h)
$$

とおく。$x\to0$ がカスプの端に対応する。十分小さい $x\_0>0$ に対して $E=\lbrace 0<x\le x\_0\rbrace $、$Y=\lbrace x=x\_0\rbrace $ とする。

## 主結果

### 完備解の一意存在（Theorem A）

任意の $f\in C^\infty(Y,\mathbb R)$ に対し

$$
\omega=\omega\_0+i\partial\bar\partial u>0,\qquad \omega^n=e^u\omega\_0^n,\qquad u|\_Y=f
$$

を満たし、$Y$ まで滑らかで $D$ の近くで計量が完備となる解は一意に存在する。$\operatorname{Ric}(\omega)=-\omega$ となる。

### モデルへの収束速度（Theorem B）

この曲率規格化の完備計量に対し $u=\log(\omega^n/\omega\_0^n)$ とする。$U\_c=-(n+1)\log(1+cx)$ とおくと、すべての整数 $k\ge0$ に対して

$$
|(\nabla^{g\_0})^k(u-U\_c)|\_{g\_0}\le C\_k x^{-n/2+1/4-k/2}\exp(-2\sqrt{\lambda\_1}/\sqrt{x})
$$

を満たす $c\in\mathbb R$ が一意に決まる。$g\_0$ はモデルの計量で、$\lambda\_1$ は $-\Delta\_{\omega\_D}$ の第一正固有値である。

### 端の崩壊と曲率（Theorem C）

$g,g\_D$ を $\omega,\omega\_D$ に対応する計量とする。端の体積は有限で、$R\to\infty$ で

$$
\operatorname{Vol}\_g\lbrace p\in E:d\_g(p,Y)>R\rbrace \asymp\exp(-n\sqrt{2/(n+1)}\thinspace R).
$$

$t\_j=x(p\_j)\to0$、$\pi(p\_j)\to q$ なら、$Y$ の外まで延長した空間を $p\_j$ で基点付け、計量を $g/((n+1)t\_j)$ にすると、Gromov–Hausdorff 極限は $(D\times\mathbb R,g\_D+ds^2,(q,0))$ となる。単射半径は $\pi\sqrt{2(n+1)}\thinspace x(p)(1+o(1))$ であり、

$$
g\_D\text{ is flat}\iff\sup\_E|\operatorname{Rm}(g)|\_g<\infty\iff\int\_E|\operatorname{Rm}(g)|\_g^n\thinspace dV\_g<\infty.
$$

### 補集合上の存在判定（Theorem D）

コンパクト複素多様体 $\bar M$ の滑らかな被約因子 $D$ の各連結成分が Kähler で、実第一 Chern 類が零であり、正則管状近傍を持つとする。$M=\bar M\setminus D$ に上の規格化の完備 Kähler–Einstein 計量が一意に存在し

$$
\int\_M\omega^n=(2\pi)^n(K\_{\bar M}+D)^n
$$

が成り立つことは、ある正の有理数 $\varepsilon$ に対して $K\_{\bar M}+(1-\varepsilon)D$ が豊富であることと同値である。

## 証明の見取り図

端を $x=\varepsilon$ で切った領域の境界値問題を解き、切断位置に依存しない評価を得て極限をとる。円周方向を平均し、ファイバーの崩壊を考慮した円筒上の Schauder 評価で誤差を制御する。大域的には Berman–Guenancia の構成した計量に局所解析を適用して完備性を得る。逆向きの豊富性は完備性を仮定せずに導かれる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.48099)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.48099v1) — §1, pp. 1–7
- **Introduction中で言及された主要結果:** Theorems A–D、式 (1.2)–(1.10)
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.48099v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
