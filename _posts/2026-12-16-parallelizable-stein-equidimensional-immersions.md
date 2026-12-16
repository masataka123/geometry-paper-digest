---
layout: paper
title: Equidimensional holomorphic immersions of parallelizable Stein manifolds
title_ja: 平行化可能なStein多様体の同次元正則はめ込み
authors: Yun-Heng Du, Franc Forstneric, Song-Yan Xie
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: We prove that every Stein manifold of complex dimension \(n\geq 1\) with trivial holomorphic tangent bundle admits a local biholomorphism to \(\mathbb C^n\), which can be chosen to be surjective with every fibre infinite. For \(n>1\), this resolves the long-standing equidimensional existence problem in the homotopy principle for holomorphic immersions and submersions of Stein manifolds to complex Euclidean spaces. Applications concern the existence of closed holomorphic coframes with prescribed integral cohomology classes and of holomorphic symplectic and contact forms on Stein manifolds.
topic: several-complex-variables
tags:
- stein-geometry
- oka-theory
- vector-bundles-sheaves
arxiv_id: 2612.21676v1
arxiv_url: https://arxiv.org/abs/2612.21676
arxiv_submitted: '2026-12-14'
arxiv_updated: '2026-12-14'
summary: Stein多様体が同次元の複素Euclid空間への局所双正則写像をもつ条件は、接束の自明性である。与えられた自明化のホモトピー類を保って写像を構成でき、全射で全ファイバーが無限となるものも得られる。
abstract_en: We prove that every Stein manifold of complex dimension \(n\geq 1\) with trivial holomorphic tangent bundle admits a local biholomorphism to \(\mathbb C^n\), which can be chosen to be surjective with every fibre infinite. For \(n>1\), this resolves the long-standing equidimensional existence problem in the homotopy principle for holomorphic immersions and submersions of Stein manifolds to complex Euclidean spaces. Applications concern the existence of closed holomorphic coframes with prescribed integral cohomology classes and of holomorphic symplectic and contact forms on Stein manifolds.
summary_en: ''
abstract_ja: 凸コンパクト集合の近傍で定義された同次元の正則はめ込みを、大域的な正則はめ込みで任意の有限階まで近似する。これを用いて、Stein多様体上の形式的な微分のデータを、所定の集合で近似を保ちながら実際の微分に変形する。
abstract_source_url: https://arxiv.org/abs/2612.21676
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.21676v1](https://arxiv.org/abs/2612.21676)
- **著者:** Yun-Heng Du, Franc Forstneric, Song-Yan Xie
- **初回投稿日:** 2026-12-14
- **最終更新日:** 2026-12-14
- **主分類・副分類:** math.CV（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

$n$ 次元Stein多様体 $X$ から $\mathbb C^n$ への正則はめ込み $f$ があれば、$df$ は接束の自明化を与える。逆に自明化を与えたとき、それを正則写像の微分まで変形できるかが問題である。

同次元では微分の階数が一つでも落ちれば局所双正則性を失う。著者らは、凸集合上の近似で微分の可逆性を全空間にわたって保つ方法を与える。

この結果から、正則はめ込みと沈め込みが同じ条件になる場合の存在問題が解ける。得られる写像には単射性を要求しない。

## 主結果

### 自明化の実現（Theorem 1.1）

$n\geq1$ とする。任意の複素ベクトル束同型 $\Theta:TX\to X\times\mathbb C^n$ は、同型を通じて正則はめ込み $f:X\to\mathbb C^n$ の微分に変形できる。全射で各ファイバーが無限となるようにも選べる。Oka–Grauert原理により接束の位相的自明性で十分である。特に $\mathbb C^{n+1}$ の閉じた滑らかな複素超曲面にも適用できる（Corollary 1.2）。

### 近似を伴う変形（Theorem 1.3）

$\mathcal O(X)$ 凸なコンパクト集合 $K\subset X$ の近傍 $U$ で、連続写像 $f\_0:X\to\mathbb C^n$ が正則はめ込みであり、連続な自明化 $\Theta\_0$ が $U$ 上で $df\_0$ に一致するとする。任意の $\varepsilon>0$ に対して、対 $(f\_t,\Theta\_t)$ を

$$
\sup\_{x\in K}|f\_t(x)-f\_0(x)|<\varepsilon,\qquad
\Theta\_1=df\_1\quad\text{on }X
$$

となるように選べる。途中でも共通の小さい近傍で $f\_t$ は正則はめ込みであり $\Theta\_t=df\_t$ となる。終点の $f\_1$ は全域で正則はめ込みとなる。一般のパラメータ族についての主張は含まない。

### 凸集合上の近似（Theorem 1.4）

凸コンパクト集合 $K\subset\mathbb C^n$ の近傍の正則はめ込み $f$ に対し、任意の整数 $r\geq0$ と $\varepsilon>0$ について、正則はめ込み $F:\mathbb C^n\to\mathbb C^n$ で $\Vert F-f\Vert\_{C^r(K)}<\varepsilon$ を満たすものが存在する。

## 証明の見取り図

多重円板上では、曲線に沿うはめ込みと標構のデータを薄い環状領域で近似し、Andersén–Lempert法で座標のずれを吸収する。一般の凸集合では実超平面の複素接方向で階数 $n-1$ を確保し、残る方向を周期的に補正して全階数を保つ。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.21676)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.21676v1) — §1, pp. 1–6
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.3, 1.4, Corollary 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.21676v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
