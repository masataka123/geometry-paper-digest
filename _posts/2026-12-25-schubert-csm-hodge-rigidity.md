---
layout: paper
title: Hodge rigidity of Chern classes
title_ja: Chern 類の Hodge 剛性
authors: Yuxiang Liu, Artan Sheshmani, Shing-Tung Yau
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: For any Schubert variety $X$ in a rational homogeneous space $G/P$, we prove that each homogeneous component of the Chern--Schwartz--MacPherson class of the corresponding Schubert cell is represented by a reduced irreducible subvariety of $X$. This extends Huh's result for Grassmannians to arbitrary $G/P$. Moreover, the representatives we construct are rational.
topic: algebraic-geometry
tags:
- chern-classes
- algebraic-cycles-enumerative
arxiv_id: 2603.25456v2
arxiv_url: https://arxiv.org/abs/2603.25456
arxiv_submitted: '2026-03-26'
arxiv_updated: '2026-12-24'
summary: Schubert 胞体の Chern–Schwartz–MacPherson 類の各次元成分を、一つの既約部分多様体で表せるか。Grassmann 多様体で知られていた結論を任意の有理等質空間に拡張し、代表を有理に選ぶ。
abstract_en: ''
summary_en: Nonnegative Schubert coefficients give an effective cycle, possibly with many components. The authors find a single rational representative in every dimension by imposing a stabilizer condition on the open cell. A dimension estimate after projection lets the argument work even when a resolution has infinitely many Borel orbits.
abstract_ja: 複素半単純群の放物型部分群による商で、Schubert 胞体に付随する各次元の CSM 類は、胞体の閉包内の被約既約な有理部分多様体の基本類となる。一般の Lie 代数の線形部分空間と各点の固定化部分代数との交わりから代表を構成する。
abstract_source_url: https://arxiv.org/abs/2603.25456
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2603.25456v2](https://arxiv.org/abs/2603.25456)
- **著者:** Yuxiang Liu, Artan Sheshmani, Shing-Tung Yau
- **初回投稿日:** 2026-03-26
- **最終更新日:** 2026-12-24
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

一つの Chow 類を有効サイクルで表せても、複数の成分や重複度が必要になることがある。本論文は Schubert 胞体の Chern–Schwartz–MacPherson 類について、一つの被約既約部分多様体で十分であることを示す。

Huh は Grassmann 多様体でこの性質を証明した。著者らは任意の $G/P$ で各次元成分に同じ結論を得る。

しかも、構成される $k$ 次元の代表は $\mathbb P^k$ と双有理である。単に既約な代表の存在を得るよりも、その双有理型まで特定できる。

## 背景と問題設定

複素数体上の連結半単純代数群 $G$、Borel 部分群 $B$、これを含む放物型部分群 $P$ をとる。$X=X\_P(w)\subset G/P$ の開 Schubert 胞体を $X^\circ$ とする。既知の非負性から

$$
c\_{\mathrm{SM}}(X^\circ)\_k
=\sum\_{v\le w,\thinspace\dim X\_P(v)=k}\gamma\_{w,v}\sigma\_v,\qquad \gamma\_{w,v}\ge0
$$

を得る。ここで $\sigma\_v$ は Schubert 類である。著者らは $A\_k(X)$ の元が被約既約な $k$ 次元部分多様体の基本類に等しいとき Hodge rigid と呼ぶ。

## 主結果

### 有理部分多様体による表示（Theorem 1.2）

すべての $0\le k\le\dim X$ で $c\_{\mathrm{SM}}(X^\circ)\_k$ は Hodge rigid であり、代表を有理に選べる。$\dim X>0$ のとき、$\mathfrak b=\operatorname{Lie}(B)$ の一般の $(k+1)$ 次元部分空間 $\Lambda$ をとる。点 $x$ の固定化部分群の Lie 代数を $\mathfrak b\_x$ と書くと、

$$
V\_k=\overline{\lbrace x\in X^\circ\mid\Lambda\cap\mathfrak b\_x\ne0\rbrace },\qquad
[V\_k]=c\_{\mathrm{SM}}(X^\circ)\_k
$$

となる。閉包は $X$ の中でとる。

## 証明の見取り図

Bott–Samelson 解消 $\pi\colon Y\to X$ 上で、$\xi\in\mathfrak b$ が誘導する対数ベクトル場の零点 $y$ と直線 $[\xi]$ の組を考える。開胞体上の入射多様体の次元は $\dim\mathfrak b-1$ である。

解消上には $B$ 軌道が無限個あり得る。そこで境界上の組を $(\pi(y),[\xi])$ に写し、その像の次元を $\dim\mathfrak b-2$ 以下に抑える。像の評価には $X$ 上の有限個の Bruhat 軌道で足りる。§3 で開胞体上の組の閉包の類を計算する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2603.25456)
- **Introduction:** [PDF](https://arxiv.org/pdf/2603.25456v2) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Definition 1.1、Theorem 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2603.25456v2
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
