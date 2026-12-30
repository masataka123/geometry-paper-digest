---
layout: paper
title: Optimal complements of Fano varieties
title_ja: Fano多様体の最適補境界
authors: Joaquín Moraga
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We prove that the absolute complexity can replace the dimension in several boundedness results for Fano varieties. In particular, we prove dimension independent versions of the boundedness of complements and establish that the absolute complexities of klt Fano varieties form a locally finite subset of $\mathbb{Q}_{\geq 0}$. To this end, we introduce optimal complements and prove that their index and coregularity are bounded in terms of their absolute complexity. We further develop a toric reduction theorem of bounded relative dimension, with applications to the degree of irrationality and fundamental groups.
topic: algebraic-geometry
tags:
- fano-varieties
- birational-geometry
- toric-geometry
- fundamental-groups
arxiv_id: 2612.43297v1
arxiv_url: https://arxiv.org/abs/2612.43297
arxiv_submitted: '2026-12-27'
arxiv_updated: '2026-12-27'
summary: klt Fano多様体の補境界の指数を、次元を固定せずに抑えられるか。Moragaは絶対複雑度の上界だけに依存する指数を与え、射影空間へのファイブレーションの相対次元も制御する。
abstract_en: ''
summary_en: Birkar’s complement theorem fixes the dimension. Moraga allows it to vary while controlling how far an anticanonical boundary is from the toric case. This also gives a birational fibration with bounded fiber dimension and a bound on the index of an abelian subgroup.
abstract_ja: 反標準境界の係数和を用いてトーリック性からの隔たりを測る。最適な境界の選択により補境界の有界性と絶対複雑度の値の局所有限性が得られ、滑らかな部分のエタール基本群にも一様な指数評価が従う。
abstract_source_url: https://arxiv.org/abs/2612.43297
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.43297v1](https://arxiv.org/abs/2612.43297)
- **著者:** Joaquín Moraga
- **初回投稿日:** 2026-12-27
- **最終更新日:** 2026-12-27
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

トーリック多様体では境界の成分が多くても、係数の和と次元および類群の階数との間に等式がある。絶対複雑度はこの等式からのずれを、境界を動かして最小化した量である。

Birkarの補境界定理では次元ごとに共通の指数が得られる。本論文では次元が増加しても絶対複雑度が有界なら、共通の指数が存在する。

同じ量が、双有理モデルで射影空間へ写したときに残るファイバーの次元と、基本群の可換部分群の指数も制御する。

## 背景と問題設定

対数Calabi–Yau対 $(X,B)$ で $B=\sum b\_iB\_i\sim\_{\mathbb R}-K\_X$ とする。複雑度
$$
c(X,B)=\dim X+\dim\_{\mathbb Q}\operatorname{Cl}\_{\mathbb Q}(X)-\sum b\_i
$$
の下限が絶対複雑度である。値が零ならトーリックとなることが知られている。

## 主結果

### 補境界（Theorem 1.1）

$c>0$ に対し、絶対複雑度が $c$ 以下のすべてのklt Fano多様体に共通の正整数 $N=N(c)$ があり、$N$ 補境界が存在する。すなわち $D\in|-NK\_X|$ を $(X,D/N)$ が対数標準となるように選べる。

### 値の分布（Corollary 1.2）

全次元のklt Fano多様体がとる絶対複雑度は $\mathbb Q\_{\ge0}$ の局所有限な集合をなす。したがって有界な区間に現れる値は有限個である。

### トーリック還元（Theorem 1.3）

絶対複雑度が $c$ 未満ならば、射影的な双有理写像 $Y\dashrightarrow X$ とファイブレーション $Y\to\mathbb P^\ell$ が存在し、$\dim Y-\ell\le R(c)$ となる。

### 基本群（Theorem 1.4）

絶対複雑度が $c$ 以下ならば、$\pi\_1^{\mathrm{et}}(X^{\rm sm})$ は階数が $\dim X$ 以下、指数が $J(c)$ 以下の開正規可換部分群をもつ。次元に依存しないのは指数の上界である。

## 証明の見取り図

Cox環のスペクトルの特異点と反標準境界の特異点を比較する。絶対複雑度を実現する境界の中でさらに最適な境界を選び、対応する対数Calabi–Yau対の指数を抑える。序論はこの精密化を第3節のTheorem 3.1に結び付けている。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.43297)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.43297v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.3, 1.4, Corollary 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.43297v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
