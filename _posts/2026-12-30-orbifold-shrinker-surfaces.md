---
layout: paper
title: Orbifold Kähler-Ricci Shrinker Surfaces with Isolated Singularities
title_ja: 孤立特異点をもつオービフォールドKähler–Ricci縮小ソリトン曲面
authors: Zhenjian Wang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We prove that the underlying space of every complete K\"ahler-Ricci shrinker surface with a nonempty discrete set of quotient singularities is quasi-projective and simply connected. In the noncompact case a K\"ahler cut adds a single rational curve to give a normal rational projective surface. The boundary curve is nef and semiample. Its self-intersection determines whether the resulting polarized Fano fibration is birational or has general fiber $\mathbb P^1$ over the affine line. The proof uses a count of exceptional circle orbits and requires no upper curvature bound. We classify rank-two shrinkers by their normalized moment polygons. In rank one we compute the soliton speed from intersection numbers and isotropy weights, prove uniqueness up to dilation for a prescribed action, and characterize existence by minimization of a weighted Ding functional. We also construct noncompact examples with no smooth orbifold cover and one singularity of type $A_{m-1}$ or $D_n$ for all
  $m\ge2$ and $n\ge4$, respectively.
topic: differential-geometry
tags:
- kahler-ricci-flow-solitons
- singularities
- noncompact-kahler-geometry
- fundamental-groups
- toric-geometry
arxiv_id: 2612.46363v1
arxiv_url: https://arxiv.org/abs/2612.46363
arxiv_submitted: '2026-12-29'
arxiv_updated: '2026-12-29'
summary: 孤立商特異点をもつ完備な縮小ソリトン曲面を、曲率の上界を課さずに調べる。非コンパクトな場合には有理曲線一本を加えて射影的にコンパクト化でき、その自己交点数がアフィン化の型を決める。
abstract_en: ''
summary_en: Wang uses a circle action to complete a noncompact shrinking surface by one divisor. Its intersection numbers distinguish two possible affine bases. Simple connectedness of the underlying space still allows a nontrivial fundamental group on the regular locus.
abstract_ja: 孤立商特異点が実際に存在する場合、台空間は単連結で準射影的となる。正則等長変換群の階数に応じた分類を与え、滑らかなオービフォールド被覆をもたない二系列も構成する。
abstract_source_url: https://arxiv.org/abs/2612.46363
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.46363v1](https://arxiv.org/abs/2612.46363)
- **著者:** Zhenjian Wang
- **初回投稿日:** 2026-12-29
- **最終更新日:** 2026-12-29
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

完備なKähler–Ricci縮小ソリトンのポテンシャルは正則な等長変換を生む。複素次元二ではその対称性を利用して、無限遠の幾何を曲線の交点数に移すことができる。

Wangは孤立商特異点が少なくとも一つある曲面を扱う。幾何学的極限から生じることも、滑らかなオービフォールド被覆の存在も前提にしない。

台空間は単連結となるが、特異点を除くと基本群が残り得る。この差は後述の $D\_n$ 型の例に現れる。

## 背景と問題設定

連結な正規複素曲面 $X$ の局所一意化座標上で、完備計量 $g$ と実関数 $f$ に
$$
\operatorname{Ric}\_g+\nabla\_g^2 f=g,\qquad R+|\nabla f|^2=2f
$$
を課す。後式はポテンシャルの加法定数を定める。$J\nabla f$ は正則Killing場である。

## 主結果

### 曲面と境界（Theorem 1.1）

$X$ は $-K\_X$ が $\mathbb Q$ 豊富な正規準射影曲面で、台空間の基本群は自明である。コンパクトならklt del Pezzo曲面となる。非コンパクトなら商特異点をもつ正規有理射影曲面 $Z$ と滑らかな既約有理曲線 $D$ があり、
$$
X\simeq Z\setminus D,\qquad D\text{ nef, semiample},\qquad -K\_Z+nD\text{ ample}\quad(n\gg1).
$$
アフィン化は偏極Fanoファイブレーションとなる。$D^2>0$ ならアフィン曲面への双有理射で、$D^2=0$ なら底は $\mathbb A^1$、一般ファイバーは $\mathbb P^1$ である。

### パラメータ（Theorem 1.2）

コンパクトな場合は適当なトーラスと実余指標についてK多重安定な特異klt del Pezzo曲面で分類する。非コンパクトで正則等長変換群の単位成分の階数が二なら、分類データは
$$
P=\bigcap\_{j=1}^d\lbrace y\in\mathbb R^2:\langle\nu\_j,y\rangle\ge-1\rbrace
$$
という二次元非有界多角形の $\mathrm{GL}(2,\mathbb Z)$ 同値類である。表示は冗長性がなく、内向き法線は原始整ベクトルで、ある頂点で隣接法線の行列式の絶対値が $1$ を超える。

階数一ではDefinition 6.2の候補 $(Z,D,a)$ のうち重み付きDing汎関数が指定された関数族上で最小値をとるものに限る。作用を固定すると速度は一意で、正規化解の違いは実正数による拡大縮小に限られる。すべての候補の存在判定までは主張しない。

### 滑らかな被覆のない例（Theorem 1.3）

特異点がただ一つの非コンパクトな例がある。$A\_{m-1}$ 型（$m\ge2$）では階数二で正則部分は単連結、$D\_n$ 型（$n\ge4$）では階数一で $\pi\_1(X\_{\rm reg})\simeq\mathbb Z/2\mathbb Z$ となる。

## 証明の見取り図

円作用の正則レベルで例外軌道の安定化群の位数から余分な分を数える。正の臨界値の鞍点を通るたびにこの非負整数が減るため、高いレベルでKählerカットができる。還元面積の定数項の正値性が境界の有理性を与える。階数二ではモーメント測度、階数一では還元曲線上のエネルギーの変分が一意性に関わる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.46363)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.46363v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.1–1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.46363v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
