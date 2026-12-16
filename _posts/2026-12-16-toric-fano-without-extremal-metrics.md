---
layout: paper
title: Toric Fano manifolds that do not admit extremal Kähler metrics
title_ja: 極値Kähler計量をもたないトーリックFano多様体
authors: DongSeon Hwang, Hiroshi Sato, Naoto Yotsutani
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.DG
arxiv_abstract: We construct a smooth toric Fano manifold of dimension $73$ that is relatively K-unstable in its anticanonical polarization. The example is a generalized Bott manifold. Integration along the tower determines the extremal affine function and gives a rational convex piecewise linear function with strictly negative relative Donaldson--Futaki invariant. This answers a question of Mabuchi. Taking products with projective spaces yields, for every $n\geq 73$, a smooth toric Fano manifold admitting no extremal K\"ahler metric in its first Chern class.
topic: algebraic-geometry
tags:
- fano-varieties
- k-stability
- csck-extremal-kahler-metrics
- toric-geometry
arxiv_id: 2411.17574v3
arxiv_url: https://arxiv.org/abs/2411.17574
arxiv_submitted: '2024-11-26'
arxiv_updated: '2026-12-14'
summary: 滑らかなトーリックFano多様体でも、反標準偏極に関して相対K不安定になりうる。著者らは73次元の一般化Bott多様体を構成し、第一Chern類に極値Kähler計量が存在しないことを示す。
abstract_en: We construct a smooth toric Fano manifold of dimension $73$ that is relatively K-unstable in its anticanonical polarization. The example is a generalized Bott manifold. Integration along the tower determines the extremal affine function and gives a rational convex piecewise linear function with strictly negative relative Donaldson--Futaki invariant. This answers a question of Mabuchi. Taking products with projective spaces yields, for every $n\geq 73$, a smooth toric Fano manifold admitting no extremal K\"ahler metric in its first Chern class.
summary_en: ''
abstract_ja: 射影束の塔に沿ってモーメント多面体上の積分を計算し、相対Donaldson–Futaki不変量を負にする凸区分線形関数を得る。この例と射影空間の積をとると、73以上の各次元で極値計量の存在に対する反例が得られる。
abstract_source_url: https://arxiv.org/abs/2411.17574
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2411.17574v3](https://arxiv.org/abs/2411.17574)
- **著者:** DongSeon Hwang, Hiroshi Sato, Naoto Yotsutani
- **初回投稿日:** 2024-11-26
- **最終更新日:** 2026-12-14
- **主分類・副分類:** math.AG（主分類）; math.DG
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

滑らかなトーリックFano多様体は反標準偏極について常に相対K多重安定か。Mabuchiのこの問いに対し、著者らは射影束を繰り返し構成して反例を与える。

例には73次元のトーラスが有効に作用する。従来のCalabiの障害が使えないため、モーメント多面体を切り取った部分で相対安定性を調べる。

得られた不安定性は第一Chern類に極値計量が存在する可能性を排除する。積に関する分解定理により、この障害は高次元にも残る。

## 主結果

### 相対K不安定性（Theorem 1.4）

相対K不安定な滑らかなトーリックFano多様体 $X\_{45,27}$ が存在する。$\mathbb P^1$ 束を45回重ね、さらに $\mathbb P^{28}$ 束をとった73次元の一般化Bott多様体である。

反標準モーメント多面体 $P$ 上で、平均零の極値アフィン関数を $\theta$ とし、$f=\max\lbrace 0,\theta-1\rbrace $ をとる。$P^-=\lbrace x\in P:\theta(x)\geq1\rbrace $、$V\_-=\operatorname{Vol}(P^-)$、$I\_-=\int\_{P^-}(\theta-1)^2\thinspace dv$ と書くと、

$$
L\_P(f)=-V\_-D,\qquad D=\frac{I\_-}{V\_-}-(1-\theta(0)).
$$

この例では $V\_->0$ かつ $D>0.000757877418$ であるから $L\_P(f)<0$ となる。

### 極値計量とMabuchiソリトン（Corollaries 1.5、1.9、1.11）

各 $n\geq73$ に対し、第一Chern類に極値Kähler計量もMabuchiソリトンももたないトーリックFano多様体が存在する。73はここで構成した例の次元であり、最小性を述べていない。

## 証明の見取り図

多面体の頂点は $29\cdot2^{45}$ 個ある。塔のファイバーに沿って積分し、区間端点から来る項をまとめて符号を決める。高次元では射影空間との積に極値計量があれば各因子にも存在するという既知の分解定理を使う。Mabuchiソリトンの存在からも極値計量の存在が従う。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2411.17574)
- **Introduction:** [PDF](https://arxiv.org/pdf/2411.17574v3) — §1, pp. 1–5
- **Introduction中で言及された主要結果:** Problem 1.3, Theorem 1.4, Corollaries 1.5, 1.9, 1.11
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2411.17574v3
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
