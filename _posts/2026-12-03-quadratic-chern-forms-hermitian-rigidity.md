---
layout: paper
title: Quadratic Chern forms and rigidity of Hermitian metrics
title_ja: 二次Chern形式とエルミート計量の剛性
authors: Jieming Yang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We relate the Miyaoka-Yau density of a Hermitian metric to the Chern form's bound for the Calabi functional and prove a pointwise upper bound with optimal torsion coefficient in complex dimension at least three. For connected balanced manifolds satisfying the weak second Chern-Einstein equation, the density is nonnegative and vanishes identically precisely for Chern-flat metrics and K\"ahler metrics of nonzero constant holomorphic sectional curvature. On a compact threefold admitting a pluriclosed metric, a single integral of the difference of the first and second Chern-Ricci forms detects whether a given balanced metric is K\"ahler.
topic: differential-geometry
tags:
- chern-classes
- curvature
arxiv_id: 2611.39401v1
arxiv_url: https://arxiv.org/abs/2611.39401
arxiv_submitted: '2026-11-29'
arxiv_updated: '2026-11-29'
summary: エルミート計量の宮岡・ヤウ密度に対し、捩率の微分を含む鋭い点ごとの評価を与える。弱第二Chern–Einstein条件下での等号分類と、複素三次元でbalanced計量がケーラーとなる積分判定を導く。
abstract_en: We relate the Miyaoka-Yau density of a Hermitian metric to the Chern form's bound for the Calabi functional and prove a pointwise upper bound with optimal torsion coefficient in complex dimension at least three. For connected balanced manifolds satisfying the weak second Chern-Einstein equation, the density is nonnegative and vanishes identically precisely for Chern-flat metrics and K\"ahler metrics of nonzero constant holomorphic sectional curvature. On a compact threefold admitting a pluriclosed metric, a single integral of the difference of the first and second Chern-Ricci forms detects whether a given balanced metric is K\"ahler.
summary_en: ''
abstract_ja: Chern数を与える曲率多項式を積分する前に各点で比較する。非ケーラー計量の捩率が入ることで、曲率の符号だけでなく等号の場合にどの剛性が残るかを調べられる。
abstract_source_url: https://arxiv.org/abs/2611.39401
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.39401v1](https://arxiv.org/abs/2611.39401)
- **著者:** Jieming Yang
- **初回投稿日:** 2026-11-29
- **最終更新日:** 2026-11-29
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

宮岡・ヤウ不等式に現れるChern類の組合せには、計量を固定すると点ごとの密度が対応する。著者はこれをCalabi汎関数に現れる別の二次密度と比較する。

ケーラー性を仮定しない場合にはChern接続の曲率の対称性が減る。その不足を捩率項として計測することが評価の要点である。

## 背景と問題設定

複素次元 $n$、Chern接続 $\nabla$ に対し密度を
$$
D\_\nabla\frac{\omega^n}{n!}=4\pi^2\bigl(2(n+1)c\_2(X,\omega)-n c\_1(X,\omega)^2\bigr)\wedge\frac{\omega^{n-2}}{(n-2)!}
$$
で定める。$E=(n+1)(|\widehat R\_\nabla|^2+|\nabla''T|^2)$ は対称化した曲率と捩率の微分による量である。

## 主結果

### 捩率の最適係数（Theorem 1.2）

$D\_\nabla=E-N$、$N\ge(n+1)|\nabla''T|^2/2$ となり、$n\ge3$ で係数は最適である。

### 弱第二Chern–Einstein方程式（Theorem 1.3）

連結で第二Chern–Ricci形式が $\kappa\_\nabla=(s/n)\omega$ を満たすとする。balancedなら $0\le D\_\nabla\le E$ であり、下限が恒等的に達成される計量はChern平坦か、非零定正則断面曲率のケーラー計量である。

### 第一Chern–Ricci形式が消える場合（Theorem 1.4）

balancedかつ $\rho\_\nabla=0$ なら $D\_\nabla/(n+1)\le |B\_\nabla|^2+|\nabla''T|^2/2$ である。コンパクトでastheno-Kähler計量が存在するとき、全点で等号となることはRicci平坦ケーラー性と同値である。

### Gauduchon曲面の評価（Theorem 1.5）

Gauduchon曲面では、正則断面曲率の両端と捩率から決まる区間 $I\_x$ に対して $D\_\nabla+\operatorname{dist}(0,I\_x)^2\le E$ となる。
### 高次元のbalanced計量（Theorem 1.6）

$n\ge3$ とし、$B$ をBochner曲率、$\rho,\kappa$ を第一、第二Chern–Ricci形式、丸印をトレースフリー部分とする。密度には次の下界がある。
$$
D\_\nabla\ge (n+1)|B|^2+\frac{(2n+1)|\rho^\circ|^2-(n+1)^2|\kappa^\circ|^2}{n+2}+\frac{2(n^2-1)}{n(n-2)(n+2)}|\kappa-\rho|^2 .
$$

特にコンパクト三次元でpluriclosed計量 $\chi$ が存在すれば、与えたbalanced計量 $\omega$ がケーラーであるための必要十分条件は
$$
\int\_X(\kappa\_\nabla-\rho\_\nabla)\wedge\omega\wedge\chi=0
$$
である（Proposition 4.2）。

## 証明の見取り図

曲率をケーラー対称化した部分と残りの部分に分け、二つのChern多項式の差に現れる平方項を整理する。点ごとの等号を捩率の消滅条件に結びつけ、コンパクトな場合は積分することで剛性を取り出す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.39401)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.39401v1) — Introduction（§1、式 (1.1)–(1.10)）。
- **Introduction中で言及された主要結果:** 捩率の最適係数（Theorem 1.2）、弱第二Chern–Einstein方程式（Theorem 1.3）、第一Chern–Ricci形式が消える場合（Theorem 1.4）、曲面と高次元の補正（Theorems 1.5, 1.6）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.39401v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
