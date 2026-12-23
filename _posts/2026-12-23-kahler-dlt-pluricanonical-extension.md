---
layout: paper
title: Pluricanonical extension for Kähler divisorial log terminal pair
title_ja: ケーラーdlt対の多重標準切断の延長
authors: Yinji Li, Zhiwei Wang, Xiangyu Zhou, Langfeng Zhu
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: We solve Cao--P\u{a}un's question on the approximation of Lelong numbers in pseudoeffective adjoint classes. As applications, we prove the dlt extension conjecture of Demailly--Hacon--P\u{a}un in the K\"ahler setting and the K\"ahler version of Cao--P\u{a}un's dlt extension theorem.
topic: several-complex-variables
tags:
- multiplier-ideals-extension
- pluripotential-theory
- minimal-model-program
- monge-ampere-equations
arxiv_id: 2612.35096v1
arxiv_url: https://arxiv.org/abs/2612.35096
arxiv_submitted: '2026-12-21'
arxiv_updated: '2026-12-21'
summary: コンパクトケーラーdlt対の境界上の切断を全体に延長する問題を扱う。随伴類の摂動に対するルロン数の一様収束を証明し、対数標準因子がネフな場合に二つの延長定理を得る。
abstract_en: ''
summary_en: The difficulty in passing to a nef limit is that the volumes of the approximating classes can collapse. The authors control the singularities of the limiting potential uniformly in the point of the manifold. They apply this estimate to lift pluricanonical sections from the reduced boundary of a compact Kähler dlt pair under two sets of hypotheses.
abstract_ja: 擬有効な随伴類に小さなケーラー類を加えたとき、最小特異性をもつポテンシャルの差を重み付き積分で制御する。これを用いて、境界を支えに含む有効な代表をもつ場合などに制限写像の全射性を示す。
abstract_source_url: https://arxiv.org/abs/2612.35096
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.35096v1](https://arxiv.org/abs/2612.35096)
- **著者:** Yinji Li, Zhiwei Wang, Xiangyu Zhou, Langfeng Zhu
- **初回投稿日:** 2026-12-21
- **最終更新日:** 2026-12-21
- **主分類・副分類:** math.CV（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

境界上で与えられた多重対数標準切断を全体に延長するには、延長に使う特異計量が境界付近でどの程度退化するかを知る必要がある。

著者らは、超越的な随伴類をケーラー方向に動かしたとき、最小特異性をもつ計量のルロン数が点に関して一様に収束することを示す。

この評価から、解消上での延長と元の対の上での延長が得られる。豊富性予想への応用にはさらに非消滅予想が必要となる。

## 背景と問題設定

コンパクトケーラー多様体 $(X,\omega)$ で $[\eta]$ と $\alpha=c\_1(K\_X)+[\eta]$ が擬有効とする。$\theta$ を $\alpha$ の滑らかな代表、$\theta\_t=\theta+t\omega$ とし、$V\_\theta$ は最小特異性をもつ標準的な包絡関数とする。

## 主結果

### 特異性の近似（Theorem 1.1）

$\varrho\in\mathrm{PSH}(X,\eta)$ が $\int\_X e^{-\varrho}\omega^n<\infty$ を満たせば、任意の $m>0$ に対し $t\downarrow0$ で

$$
e^{m(V\_{\theta\_t}-V\_\theta)}\longrightarrow1\quad\text{in } L^1(X,e^{-\varrho}\omega^n),\qquad \sup\_{x\in X}|\nu(V\_{\theta\_t},x)-\nu(V\_\theta,x)|\longrightarrow0 .
$$

後者は点ごとに異なる摂動幅を選ぶ必要がないことを意味する。

### 解消上の延長（Theorem 1.2）

コンパクトケーラーdlt対 $(Y,\Delta\_Y)$ が $\mathbb Q$ 分解的で、$K\_Y+\Delta\_Y$ がネフ、ある $\delta\_0>0$ で $K\_Y+(1-\delta\_0)\Delta\_Y$ が擬有効とする。対数解消 $\pi:X\to Y$ 上で $F=\pi^\ast (K\_Y+\Delta\_Y)$、$K\_X+S+B=F+E$ と書く。$S$ は被約、$B,E$ は有効、$\lfloor B\rfloor=0$、$E$ は例外的で、三者は共通成分をもたず単純正規交叉をなす。このとき十分割り切れる $m\ge2$ に対し $H^0(X,\mathcal O\_X(mF))\to H^0(S,\mathcal O\_X(mF)|\_S)$ は全射である。

### 境界からの延長（Theorem 1.3）

同じくコンパクトケーラーdlt対で $L=K\_Y+\Delta\_Y$ がネフ、$L\sim\_{\mathbb Q}D\ge0$、$T=\lfloor\Delta\_Y\rfloor\subset\mathrm{Supp}\thinspace D$ とする。$mL$ がカルティエとなる全ての整数 $m\ge2$ に対し、$H^0(Y,\mathcal O\_Y(mL))\to H^0(T,\mathcal O\_Y(mL)|\_T)$ は全射である。

## 証明の見取り図

ケーラー版の藤田近似と複素モンジュ・アンペール方程式を組み合わせ、体積が潰れる場合の評価を得る。$F$ がネフで $F-aS$ がある $a>0$ について擬有効な場合に最小特異計量のルロン数を消し、前者には Cao–Păun の議論を、後者には Zhou–Zhu の単射定理を用いる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.35096)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.35096v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.1–1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.35096v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
