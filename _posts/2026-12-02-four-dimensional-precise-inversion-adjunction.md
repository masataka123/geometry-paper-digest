---
layout: paper
title: Precise inversion of adjunction in dimension four
title_ja: 四次元における精密な逆随伴
authors: Yusuke Nakamura, Kohsuke Shibata
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We prove the precise inversion of adjunction conjecture for minimal log discrepancies on four-dimensional varieties.
topic: algebraic-geometry
tags:
- singularities
- birational-geometry
arxiv_id: 2611.38971v1
arxiv_url: https://arxiv.org/abs/2611.38971
arxiv_submitted: '2026-11-28'
arxiv_updated: '2026-11-28'
summary: 四次元の対とその正規Cartier素因子について、閉点での最小対数的食い違いが随伴の前後で等しいことを示す。指数1被覆と三次元特異点の分類を用いて、局所完全交叉の商の場合へ帰着する。
abstract_en: We prove the precise inversion of adjunction conjecture for minimal log discrepancies on four-dimensional varieties.
summary_en: ''
abstract_ja: 逆随伴は、周囲の空間の特異点を因子上で調べる原理である。本論文は四次元でその数値版を証明し、併せて最小対数的食い違いが1を超える四次元特異点に対する構造定理を導く。
abstract_source_url: https://arxiv.org/abs/2611.38971
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.38971v1](https://arxiv.org/abs/2611.38971)
- **著者:** Yusuke Nakamura, Kohsuke Shibata
- **初回投稿日:** 2026-11-28
- **最終更新日:** 2026-11-28
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

対数標準かどうかを因子に制限して判定する逆随伴には、特異点の強さを数値で比較する精密版がある。著者らが比較するのは、閉点を中心とする付値の対数的食い違いの下限である。

四次元でこの下限が一致することを、値が1未満かどうかで分けて示す。一方のケースは次元に依存せず、他方のケースで三次元Gorenstein標準特異点の分類が働く。

## 背景と問題設定

$S$ を対 $(X,\Delta)$ の正規Cartier素因子とし、$\Delta$ の台に含まれないとする。$x\in S$ での値を比べると周囲の対の値が因子上の値以下であることは知られており、逆向きの評価が問題となる。

## 主結果

### 四次元の精密逆随伴（Theorem 1.3）

$\dim X=4$ なら、任意の閉点 $x\in S$ で
$$
\operatorname{mld}\_x(X,S+\Delta)=\operatorname{mld}\_x(S,\Delta|\_S)
$$
が成り立つ。左辺が1未満の場合は任意次元で同じ等式を得る（Proposition 1.4）。

### 局所完全交叉の有限商（Theorem 1.5）

正規準射影多様体 $X'$ 上の有限群の作用が余次元1で自由であり、$x'$ で $X'$ は局所完全交叉とする。商 $X=X'/G$ 上で上の設定を取り、$x$ が $x'$ の像で $S$ が $x$ でkltなら、同じ等式が成り立つ。群作用と両立する大域的な完全交叉表示を最初から与える必要がなくなる。

### 四次元の指数1被覆（Theorem 1.6）

$X$ が四次元の正規 $\mathbb Q$-Gorenstein多様体で $\operatorname{mld}\_x(X,S)>1$ なら、$x$ における指数1被覆はその上の点で滑らかまたは超曲面特異点である。したがって $X$ はそこで超商特異点をもつ。

## 証明の見取り図

値が1以上の場合には標準修正を経由して周囲の空間を $\mathbb Q$-Gorensteinに帰着する。指数1被覆上の因子に対する三次元の分類から、被覆が滑らかか超曲面となる場合が得られる。そこで有限商に対するTheorem 1.5を適用し、必要な逆向きの評価を回収する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.38971)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.38971v1) — §1、Conjecture 1.2と四次元への帰着。
- **Introduction中で言及された主要結果:** Theorems 1.3, 1.5, 1.6、Proposition 1.4。
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.38971v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
