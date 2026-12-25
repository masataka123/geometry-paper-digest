---
layout: paper
title: Mapping spaces from Stein manifolds to Oka manifolds
title_ja: Stein 多様体から Oka 多様体への写像空間
authors: Taichi Miyazaki, Ryo Uchimoto
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
- math.GN
arxiv_abstract: We prove that for every Stein manifold $X$ and every Oka manifold $Y$ the inclusion of the space $\mathcal{O}(X,Y)$ of holomorphic maps into the space $\mathcal{C}(X,Y)$ of continuous maps, both endowed with the compact-open topology, is a cofibration that is homotopic to a homeomorphism. Hence the two spaces are homeomorphic, and $\mathcal{O}(X,Y)$ is a strong deformation retract of $\mathcal{C}(X,Y)$.
topic: several-complex-variables
tags:
- stein-geometry
- oka-theory
arxiv_id: 2612.40720v1
arxiv_url: https://arxiv.org/abs/2612.40720
arxiv_submitted: '2026-12-24'
arxiv_updated: '2026-12-24'
summary: Stein 多様体から Oka 多様体への正則写像全体は、連続写像全体の中でどのような部分空間か。始域の位相的な有限性を仮定せず、包含写像を同相写像にまでホモトピーで変形できることを示す。
abstract_en: ''
summary_en: The Oka principle compares families of maps with compact parameter spaces. Miyazaki and Uchimoto obtain a deformation defined on the entire continuous mapping space and fixed on its holomorphic subspace. Their argument uses an exhaustion of the source and also yields a homeomorphism in the homotopy class of the inclusion.
abstract_ja: コンパクト開位相の下で、正則写像空間の包含はホモトピー拡張性を持ち、ある同相写像とホモトピックである。さらに、初めから正則な写像をすべて固定したまま、連続写像空間全体を正則写像空間へ変形できる。
abstract_source_url: https://arxiv.org/abs/2612.40720
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.40720v1](https://arxiv.org/abs/2612.40720)
- **著者:** Taichi Miyazaki, Ryo Uchimoto
- **初回投稿日:** 2026-12-24
- **最終更新日:** 2026-12-24
- **主分類・副分類:** math.CV（主分類）、math.GN
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

Stein 多様体 $X$ から Oka 多様体 $Y$ への連続写像を正則写像に変形するとき、変形を写像全体にわたって連続に選べるか。さらに、すでに正則な写像を変形の途中でも動かさずに済むか。

著者らはこの二つの要求を同時に満たす強変形レトラクションを構成する。$X$ が有限個の臨界点を持つ強多重劣調和 Morse 消尽関数を許すという、Lárusson の結果にあった仮定は必要ない。

さらに二つの写像空間は同相である。その同相写像は、正則写像を連続写像とみなす包含と同じホモトピー類に選べる。

## 背景と問題設定

$\mathcal C(X,Y)$ とその閉部分空間 $\mathcal O(X,Y)$ にコンパクト開位相を入れる。従来の Oka 原理から、包含は弱ホモトピー同値であることが知られていた。Forstnerič の Problem 5.5.8 は、この包含がホモトピー同値かを問う。

## 主結果

### 包含のホモトピー類（Theorem 1.1）

$$
\iota\colon\mathcal O(X,Y)\hookrightarrow\mathcal C(X,Y)
$$

は Hurewicz cofibration であり、同相写像とホモトピックである。前半は、正則写像空間上で指定したホモトピーを、全体上の初期写像と整合する限り連続写像空間に拡張できることをいう。

### 同相性と強変形レトラクション（Corollaries 1.2, 1.3）

両空間は同相であり、$\mathcal O(X,Y)$ は $\mathcal C(X,Y)$ の強変形レトラクトである。後者から上の問題への肯定的な答えが従う。§7 では、レトラクションと同相写像の自然性がホモトピーを除いて成り立つ一方、厳密に自然な選択はできないことも扱う。

## 証明の見取り図

$X$ の強擬凸な消尽に沿って写像空間を比較する。第2段階以降では、球面でパラメータ付けられた写像族の局所的な延長に問題を帰着する。パラメータ付き Mergelyan 近似、グラフの Stein 近傍での補間、近似と補間を伴う Oka 原理を組み合わせ、コンパクト集合上の制御を保つ。

§4 の延長結果から §5 で fine homotopy equivalence を得て、§6 で一般定理を適用する。強変形レトラクションは直接構成し、そこからホモトピー拡張性を導く。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.40720)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.40720v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorem 1.1（Theorem 6.1）、Corollaries 1.2, 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.40720v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
