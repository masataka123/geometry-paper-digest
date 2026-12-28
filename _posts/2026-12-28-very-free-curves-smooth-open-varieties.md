---
layout: paper
title: Very free curves on smooth open varieties
title_ja: 滑らかな開多様体上の very free 曲線
authors: Jie Xu, Zheng Xu
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $U$ be a smooth quasi-projective variety over an algebraically closed field. We prove that if $U$ contains a very free curve, then every morphism from a finite subscheme of $\mathbb{P}^1$ to $U$ extends to a very free curve.
topic: algebraic-geometry
tags:
- fano-varieties
- positivity
arxiv_id: 2612.40710v1
arxiv_url: https://arxiv.org/abs/2612.40710
arxiv_submitted: '2026-12-24'
arxiv_updated: '2026-12-24'
summary: 滑らかな準射影多様体が一本でも very free 曲線を含むなら、任意に指定した有限個の点を通る very free 曲線が存在する。著者らは任意標数でこの主張を示し、有限部分スキーム上の写像を延長する場合にも適用する。
abstract_en: ''
summary_en: On an open variety, a limit of rational curves can meet the boundary of a compactification. The authors overcome this difficulty to interpolate prescribed points by very free curves over an algebraically closed field. Their jet interpolation result also allows the positivity of the pulled-back tangent bundle to be specified in advance.
abstract_ja: 射影直線から滑らかな開多様体への写像で接束の引き戻しが豊富なものを考える。こうした写像が存在するとき、標点での値と有限次のジェットを指定できる。さらに引き戻した接束の各直線束成分の次数に、任意の下限を課せる。
abstract_source_url: https://arxiv.org/abs/2612.40710
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.40710v1](https://arxiv.org/abs/2612.40710)
- **著者:** Jie Xu, Zheng Xu
- **初回投稿日:** 2026-12-24
- **最終更新日:** 2026-12-24
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

代数閉体 $k$ 上の滑らかな準射影多様体 $U$ を考える。射 $h:\mathbb P^1\to U$ について $h^\ast T\_U$ が豊富なとき、$h$ を very free 曲線という。

このような曲線が一本存在すれば、$U$ のどの点を指定しても、その点を通る very free 曲線が存在する。複数の点を同時に指定し、さらに射影直線上でそれらの逆像となる標点も指定できる。

点を厚みのある有限部分スキームに置き換えれば、写像の有限次の微分に相当する情報も固定できる。こうした条件のもとでも、接束の引き戻しの正値性をいくらでも高くできる。

## 背景と問題設定

射影的な場合に知られていた有限点の補間を、準射影的な場合にも行えるかという Kollár の問いを扱う。既知の曲線を変形して動かせる範囲は稠密開集合にとどまり得る。コンパクト化で極限を取ると、今度は曲線の一部が境界に入るおそれがある。

## 主結果

### 任意の有限個の点を通る曲線（Theorem 1.1）

$U$ が分離有理連結ならば、相異なる $p\_1,\ldots,p\_r\in\mathbb P^1(k)$ と任意の $y\_1,\ldots,y\_r\in U(k)$ に対して、

$$
g(p\_i)=y\_i\quad(1\le i\le r),\qquad g^\ast T\_U\ \mathrm{ample}
$$

を満たす射 $g:\mathbb P^1\to U$ が存在する。従って分離有理連結性と強分離有理連結性は同値になる。

### Fano 多様体の滑らかな部分（Corollary 1.2）

複素 klt Fano 多様体 $X$ の滑らかな部分 $X\_{\mathrm{reg}}$ は強有理連結である。これは主定理と序論に挙げられた既知の結果を合わせた帰結である。

### ジェットの補間（Corollary 1.3）

空でない有限部分スキーム $F\subset\mathbb P^1$ と射 $\tau:F\to U$、整数 $m\ge 1$ を指定する。像への射が分離的な延長 $g$ で、

$$
g^\ast T\_U\simeq\bigoplus\_j\mathcal O\_{\mathbb P^1}(a\_j),\qquad a\_j\ge m
$$

となるものが存在する。

## 証明の見取り図

安定写像の固有性で指定点に達する極限を取り、族の全空間をその標点でブローアップする。例外曲線を新しい族の切断として使うと、その上で写像の値を固定できる。別の成分には既知の very free 曲線の有限被覆を使い、両成分を合わせて変形する。最後にコンパクト化の境界因子の引き戻しが有効で次数零であることから、変形後の曲線が $U$ 内に収まると分かる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.40710)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.40710v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorem 1.1, Corollaries 1.2–1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.40710v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
