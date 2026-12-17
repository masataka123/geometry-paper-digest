---
layout: paper
title: Pseudoconvexity and Pseudoconcavity of Divisor Neighborhoods and Ueda Theory
title_ja: 因子近傍の擬凸性・擬凹性と上田理論
authors: Takayuki Koike, Masakazu Takakura
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: We study the complex analytic structure of neighborhoods of compact divisors through pseudoconvexity, pseudoconcavity, and the growth of plurisubharmonic functions on punctured neighborhoods. We establish restrictions on an intersection number and on the unitary flatness of the associated line bundle imposed by a single locally pseudoconvex neighborhood in a K\"ahler manifold, and construct an elliptic curve of Ueda class~$(\gamma)$ with a strongly pseudoconcave neighborhood basis but no continuous plurisubharmonic function tending to $+\infty$ along the curve. We also obtain a finite-type criterion from the growth and Levi rank of a plurisubharmonic function, and characterize the Ueda type of a smooth curve as the infimum of the possible growth exponents.
topic: several-complex-variables
tags:
- pluripotential-theory
- complex-analytic-spaces
arxiv_id: 2612.26812v1
arxiv_url: https://arxiv.org/abs/2612.26812
arxiv_submitted: '2026-12-16'
arxiv_updated: '2026-12-16'
summary: 一つの局所擬凸近傍が因子の交点数と線束の平坦性に課す制約を示す。一方、強擬凹近傍をいくら小さく取れても上田型が有限とは限らず、有限性の判定には多重劣調和関数の増大率が関わる。
abstract_en: ''
summary_en: A locally pseudoconvex neighborhood constrains the self-intersection of a compact divisor in a Kähler manifold. The authors identify the zero case through a flat metric on the divisor bundle. For curves on surfaces, the growth needed for a strictly plurisubharmonic function to diverge records the Ueda type.
abstract_ja: Kähler多様体内のコンパクトな台をもつ有効因子について、局所擬凸近傍の存在から重み付き自己交点数の非正性を導く。等号をユニタリ平坦性で特徴づけるほか、強擬凹近傍基をもつ上田のクラスγの楕円曲線を構成し、滑らかな曲線の上田型を強多重劣調和関数の増大指数の下限で表す。
abstract_source_url: https://arxiv.org/abs/2612.26812
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.26812v1](https://arxiv.org/abs/2612.26812)
- **著者:** Takayuki Koike, Masakazu Takakura
- **初回投稿日:** 2026-12-16
- **最終更新日:** 2026-12-16
- **主分類・副分類:** math.CV（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

コンパクトな因子の近くで、その線束がどこまで平坦になるかを調べる。著者らは局所擬凸な領域が一つあるだけで、交点数が零の場合には領域全体で平坦性が従うと示す。

強擬凹な近傍を考える場合、境界の形だけから因子に向かって発散する多重劣調和関数を得られるとは限らない。著者らは楕円曲線の近傍でこの違いを具体化する。

他方、発散する関数のLevi形式の階数と増大の速さを指定すると、無限小近傍への切断の延長がどこで止まるかを捉えられる。

## 主結果

### 局所擬凸近傍と等号条件（Theorem 1.1）

連結な $n$ 次元Kähler多様体 $(X,\omega)$ 上の非零有効因子 $D$ の被約台 $Y$ はコンパクトかつ連結とする。$Y$ が相対コンパクトな局所擬凸領域 $\Omega\subsetneq X$ に含まれるとき、積分カレント $T\_D$ と $[D]$ 上の滑らかな計量 $h$ に対し

$$
q\_\omega(D)=\int\_X T\_D\wedge\frac{i}{2\pi}\Theta\_h\wedge\frac{\omega^{n-2}}{(n-2)!}\leq0
$$

となる。等号は $[D]|\_\Omega$ がユニタリ平坦であることと同値である。このとき平坦計量を用いれば標準切断 $s\_D$ に対して $dd^c\log|s\_D|\_h^2=T\_D$ となり、$Y$ は滑らかなLevi平坦境界をもつ近傍基をもつ。

### 強擬凹近傍基をもつ楕円曲線（Theorem 1.2）

非コンパクトな連結複素曲面に、法束の次数が零で上田のクラス $(\gamma)$ に属する滑らかな楕円曲線 $C$ が存在し、任意に小さな連結強擬凹境界をもつ近傍を取れる。それでも $C$ に近づくと $+\infty$ に発散する連続多重劣調和関数は穴あき近傍に存在しない。

### 増大指数と上田型（Theorem 1.3）

$[D]|\_Y$ がユニタリ平坦で $Y$ がKähler近傍をもつとする。固定した滑らかな計量で $r\_D=|s\_D|\_{h\_{D,0}}$ とおく。穴あき近傍上の滑らかな多重劣調和関数 $\Phi$ が $Y$ に向かって発散し、$\operatorname{rank}\_{\mathbb C}dd^c\Phi\geq2$ かつ $\Phi\leq Cr\_D^{-b}$ を満たせば、$[D]$ と平坦延長を比較する可逆層は有限型である。

特に $n=2$ で $D=Y$ が滑らかなら、穴あき近傍上の滑らかな関数について

$$
\operatorname{type}(Y,X)=\inf\lbrace b>0\mid \exists\Phi,\ dd^c\Phi>0,\ \Phi\to+\infty,\ \Phi=O(r\_Y^{-b})\rbrace
$$

が成り立つ。有限型のとき、上田の構成が与える増大指数の範囲に逆向きの制約を与える。

## 証明の見取り図

局所擬凸な場合にはDirichlet問題を解いて曲率のトレースを零にし、曲率の二乗の積分を交点数と比較する。有限型の判定では、有限次の自明化から曲率が高次で消える計量を作り、多重劣調和関数に対する積分評価を適用する。

楕円曲線の例では、上田の懸垂構成に用いる一変数正則写像の乗数を動かす。強擬凹近傍の存在が開条件であることと有限型を与えるパラメータの稠密性を組み合わせ、所要の近傍基を得る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.26812)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.26812v1) — §1, pp. 1–6
- **Introduction中で言及された主要結果:** Theorems 1.1–1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.26812v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
