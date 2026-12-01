---
layout: paper
title: On the value distribution theory of $J$-holomorphic Brody curves
title_ja: 概複素射影平面のBrody曲線と二直線を除いた面積増大
authors: Dinh Tuan Huynh, Yunling Chen
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
- math.AP
arxiv_abstract: Let $J$ be a smooth almost complex structure on $\mathbb{CP}^2$ tamed by the Fubini--Study form. For a $J$-holomorphic Brody curve $f:\mathbb{C}\to (\mathbb{CP}^2,J)$ and a family of $q\ge2$ $J$-lines $\{L_i\}_{1\le i\le q}$ in general position, we prove the following Second Main Theorem type estimate \[ (q-1)T_f(r)\le \sum_{i=1}^q N_f(r,L_i)+o(r^2). \] This extends a result of Da Costa-Duval \cite{Dacosta-Duval2013} to almost complex setting. As an application, we show that if a Brody $J$-holomorphic curve \(f\) omits two $J$-lines, then its area has linear energy growth \[ \int_{\D_r}f^*ω_{\FS}=O(r), \] which answers a question posted by Gaussier--Tsukamoto \cite{Gaussier-Tsukamoto}.
topic: several-complex-variables
tags:
- hyperbolicity
- symplectic-contact-geometry
arxiv_id: 2611.37427v1
arxiv_url: https://arxiv.org/abs/2611.37427
arxiv_submitted: '2026-11-27'
arxiv_updated: '2026-11-27'
summary: Fubini–Study形式と馴致関係にある概複素構造をもつ射影平面で、Brody曲線と一般位置の直線の交点をNevanlinna型の不等式で評価する。異なる二直線を避ける場合には円板上の面積の増大は高々線形となる。
abstract_en: ''
summary_en: Huynh and Chen study the amount of area a Brody curve can accumulate while avoiding prescribed pseudoholomorphic lines. Their counting estimate works with a smooth tame almost complex structure on the projective plane. Omitting two lines gives a sharper linear growth bound.
abstract_ja: 概複素構造が可積分でないとき、直線の対数ポテンシャルには補正項が現れる。著者らはそれを制御して第二主要定理型評価を導き、二直線を省く場合にはさらに精密な比較で特性関数と面積をともに抑える。
abstract_source_url: https://arxiv.org/abs/2611.37427
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.37427v1](https://arxiv.org/abs/2611.37427)
- **著者:** Dinh Tuan Huynh, Yunling Chen
- **初回投稿日:** 2026-11-27
- **最終更新日:** 2026-11-27
- **主分類・副分類:** math.CV（主分類）; math.AP
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

微分が一様に有界な整曲線でも、半径 $r$ の円板の像の面積は一般には $r^2$ の大きさまで許される。この増大の余地が、曲線の避ける直線によってどれだけ小さくなるかを問う。

HuynhとChenは複素射影平面の通常の正則構造を滑らかな概複素構造に替え、曲線も直線もその構造に関して正則とする。一般位置の直線への交点の数を、曲線全体の成長を表す特性関数と比較する。

二直線がともに省かれると、交点を数える項は消える。しかし一般の不等式だけで得られるのは二次より小さいという評価である。著者らはこの場合を改めて解析して線形上界まで強める。

## 背景と問題設定

$J$ は $\mathbb{CP}^2$ 上でFubini–Study形式によりtameな滑らかな概複素構造とする。$T\_f(r)$ はBrody曲線の特性関数、$N\_f(r,L)$ は $J$ 直線 $L$ との交点を数える関数である。

## 主結果

### 第二主要定理型の評価（Theorem 1.1）

一般位置の $q\ge2$ 本の $J$ 直線 $L\_i$ のいずれにも $f$ の像が含まれないとき、
$$
(q-1)T\_f(r)\le\sum\_{i=1}^q N\_f(r,L\_i)+o(r^2)
$$
となる。Da CostaとDuvalによる正則な場合の評価を概複素構造に拡張する。

### 異なる二直線を避ける場合（Theorem 1.2）

$f$ の像が二つの異なる $J$ 直線と交わらなければ、
$$
T\_f(r)=O(r),\qquad \int\_{|z|<r}f^\ast\omega\_{\mathrm{FS}}=O(r)
$$
である。この面積評価がGaussierとTsukamotoの問いに答える。

## 証明の見取り図

直線の対数ポテンシャルに概複素版Poincaré–Lelong公式を適用する。一次の摂動項は二次のスケールで正規化すると消えるため、零集合を用いる議論を移せる。二直線を省く場合は両ポテンシャルの差を比較し、直線の交点も省かれることを用いて誤差を改善する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.37427)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.37427v1) — 第1節、pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.1–1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.37427v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
