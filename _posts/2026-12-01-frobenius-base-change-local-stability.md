---
layout: paper
title: On Base Change of Local Stability in Positive Characteristics
title_ja: 正標数における局所安定性の基底変換とFrobenius判定
authors: Zhi Hu, Runhong Zong
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: "Whether local stability is preserved under base change is a natural and important question in positive characteristic. We show that local stability, understood as log canonicity of the fiber pair $(X,X_c)$ on the whole total space, need not be preserved under base change in positive characteristic. For every prime $p\\geq3$, we construct a non-proper flat family of surfaces with regular total space and smooth closed fiber whose fiber pair is purely log terminal but ceases to be log canonical after the first Frobenius base change.\n  We then give an exact criterion for base-change invariance. Let $X\\to(C,c)$ be a flat family over a smooth curve germ over an algebraically closed field of characteristic $p>0$, with geometrically integral generic fiber. Its fiber pair remains log canonical after every finite dominant smooth-curve base change if and only if it is log canonical after every Frobenius power, including the original stage. In every positive characteristic, a further\
  \ nonproper family of relative dimension $p$, shows that the original pair and the first Frobenius pullback do not suffice. Two additional examples show why preservation of individual discrepancies and eventual prime-to-$p$ fiber multiplicities cannot be assumed.\n  For proper families with geometrically log canonical generic fiber, we prove preservation for surface families in characteristic $p>5$ and for locally complete intersection total spaces in every dimension and characteristic. The existence of a proper counterexample with a non-complete-intersection fourfold total space remains unresolved here."
topic: algebraic-geometry
tags:
- singularities
- positive-characteristic
arxiv_id: 2001.04083v3
arxiv_url: https://arxiv.org/abs/2001.04083
arxiv_submitted: '2020-01-13'
arxiv_updated: '2026-11-28'
summary: 正標数の曲線上の族で、閉ファイバーを境界とした対の対数的標準性がすべての有限基底変換で保たれるかを調べる。全Frobenius段階での確認が必要十分であり、最初の一段まででは一般に足りない。
abstract_en: ''
summary_en: Hu and Zong examine the total-space singularities of a family over a curve germ after changing the base. They detect universal preservation by following one family along its entire Frobenius tower. Explicit nonproper families distinguish this test from its first stages.
abstract_ja: 非固有な曲面族では、正則な全空間と滑らかな閉ファイバーから始めても、最初のFrobenius引き戻しで対数的標準性が失われる。著者らは純非分離な塔と分離被覆における付値の比較から、任意の有限被覆を検出する条件を与える。
abstract_source_url: https://arxiv.org/abs/2001.04083
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2001.04083v3](https://arxiv.org/abs/2001.04083)
- **著者:** Zhi Hu, Runhong Zong
- **初回投稿日:** 2020-01-13
- **最終更新日:** 2026-11-28
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかな曲線の一点で族を眺めるとき、閉ファイバーを全空間上の境界として特異点を測る方法がある。この対が対数的標準であるという条件は、基底曲線を有限被覆に取り替えると失われ得る。

HuとZongは、固定した族について調べるべき被覆を逆Frobeniusねじりの列まで絞る。各段階では正規化したモデルで代用せず、実際のファイバー積における対を判定する。

非固有な例では元の対と最初の引き戻しの両方が試験を通っても十分ではない。一方、固有性と一般ファイバーの幾何学的な対数的標準性が加わる場合には別の保存定理がある。

## 背景と問題設定

代数閉体の標数を $p>0$ とし、滑らかな整曲線の芽 $C$ 上の平坦分離な族 $X$ をとる。$X$ は整で本質的有限型、一般ファイバーは幾何学的に整とする。閉ファイバー $D$ はスキームとして取り、対数的標準性には全空間の正規性と対数標準因子の有理Cartier性を含める。

## 主結果

### 任意の基底変換を検出する塔（Theorem 1.1）

$X\_n=X\times\_C C^{1/p^n}$ の閉ファイバーを $D\_n$ とする。すべての有限支配的な滑らかな曲線の芽による基底変換後に対が対数的標準であることと、
$$
(X\_n,D\_n)\text{ が対数的標準}\qquad\text{すべての }n\ge0
$$
は同値である。純非分離な全被覆だけを試す条件とも同値であり、固有性や相対次元の上界を課さない。

### 激しい分岐と反例（Corollary 1.3、序論の例）

純非分離な全引き戻しで条件が成立すれば、激しく分岐する分離次数 $p$ の被覆でも保たれる。一方、各 $p\ge3$ で、元の対が純対数的端末でありながら最初のFrobenius基底変換で対数的標準でなくなる非固有な曲面族がある。

## 証明の見取り図

分離被覆後に負の対数的食い違いをもつ因子があると仮定する。高さ一の葉層の随伴公式を通じてFrobenius塔に持ち上げると、この食い違いは負の無限大へ向かう。他方、分離被覆の分岐指数と不同指数（different exponent）を区別して計算すると、元の塔の対数的標準性から同じ量に一様下界が得られる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2001.04083)
- **Introduction:** [PDF](https://arxiv.org/pdf/2001.04083v3) — 第1節、pp. 2–5
- **Introduction中で言及された主要結果:** Theorem 1.1、Corollary 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2001.04083v3
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
