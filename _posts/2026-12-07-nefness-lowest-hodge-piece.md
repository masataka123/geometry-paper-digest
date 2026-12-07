---
layout: paper
title: On nefness of the lowest piece of Hodge modules
title_ja: 最低次ホッジ成分のネフ性と境界での次数評価
authors: Ze Yun
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $X$ be a smooth projective complex variety, $D=\sum D_i$ a simple normal-crossing divisor, and $V$ a polarizable complex variation of Hodge structure on $X\setminus D$. For the first nonzero Hodge piece of its intermediate Hodge module extension, we give lower bounds for the degrees of quotient line bundles along curves in terms of residue eigenvalues and the degrees of normal bundles of the boundary divisors. The proof uses nearby cycles of twisted Hodge modules along divisors to study restrictions to boundary strata and applies twisted Kodaira-Saito vanishing on curves. In particular it recovers Kawamata's semi-positivity theorem for unipotent variations. We also give geometric examples to show that the lower bound can be achieved.
topic: algebraic-geometry
tags:
- hodge-theory
- positivity
- vector-bundles-sheaves
arxiv_id: 2507.01731v3
arxiv_url: https://arxiv.org/abs/2507.01731
arxiv_submitted: '2025-07-02'
arxiv_updated: '2026-12-03'
summary: ホッジ構造の変動を境界を越えて延長したとき、最低次のホッジ成分の商直線束が曲線上で取りうる次数を下から評価する。境界の留数と法方向の次数が負性の可能性を定量化する。
abstract_en: Let $X$ be a smooth projective complex variety, $D=\sum D_i$ a simple normal-crossing divisor, and $V$ a polarizable complex variation of Hodge structure on $X\setminus D$. For the first nonzero Hodge piece of its intermediate Hodge module extension, we give lower bounds for the degrees of quotient line bundles along curves in terms of residue eigenvalues and the degrees of normal bundles of the boundary divisors. The proof uses nearby cycles of twisted Hodge modules along divisors to study restrictions to boundary strata and applies twisted Kodaira-Saito vanishing on curves. In particular it recovers Kawamata's semi-positivity theorem for unipotent variations. We also give geometric examples to show that the lower bound can be achieved.
summary_en: ''
abstract_ja: 境界に含まれない曲線では最低次ホッジ成分のネフ性が保たれる。境界層の内部では、その層に入る因子を特定し、それぞれの留数固有値を用いて商の次数の最小値を制約する。
abstract_source_url: https://arxiv.org/abs/2507.01731
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2507.01731v3](https://arxiv.org/abs/2507.01731)
- **著者:** Ze Yun
- **初回投稿日:** 2025-07-02
- **最終更新日:** 2026-12-03
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

局所自由層のネフ性は、滑らかな射影曲線へ引き戻した任意の商直線束の次数で調べられる。ホッジ構造の変動の台が開集合なら、その補集合の中の曲線も検査する必要がある。

本論文は境界上と境界外を分け、ネフ性が破れるとすれば、どの方向にどの程度起こりうるかを評価する。

無限遠のモノドロミーがユニポテントなら留数の寄与は零になる。一方で一般のモノドロミーでも、各境界成分がネフなら同じ半正値性を得る。

## 背景と問題設定

滑らかな射影複素多様体の単純正規交差因子の補集合上に偏極可能な複素ホッジ構造の変動を置く。その中間延長に対応するホッジ加群のフィルトレーションで最初に非零となる項を対象とする。

## 主結果

### 曲線上の商の次数（Theorem 1.1）

$f:C\to X$ を滑らかな射影曲線からの射とする。像が境界 $D$ に含まれなければ $f^\ast F\_pM$ はネフである。像がちょうど $k$ 個の成分 $D\_1,\ldots,D\_k$ に含まれる場合、その任意の商直線束 $P$ に対し
$$
\deg P\ge\min\_{\beta\in\Sigma\_I}\sum\_{i=1}^k(-\beta\_i)\deg f^\ast\mathcal O\_X(D\_i)
$$
となる。$\Sigma\_I$ では各 $\beta\_i$ を対応する Deligne 延長の留数固有値 $-1<\beta\_i\le0$ から選ぶ。著者は下界を実現する例も与える。

### 二つのネフ性判定（Corollaries 1.2, 1.3）

モノドロミーがすべてユニポテントなら $F\_pM$ はネフで、川又の半正値性を回復する。各 $D\_i$ がネフであるという別の仮定でも、次数公式の右辺が非負となる。

## 証明の見取り図

ねじれホッジ加群の近接サイクルを使って境界層への制限を解析する。曲線上ではねじれた小平・齋藤消滅を適用し、商直線束の次数に戻す。この方法では境界でのホッジ計量の漸近展開を必要としない。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2507.01731)
- **Introduction:** [PDF](https://arxiv.org/pdf/2507.01731v3) — Introduction の主定理とその証明方針。
- **Introduction中で言及された主要結果:** 曲線上の商の次数（Theorem 1.1）、二つのネフ性判定（Corollaries 1.2, 1.3）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2507.01731v3
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
