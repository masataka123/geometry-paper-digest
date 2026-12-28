---
layout: paper
title: Orbifold degenerations of del Pezzo surfaces
title_ja: del Pezzo 曲面のオービフォールド退化
authors: Joaquín Moraga, Juan Pablo Zúñiga
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: In this paper, we study orbifold degenerations of smooth del Pezzo surfaces. We study them from the perspective of cluster type surfaces. Cluster type surfaces are special compactifications of $\mathbb{G}_m^2$ on which the volume form has no zeros. We prove that Fano orbifold degenerations of smooth del Pezzo surfaces are of cluster type except for an explicit bounded family. Furthermore, we show that except for an explicit bounded family, Fano orbifold degenerations of del Pezzo surfaces admit a toric degeneration. From the perspective of klt surfaces, we give a characterization of cluster type pairs in terms of the singularities of the linear system $|-K_X|$ and the fundamental group of $X$ minus some of its singular points. Finally, we give a complete characterization of slc degenerations of the complex projective plane and some partial results on the slc degenerations of smooth del Pezzo surfaces depending on the coregularity.
topic: algebraic-geometry
tags:
- fano-varieties
- singularities
- birational-geometry
- toric-geometry
arxiv_id: 2612.40795v1
arxiv_url: https://arxiv.org/abs/2612.40795
arxiv_submitted: '2026-12-24'
arxiv_updated: '2026-12-24'
summary: 滑らかな del Pezzo 曲面の退化に、トーラスの体積形式から得られる境界が存在するかを調べる。klt Fano 退化について、この境界の存在とトーリック退化の可能性を区別し、例外を有界な族に絞る。
abstract_en: ''
summary_en: A del Pezzo surface can acquire singularities in a family and still admit a further degeneration to a toric surface. The authors study when the intermediate surface itself admits a torus chart compatible with a volume form. They separate the two properties for klt limits and give a test on the fan for smoothing a toric surface.
abstract_ja: 著者らは境界の外に残る特異点と、それらを除いた空間の基本群を用いて、曲面対がクラスター型となる条件を与える。トーリック曲面については扇から平滑化の可否を読み取る。半対数的標準な退化についても正規化の各成分を調べる。
abstract_source_url: https://arxiv.org/abs/2612.40795
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.40795v1](https://arxiv.org/abs/2612.40795)
- **著者:** Joaquín Moraga, Juan Pablo Zúñiga
- **初回投稿日:** 2026-12-24
- **最終更新日:** 2026-12-24
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

二次元トーラス $\mathbb G\_m^2$ の体積形式をコンパクト化に延ばすとき、極は許すが零点は許さない。このような表示をもつ曲面がクラスター型である。

著者らは、境界を固定したとき、この表示の存在を対数標準因子、coregularity、境界外の特異点と基本群で判定する。境界の外に特異点が残る場合に、局所的な型と大域的な条件の両方が現れる。

滑らかな del Pezzo 曲面の klt Fano 退化では、クラスター型でなくてもさらにトーリック曲面に退化できる場合がある。論文はこれらの性質を区別し、非正規な極限にも考察を広げる。

## 背景と問題設定

射影平面の退化に関する Manetti や Hacking–Prokhorov の研究では、Markov 方程式に由来する重み付き射影平面とその部分平滑化が現れる。一般の del Pezzo 曲面では、例えば $4A\_2$ 型の特異点をもつ Gorenstein の例でトーリック退化自体が存在しない。

## 主結果

### 境界を固定した判定（Theorem 1.1）

射影的 klt 曲面 $X$ と境界 $B$ の対がクラスター型であるための必要十分条件は、$K\_X+B\sim 0$、$\operatorname{coreg}(X,B)=0$ が成り立ち、$X\setminus B$ の特異点 $p\_1,\ldots,p\_k$ がすべて $A\_n$ 型で、さらに

$$
\pi\_1(X\setminus\lbrace p\_1,\ldots,p\_k\rbrace )=\lbrace 1\rbrace
$$

となることである。基本群を取る際に除くのは境界外の特異点だけである。

### 反標準曲線による判定（Theorem 1.2）

射影的 klt 曲面の反標準系に特異な節点曲線がある場合、$\operatorname{vol}(X)>4$、または非 Gorenstein で $\operatorname{vol}(X)>4/3$ という範囲でクラスター型が得られる。著者らはこの体積の境界が鋭いと述べる。

### 退化の三つの場合（Theorem 1.3）

滑らかな del Pezzo 曲面の klt Fano 退化は、クラスター型でトーリック退化をもつもの、トーリック退化だけをもつもの、どちらももたないものに分かれる。後二者はそれぞれ有界な族 $\mathcal G\setminus\mathcal F$ と $\mathcal F$ に属する。

### 扇による平滑化判定（Theorem 1.4）

完備トーリック曲面の扇の原始生成元を巡回順に $v\_i$ と書き、隣接点を結ぶ線分の格子長を $\ell\_i$ とする。滑らかな del Pezzo 曲面への $\mathbb Q$-Gorenstein 平滑化が存在する条件は

$$
m\_i=\frac{\ell\_i^2}{\det(v\_i,v\_{i+1})}\in\mathbb Z\_{>0},\qquad \sum\_i m\_i\le 11
$$

である。

### 正規化の成分（Theorem 1.5）

半対数的標準な Fano 退化で、正規または $\operatorname{coreg}(X)=1$ の場合、正規化の各成分はクラスター型であるか、有界な対数的標準曲面の族に属する。

### 射影平面の退化（Theorem 1.6）

射影平面の半対数的標準な Fano 退化で $\operatorname{coreg}(X)=0$ ならば、正規化の全成分がクラスター型で、非トーリックな成分は高々三つである。

## 証明の見取り図

補因子の理論と双有理変換を用いて、体積形式の極を担う境界を調べる。射影平面の退化では、導手に沿った特定の特異点があれば平滑化により射影平面内に Lagrange 的 Klein の壺が生じることから、その場合を排除する。さらに Milnor ファイバーの情報を用いて Picard 数を制御する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.40795)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.40795v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.1–1.6
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.40795v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
