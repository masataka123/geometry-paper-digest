---
layout: paper
title: Compact Hermitian manifolds of nonzero constant Chern holomorphic sectional curvature are Kähler
title_ja: 零でない一定のChern正則断面曲率をもつコンパクトHermite多様体
authors: Qingsong Wang, Fangyang Zheng
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We prove that a compact Hermitian manifold of nonzero constant Chern holomorphic sectional curvature is K\"ahler. On a holomorphic slice of the complexified manifold the Chern connection is flat. For any flat connection, we show that the first variations of geodesic triangles at one vertex determine the parallel coframe and detect the subspaces tangent to parallel leaves. The curvature hypothesis gives a potential whose derivative has prescribed diagonal, and hence a quadratic equation for the first variations. We use this equation on surfaces and on three-dimensional leaves to relate the derivative of the torsion to its iterate. In higher dimensions we compare triangles with a common side to exclude nonzero torsion.
topic: differential-geometry
tags:
- curvature
arxiv_id: 2612.20899v1
arxiv_url: https://arxiv.org/abs/2612.20899
arxiv_submitted: '2026-12-13'
arxiv_updated: '2026-12-13'
summary: コンパクトHermite多様体でChern正則断面曲率が零でない定数なら、計量はKählerである。正曲率で複素次元が四以上の場合を含め、測地三角形の第一変分から捩率を調べる。
abstract_en: We prove that a compact Hermitian manifold of nonzero constant Chern holomorphic sectional curvature is K\"ahler. On a holomorphic slice of the complexified manifold the Chern connection is flat. For any flat connection, we show that the first variations of geodesic triangles at one vertex determine the parallel coframe and detect the subspaces tangent to parallel leaves. The curvature hypothesis gives a potential whose derivative has prescribed diagonal, and hence a quadratic equation for the first variations. We use this equation on surfaces and on three-dimensional leaves to relate the derivative of the torsion to its iterate. In higher dimensions we compare triangles with a common side to exclude nonzero torsion.
summary_en: ''
abstract_ja: 複素化した空間の正則な切片ではChern接続が平坦になる。測地三角形の辺に沿ってポテンシャルの変化を比較し、第一変分が張る部分空間を制限する。高次元では一辺を共有する三角形の比較が捩率の消滅を導く。
abstract_source_url: https://arxiv.org/abs/2612.20899
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.20899v1](https://arxiv.org/abs/2612.20899)
- **著者:** Qingsong Wang, Fangyang Zheng
- **初回投稿日:** 2026-12-13
- **最終更新日:** 2026-12-13
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

Hermite計量の正則断面曲率を偏極しても、一般にはChern曲率の対称化された部分しか復元できない。それでも曲率が零でない定数なら、接続の捩率は消えるだろうか。

コンパクトな場合、負の定数のときと複素次元三以下のときは既知であった。著者らは残る正の定数で次元四以上の場合を含む証明を与える。

捩率そのものに加えて、測地三角形を変形したときの変位を調べる。第一変分が張る空間から平行な葉を検出できる点が重要である。

## 主結果

### Kähler性（Main Theorem）

コンパクトHermite多様体 $(M,g)$ の任意の点と零でない正則接ベクトル $X$ に対し

$$
H(X)=\frac{R\_{X\bar X X\bar X}}{|X|^4}=c\ne0
$$

が成り立てば、$g$ はKähler計量である。$R$ はChern曲率である。$c=0$ からChern平坦性を導く別の主張には七次元で反例がある。

### 平坦接続の復元（Theorem A）

点 $x\_0$ の近くで平坦な滑らかな実接続または正則接続に対し、頂点 $x\_0$ での第一変分が指数座標での平行余標構を決める。

### 平行な葉の判定（Theorem B）

$V=T\_{x\_0}M$ の部分空間 $S$ に二つの初速度をとり、第一変分の張る空間を $W\_S$ とする。$\exp\_{x\_0}S$ が接空間 $S$ をもつ平行な葉になる条件は $W\_S\subseteq S$ である。

### 三角形の変位（Theorem C）

平坦な正則接続について、平行標構でのポテンシャルの微分 $L(a,b)=dF(e\_a)b$ が $L(a,a)=a^2\in S^2V$ を満たすとする。初速度が平面 $P$ に属する小三角形の変位 $d(t,s)$ は $d(t,s)^2\in L(V,P)$ を満たす。ここで $L$ は頂点で評価する。

### 三次元での制約（Theorem D）

同じ設定で $\dim V=3$ とする。ある点で $P=\operatorname{span}\lbrace x,y\rbrace $ が $T(x,y)\notin P$ を満たし、$L:V\otimes P\to S^2V$ が同型なら、その近くで捩率 $T$ に対し

$$
(\nabla'\_x T)(x,y)+2T(x,T(x,y))=0
$$

となる。$\nabla'$ は平坦接続である。

## 証明の見取り図

Chern接続の複素化の正則切片にTheorem Cを適用する。捩率が零でなければ、一般の点で三次元の平行な葉に対するTheorem Dの恒等式と混合曲率の条件が両立しない。高次元では頂点を動かす比較と初期平面を動かす比較を組み合わせ、第一変分が張る空間について矛盾を導く。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.20899)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.20899v1) — §1, pp. 2–6
- **Introduction中で言及された主要結果:** Main Theorem, Theorems A–D
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.20899v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
