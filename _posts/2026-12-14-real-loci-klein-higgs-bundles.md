---
layout: paper
title: Connected components of real loci in moduli spaces of vector and Higgs bundles over a Klein surface
title_ja: Klein曲面上のベクトル束とHiggs束のモジュライ空間の実点集合
authors: Florent Schaffhauser, Tommaso Scognamiglio
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.DG
arxiv_abstract: 'Let $X$ be a Riemann surface of genus $g \geqslant 2$ and let $\sigma : X \to X$ be an antiholomorphic involution on $X$. Let $\mathcal{N}(r,d)$ be the moduli space of semistable vector bundles of rank $r$ and degree $d$ on $X$, with the induced real structure. Using a gauge-theoretic approach, we determine the number of connected components of the real locus of $\mathcal{N}(r,d)$ for general $r$ and $d$. We show in particular that, when the base curve has real points, quaternionic vector bundles can exist for even rank and degree but that the number of connected components of $\mathbb{R}\mathcal{N}(r,d)$ is still equal to that of $\mathbb{R}\mathrm{Pic}_d$. In contrast, when the base curve has empty real locus and $r$ and $d$ are not coprime, the number of connected components of $\mathbb{R}\mathcal{N}(r,d)$ can be smaller than that of $\mathbb{R}\mathrm{Pic}_d$. We then generalize these results to real loci of moduli spaces of Higgs bundles and apply them to the study
  of the topology of certain $(A,A,B)$ and $(A,B,A)$ branes in the associated hyperk\"ahler quotient.'
topic: algebraic-geometry
tags:
- higgs-nonabelian-hodge
- moduli
- vector-bundles-sheaves
arxiv_id: 2607.20161v2
arxiv_url: https://arxiv.org/abs/2607.20161
arxiv_submitted: '2026-07-22'
arxiv_updated: '2026-12-10'
summary: 階数と次数に互いに素という条件を置かず、半安定ベクトル束のモジュライ空間の実点集合を連結成分に分ける。行列式の属する実Picard多様体の連結成分が分類を与え、Higgs束にも同じ指標が使える。
abstract_en: 'Let $X$ be a Riemann surface of genus $g \geqslant 2$ and let $\sigma : X \to X$ be an antiholomorphic involution on $X$. Let $\mathcal{N}(r,d)$ be the moduli space of semistable vector bundles of rank $r$ and degree $d$ on $X$, with the induced real structure. Using a gauge-theoretic approach, we determine the number of connected components of the real locus of $\mathcal{N}(r,d)$ for general $r$ and $d$. We show in particular that, when the base curve has real points, quaternionic vector bundles can exist for even rank and degree but that the number of connected components of $\mathbb{R}\mathcal{N}(r,d)$ is still equal to that of $\mathbb{R}\mathrm{Pic}_d$. In contrast, when the base curve has empty real locus and $r$ and $d$ are not coprime, the number of connected components of $\mathbb{R}\mathcal{N}(r,d)$ can be smaller than that of $\mathbb{R}\mathrm{Pic}_d$. We then generalize these results to real loci of moduli spaces of Higgs bundles and apply them to the study of
  the topology of certain $(A,A,B)$ and $(A,B,A)$ branes in the associated hyperk\"ahler quotient.'
summary_en: ''
abstract_ja: 反正則対合をもつコンパクトRiemann面の上で、実構造や四元数構造をもつ束の位相型と、モジュライ空間の実点集合の連結成分とを比較する。狭義半安定な点を通じて異なる型がつながる現象を解明し、次数零では二つのブレーンの同相性を導く。
abstract_source_url: https://arxiv.org/abs/2607.20161
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2607.20161v2](https://arxiv.org/abs/2607.20161)
- **著者:** Florent Schaffhauser, Tommaso Scognamiglio
- **初回投稿日:** 2026-07-22
- **最終更新日:** 2026-12-10
- **主分類・副分類:** math.AG（主分類）; math.DG
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

種数 $g\ge2$ のコンパクト連結Riemann面 $X$ に反正則対合 $\sigma$ を入れる。階数 $r\ge1$、次数 $d$ の半安定ベクトル束のモジュライ空間 $\mathcal N(r,d)$ にも、共役と引き戻しから実構造が入る。

$r$ と $d$ が互いに素ならば、実点の分類に実ベクトル束と四元数ベクトル束の位相型が使える。一方、狭義半安定な点には二種類の構造をともに許す束も、どちらも許さない束も現れうる。

著者らは行列式をとってから実Picard多様体のどの成分に入るかを見る。この操作により、位相型の違いのうち実点集合を実際に分離するものを取り出せる。

## 主結果

### 行列式と連結成分（Theorem 1.1）

次の写像の空でない各ファイバーは連結であり、それぞれが一つの連結成分をなす。

$$
c\_{r,d}:\mathbb R\mathcal N(r,d)\xrightarrow{\det}
\mathbb R\operatorname{Pic}\_d\longrightarrow\pi\_0(\mathbb R\operatorname{Pic}\_d).
$$

$\mathbb RX$ が $n>0$ 個の連結成分をもつとき、$\mathbb R\mathcal N(r,d)$ の連結成分数は $2^{n-1}$ である。四元数束が存在しても、その行列式の実部分のStiefel–Whitney類は自明であり、成分数は増えない。

$\mathbb RX=\varnothing$ の場合は $c\_{r,d}$ が全射とは限らない。例えば $g,r$ が偶数で $d$ が奇数ならモジュライ空間の実点は存在しない。$g$ が奇数で $r,d$ が偶数なら実Picard多様体の二成分のうち一方だけが現れる。

### Higgs束の実点（Theorem 1.2）

半安定Higgs束の実モジュライ空間 $\mathbb R\mathbf M\_{\mathrm{Dol}}(r,d)$ で同様に定めた写像の像は $\operatorname{Im}c\_{r,d}$ に一致する。各非空ファイバーは、Higgs場を零として埋め込んだ対応するベクトル束の成分を含む一つの連結成分となる。

### 二つの固定点集合（Theorem 1.3）

次数零で $(E,\varphi)$ を $(\sigma^\ast \overline E,\pm\sigma^\ast \overline\varphi)$ に送る二つの実構造を考える。その固定点集合である型 $(A,A,B)$ と $(A,B,A)$ のブレーンは互いに同相で、$n>0$ ならそれぞれの連結成分数は $2^{n-1}$ である。

## 証明の見取り図

ゲージ理論を用いて、実構造または四元数構造の位相型を固定した部分の連結性を調べる。さらに $\gcd(r,d)$ に関する帰納法を用い、同じ行列式成分の上に現れる部分集合が狭義半安定な点を介してどう交わるかを解析する。Higgs束への移行には著者らの先行研究を用いる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2607.20161)
- **Introduction:** [PDF](https://arxiv.org/pdf/2607.20161v2) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.1–1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2607.20161v2
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
