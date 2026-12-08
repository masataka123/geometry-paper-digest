---
layout: paper
title: Continuous Dirichlet solvability for complex Monge--Ampère measures on bounded domains in $\mathbb{C}^n$
title_ja: 特異測度に対する複素Monge–Ampère方程式の連続Dirichlet問題
authors: Dao Huy Hoang, Nguyen Quang Dieu, Tang Van Long, Tran Duc Hieu
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: We study continuity of solutions to the Dirichlet problem $(dd^c u)^n = \mu$, $u|_{\partial D}=f$, on bounded domains in $\mathbb{C}^n$ for positive Radon measures $\mu$ that may be singular or of infinite mass. Bounded solvability is characterized by plurisubharmonic peak functions whose Monge--Amp\`ere measures dominate $\mu$, and it is shown to be a local property at the boundary. When a compact group of automorphisms acts on the domain with continuous invariant plurisubharmonic functions, the solutions are continuous whenever the variation of $\mu$ along the group is controlled by small zero-boundary potentials. This covers non-invariant measures to which the Dini criterion of Kolodziej and Nguyen does not apply. We also obtain stability results, a radial mass criterion on the ball and applications to Reinhardt domains.
topic: several-complex-variables
tags:
- monge-ampere-equations
- pluripotential-theory
arxiv_id: 2612.08986v1
arxiv_url: https://arxiv.org/abs/2612.08986
arxiv_submitted: '2026-12-05'
arxiv_updated: '2026-12-05'
summary: 有界領域上の正Radon測度を右辺とし、複素Monge–Ampère方程式の解が有界または連続となる条件を調べる。境界での局所条件とコンパクト群作用による連続性判定を与える。
abstract_en: ''
summary_en: Prescribing boundary limits does not guarantee interior continuity for a singular Monge–Ampère measure. The authors first characterize bounded solvability by barriers near the boundary. They then use holomorphic symmetries and control of the transported measure to obtain continuous solutions.
abstract_ja: 境界値を連続に取れることと、内部でも解が連続となることを区別する。測度が群不変でなくても、変換による差を小さいポテンシャルの測度で抑えられれば連続性が従う場合を示す。
abstract_source_url: https://arxiv.org/abs/2612.08986
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.08986v1](https://arxiv.org/abs/2612.08986)
- **著者:** Dao Huy Hoang, Nguyen Quang Dieu, Tang Van Long, Tran Duc Hieu
- **初回投稿日:** 2026-12-05
- **最終更新日:** 2026-12-05
- **主分類・副分類:** math.CV（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

$D\Subset\mathbb C^n$ 上で正Radon測度 $\mu$ と連続境界値 $f$ を固定し、
$$
(dd^c u)^n=\mu,\qquad u|\_{\partial D}=f
$$
を満たす多重劣調和関数を求める。対象にはLebesgue測度に特異な測度や総質量が無限の測度も入る。

単位円板で右辺を原点のDirac測度とすると、$\log|z|$ に境界値のPoisson積分を加えた関数は望む境界値を取るが原点で発散する。この例が境界での可解性、有界性、内部の連続性を区別する理由である。

著者らはまず有界性を境界近くの問題に帰着させる。次に領域に対称性がある場合、方程式の右辺がどの程度対称性を失ってよいかを調べる。

## 主結果

### 有界解の存在（Theorems 2.2, 2.3）

B正則領域で全連続境界値に有界解が存在することは、境界の各点に弱い $\mu$ ピークが存在することと同値である。有界可解性は境界で局所的に判定できる。測度を上から支配する零境界値の有界劣解は、この判定に現れる大域的対象である。

### 群作用による連続性（Theorem 3.1）

Introductionでは概略として次のように述べられている。コンパクト群が正則に作用し、有界な不変多重劣調和関数が連続であるとする。群作用による $\mu$ の変化が小さな零境界値ポテンシャルのMonge–Ampère測度で制御できれば解は連続である。

### 解の安定性と球での判定

Theorem 4.5は群に沿って共通の連続性の尺度をもつ重みに対する解の一様収束を与える。球や、座標超平面を除いたReinhardt領域への応用があり、Theorem 5.6では球上の動径方向の質量を用いる。

## 証明の見取り図

解とその正則変換を比較し、Haar測度について平均する。有界解を比較するときは二つの誤差ポテンシャルを使い、測度の変動を解の評価に移す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.08986)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.08986v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 2.2, 2.3, 3.1, 4.5, 5.6
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.08986v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
