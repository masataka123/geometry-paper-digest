---
layout: paper
title: The slope of Kodaira fibrations
title_ja: 小平ファイブレーションのChern数比と3からの一様な隔たり
authors: Pak Tung Ho, Sai-Kee Yeung
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.DG
arxiv_abstract: We give some effective estimate for the slope of a Kodaira fibration away from $3$, the one corresponding to the Miyaoka-Yau inequality. The estimates are also valid for a holomorphic family of smooth punctured Riemann surfaces.
topic: algebraic-geometry
tags:
- chern-classes
- moduli
arxiv_id: 2612.28609v1
arxiv_url: https://arxiv.org/abs/2612.28609
arxiv_submitted: '2026-12-17'
arxiv_updated: '2026-12-17'
summary: 小平ファイブレーションのChern数比が3にどこまで近づけるかを調べる。著者らはファイバーの種数によらない明示的な上界を与え、穴あきRiemann面の族にも評価を拡張する。
abstract_en: ''
summary_en: Liu's strict inequality leaves open whether a sequence of Kodaira fibrations can approach the ball quotient slope. Ho and Yeung give an explicit gap that survives changes in the genus. Their argument also estimates a relative logarithmic intersection number for families of punctured curves.
abstract_ja: 宮岡–Yau不等式の等号が起こらないことを定量化し、すべての小平ファイブレーションに共通の正の差を示す。証明では正則二次微分のノルムを比較し、標点を許す場合には相対対数標準束の自己交点数を評価する。
abstract_source_url: https://arxiv.org/abs/2612.28609
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.28609v1](https://arxiv.org/abs/2612.28609)
- **著者:** Pak Tung Ho, Sai-Kee Yeung
- **初回投稿日:** 2026-12-17
- **最終更新日:** 2026-12-17
- **主分類・副分類:** math.AG（主分類）; math.DG
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

コンパクト複素曲面 $M$ からコンパクトRiemann面 $C$ への滑らかな族 $\pi:M\to C$ を考える。ファイバーは連結で、各点で小平–Spencer写像が零でないとする。

小平ファイブレーションの傾きは $2<c\_1(M)^2/c\_2(M)<3$ を満たす。上側の狭義不等式はLiuにより知られていたが、曲面を動かしたときにも3から一定の距離があるかがLeBrunの問いである。

先行するTheorem 1の評価では、差の下界にファイバーの種数 $g$ が入っていた。本論文は種数を動かしても使える正の定数を与える。

## 主結果

### 一様な上界（Theorem 2）

すべての小平ファイブレーションに共通の $\lambda>0$ が存在して

$$
\frac{c\_1(M)^2}{c\_2(M)}<3-\lambda
$$

となる。著者らは $\lambda\geq3.2\times10^{-7}$ と取れると述べる。この値の最適性は主張していない。

### 穴あき曲線の族（Theorem 3）

滑らかな射影曲面から種数 $b$ のコンパクトRiemann面へのファイブレーションで、互いに交わらない因子を $D=D\_1+\cdots+D\_n$、特異ファイバーの個数を $s$ とする。原論文の穴あき曲線の設定で、相対標準束について

$$
(K\_{M|C}+D)^2<(1-\lambda)(2g-2+n)(2b-2+s)
$$

が成り立つ。小平ファイブレーションの場合は $s=0$ で、原論文の対数的Chern数の記法で $c\_1(K\_M+D)^2/c\_2(K\_M+D)<3-\lambda$ を得る。

## 証明の見取り図

Teichmüller空間上でWeil–Petersson計量をTeichmüller計量の定数倍で上から抑える問題を、正則二次微分の $L^2$ ノルムを $L^1$ ノルムで下から抑える問題に移す。著者らは曲面の厚い部分と薄い部分に対応する定数を比較し、厚い部分の評価が今回の差の大きさを決めると説明する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.28609)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.28609v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Question 1、Theorems 1–3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.28609v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
