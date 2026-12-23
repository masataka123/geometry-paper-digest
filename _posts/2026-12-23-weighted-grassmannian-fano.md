---
layout: paper
title: Classification of Fano manifolds in weighted Grassmannians
title_ja: 重み付きグラスマン多様体から得られるファノ多様体の分類
authors: Muhammad Imran Qureshi
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We classify smooth Fano manifolds of dimensions four, five and six arising as well-formed quasilinear complete intersections in weighted projective cones over $\w\Gr(2,5)$. For $2\leq k\leq m-2$, we prove that quasismooth quasilinear complete intersections in weighted projective cones over $\w\Gr(k,m)$ have dimension at most $k(m-k)$. For smooth projective varieties in $\w\Gr(2,5)$ format, we establish an upper bound on the adjunction parameter, reducing the classification to a finite computational search. We obtain precisely $32$ families, comprising $19$ families of sixfolds, eight families of fivefolds and five families of fourfolds. Every fourfold and fivefold family arises by successive weight-one linear sections of a sixfold family, forming Fano ladders of constant coindex.
topic: algebraic-geometry
tags:
- fano-varieties
arxiv_id: 2612.36518v1
arxiv_url: https://arxiv.org/abs/2612.36518
arxiv_submitted: '2026-12-22'
arxiv_updated: '2026-12-22'
summary: 重み付きグラスマン多様体上の錐を用いて構成される滑らかなファノ多様体を分類する。4次元と5次元の全ての族が、6次元の族の重み1の切断として現れる。
abstract_en: We classify smooth Fano manifolds of dimensions four, five and six arising as well-formed quasilinear complete intersections in weighted projective cones over $\w\Gr(2,5)$. For $2\leq k\leq m-2$, we prove that quasismooth quasilinear complete intersections in weighted projective cones over $\w\Gr(k,m)$ have dimension at most $k(m-k)$. For smooth projective varieties in $\w\Gr(2,5)$ format, we establish an upper bound on the adjunction parameter, reducing the classification to a finite computational search. We obtain precisely $32$ families, comprising $19$ families of sixfolds, eight families of fivefolds and five families of fourfolds. Every fourfold and fivefold family arises by successive weight-one linear sections of a sixfold family, forming Fano ladders of constant coindex.
summary_en: ''
abstract_ja: 重み付きの2平面グラスマン多様体に由来する余次元3の形式に対し、随伴に現れる整数の上界から探索を有限化する。4次元から6次元までに得られる32族の間には余指数を保つ関係がある。
abstract_source_url: https://arxiv.org/abs/2612.36518
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.36518v1](https://arxiv.org/abs/2612.36518)
- **著者:** Muhammad Imran Qureshi
- **初回投稿日:** 2026-12-22
- **最終更新日:** 2026-12-22
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

通常の $\mathrm{Gr}(2,5)$ に重みを入れ、その上の重み付き射影錐を方程式で切る。著者は、この構成で得られる滑らかなファノ多様体の族を次元ごとに決定した。

錐の頂点に対応する変数を増やせば、周囲の空間の次元は増える。ところが準滑らかさと切断の次数に関する条件を課すと、切断後の次元には上界がある。

さらに、低次元の族を独立に列挙するだけでは見えない関係がある。重み1の超平面で切る操作によって、6次元から順に全ての族をたどれる。

## 背景と問題設定

対象は $\mathrm{wGr}(2,5)$ のパフィアンによる余次元3の表示をもつ well-formed な準線形完全交叉である。偏極を $\mathcal O\_X(D)=\mathcal O\_X(1)$ とし、$-K\_X\sim\iota\_X D$ と書く。ここで $D$ は豊富なカルティエ因子である。

## 主結果

### 32族と切断の関係（Theorem 1.1）

滑らかなファノ多様体 $X$ の族は、次元 $n=4,5,6$ の順に5族、8族、19族となる。4次元と5次元のどの族も、6次元の族から重み1の切断を繰り返して得られる。随伴公式により、切断で次元と指数がともに1下がり、余指数 $c\_X=n+1-\iota\_X$ は変わらない。

### 探索範囲を定める評価（Propositions 2.4, 2.8）

$2\le k\le m-2$ のとき、$\mathrm{wGr}(k,m)$ 上の錐の準滑らかな準線形完全交叉は $n\le k(m-k)$ を満たす。さらに $(k,m)=(2,5)$ の滑らかな場合、$K\_X\sim\alpha\_X D$ と書くと随伴パラメータ $q$ は

$$
q\le 6n+11+6\max\lbrace \alpha\_X,-1\rbrace
$$

を満たす。ファノの場合は $1\le q\le 6n+5\le41$ となる。

## 証明の見取り図

次元と随伴パラメータを制限し、ヒルベルト級数から重みと切断次数の候補を列挙する。次いで各候補が滑らかな多様体として実現できるかを調べ、重み1の切断で分類表の各族を結び付ける。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.36518)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.36518v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorem 1.1, Propositions 2.4, 2.8
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.36518v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
