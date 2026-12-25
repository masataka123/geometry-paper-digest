---
layout: paper
title: Kähler rigidity for constant $k$th-mixed curvature
title_ja: 第 k 混合曲率が一定のときの Kähler 剛性
authors: Shuwen Chen, Kai Tang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: Let $(M^n,g)$ be a compact Hermitian manifold of complex dimension $n\geq3$. For a unit vector $X\in T^{1,0}M$, write \[ C^{(k)}_{\alpha,\beta}(X) =\alpha Ric^{(k)}(X,\bar X)+\beta H(X), \qquad \alpha,\beta\in R,\quad\beta\ne0. \] We prove that $g$ is K\"ahler if its $k$th-mixed curvature $C^{(k)}_{\alpha,\beta}$ is a nonzero constant for some $k\in\{1,3,4\}$. For $k=2$, we construct in every odd complex dimension $2m+1\geq3$ a compact complex manifold which admits no K\"ahler metric but carries a Hermitian metric with $C^{(2)}_{1,m}\equiv2m$. Together with the surface case, these results settle Tang's conjecture and determine the values of $k$ for which the conjecture of W.~Chen and Tang holds in all dimensions. Under the above curvature assumption, we first show that the corresponding Chern Ricci form is closed when $\alpha\ne0$ and $k\in\{1,3,4\}$. We then apply the Wang--Zheng geodesic triangle identity. If $g$ is not K\"ahler, we derive an integral identity for invariant
  subbundles and prove uniqueness of the two vector coefficients in the first variation equation on a general two-plane. This gives a contradiction in dimension three. In higher dimensions we compare triangles with a common side to determine the possible invariant subbundles and rule out each case.
topic: differential-geometry
tags:
- curvature
arxiv_id: 2612.39269v1
arxiv_url: https://arxiv.org/abs/2612.39269
arxiv_submitted: '2026-12-23'
arxiv_updated: '2026-12-23'
summary: Chern 曲率の四通りの Ricci 縮約のうち、正則断面曲率との線形結合が非零定数なら計量が Kähler になるのはどの場合か。第一、第三、第四縮約で剛性を証明し、第二縮約で奇数次元の反例を与える。
abstract_en: ''
summary_en: A linear combination of two direction-dependent curvature terms can be constant through cancellation. The paper shows that three of the four Chern contractions still force the metric to be Kähler when the constant is nonzero. For the remaining contraction an elliptic bundle gives explicit cancellation in every odd complex dimension above one.
abstract_ja: コンパクト Hermitian 多様体の混合曲率が一定という仮定の下で、Ricci 縮約の選び方が結論を左右する。三種類の縮約では測地三角形の変分により捩率の消滅を導く。第二縮約では楕円曲線束上で方向依存性が相殺し、Kähler 計量を持たない多様体でも正の定数が現れる。
abstract_source_url: https://arxiv.org/abs/2612.39269
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.39269v1](https://arxiv.org/abs/2612.39269)
- **著者:** Shuwen Chen, Kai Tang
- **初回投稿日:** 2026-12-23
- **最終更新日:** 2026-12-23
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

Kähler 計量では Chern 曲率の四通りの Ricci 縮約が一致する。一般の Hermitian 計量ではこの対称性がないので、どの縮約を正則断面曲率に加えるかが問題になる。

著者らは非零の定混合曲率から Kähler 性を導く Tang の予想を解決する。さらに W. Chen と Tang の一般化について、すべての次元で剛性が成立する縮約を決定する。

違いは複素三次元からすでに現れる。同じ計量と同じ係数を使っても、第二縮約だけが正則断面曲率の方向による変化を打ち消す例がある。

## 背景と問題設定

コンパクト Hermitian 多様体 $(M^n,g)$ の単位ベクトル $X\in T^{1,0}M$ に対し、Chern 接続の正則断面曲率を $H(X)$ と書く。$\alpha,\beta\in\mathbb R$、$\beta\ne0$ として

$$
C^{(k)}\_{\alpha,\beta}(X)=\alpha\operatorname{Ric}^{(k)}(X,\bar X)+\beta H(X)
$$

を考える。$k=3,4$ でも式全体に定数性を課す。定数は点にも方向にも依存しない。

## 主結果

### 三つの縮約に対する剛性（Theorem 1.1）

$n\ge3$ で $k\in\lbrace 1,3,4\rbrace $ のいずれかについて $C^{(k)}\_{\alpha,\beta}\equiv c\ne0$ ならば $g$ は Kähler である。既知の曲面の場合と合わせると、第一縮約を用いる Conjecture A が従う。零定数を許すと Hopf 多様体に反例がある。

### 第二縮約の反例（Theorem 1.2）

任意の整数 $m\ge1$ に対し、Kähler 計量を持たない複素次元 $2m+1$ のコンパクト複素多様体上に $C^{(2)}\_{1,m}\equiv2m$ となる計量が存在する。$\mathbb P^m\times\mathbb P^m$ 上の楕円曲線束で、$X$ の垂直成分の長さの二乗を $b$ とすると、

$$
H(X)=1-b,\qquad\operatorname{Ric}^{(2)}(X,\bar X)=m(1+b).
$$

従って和は $m(1+b)+m(1-b)=2m$ である。他の三つの縮約では同じ係数で $(2m+1)(1-b)$ になる。

## 証明の見取り図

$\alpha\ne0$ の場合、まず対応する Ricci 形式の閉性を示す。次に Wang–Zheng の測地三角形の恒等式を用い、Chern 捩率とその一階微分を調べる。§3 では一般の二平面で第一変分の二つの係数が一意に定まることから三次元の場合を解く。

高次元では辺を共有する三角形を比較し、残り得る不変部分束を絞って §§4–5 で排除する。§6 の反例では第二 Ricci 形式が閉でないため最初の段階が成立しない。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.39269)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.39269v1) — §1, pp. 1–7
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2、Conjectures A, B
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.39269v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
