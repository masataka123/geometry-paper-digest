---
layout: paper
title: Counting maximal subbundles on singular curves
title_ja: 特異曲線上で最大次数の部分束はいくつあるか
authors: Arkamouli Debnath
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.AC
arxiv_abstract: Counting maximal degree subbundles of a given general stable vector bundle $E$ on a smooth projective curve $C$ has been a classical enumerative question. From Segre's work in 1889 for the rank $2$ case, all the way to Holla's work in 2004 for the general case, the question is settled for smooth curves, with an explicit formula for the count. In this paper, we investigate the same question for singular curves. The presence of torsion sheaves at the singular points, and torsion free but not locally free sheaves, makes the boundary of the relevant Quot scheme more complicated in our case. We show that for a general stable bundle on a curve with one ADE singularity, in every rank, and in rank $2$ on a curve with locally planar singularities, the relevant Quot scheme parametrizes only vector bundle quotients, is finite and reduced, and the count matches Holla's number.
topic: algebraic-geometry
tags:
- vector-bundles-sheaves
- stability
- moduli
- singularities
arxiv_id: 2611.36970v1
arxiv_url: https://arxiv.org/abs/2611.36970
arxiv_submitted: '2026-11-27'
arxiv_updated: '2026-11-27'
summary: 特異曲線上の一般安定束について、指定した階数で最大次数をもつ部分束を数える。ADE特異点が一つの場合と階数二の局所平面曲線の場合には、臨界合同条件の下で滑らかな曲線の個数公式が保たれる。
abstract_en: ''
summary_en: Debnath studies an enumerative problem on a fixed singular curve. One must first exclude quotients with torsion and quotients that fail to be vector bundles near a singular point. In the critical degree the resulting finite scheme recovers the count on a smooth curve.
abstract_ja: 特異点に支えをもつねじれや、ねじれなしでも局所自由でない商があるため、Quotスキームの点をすぐ部分束としては数えられない。著者は一般束では境界が寄与しないことと被約性を示し、幾何学的な個数を得る。
abstract_source_url: https://arxiv.org/abs/2611.36970
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.36970v1](https://arxiv.org/abs/2611.36970)
- **著者:** Arkamouli Debnath
- **初回投稿日:** 2026-11-27
- **最終更新日:** 2026-11-27
- **主分類・副分類:** math.AG（主分類）; math.AC
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかな曲線の一般安定束では、部分束の最大次数と、その次数を達成する部分束の個数が知られている。特異曲線で同じ計算をしたとき、数えている点が本当に部分束を表すのかをDebnathは問う。

障害は曲線の特異点で商層が局所自由性を失い得ることにある。期待次元が零になる次数で、一般の束に生じる商を制限できれば、Quotスキームの点を重複度なしに数えられる。

一つのADE特異点をもつ曲線では、この方法は任意の階数に通用する。階数二では局所平面特異点まで許しても個数は滑らかな場合と一致する。

## 背景と問題設定

複素整射影曲線の算術種数を $g\ge2$、束の階数・次数を $r,d$、部分束の階数を $0<k<r$ とする。次数 $e$ の部分束に対応する期待次元は $kd-re-k(r-k)(g-1)$ である。

## 主結果

### 最大次数と商の局所自由性（Theorem A）

特異点が一つのADE点で、$kd\equiv k(r-k)(g-1)\pmod r$ とする。一般安定束に対する最大次数は
$$
e\_0=\frac{kd-k(r-k)(g-1)}r.
$$
対応するQuotスキームは空でなく有限被約である。各点の核 $F$ と商 $Q$ は安定ベクトル束で、$\operatorname{Hom}(F,Q)=\operatorname{Ext}^1(F,Q)=0$ となる。

### Hollaの個数との一致（Theorem B）

この条件の下で最大部分束の個数は滑らかな曲線上のHolla数 $m(r,d,k,g)$ に等しい。特に $k=1$ では $r^g$ 本になる。

### 局所平面特異点をもつ階数二の場合（Theorem C）

$d\equiv g-1\pmod2$ のとき、一般安定束の最大直線部分束は $2^g$ 本で、各次数は $(d-g+1)/2$ である。

## 原理と既知の結果との関係

節点曲線で最大部分層の局所自由性を扱った先行研究と、滑らかな曲線でのSegre・Hollaの計算が出発点である。論文が結び付けるのは、固定した特異曲線上で商の境界を排除する問題と、残る有限個の点の個数を同定する問題である。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.36970)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.36970v1) — Introduction、pp. 1–3
- **Introduction中で言及された主要結果:** Theorems A–C
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.36970v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
