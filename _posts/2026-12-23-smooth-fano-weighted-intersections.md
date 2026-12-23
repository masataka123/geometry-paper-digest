---
layout: paper
title: On the classification of smooth Fano Weighted complete intersections
title_ja: 滑らかなファノ重み付き完全交叉の分類
authors: Muhammad Imran Qureshi
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We provide a complete classification of smooth Fano $n$-folds, $6\le n\le10, $ such that their images under their (sub)-anticanonical embedding can be described as a wellformed weighted complete intersection of some weighted projective space and they are not intersections with a linear cone. In total, we obtain 1180 families of such Fano manifolds by utilizing a combination of algorithmic and theoretical methods.
topic: algebraic-geometry
tags:
- fano-varieties
arxiv_id: 2612.36529v1
arxiv_url: https://arxiv.org/abs/2612.36529
arxiv_submitted: '2026-12-22'
arxiv_updated: '2026-12-22'
summary: 重み付き射影空間内の滑らかなファノ完全交叉について、6次元から10次元までの分類を与える。重みと方程式の次数が一致する線形錐を除き、合計1180族を得る。
abstract_en: We provide a complete classification of smooth Fano $n$-folds, $6\le n\le10, $ such that their images under their (sub)-anticanonical embedding can be described as a wellformed weighted complete intersection of some weighted projective space and they are not intersections with a linear cone. In total, we obtain 1180 families of such Fano manifolds by utilizing a combination of algorithmic and theoretical methods.
summary_en: ''
abstract_ja: 反標準偏極またはその根による埋め込みをもつ well-formed な完全交叉を調べる。指数と余次元を固定した数値的な列挙に、特異点と基点の検討を組み合わせて各次元の族を決定する。
abstract_source_url: https://arxiv.org/abs/2612.36529
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.36529v1](https://arxiv.org/abs/2612.36529)
- **著者:** Muhammad Imran Qureshi
- **初回投稿日:** 2026-12-22
- **最終更新日:** 2026-12-22
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

重み付き射影空間では、同じ次元の完全交叉でも座標の重みと方程式の次数の組合せに大きな自由度がある。どの組が滑らかなファノ多様体を与えるかが本論文の問題である。

著者は従来の4次元と5次元での分類に続き、次の五つの次元を一括して扱う。対象には通常の射影空間内の完全交叉も含まれる。

数える単位は重みと多重次数で指定される族である。一つの族に属する個々の多様体を同型類ごとに数えたものではない。

## 背景と問題設定

$X=X\_{d\_1,\ldots,d\_c}\subset\mathbb P(a\_0,\ldots,a\_N)$ を次数 $d\_j$ の正則列で定める。ある座標を消去できる表示を除くため、全ての $i,j$ について $a\_i\ne d\_j$ を課す。重み付き射影空間の特異な部分と $X$ の交わりも問題になる。

## 主結果

### 次元ごとの分類（Theorem 1.1）

滑らかで well-formed なファノ重み付き完全交叉で、上の非線形錐条件を満たし、反標準束またはその根で埋め込まれたものは、$n=N-c$ が6から10までの順に72族、108族、201族、292族、507族となる。各次元の内訳は Table 1 にある。

この次元範囲では $\mathcal O\_X(1)$ がピカール群を生成し、ファノ指数は随伴公式から

$$
i\_X=\sum\_{i=0}^N a\_i-\sum\_{j=1}^c d\_j
$$

となる。したがって重みと次数の差が同じ候補を、同じ指数の下で比較できる。

## 証明の見取り図

Przyjalkowski と Shramov による制限を利用し、指数と余次元を固定してヒルベルト級数の候補を調べる。数値条件を通過した候補について、周囲の空間の商特異点を避けられるか、線形系の基点集合上でも滑らかさが成り立つかを検討する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.36529)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.36529v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorem 1.1, Table 1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.36529v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
