---
layout: paper
title: Non-rigidity of normal surface singularities
title_ja: 正規曲面特異点の非剛性
authors: Bingyi Chen, Wenchuan Hu, Peihan Wu, Stephen S.-T. Yau
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.AC
- math.CV
arxiv_abstract: This paper presents a proof of a long-standing conjecture that there are no rigid normal surface singularities.
topic: algebraic-geometry
tags:
- singularities
- complex-analytic-spaces
arxiv_id: 2612.41770v1
arxiv_url: https://arxiv.org/abs/2612.41770
arxiv_submitted: '2026-12-25'
arxiv_updated: '2026-12-25'
summary: 正規な複素曲面の特異点には必ず非自明な一次変形があるという予想を扱う。著者らは剛性を仮定すると一般超平面切断が滑らかになることを用いて矛盾を導く。
abstract_en: ''
summary_en: The authors ask whether a singular point of a normal complex surface can have only trivial deformations. They trace the consequences of rigidity for differential forms on the punctured surface. Their argument leads to a smoothness criterion for a general hyperplane section that contradicts singularity of the original germ.
abstract_ja: 穿孔近傍の微分形式を解消空間に延長する問題を、標準加群の自由性と結び付ける。著者らは、この議論と曲線の正規化上の留数判定から、任意の正規複素曲面特異点で一次変形空間が消えないと主張する。
abstract_source_url: https://arxiv.org/abs/2612.41770
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.41770v1](https://arxiv.org/abs/2612.41770)
- **著者:** Bingyi Chen, Wenchuan Hu, Peihan Wu, Stephen S.-T. Yau
- **初回投稿日:** 2026-12-25
- **最終更新日:** 2026-12-25
- **主分類・副分類:** math.AG（主分類）、math.AC, math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

特異点の近くで複素空間の構造を少し変えても、常に元の空間との直積しか得られないとき、その芽は剛である。滑らかな芽は剛だが、特異点にも剛なものがある。

著者らが取り上げるのは、正規な複素曲面では特異点が剛になることはないという予想である。特異点を除いた滑らかな部分の標準束と微分形式が議論の中心になる。

結論は一次の段階ですでに非自明な変形が存在するというものである。この変形が滑らかな曲面への平滑化を与えるかどうかは別の問題である。

## 背景と問題設定

三次元以上の孤立商特異点は Schlessinger の定理により剛である。二次元でも $\mathbb C^4$ 内で横断的に交わる二平面の和集合は非正規で剛な例を与える。次元二と正規性の双方が予想に必要となる。

## 主結果

### 一次変形空間の非消滅（Theorem 1.1）

正規複素曲面の特異点 $(X,x)$ に対し、著者らは

$$
T^1\_{(X,x)}\ne 0
$$

を示す。左辺は $\operatorname{Spec}(\mathbb C[\epsilon]/(\epsilon^2))$ 上の一次無限小変形の同型類からなる空間である。その消滅は剛性と同値である。

## 証明の見取り図

$T^1\_{(X,x)}=0$ と仮定し、$U=X\setminus\lbrace x\rbrace $ とおく。$K\_U$ に値を取る正則一次形式の記述を使い、$U$ 上の正則一次形式を適切な解消 $Y$ に延ばす。例外サイクル上の双対性と形式関数定理から制限写像 $H^1(Y,\Omega\_Y^1)\to H^1(U,\Omega\_U^1)$ が零になる。従って $K\_U$ の Atiyah 類が消え、正則接続を得る。

標準加群の生成元を共変微分することで標準加群の自由性を導き、一次形式を $X$ 上の Kähler 微分に延長する。最後に一般超平面切断の正規化上で Rosenlicht の留数判定を用いると、切断が $x$ で滑らかとなり矛盾する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.41770)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.41770v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorem 1.1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.41770v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
