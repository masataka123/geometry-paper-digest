---
layout: paper
title: Fano manifolds with Frobenius semipositive tangent bundles
title_ja: 接束がFrobenius半正値なFano多様体
authors: Xinyi Fang, Hao Max Sun
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $X$ be a complex Fano manifold and $t$ a positive integer. We show that $T_X$ is $F^t$-semipositive if and only if $X$ is a product of projective spaces. We also show that $T_X$ is $F^tGG$-semipositive if and only if $X$ is a rational homogeneous space.
topic: algebraic-geometry
tags:
- fano-varieties
- positivity
- positive-characteristic
- vector-bundles-sheaves
arxiv_id: 2612.43179v1
arxiv_url: https://arxiv.org/abs/2612.43179
arxiv_submitted: '2026-12-27'
arxiv_updated: '2026-12-27'
summary: 複素Fano多様体の接束を正標数に還元し、Frobenius引き戻しの正値性を調べる。一様な高次コホモロジー消滅は射影空間の積を、大域生成性は有理等質空間を特徴づける。
abstract_en: ''
summary_en: Fang and Sun compare two uniformity conditions after reduction of the tangent bundle modulo primes. Their distinction is already visible on the three-dimensional incidence flag variety. Minimal rational curves relate these conditions to product decompositions and to vector fields on the original Fano manifold.
abstract_ja: 一般の還元で接束をFrobeniusにより引き戻し、標数に依存しない捻りを施す。二種類の半正値性が与える分類は、いずれもFrobeniusの反復回数によらない。
abstract_source_url: https://arxiv.org/abs/2612.43179
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.43179v1](https://arxiv.org/abs/2612.43179)
- **著者:** Xinyi Fang, Hao Max Sun
- **初回投稿日:** 2026-12-27
- **最終更新日:** 2026-12-27
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

有理等質空間の接束は大域生成される。一方、平面の点と直線の旗多様体では、Frobenius引き戻しに対する強い方の半正値性は成立しない。

この差を測るのは、引き戻した束を一様に捻って大域生成にできるか、さらに高次コホモロジーを消せるかである。後者は有理等質空間の中で射影空間の積だけを選び出す。

複素Fano多様体についての結論を得るために正標数の手法を使う。Frobeniusの持ち上げの存在は仮定しない。

## 背景と問題設定

接束のネフ性と等質性の関係がCampana–Peternell予想の背景にある。ここで扱う二条件はいずれもネフ性を導く。Introductionでは概略として次のように述べられている。非常に豊富な束を固定し、一般の還元 $X\_p$ 上で $E\_p$ を考える。ある固定した整数 $m$ に対して
$$
H^i(X\_p,((F\_{X\_p}^t)^\ast E\_p)(m-i))=0\quad(i>0)
$$
を求めるのが $F^t$ 半正値性である。$F^tGG$ 半正値性では $((F\_{X\_p}^t)^\ast E\_p)(m)$ の大域生成を求める。捻るのは引き戻しの後である。

## 主結果

### 射影空間の積（Theorem 1.1）

複素Fano多様体 $X$ で、ある正整数 $t$ に対し $T\_X$ が $F^t$ 半正値であることは
$$
X\simeq\mathbb P^{n\_1}\times\cdots\times\mathbb P^{n\_{\rho(X)}}\quad(n\_i>0)
$$
と同値である。このときすべての正整数 $t$ で成立する。

### 有理等質性（Theorem 1.2, Corollary 1.3）

$T\_X$ の $F^1GG$ 半正値性は $T\_X$ の大域生成性および $X$ の有理等質性と同値である。Cartier作用素による反復回数の引き下げから、任意の $t\ge1$ でも同じ特徴づけが成り立つ。

### 曲面上の部分束（Theorem 1.4）

滑らかな複素射影曲線上の $\mathbb P^1$ 束 $\pi\colon S\to B$ で、完全列 $0\to K\to E\to\pi^\ast Q\to0$ を考える。各項は局所自由とする。$E$ が $F^t$ 半正値で $K$ が一般ファイバー上で豊富ならば $K$ はネフとなる。

### 切断の記述（Theorem 1.5）

$T\_X$ がネフで $X$ に正次元の射影空間の直積因子がないとする。非常に豊富な $A$ と一般の還元について自然写像
$$
H^0(X\_s,T\_{X\_s})^{(p)}\otimes H^0(X\_s,A\_s)
\longrightarrow H^0(X\_s,F\_s^\ast T\_{X\_s}\otimes A\_s)
$$
は同型である。左辺の $(p)$ は基礎体のFrobeniusによるスカラー拡大を表す。

## 証明の見取り図

一般点を通る極小有理曲線上で接束の正次数部分が定める部分空間を追う。強い条件では曲面上の定理を使い、曲線によらないことを示す。大域生成を仮定する場合には、部分空間の変動が切断に課す微分方程式を調べ、Gabberの対合性定理と有理曲線の鎖を使って解を決定する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.43179)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.43179v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2, 1.4, 1.5, Corollary 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.43179v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
