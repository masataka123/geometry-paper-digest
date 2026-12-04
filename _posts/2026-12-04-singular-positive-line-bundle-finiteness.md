---
layout: paper
title: Failure of Kodaira--Akizuki--Nakano type finiteness for singular positive line bundles
title_ja: 特異正値直線束で小平・秋月・中野型の有限性が破れる例
authors: Yuta Watanabe
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: In this paper, Ramanujam's counterexample is generalized to weakly pseudoconvex complex manifolds by blowing up closed discrete subsets. Consequently, under singular positivity, the dimensions of Dolbeault cohomology groups of bidegree $(p,p)$ in the Kodaira--Akizuki--Nakano range can be any prescribed positive integer or infinite, even when the multiplier ideal sheaf is trivial.
topic: several-complex-variables
tags:
- positivity
- multiplier-ideals-extension
- noncompact-kahler-geometry
arxiv_id: 2612.01760v1
arxiv_url: https://arxiv.org/abs/2612.01760
arxiv_submitted: '2026-12-01'
arxiv_updated: '2026-12-01'
summary: 弱擬凸複素多様体を離散点集合でブローアップすると、特異正値計量の乗数イデアルが自明でも、消滅領域内の対角コホモロジーの次元を指定できる。無限個の中心を選べる場合には有限性まで失われる。
abstract_en: ''
summary_en: A discrete set of blow-up centres lets one prescribe the size of certain diagonal Dolbeault groups. The line bundle in these examples carries a strictly positive curvature current and has trivial multiplier ideal. Even infinite dimension occurs on suitable noncompact spaces.
abstract_ja: 滑らかな正値計量を特異計量に替えると、曲率に下界を保ったまま小平・秋月・中野型の消滅が破れうる。本稿の例では、その破れの大きさがブローアップの中心の個数に等しい。
abstract_source_url: https://arxiv.org/abs/2612.01760
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.01760v1](https://arxiv.org/abs/2612.01760)
- **著者:** Yuta Watanabe
- **初回投稿日:** 2026-12-01
- **最終更新日:** 2026-12-01
- **主分類・副分類:** math.CV（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

ねじれた正則微分形式のコホモロジーは、滑らかな計量が十分な正値性をもつと、高い双次数で消滅する。特異計量に対し乗数イデアルを加えれば同じ結論が回復するかは、正則次数に依存する。

著者は最高正則次数より下の対角成分を取り出す。構成した計量は例外因子の外では滑らかで、乗数イデアルは空間全体で自明である。

## 背景と問題設定

最高正則次数では Nadel–Demailly 型の消滅が働く。ここで一般化するのは Ramanujam の反例であり、非コンパクトな場合まで対象を広げることで、有限次元性そのものを問える。

## 主結果

### ブローアップ上の次元公式（序論の Theorem）

連結弱擬凸複素多様体 $X$ の次元を $n\ge3$ とし、正値直線束を $L$ とする。相異なる $N$ 個の点からなる閉離散集合でのブローアップ $\pi:\widetilde X\to X$ 上に、$\widetilde L=\pi^\ast L$ の計量 $\widetilde h$ が存在する。あるケーラー形式 $\widetilde\omega$ に対し曲率は $i\Theta\_{\widetilde L,\widetilde h}\ge\widetilde\omega$、かつ $\mathcal I(\widetilde h)=\mathcal O\_{\widetilde X}$ であり、
$$
\dim\_{\mathbb C}H^p(\widetilde X,\Omega^p\_{\widetilde X}\otimes\widetilde L\otimes\mathcal I(\widetilde h))=N,\qquad n/2<p\le n-1
$$
となる。可算無限の閉離散集合なら $N=+\infty$ も許す。

### 対数微分形式の場合（序論の Corollary）

有限個の既約成分をもつ単純正規交差因子 $D$ が中心集合と交わらないとき、上式の微分形式を $\Omega^p\_{\widetilde X}(\log\pi^{-1}D)$ に替えても同じ次元を得る。

## 証明の見取り図

点を別々にブローアップして例外因子を設け、そこで解析的特異性をもち、外側では滑らかな計量を作る。対角次数では各中心の寄与が次元に現れる。対数版では中心を境界から外し、同じ構成と対数型消滅定理を組み合わせる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.01760)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.01760v1) — 序論、主定理とその証明方針。
- **Introduction中で言及された主要結果:** ブローアップ上の次元公式（序論の Theorem）、対数微分形式の場合（序論の Corollary）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.01760v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
