---
layout: paper
title: An exposition of Kobayashi's canonical ampleness conjecture
title_ja: 小林の標準束豊富性予想と正則円板の第二変分
authors: Masataka Iwai
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
- math.AG
- math.DG
arxiv_abstract: We give an exposition of Kobayashi's canonical ampleness conjecture, that is, any compact Kähler manifold $X$ with no nonconstant holomorphic map $\mathbb{C} \to X$ has an ample canonical bundle. This result was announced in item 51 of the OpenAI mathematics catalogue. We give a largely self-contained exposition. However, we replace some proofs of arguments that were difficult to follow or that the author did not understand. We also include an approach using the Kähler-Ricci flow.
topic: several-complex-variables
tags:
- hyperbolicity
- positivity
- kahler-ricci-flow-solitons
- monge-ampere-equations
arxiv_id: 2611.35597v1
arxiv_url: https://arxiv.org/abs/2611.35597
arxiv_submitted: '2026-11-26'
arxiv_updated: '2026-11-26'
summary: 岩井は、コンパクトKähler多様体に非定数整曲線が存在しないとき標準束が豊富になるという小林予想について、OpenAIの数学カタログ第51項の議論を再構成する。正則円板の第二変分が、標準類の数値的な正値性を与える過程を解説する。
abstract_en: ''
summary_en: Iwai revisits item 51 of the OpenAI mathematics catalogue through the geometry of holomorphic discs. The argument extracts positivity of the canonical class from an extremal disc inequality. The exposition explains modifications to individual steps and describes a flow approach to the positivity estimates.
abstract_ja: 曲率が負の計量をあらかじめ与えなくても、Brody双曲性は円板の中心での微分を一様に制御する。著者はこれを極値問題に組み込み、円板包絡によるネフ性と体積評価による巨大性を導く。原稿の一部の議論を置き換え、これら二つの正値性をKähler–Ricci流から導く別経路も収める。
abstract_source_url: https://arxiv.org/abs/2611.35597
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.35597v1](https://arxiv.org/abs/2611.35597)
- **著者:** Masataka Iwai
- **初回投稿日:** 2026-11-26
- **最終更新日:** 2026-11-26
- **主分類・副分類:** math.CV（主分類）; math.AG, math.DG
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

小林の予想は、複素平面をどのように正則に写せるかという問いを、標準束の切断で多様体を射影空間に埋め込めるかという問いに結び付ける。仮定に現れるのは整曲線であるのに対し、証明で動かすのは中心を固定した正則円板である。

円板を動かしたときの第二変分から得る評価には二つの用途がある。一つは標準類がネフであることを示すこと、もう一つはその最高次の自己交点数に正の下界を与えることである。

岩井はカタログ第51項の証明をたどり、議論を置き換えた箇所を明示する。Kähler–Ricci流による議論も、豊富性に必要なこれらの評価を得る経路として位置付けられる。

## 背景と問題設定

負の正則断面曲率からの豊富性は、射影的な場合にWu–Yauが、コンパクトKählerの場合にTosatti–Yangが示した。ここでの仮定は正則写像の性質だけで述べられ、特定の曲率符号をもつ計量を指定しない。

## 主結果

### 標準束の豊富性（Theorem 1.1）

コンパクトKähler多様体 $X$ で、すべての正則写像 $\mathbb C\to X$ が定数なら $K\_X$ は豊富である。特に、ある正のテンソル冪の切断が射影埋め込みを与える。これはカタログで発表された主張の解説であり、序論第1.3節で原稿との相違を説明している。

## 証明の見取り図

中心を固定した正則円板の変形を用い、最大化円板で第二変分を評価する。Ricci形式の円板積分の上界から有界な包絡を構成し、Lelong数が消える特異計量を介して $K\_X$ のネフ性を得る。次に $[\omega\_\varepsilon]=2\pi c\_1(K\_X)+\varepsilon[\omega\_0]$ で $\mathrm{Ric}(\omega\_\varepsilon)=-\omega\_\varepsilon+\varepsilon\omega\_0$ を満たす計量をとる。体積下界を積分して

$$
(2\pi)^n c\_1(K\_X)^n\ge e^{-D\_0}\int\_X\omega\_0^n>0
$$

を得る。ここで $D\_0$ は背景計量で測った円板中心での微分の二乗の一様上界である。巨大性とKähler性から射影性が従い、有理曲線を排除することで豊富性に至る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.35597)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.35597v1) — 第1節、pp. 1–6
- **Introduction中で言及された主要結果:** Theorem 1.1、Theorems 5.6、6.1、6.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.35597v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
