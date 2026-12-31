---
layout: paper
title: Orbifold Kähler-Ricci shrinker surfaces with a quotient end
title_ja: 商空間型の端を持つ軌道体 Kähler–Ricci 縮小ソリトン曲面
authors: Zhenjian Wang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We classify complete gradient K\"ahler-Ricci shrinkers on complex surfaces with at most isolated orbifold singularities and an end biholomorphic to that of $\mathbb{C}^2/\Gamma$, where $\Gamma\subset U(2)$ is finite and acts freely on $S^3$. For the plane end we obtain non-toric shrinkers and explicit toric metrics on weighted blowups, showing the complexity of classification of orbifold shrinkers compared with the smooth case.
topic: differential-geometry
tags:
- kahler-ricci-flow-solitons
- noncompact-kahler-geometry
- singularities
- toric-geometry
arxiv_id: 2612.48051v1
arxiv_url: https://arxiv.org/abs/2612.48051
arxiv_submitted: '2026-12-30'
arxiv_updated: '2026-12-30'
summary: 無限遠で複素平面と同じ複素構造を持つ縮小ソリトン曲面でも、孤立商特異点を許すとトーリックでない例が現れる。複素商空間への収縮と、標点付き射影直線上の重みの不等式が分類を支える。
abstract_en: ''
summary_en: Wang separates the complex structure of an end from the geometry of its asymptotic cone. Even for an end modelled on the complex plane of dimension two, an orbifold surface can carry a shrinker with only a one-dimensional torus of symmetries. The existence criterion for the non-toric models compares the largest weight on a marked projective line with the sum of all weights.
abstract_ja: 商空間型の端を持つ完備勾配 Kähler–Ricci 縮小ソリトンから、アフィン商空間への固有正則写像と無限遠の計量錐を取り出す。特異点を持つ二系列の例により、端が平面型であっても滑らかさや二次元トーラスの作用は保証されないことを示す。
abstract_source_url: https://arxiv.org/abs/2612.48051
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.48051v1](https://arxiv.org/abs/2612.48051)
- **著者:** Zhenjian Wang
- **初回投稿日:** 2026-12-30
- **最終更新日:** 2026-12-30
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかな完備 Kähler–Ricci 縮小ソリトン曲面で、無限遠が複素商空間型であれば、既知の分類では Gaussian 平面と平面の通常の爆発上の Feldman–Ilmanen–Knopf 計量が現れる。

孤立軌道体特異点を許すと、端が平面型でも例は大幅に増える。例外曲線上の三点を使う構成では二次元トーラスが作用できず、重み付き爆発ではトーリックであっても特異点が残る。

存在の判定に際しては、無限遠の複素構造と計量錐を区別する必要がある。いずれの構成でも錐の正規解析的完備化は平面だが、錐計量は平坦でない。

## 背景と問題設定

$X$ は高々孤立特異点を持つ連結有効完備 Kähler 軌道体曲面で、ポテンシャル $f$ を

$$
\operatorname{Ric}\_g+\nabla^2f=g,\qquad R\_g+|\nabla f|^2=2f
$$

と規格化する。有限群 $\Gamma\subset U(2)$ は $S^3$ に自由に作用し、$X$ と $Y=\mathbb C^2/\Gamma$ のコンパクト集合の補集合が無限遠を保って双正則であるとする。$\Gamma$ が自明な場合が平面型である。

## 主結果

### 平面型の二つの構成（Theorem 1.2）

$\mathbb C^2$ の原点を爆発し、例外直線上の相異なる三点を爆発した後に元の直線の狭義変換を収縮すると、型 $\frac14(1,1)$ の特異点を一つ持つ。完備縮小ソリトンが存在するが、有効な二次元コンパクトトーラスの正則作用は存在しない。

一方、各 $n\ge2$ について $\operatorname{Bl}\_{(x^n,y)}\mathbb C^2$ は $A\_{n-1}$ 特異点を一つ持ち、完備トーリック縮小ソリトンが存在する。両構成で計量は双正則写像を除き一意である。

### 無限遠の錐（Theorem 1.3）

原点の像のファイバーの外で同型となる固有正則写像 $\pi:X\to Y$ が存在する。被覆上の座標を選ぶと $\nabla f$ の時刻 $\log L$ の流れは $\delta\_L(z\_1,z\_2)=(L^{b\_1}z\_1,L^{b\_2}z\_2)$、$b\_i>0$ となる。$\Gamma$ 不変な Kähler 錐計量 $g\_C$ があり、任意のコンパクトな環状領域 $K$ で

$$
\Vert L^{-2}\delta\_L^\ast g-g\_C\Vert \_{C^k(K)}\le C\_{K,k}L^{-2}\qquad (L\gg1,\ k\ge0).
$$

リンクは $S^3/\Gamma$ と微分同相である。曲線を収縮すれば頂点の外で錐のスカラー曲率は正となり、収縮しない場合は Gaussian 商となる。

### 存在を判定する重み（§1.1）

トーリックな改変では各例外曲線上の反標準次数の正値性で十分である。非トーリックな場合、円周作用の複素化の有理商 $\mathbb P^1$ 上で、標点ごとの区分的アフィン関数を還元したソリトン測度で平均した重みが $2\max\_P\alpha\_P<\sum\_P\alpha\_P$ を満たすことが条件となる。

相異なる三つ以上の方向を表す一次式 $\ell\_i$ に正整数 $h\_i$ を与え、$F=\prod\_i\ell\_i^{h\_i}$、$H=\sum\_i h\_i$、$\mathfrak m=(x,y)$ とおく。式 (1.3) では $\operatorname{Bl}\_{(F,\mathfrak m^{H+1})}\mathbb C^2$ に解が存在することと $2\max\_i h\_i<H$ が同値となる。$(1,1,1)$ は条件を満たし、$(2,1,1)$ は境界にあって解を持たない。

## 証明の見取り図

端の有限被覆上で斉次関数の微分を評価して錐への収束を導く。重みの条件の必要性は一つの標点への面積の集中と初期変分の剛性から得る。逆に狭義不等式が Onofri 不等式で使える指数の範囲を与え、コンパクトな近似空間で得た評価を極限に移せる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.48051)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.48051v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.2, 1.3、式 (1.2), (1.3)、Theorem 2.1 の概要
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.48051v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
