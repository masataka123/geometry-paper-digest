---
layout: paper
title: Compact Kähler Manifolds with Semi-negative Holomorphic Sectional Curvature
title_ja: 正則断面曲率が半負のコンパクトKähler多様体とトーラス束
authors: Chenghao Qing, Wenxuan Wang, Xuande Wang, Xiangyu Zhou
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.CV
arxiv_abstract: In this paper, we establish a structure theorem for a connected compact K\"ahler manifold $X$ with semi-negative holomorphic sectional curvature, which asserts that there exists a finite unramified cover admitting a holomorphic and metric torus bundle over a projective manifold with ample canonical bundle. Moreover, we prove that its canonical bundle $K_X$ is semi-ample. This result partially solves the Abundance Conjecture with a curvature condition.
topic: differential-geometry
tags:
- curvature
- positivity
- foliations
arxiv_id: 2612.42717v1
arxiv_url: https://arxiv.org/abs/2612.42717
arxiv_submitted: '2026-12-26'
arxiv_updated: '2026-12-26'
summary: 正則断面曲率が半負のコンパクトKähler多様体では、平坦な方向がどれだけあるかを標準束の数値次元から読み取れる。有限不分岐被覆上で平坦なトーラスをファイバーとする束が得られ、標準束は半豊富となる。
abstract_en: ''
summary_en: The authors isolate a flat subbundle by taking a limit of endomorphisms. Compact leaves then give a torus fibration on a finite cover. The base accounts for the full numerical dimension of the canonical bundle.
abstract_ja: 接束の平坦部分から生じる葉層を用いて、射影的な底の上の正則かつ計量的な局所自明化を得る。底の次元は小平次元にも、曲率テンソルから定める不変量にも等しい。
abstract_source_url: https://arxiv.org/abs/2612.42717
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.42717v1](https://arxiv.org/abs/2612.42717)
- **著者:** Chenghao Qing, Wenxuan Wang, Xuande Wang, Xiangyu Zhou
- **初回投稿日:** 2026-12-26
- **最終更新日:** 2026-12-26
- **主分類・副分類:** math.DG（主分類）、math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

正則断面曲率が負ならば標準束は豊富となる。零になる方向を許したとき、標準束の正値性がどの方向に残るかが問題になる。

著者らは平坦な方向をトーラスにまとめる。有限不分岐被覆に移ると、底は射影的になり、局所自明化を正則かつ等長に選べる。

この構造から標準束の半豊富性が従う。さらに曲率テンソルがすべての相手に対して消える方向を数えると、小平次元を復元できる。

## 背景と問題設定

射影的な場合にはHeier–Lu–Wong–Zhengの積分解が知られていた。ここでは連結コンパクトKähler多様体 $(X,h)$ に $H\_h\le0$ を仮定する。ネフな $K\_X$ に対し $\nu=\max\lbrace k:c\_1(K\_X)^k\ne0\rbrace $ とする。

## 主結果

### 正則かつ計量的な束（Theorem 1.2）

$n=\dim X$ とする。有限不分岐被覆 $X'\to X$ 上に平坦な複素トーラスをファイバーとする束 $f\colon X'\to B$ が存在し、
$$
\dim B=\nu,\qquad \dim f^{-1}(b)=n-\nu,\qquad K\_{X'}\simeq f^\ast K\_B
$$
となる。底は正則断面曲率が半負の連結射影多様体で、$\nu>0$ なら $K\_B$ は豊富である。$\nu=0$ なら底、$\nu=n$ ならファイバーを一点とする。

### 半豊富性と次元（Theorem 1.4）

$K\_X$ は半豊富である。$V\_x$ を $R\_h(u,\bar v,w,\bar z)=0$ がすべての $v,w,z\in T\_xX$ に対して成り立つ $u\in T\_xX$ の空間とすると
$$
\kappa(K\_X)=\nu(K\_X)=r\_{\rm tf}^-(X)=n-\min\_{x\in X}\dim V\_x.
$$
射影的ならネフ次元にも等しい。さらにRicci曲率が半負のKähler計量が存在する（Corollaries 1.5, 1.6）。

## 証明の見取り図

補助計量から作る自己準同型を重み付き体積形式に関して調べ、極限の像として接束の平坦部分を得る。その葉層に十分多くのコンパクトな葉があることを使い、特別な葉を選んで有限被覆上の束を構成する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.42717)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.42717v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.2, 1.4, Corollaries 1.5, 1.6
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.42717v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
