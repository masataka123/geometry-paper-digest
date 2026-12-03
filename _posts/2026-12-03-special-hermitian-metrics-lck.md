---
layout: paper
title: On the existence of special Hermitian metrics on lcK manifolds
title_ja: 局所共形ケーラー多様体における特殊エルミート計量の共存
authors: Giovanni Gentili, Alexandra Otiman
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We prove that a compact locally conformally K\" ahler (lcK) manifold cannot admit strongly Gauduchon metrics, unless it is K\" ahler, in particular it cannot admit balanced metrics. Moreover, we give more evidence towards the incompatibility between locally conformally K\" ahler metrics and SKT metrics in complex dimension $\geq 3$, by proving that Kato manifolds and lcK with potential manifolds cannot admit SKT metrics.
topic: differential-geometry
tags:
- positivity
- pluripotential-theory
arxiv_id: 2612.03955v1
arxiv_url: https://arxiv.org/abs/2612.03955
arxiv_submitted: '2026-12-02'
arxiv_updated: '2026-12-02'
summary: コンパクトな厳密局所共形ケーラー多様体は強Gauduchon計量をもたず、特にbalanced計量ももたない。SKT計量に対してはKato多様体やポテンシャルをもつ場合に排除結果を与える。
abstract_en: We prove that a compact locally conformally K\" ahler (lcK) manifold cannot admit strongly Gauduchon metrics, unless it is K\" ahler, in particular it cannot admit balanced metrics. Moreover, we give more evidence towards the incompatibility between locally conformally K\" ahler metrics and SKT metrics in complex dimension $\geq 3$, by proving that Kato manifolds and lcK with potential manifolds cannot admit SKT metrics.
summary_en: ''
abstract_ja: 局所的にケーラー計量に共形であることは、大域的に異なる種類のエルミート計量を許すか。Lee形式に伴う曲率をすべてのGauduchon計量と組み合わせることで、計量の共存に障害を与える。
abstract_source_url: https://arxiv.org/abs/2612.03955
license_name: CC0 1.0 Universal
license_url: http://creativecommons.org/publicdomain/zero/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.03955v1](https://arxiv.org/abs/2612.03955)
- **著者:** Giovanni Gentili, Alexandra Otiman
- **初回投稿日:** 2026-12-02
- **最終更新日:** 2026-12-02
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [CC0 1.0 Universal](http://creativecommons.org/publicdomain/zero/1.0/)

## 要約

一つの計量が二つの微分条件を満たす問題と、同じ複素多様体上の二つの別々の計量がそれぞれの条件を満たす問題は異なる。本論文が扱うのは後者である。

著者らは強Gauduchon条件との非両立性を一般に示す。SKT条件に関する結論には、多様体や局所共形ケーラー構造に追加仮定がある。

## 背景と問題設定

Lee形式 $\theta$ の類が非零となる厳密lcK構造を考える。balanced条件は $d\omega^{n-1}=0$、SKT条件は $dd^c\omega=0$ であり、次元が上がると区別が重要になる。

## 主結果

### 全Gauduchon計量との正の対（Theorem 1.1）

複素次元 $n\ge2$ のコンパクト厳密lcK多様体では、任意のGauduchon計量 $\omega\_G$ に対して
$$
\int\_X d^c\theta\wedge\omega\_G^{n-1}>0 .
$$
これから非零の正の完全カレントが得られ、強Gauduchon計量、とりわけbalanced計量の存在が排除される。

### SKT計量への適用

次元3以上のKato多様体およびポテンシャルをもつ厳密lcK多様体ではSKT計量も存在しない。この主張の適用範囲は強Gauduchon計量に対する結論より狭い。

## 証明の見取り図

最小固有値の補助方程式とlcK構造に固有の積分評価を用いて、ある点で曲率形式の半正値性を得る。共形変換でGauduchon計量との対の正値性に移し、Lamariの判定で擬有効性に結びつける。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.03955)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.03955v1) — Introduction（§1、Theorem 1.1 とSKT計量への応用）。
- **Introduction中で言及された主要結果:** 全Gauduchon計量との正の対（Theorem 1.1）、SKT計量への適用
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.03955v1
- **確認したライセンス:** [CC0 1.0 Universal](http://creativecommons.org/publicdomain/zero/1.0/)
- **source\_scope:** Abstract and Introduction
