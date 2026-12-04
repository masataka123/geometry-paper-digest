---
layout: paper
title: Invariance of log pluricanonical jump loci in families of compact Kähler manifolds
title_ja: 対数多重標準切断の跳躍集合は族の中でどう動くか
authors: Zhengyu Hu, Kefeng Liu
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $p\colon\mathcal X\to S$ be a smooth proper family of connected compact K\"ahler manifolds $X_t$ over a connected complex manifold. Let $\mathcal B$ be a relative simple normal crossings $\mathbb R$-boundary on $\mathcal X$. For an integer $m\ge1$, let $\mathcal D$ be a line bundle of class $m(K_{\mathcal X/S}+\mathcal B)$ in $\operatorname{Pic}(\mathcal X)\otimes\mathbb R$. For $k\ge1$, let $V_k(t)$ consist of the unitary characters of $X_t$ whose flat line bundles $P$ satisfy $h^0(X_t,\mathcal D_t\otimes P)\ge k$, where $\mathcal D_t=\mathcal D|_{X_t}$. We prove that parallel transport along any path from $s$ to $t$ carries $V_k(s)$ onto $V_k(t)$. Moreover, each $V_k(t)$ is a finite union of translates of complex subtori of $\operatorname{Pic}^0(X_t)$ by torsion characters.
topic: algebraic-geometry
tags:
- hodge-theory
- vector-bundles-sheaves
arxiv_id: 2612.02420v1
arxiv_url: https://arxiv.org/abs/2612.02420
arxiv_submitted: '2026-12-01'
arxiv_updated: '2026-12-01'
summary: コンパクトケーラー多様体の滑らかな族で、対数多重標準切断の次元が一定値以上となる指標を調べる。実係数の相対単純正規交差境界を許しても、その集合全体が平行移動で保存される。
abstract_en: ''
summary_en: A unitary character changes the line bundle whose pluricanonical sections are counted. Hu and Liu identify the full set of characters that give at least a prescribed number of sections on each fibre. These sets are carried to each other by transport in a smooth family, even with real boundary coefficients.
abstract_ja: 切断の個数は平坦直線束によるひねり方に依存する。各ファイバーで所定数の切断が残るひねりを集めると、その集合は有限位数指標で移した複素部分トーラスに分解し、底空間の道に沿って同定される。
abstract_source_url: https://arxiv.org/abs/2612.02420
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.02420v1](https://arxiv.org/abs/2612.02420)
- **著者:** Zhengyu Hu, Kefeng Liu
- **初回投稿日:** 2026-12-01
- **最終更新日:** 2026-12-01
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

多重種数の変形不変性は、自明な指標で切断の個数を比べる。本論文は指標を変数にし、下限を満たすすべての指標を一度に比較する。

境界は実係数をもちうる。そのため対象は境界を形式的にテンソル冪にしたものではなく、指定された実 Picard 類を表す直線束である。

## 背景と問題設定

各ファイバーの一次ホモロジーは局所系をなし、ユニタリ指標群も平坦な族をなす。この構造により、離れたファイバーで「同じひねり」を道に依存する平行移動として定義できる。

## 主結果

### 跳躍集合の構造と平行移動（Theorem 1.1）

連結コンパクトケーラーファイバーをもつ正則固有沈め込みと相対単純正規交差境界 $B=\sum b\_iB\_i$、$0\le b\_i\le1$ を考える。整数 $m\ge1$ に対し $[D]=m[K\_{X/S}]+\sum mb\_i[\mathcal O\_X(B\_i)]$ が $\operatorname{Pic}(X)\otimes\mathbb R$ で成り立つとする。
$$
V^D\_{m,k}(t)=\lbrace \chi\in\operatorname{Hom}(H\_1(X\_t,\mathbb Z),U(1)):\ h^0(X\_t,D\_t\otimes P\_{\chi,t})\ge k\rbrace .
$$
これは $\operatorname{Pic}^0(X\_t)$ の複素部分トーラスの有限位数指標による平行移動の有限和集合である。任意の道に沿う平行移動が始点の集合を終点の集合に写す。各 $k$ について成り立つため、平行な指標で切断次元そのものが一致する。

## 証明の見取り図

ファイバー上の構造には重みスペクトル系列と generic vanishing を用い、高次を次数一に帰着する。ファイバー間の比較では、有限位数のひねりを、ひねりのない順像の指標成分として取り出す。その階数の不変性が有限位数点を比較する鍵となる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.02420)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.02420v1) — 序論、主定理とその証明方針。
- **Introduction中で言及された主要結果:** 跳躍集合の構造と平行移動（Theorem 1.1）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.02420v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
