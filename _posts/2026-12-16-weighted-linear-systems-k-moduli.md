---
layout: paper
title: K-moduli for linear systems on Fano varieties
title_ja: Fano多様体上の重み付き線形系のKモジュライ
authors: Hamid Abban, Masafumi Hattori
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.DG
arxiv_abstract: This article develops a K-moduli theory for log Fano pairs equipped with weighted linear systems. To do this, we first introduce a mixed $\delta$-invariant which yields a K-stability theory for linear systems. After characterizing K-(semi)stability by basis-type divisors, we construct a projective K-moduli space for log Fano pairs with weighted linear systems. Finally, we describe the K-moduli wall crossing for this setting. Furthermore, on a fixed K-polystable Fano variety, we show that the K-stability for a sufficiently small positive weight agrees with the GIT stability for the linear systems.
topic: algebraic-geometry
tags:
- k-stability
- fano-varieties
- moduli
arxiv_id: 2612.22329v1
arxiv_url: https://arxiv.org/abs/2612.22329
arxiv_submitted: '2026-12-14'
arxiv_updated: '2026-12-14'
summary: 線形系とそれを載せる対数Fano対を同時に退化させるモジュライ問題を扱う。切断の消滅次数を組み込んだ安定性を用いて射影的なモジュライ空間を構成し、重みを変えたときの壁を記述する。
abstract_en: ''
summary_en: The ambient log Fano pair may vary together with its space of sections. A threshold involving two expected orders of vanishing tests stability for this moduli problem. The resulting projective moduli spaces change across finitely many walls, with a comparison to GIT near weight zero.
abstract_ja: 基底を動かして得るすべての因子に通常のK安定性を課すことで、線形系全体の安定性を判定できる。重みに関する壁は有限個である。K多重安定なFano多様体を固定し重みを十分小さくすると、Grassmann多様体上のGIT安定性が現れる。
abstract_source_url: https://arxiv.org/abs/2612.22329
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.22329v1](https://arxiv.org/abs/2612.22329)
- **著者:** Hamid Abban, Masafumi Hattori
- **初回投稿日:** 2026-12-14
- **最終更新日:** 2026-12-14
- **主分類・副分類:** math.AG（主分類）; math.DG
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

二次超曲面のネットは、その共通零点としてK3曲面を定めることがある。こうした線形系をコンパクト化するには、切断の張る部分空間と周囲の多様体が同時に退化する場合を扱いたい。

著者らは、対数Fano対の安定性閾値に線形系の寄与を加える。基底を一つ固定せず、各素因子に沿って最もよく消える基底を選ぶ。

これにより線形系を含むデータに対して射影的なKモジュライ空間を得る。重みを動かすと、隣り合う領域の空間は壁の上の空間への射で結ばれる。

## 背景と問題設定

線形系が一つの場合を述べる。対数Fano対 $(X,\Delta)$ 上の $\mathbb Q$-CartierなWeil因子 $L\sim\_{\mathbb Q}-r(K\_X+\Delta)$、$r>0$ と、$d$ 次元部分空間 $V\subset H^0(X,\mathcal O\_X(L))$、$d>0$ をとる。基底 $s\_1,\ldots,s\_d$ に対し $D=d^{-1}\sum\_i\operatorname{div}(s\_i)$ とする。

## 主結果

### 混合閾値による判定（Theorem A）

$0<w<1/r$ とする。$X$ 上空の素因子 $E$ について $S(E;V)$ を $\operatorname{ord}\_E(D)$ の基底全体での最大値とし、

$$
\delta^{wV}(X,\Delta)=\inf\_E
\frac{A\_{X,\Delta}(E)}{(1-rw)S\_{X,\Delta}(E)+wS(E;V)}
$$

とおく。分子は対数的食い違い係数、$S\_{X,\Delta}$ は通常の期待消滅次数である。値が $1$ 以上であることは、すべての $D$ について $(X,\Delta+wD)$ がK半安定であることと同値である。$1$ より大きい場合がK安定に対応する。

### 固有性（Theorem B）

次元、線形系の次元、反標準体積、境界係数、$L$ の比例関係を固定する。K半安定な対象はアフィン対角射をもつ有限型Artinスタックをなし、固有な良モジュライ空間をもつ。

### 射影性（Theorem C）

この空間は射影スキームである。さらに $w$ が有理数ならCM直線束は豊富である。

### 壁越え（Theorem D）

有限個の有理数 $0=w\_0<\cdots<w\_{N+1}=1/r$ があり、各開区間でスタックもモジュライ空間も一定である。内点の壁には両側から射影射がある。$\Delta=0$ でK多重安定な $X$ を固定すると、十分小さい正の重みでは $L$ の類を保つ自己同型群によるGrassmann多様体上のGITの半安定性、多重安定性、安定性とそれぞれ一致する（Theorem 8.9）。

## 証明の見取り図

混合閾値の半連続性と有界性を用いてスタックを構成する。射影性の鍵は、底の対が一定でも線形系だけが変動しうる点にある。ファイバー積上の行列式因子でこの変動を捉え、豊富性補題を拡張する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.22329)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.22329v1) — §1, pp. 1–5
- **Introduction中で言及された主要結果:** Theorems A–D, Theorem 8.9
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.22329v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
