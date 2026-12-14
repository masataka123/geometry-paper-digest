---
layout: paper
title: Local Fundamental Group Schemes Of Frobenius-Split Varieties
title_ja: Frobenius分裂多様体の局所基本群スキーム
authors: Lingguang Li, Guangan Liu
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.NT
arxiv_abstract: Let $X$ be a normal projective Frobenius-split variety over an algebraically closed field of characteristic \(p>0\). We prove that $\pi^{\mathrm{loc}}(X,x)\simeq D_k\bigl(\operatorname{Pic}(X)[p^\infty]\bigr)\simeq\left(\varprojlim_{e,[p]}\mu_{p^e}\right)^{g_X} \times (\times_{j=1}^{r} \mu_{p^{b_j}}),$ where $g_X = \operatorname{dim}\operatorname{Alb}(X)$ and $\operatorname{NS}(X)[p^\infty]\simeq\bigoplus_{j=1}^{r}\mathbb Z/p^{b_j}\mathbb Z$ with $b_j\ge 1$. We realize every group scheme in this classification on a smooth projective Frobenius-split variety with trivial canonical bundle. We also show that either a connected projective globally F-regular scheme, or a smooth projective Frobenius-split rationally chain connected variety has trivial \'etale fundamental group and trivial local, Nori, and \(S\)-fundamental group schemes. Finally, we prove that a normal projective $\mathbb{Q}$-Gorenstein splinter with semiample anticanonical divisor is globally $F$-regular and RCC.
topic: algebraic-geometry
tags:
- positive-characteristic
- fundamental-groups
- vector-bundles-sheaves
arxiv_id: 2612.16072v1
arxiv_url: https://arxiv.org/abs/2612.16072
arxiv_submitted: '2026-12-10'
arxiv_updated: '2026-12-10'
summary: 正標数の正規連結射影多様体でFrobenius分裂を仮定すると、局所基本群スキームはPicard群のp一次捩れ部分から復元できる。さらに滑らかで有理鎖連結ならば、局所基本群スキームに加えてNori基本群スキームも自明となる。
abstract_en: ''
summary_en: For a normal connected projective variety in positive characteristic, the authors ask when line bundles detect the entire local fundamental group scheme. Frobenius splitting makes this possible and yields a finiteness test in terms of the Albanese dimension. The authors construct smooth examples for every group on their list. They also study how rational chain connectedness affects several fundamental group schemes.
abstract_ja: Frobeniusの反復による引き戻しで自明になるベクトル束を調べ、局所基本群スキームの無限部分と有限部分をそれぞれAlbanese多様体とNéron–Severi群で記述する。分類に現れる群スキームは、標準束が自明な滑らかな射影多様体上ですべて実現できる。
abstract_source_url: https://arxiv.org/abs/2612.16072
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.16072v1](https://arxiv.org/abs/2612.16072)
- **著者:** Lingguang Li, Guangan Liu
- **初回投稿日:** 2026-12-10
- **最終更新日:** 2026-12-10
- **主分類・副分類:** math.AG（主分類）; math.NT
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

標数 $p>0$ の代数閉体 $k$ 上で、局所基本群スキームの指標は $p$ の冪を位数にもつ直線束に対応する。問題は、指標を知るだけで群スキーム全体を決められるかどうかである。

絶対Frobenius射を $F\_X$ と書く。自然な写像 $\mathcal O\_X\to F\_{X\ast }\mathcal O\_X$ が $\mathcal O\_X$ 加群として分裂する場合、正規連結射影多様体の局所基本群スキームは対角化可能となる。

また、固有正規な有理鎖連結多様体についてはNori基本群スキームの有限性が知られていた。滑らかさとFrobenius分裂を加えた射影的な場合には自明性まで従う。

## 主結果

### 指標群による記述（Theorem 1.1）

$X$ を正規連結射影Frobenius分裂多様体、$x\in X(k)$ とする。$g\_X=\dim\operatorname{Alb}(X)$ とし、$\operatorname{NS}(X)[p^\infty]\simeq\bigoplus\_{j=1}^r\mathbb Z/p^{b\_j}\mathbb Z$、$b\_j\ge1$ と書く。指標群が $M$ である対角化可能群スキームを $D\_k(M)$ とすると、

$$
\pi^{\mathrm{loc}}(X,x)\simeq D\_k(\operatorname{Pic}(X)[p^\infty])
\simeq\left(\varprojlim\_{e,[p]}\mu\_{p^e}\right)^{g\_X}
\times\prod\_{j=1}^r\mu\_{p^{b\_j}}.
$$

従って有限性は $g\_X=0$ と同値である。逆極限の遷移写像は $p$ 乗写像である。

### 全型の実現（Theorem 1.2）

非負整数 $g\_X,r$ と正整数の列 $b\_1,\ldots,b\_r$ を任意に指定してよい。次元を固定しなければ、$\omega\_X\simeq\mathcal O\_X$ を満たす滑らかな射影Frobenius分裂多様体で上の群スキームを実現できる。

### 基本群の自明性（Theorem 1.3）

連結被約射影スキーム $X$ について、ある有効豊富Cartier因子 $D$ と $e\ge1$ に対し $\mathcal O\_X\to F^e\_{X\ast }\mathcal O\_X(D)$ が分裂する場合、または $X$ が滑らかでFrobenius分裂かつ有理鎖連結な場合に、

$$
\chi(X,\mathcal O\_X)=1,\qquad
\pi\_1^{\mathrm{ét}}(X,x)=1,\qquad
\pi^S(X,x)\simeq\pi^N(X,x)\simeq\pi^{\mathrm{loc}}(X,x)=1
$$

が成り立つ。標数 $p>11$ の滑らかなFano三次元多様体にも適用される（Corollary 5.5）。

### Splinterの幾何（Theorem 1.4）

すべての有限全射 $f:Y\to X$ について $\mathcal O\_X\to f\_\ast \mathcal O\_Y$ が分裂するとき、$X$ をsplinterという。正規射影 $\mathbb Q$-Gorenstein splinterで $-K\_X$ が半豊富ならば、$X$ は大域的にF正則で有理鎖連結となる。

## 証明の見取り図

Frobeniusの反復で自明になるベクトル束と直線束の関係を調べ、局所基本群スキームの記述をPicard群の計算に帰着する。Albanese多様体が通常型であることが、指標群の可除部分 $(\mathbb Q\_p/\mathbb Z\_p)^{g\_X}$ に反映される。残る有限部分はNéron–Severi群の捩れから生じる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.16072)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.16072v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.1–1.4, Corollary 5.5
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.16072v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
