---
layout: paper
title: Toric conformally Kähler shrinkers in dimension four
title_ja: 実4次元のトーリックな共形 Kähler 縮小ソリトン
authors: Hung Tran
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We show that a complete non-rigid gradient shrinking Ricci soliton $(M^4,g,f)$ with an effective isometric two-torus action is K\"ahler whenever it is conformal to a K\"ahler metric $k=\sigma^2g$. If $\sigma$ is non-constant, the torus action extends to an isometric $U(2)$-action, and $g$ is Koiso--Cao or Feldman--Ilmanen--Knopf up to scaling. The key step is that, in moment coordinates, the regular level curves of $f$ lie on parallel lines or on lines through a common point. In the parallel case, $df\wedge d\sigma=0$ and this condition alone gives the classification without any symmetry assumption. The remaining case, called pencil type, is excluded by comparing smoothness conditions at different fixed points. Locally, near a single fixed point, pencils do occur. On weighted blow-ups of $\mathbb{C}^2$ with unequal coprime weights, we also construct explicit complete toric K\"ahler shrinkers of pencil type.
topic: differential-geometry
tags:
- kahler-ricci-flow-solitons
- toric-geometry
- curvature
arxiv_id: 2612.49770v1
arxiv_url: https://arxiv.org/abs/2612.49770
arxiv_submitted: '2026-12-31'
arxiv_updated: '2026-12-31'
summary: 実4次元で有効な等長2次元トーラス作用を持つ完備非剛性の勾配縮小 Ricci ソリトンは、Kähler 計量に共形なら自身も Kähler となる。共形因子が非定数の場合には等長群の単位成分も決まる。
abstract_en: ''
summary_en: Tran classifies four-dimensional non-rigid shrinking solitons with torus symmetry in a Kähler conformal class. The complex structure for the soliton may induce the orientation opposite to the original one. Weighted blow-ups illustrate how singular points affect the isometry group.
abstract_ja: モーメント座標でポテンシャルの等位線を平行な直線と一点を通る直線に分け、滑らかな完備縮小ソリトンで後者を排除する。重み付き爆発の軌道体では後者が残り、対称性が拡大しない例が得られる。
abstract_source_url: https://arxiv.org/abs/2612.49770
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.49770v1](https://arxiv.org/abs/2612.49770)
- **著者:** Hung Tran
- **初回投稿日:** 2026-12-31
- **最終更新日:** 2026-12-31
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

Kähler 計量 $k$ を正の関数で共形変換して縮小ソリトン $g$ を得たとき、$g$ にも Kähler 構造があるかを問う。ここで複素構造を取り替えてよいことが重要である。

実4次元で完備性とトーラス対称性を仮定すると、非剛性の場合には肯定的な結論を得る。共形因子が非定数なら向きが反転し、対称性も増える。

この結論には滑らかさが効いている。原点を重み付きで爆発した軌道体では等長群がトーラスのままとなる例がある。

## 背景と問題設定

$\operatorname{Ric}\_g+\operatorname{Hess}\_g f=\lambda g$ で $\lambda>0$ のとき縮小型という。Einstein 多様体と Gaussian 縮小ソリトンの積の商を剛性のある例と呼ぶ。以下 $g=\sigma^{-2}k$、$\sigma>0$ とし、$k$ は複素構造 $J$ に関する Kähler 計量とする。

## 主結果

### 完備な場合の分類（Theorem A）

実4次元の完備非剛性の勾配縮小ソリトンに $T^2$ が有効かつ等長に作用すると、$g$ はある複素構造について Kähler である。等長と尺度変更を除き、$\sigma$ が定数ならコンパクトの場合は Koiso–Cao と Wang–Zhu、非コンパクトの場合は Feldman–Ilmanen–Knopf と BCCD が現れる。

$\sigma$ が非定数なら各場合の前者に限られ、$\operatorname{Isom}\_0(M,g)\simeq U(2)$ が余等質性 $1$ で作用する。$J$ の向きは $g$ の Kähler 構造と逆である。

### 等位集合に沿う条件（Theorem B）

$\lambda\ne0$、$f,\sigma$ が非定数で、空でない開集合上 $df\wedge d\sigma=0$ とする。すると $f$ の各正則等位集合の連結成分で $|df|\_g^2$ は一定となる。正則点の近傍で $k$ は定 Gauss 曲率曲面上の Calabi 型となり、積の場合も含む。$g$ が局所共形平坦でなければ

$$
df\wedge d\sigma=0\iff d|df|\_g^2\wedge df=0.
$$

### 一点を通る直線族（Theorem C）

連結なモーメント領域でトーリック、$\lambda\ne0$、$f$ が非定数で等位線が一点を通る直線族の型にあるとする。$\sigma,\sigma f$ が独立なアフィン関数で $\operatorname{Ric}\_g$ が $J$ 不変、かつ $g$ が逆向きの直交トーリック Kähler ソリトンとなるか、または等位集合に沿って $|df|\_g^2$ が一定で $g$ が局所共形平坦となる。

### 軌道体の例（Theorem D）

互いに素な正整数 $w\_1<w\_2$ による $\mathbb C^2$ の原点の重み付き爆発には、非定数の共形因子で逆向きの Kähler 計量を持つ完備非剛性の縮小ソリトンが存在する。ここでは $\operatorname{Isom}\_0(M,g)\simeq T^2$ となる。

## 証明の見取り図

正則等位線を平行な場合と一点を通る場合に分ける。後者の直交トーリックな場合には変数分離で常微分方程式を得る。完備縮小型でのポテンシャルの固有性と下界から二つ以上の有限頂点が現れ、頂点の滑らかさの条件を比較してこの場合を除く。軌道体では頂点の格子条件が緩む。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.49770)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.49770v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems A–D
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.49770v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
