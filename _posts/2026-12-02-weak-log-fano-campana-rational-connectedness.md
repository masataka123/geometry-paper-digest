---
layout: paper
title: klt weak log Fano orbifolds are Campana rationally connected
title_ja: klt弱対数FanoオービフォールドのCampana有理連結性
authors: Jiun-Cheng Chen, Hsian-Hua Tseng
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: "Let \\(X\\) be a normal projective complex variety with a boundary divisor \\(\\Delta=\\sum_{i=1}^s(1-1/m_i)D_i\\) and integers $m_i$. We prove that, if $(X,\\Delta)$ is klt and \\(-(K_X+\\Delta)\\) is nef and big, then \\((X,\\Delta)\\) is Campana rationally connected.\n  When $(X,\\Delta)$ is log smooth, we prove the theorem by constructing a free Campana rational curve whose class lies in the interior of the nef cone of curve classes and whose contacts with \\(D_i\\) have order \\(m_i\\) and avoid deeper strata. We construct such a curve from a free Campana curve by attaching to it free rational curves which intersect positively with divisors that span the cone of effective divisors, and smooth the resulting comb.\n  When $X$ is singular, we construct suitable rational curves on a log resolution of $(X,\\Delta)$ and descend them to $X$ by appropriate modifications and a relative minimal model program."
topic: algebraic-geometry
tags:
- fano-varieties
- positivity
- singularities
arxiv_id: 2611.15191v2
arxiv_url: https://arxiv.org/abs/2611.15191
arxiv_submitted: '2026-11-11'
arxiv_updated: '2026-11-30'
summary: 標準係数の境界をもつ射影klt対で、反対数標準因子がnefかつbigならCampana有理連結であることを示す。境界との接触次数を各係数に合わせた自由曲線の構成が中心となる。
abstract_en: ''
summary_en: Ordinary rational connectedness puts no restriction on how a connecting curve meets a boundary. Chen and Tseng construct a deformable rational curve whose prescribed boundary contacts can all be read off from the orbifold coefficients. Its numerical class lies far enough inside the cone of curves to deduce connectedness in the Campana sense.
abstract_ja: 一般の二点を結ぶ有理曲線に、境界成分ごとの接触条件を加える。著者らは、異なる境界成分の交わりを避け、指定次数で境界に接する自由なCampana曲線を、数値的にも可動性の高い位置に構成する。
abstract_source_url: https://arxiv.org/abs/2611.15191
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.15191v2](https://arxiv.org/abs/2611.15191)
- **著者:** Jiun-Cheng Chen, Hsian-Hua Tseng
- **初回投稿日:** 2026-11-11
- **最終更新日:** 2026-11-30
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

境界つき多様体で有理曲線を考えるとき、通常の有理連結性だけでは、曲線が境界を横切る次数は制御できない。Campanaの条件は、境界の係数から決まる多重度を曲線にも要求する。

著者らは弱対数Fano条件の下、要求される多重度をちょうど実現する自由曲線を作る。さらにその曲線類がnefな曲線錐の内部にあることから、一般の二点を結ぶという結論に進む。

## 背景と問題設定

境界は $\Delta=\sum\_i(1-1/m\_i)D\_i$ という標準係数をもつ。$-(K\_X+\Delta)$ には豊富性より弱いnefかつbigという仮定を置く。境界内の高余次元の層を避けることも、接触次数を各成分について扱うために重要となる。

## 主結果

### 接触次数を指定した自由曲線（Theorem 0.1）

上記の射影klt対には自由なCampana有理曲線 $f:\mathbb P^1\to X$ があり、
$$
f\_\ast[\mathbb P^1]\in\operatorname{Int}\operatorname{Nef}\_1(X),\qquad
\operatorname{ord}\_p(f^\ast D\_i)=m\_i\quad(p\in f^{-1}(D\_i))
$$
を満たす。像は $i\ne j$ に対して $D\_i\cap D\_j$ と交わらない。ここで曲線錐は擬有効因子錐の双対である。接触次数の等号は構成した自由曲線の性質であり、結論として対はCampana有理連結となる。

## 証明の見取り図

対数滑らかな場合には、まず必要な接触をもつ曲線の被覆族を作る。有効因子と正に交わる自由有理曲線を付着させ、得られた櫛形曲線を平滑化することで曲線類を錐の内部に動かし、二つの一般点を通る曲線を得るための既知の判定を適用する。

特異な場合は対数解消上に曲線を作り、変更と相対極小モデルプログラムを介して元の空間に降ろす。この段階で滑らかなモデル上の接触情報を元の対の結論へ移す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.15191)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.15191v2) — 序論（§1の滑らかな場合の概観を含む）。
- **Introduction中で言及された主要結果:** Theorem 0.1、対数滑らかな場合のTheorem 1.1。
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.15191v2
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
