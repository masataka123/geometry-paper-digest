---
layout: paper
title: An improved Bochner Technique for Kähler manifolds
title_ja: ケーラー多様体におけるボホナー法の改良
authors: Xiaolong Li, Fabio Ricci, Matthias Wink
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.CV
arxiv_abstract: We prove vanishing and rigidity results for holomorphic forms and harmonic $(n-1,1)$-forms on closed K\"ahler manifolds. For example, for $n \geq 3$ we show that every harmonic $(n-1,1)$-form on a closed K\"ahler manifold with $(n-1)^2$-nonnegative K\"ahler curvature operator is parallel. The main new tools are improved Bochner formulas.
topic: differential-geometry
tags:
- curvature
- hodge-theory
arxiv_id: 2612.36007v1
arxiv_url: https://arxiv.org/abs/2612.36007
arxiv_submitted: '2026-12-21'
arxiv_updated: '2026-12-21'
summary: ケーラー曲率作用素の小さい方の固有値の和から、調和形式と正則形式の平行性を導く。特定のホッジ数が消えずに残る場合に曲率作用素の核がどれほど大きくなるかも示す。
abstract_en: ''
summary_en: The two components of the Lefschetz decomposition require different curvature estimates. A family of integrated identities controls the primitive component, while a weighted maximum principle treats holomorphic forms. Together they force parallelism and constrain the curvature operator whenever the relevant cohomology survives.
abstract_ja: 積分型ボホナー公式にパラメータを導入し、原始調和形式への曲率の作用を評価する。正則形式については重み付きの微分作用素を構成し、曲率条件と形式の次数を明示的に結び付ける。
abstract_source_url: https://arxiv.org/abs/2612.36007
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.36007v1](https://arxiv.org/abs/2612.36007)
- **著者:** Xiaolong Li, Fabio Ricci, Matthias Wink
- **初回投稿日:** 2026-12-21
- **最終更新日:** 2026-12-21
- **主分類・副分類:** math.DG（主分類）、math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

曲率作用素の全ての固有値に非負性を課さずとも、下位の固有値の和が非負なら、特定の型の調和形式は平行になる。著者らはどこまで多くの固有値を足してよいかを調べる。

対象の一つは複素次元 $n$ の多様体上の $(n-1,1)$ 形式である。平行性に加えて、この型のコホモロジーが非零なら曲率作用素そのものに強い制約が生じる。

もう一つは正則 $p$ 形式である。こちらの評価では複素トーラスと射影空間の積が、消滅を保証する条件の鋭さを示す。

## 背景と問題設定

閉連結ケーラー多様体 $M$ の実 $(1,1)$ 形式上の曲率作用素 $R$ の固有値を $\lambda\_1\le\cdots\le\lambda\_{n^2}$ とする。$s\_k$ は下から $k$ 個の和を整数の間で線形補間した量であり、$j=\lfloor k\rfloor$、$k<n^2$ のとき $s\_k=\sum\_{a=1}^j\lambda\_a+(k-j)\lambda\_{j+1}$ である。

## 主結果

### 調和形式の剛性（Theorem A）

$n\ge3$ とし、

$$
k=(n-1)^2+\frac{1}{(n-1)^2}
$$

とおく。全点で $s\_k(R)\ge0$ なら調和 $(n-1,1)$ 形式は平行で $h^{n-1,1}(M)\le n^2$ となる。一点で狭義ならこのホッジ数は0である。逆に非零なら $R\ge0$ かつ $s\_{(n-1)^2+1}(R)\equiv0$ となる。

### 正則形式の剛性（Theorem B）

$1\le p\le n$ について $s\_{p(2n-p)}(R)\ge0$ なら全ての正則 $p$ 形式は平行で、$h^{p,0}(M)\le\binom np$ である。一点で狭義なら $h^{p,0}=0$ となる。積 $T^p\times\mathbb{CP}^{n-p}$ では核の次元が $p(2n-p)$ で $h^{p,0}=1$ となる。

## 証明の見取り図

レフシェッツ分解により原始 $(n-1,1)$ 形式と正則 $(n-2)$ 形式に分ける。原始部分では積分公式の曲率項を作用素の積のトレースに直し、実 $(2,2)$ 形式による補正でトレースを変えずに符号を調べる。正則形式にはその形式から作る重みを用いて強最大値原理を適用する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.36007)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.36007v1) — §1, pp. 1–5
- **Introduction中で言及された主要結果:** Theorems A, B
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.36007v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
