---
layout: paper
title: Convexity of entropy and Ricci lower bound in Kähler geometry
title_ja: Kähler幾何におけるエントロピーの凸性とRicci曲率の下界
authors: Ziyi Fang, Kewei Zhang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: Let $(X,\omega)$ be a compact K\"ahler manifold. We show that $\mathrm{Ric}(\omega) \geq \kappa\omega$ for some $\kappa \in \mathbb{R}$ if and only if $\mathrm{Ent} - \kappa(I - J)$ is convex along every finite energy geodesic in $\mathcal{E}^1(X,\omega)$, thus giving a new interpretation of Ricci lower bound in K\"ahler geometry.
topic: differential-geometry
tags:
- curvature
- pluripotential-theory
arxiv_id: 2612.32147v1
arxiv_url: https://arxiv.org/abs/2612.32147
arxiv_submitted: '2026-12-19'
arxiv_updated: '2026-12-19'
summary: コンパクトKähler多様体のRicci曲率の下界を、有限エネルギー測地線に沿う凸性で特徴づける。曲率の下界を動かしたとき、エントロピーに加える補正項がどう変わるかも明示する。
abstract_en: ''
summary_en: On a compact Kähler manifold, convexity of the twisted Mabuchi energy detects the sign of the twisting form. The test uses all finite energy geodesics. Choosing the twist in terms of the reference Ricci form yields an entropy criterion for each prescribed lower bound.
abstract_ja: ねじれたMabuchiのKエネルギーがすべての有限エネルギー測地線に沿って凸ならば、ねじりに用いた閉実形式は半正である。基準計量のRicci形式からKähler形式の定数倍を引いてねじると、エントロピーとAubinの汎関数を用いてRicci曲率の下界を判定できる。
abstract_source_url: https://arxiv.org/abs/2612.32147
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.32147v1](https://arxiv.org/abs/2612.32147)
- **著者:** Ziyi Fang, Kewei Zhang
- **初回投稿日:** 2026-12-19
- **最終更新日:** 2026-12-19
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

固定したKähler計量のRicci曲率が非負であることを、そのKähler類の中で体積形式がどう変化するかから判定できるか。著者らはエントロピーの測地的凸性が必要十分であることを示す。

さらに任意の実数 $\kappa$ を下界として指定できる。このときはエントロピーから $\kappa(I-J)$ を引いて凸性を調べる。

この判定を支えるのは、ねじれたKエネルギーの凸性から、ねじりを与えた形式の各点での半正性を取り出す逆向きの定理である。

## 背景と問題設定

確率測度の空間ではvon Renesse–SturmがWasserstein測地線を使ってRicci曲率の下界を特徴づけた。本論文ではコンパクトKähler多様体 $(X,\omega)$ 上で $\omega\_u=\omega+\sqrt{-1}\partial\bar\partial u>0$ を満たす滑らかな実関数の空間を考える。その $d\_1$ 完備化が $\mathcal E^1(X,\omega)$ であり、斉次複素Monge–Ampère方程式から定まる測地線を用いる。

$V=\int\_X\omega^n$、$n=\dim\_{\mathbb C}X$ とする。滑らかなポテンシャルに対し、エントロピーと補正項は

$$
\operatorname{Ent}(u)=\frac1V\int\_X\log\frac{\omega\_u^n}{\omega^n}\thinspace \omega\_u^n,\qquad I(u)-J(u)=E(u)-\frac1V\int\_X u\thinspace \omega\_u^n,
$$

$$
E(u)=\frac1{(n+1)V}\sum\_{j=0}^n\int\_X u\thinspace \omega\_u^j\wedge\omega^{n-j}
$$

で与えられる。これらの汎関数を有限エネルギー空間に延長する。

## 主結果

### Ricci曲率の判定（Theorem 1.1）

任意の $\kappa\in\mathbb R$ に対し、$\operatorname{Ric}(\omega)\geq\kappa\omega$ と、$\mathcal E^1(X,\omega)$ のすべての有限エネルギー測地線に沿う $F\_\kappa=\operatorname{Ent}-\kappa(I-J)$ の凸性は同値である。特に $\kappa=0$ ならば補正項が消える。

### ねじりの半正性（Theorem 1.2）

$X$ 上の滑らかな閉実 $(1,1)$ 形式 $\chi$ が半正であることと、ねじれたKエネルギー $K\_\chi$ が上記の各測地線に沿って凸であることは同値である。半正性から凸性は既知であり、逆が本論文の新しい部分である。

## 証明の見取り図

ねじりに関する線形性と部分積分による $J\_\omega=I-J$ を使うと、$K\_{\operatorname{Ric}(\omega)-\kappa\omega}=F\_\kappa$ となる。従ってTheorem 1.2をこの形式に適用すれば、凸性から指定した曲率下界が戻る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.32147)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.32147v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.32147v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
