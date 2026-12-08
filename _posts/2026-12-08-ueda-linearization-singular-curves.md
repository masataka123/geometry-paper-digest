---
layout: paper
title: Ueda-type linearization for singular curves
title_ja: 特異曲線の近傍における上田型線形化
authors: Takayuki Koike
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
- math.AG
arxiv_abstract: We give a generalization of Ueda's linearization theorem to connected compact reduced curves, possibly singular, with unitary flat normal line bundles in non-singular complex surfaces. The proof uses Hermite's interpolation formula to extend holomorphic functions from a curve with $L^\infty$ estimates on suitably chosen neighborhoods of singular points.
topic: several-complex-variables
tags:
- singularities
arxiv_id: 2612.09133v1
arxiv_url: https://arxiv.org/abs/2612.09133
arxiv_submitted: '2026-12-05'
arxiv_updated: '2026-12-05'
summary: 非特異複素曲面内の連結なコンパクト被約曲線について、近傍の定義関数を定数倍で貼れる条件を調べる。法束が捩れの場合とDiophantine条件を満たす場合に、無限型という条件が解析的線形化を特徴づける。
abstract_en: ''
summary_en: A flat normal bundle determines a linear model for changes of transverse coordinates. Koike asks when defining functions for a reduced curve in a smooth surface actually realize that model. Local interpolation estimates make it possible to handle singular points in two arithmetic regimes.
abstract_ja: 特異点をもつ曲線から近傍へ関数を延長する際の一様評価を構成し、滑らかな曲線に対する上田理論を拡張する。有限位数の法束の場合には多重ファイバーの存在も同値となる。
abstract_source_url: https://arxiv.org/abs/2612.09133
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.09133v1](https://arxiv.org/abs/2612.09133)
- **著者:** Takayuki Koike
- **初回投稿日:** 2026-12-05
- **最終更新日:** 2026-12-05
- **主分類・副分類:** math.CV（主分類）; math.AG
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

曲線に沿う横方向の一次の貼り合わせは法束で決まる。高次の項を座標変換で有限の各次数まで消せても、その変換が正則な定義関数に収束するかは別問題である。

本論文は連結コンパクト被約曲線 $C$ を非特異曲面 $S$ に埋め込んだ場合を扱う。法束の算術的性質によって、無限型という高次の障害の消滅から、近傍で実際に定義関数が線形に貼れることを導く。

特異曲線からの関数延長を一様に評価することが、滑らかな曲線の場合との技術的な違いである。

## 主結果

### 有限位数の法束（Theorem 1.1）

$N\_{C/S}$ がユニタリ平坦な直線束の群で位数 $m$ をもつとする。無限型であること、近傍の定義関数を $u\_j=t\_{jk}u\_k$、$t\_{jk}^m=1$（局所定数）で貼れること、近傍から単位円板への固有全射正則写像 $f$ で $f^\ast (0)=mC$ となるものが存在することは同値である。最後の等式は因子としての重複度を指定する。

### 非捩れの場合の線形化（Theorem 1.2）

各点で局所既約で、ユニタリ平坦な法束が論文のDiophantine条件を満たすとき、無限型であることと $U(1)$ 値の局所定数を遷移関数にもつ定義系の存在とは同値である。滑らかな曲線にも反例があるため算術条件を単に外すことはできない。

## 証明の見取り図

特異点のまわりでHermiteの補間公式を用い、曲線上の正則関数に上限ノルムを制御した延長を作る。局所完全交叉を対象とする一般の判定（Theorem 3.4）を適用するため、こうした評価に適した被覆と定義系を構成する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.09133)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.09133v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2, 3.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.09133v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
