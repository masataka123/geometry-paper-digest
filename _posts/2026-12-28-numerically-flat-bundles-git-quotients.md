---
layout: paper
title: On Numerically Flat Bundles on GIT Quotients
title_ja: GIT 商上の数値的平坦ベクトル束
authors: Arjun Paul
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $k$ be an algebraically closed field. Let $G$ be a connected reductive affine algebraic group over $k$ acting on a connected smooth projective $k$--variety $X$, and let $X/\!\!/{G}$ be the GIT quotient of $X$ with respect to a $G$--linearized ample line bundle whose semistable locus is non-empty. In arbitrary characteristic, we construct a fully faithful exact tensor functor from the category of numerically flat vector bundles on $X/\!\!/{G}$ to that on $X$, and show that the induced homomorphism of $S$--fundamental group-schemes is faithfully flat. When $\rm{Char}(k) = 0$, we show that this functor is an equivalence of categories, and hence the $S$--fundamental group-schemes of $X$ and $X/\!\!/{G}$ are isomorphic. As an application, we determine the $S$--fundamental group-schemes of the moduli spaces of semistable principal $G$--bundles on a smooth complex projective curve of genus at least $2$.
topic: algebraic-geometry
tags:
- vector-bundles-sheaves
- fundamental-groups
- moduli
arxiv_id: 2612.41353v1
arxiv_url: https://arxiv.org/abs/2612.41353
arxiv_submitted: '2026-12-24'
arxiv_updated: '2026-12-24'
summary: 滑らかな射影多様体とその GIT 商の数値的平坦ベクトル束を比較する。標数零で両者の圏が同値になることを示し、曲線上の半安定主束のモジュライ空間の S 基本群スキームを計算する。
abstract_en: Let $k$ be an algebraically closed field. Let $G$ be a connected reductive affine algebraic group over $k$ acting on a connected smooth projective $k$--variety $X$, and let $X/\!\!/{G}$ be the GIT quotient of $X$ with respect to a $G$--linearized ample line bundle whose semistable locus is non-empty. In arbitrary characteristic, we construct a fully faithful exact tensor functor from the category of numerically flat vector bundles on $X/\!\!/{G}$ to that on $X$, and show that the induced homomorphism of $S$--fundamental group-schemes is faithfully flat. When $\rm{Char}(k) = 0$, we show that this functor is an equivalence of categories, and hence the $S$--fundamental group-schemes of $X$ and $X/\!\!/{G}$ are isomorphic. As an application, we determine the $S$--fundamental group-schemes of the moduli spaces of semistable principal $G$--bundles on a smooth complex projective curve of genus at least $2$.
summary_en: ''
abstract_ja: 商写像が半安定点にしか定義されていなくても、有理写像のグラフを使って数値的平坦束の引き戻しを全空間に定義できる。任意標数でこの関手は充満忠実となる。標数零では商への降下も可能になり、S 基本群スキームが一致する。
abstract_source_url: https://arxiv.org/abs/2612.41353
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.41353v1](https://arxiv.org/abs/2612.41353)
- **著者:** Arjun Paul
- **初回投稿日:** 2026-12-24
- **最終更新日:** 2026-12-24
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

ベクトル束とその双対がともにネフであるとき、その束を数値的平坦という。こうした束の圏 $\operatorname{NF}(X)$ と一点でのファイバー関手から、S 基本群スキーム $\pi\_1^S(X,x)$ が定まる。

GIT 商 $Q$ への写像は一般に $X$ の半安定部分 $U$ にしか定義されない。著者は有理写像のグラフを経由し、商上の束を $X$ 全体に引き戻す。

標数零では $X$ 上の数値的平坦束がすべてこの方法で得られ、対応する商上の束は同型を除いて一意である。正標数での本質的全射性は未解決とされる。

## 背景と問題設定

代数閉体上の連結な滑らかな射影多様体 $X$ に連結簡約アフィン代数群 $G$ が作用するとする。$G$ 線形化された豊富な直線束について $U$ は空でないとし、商写像を $q:U\to Q$ と書く。エタール基本群の比較だけから数値的平坦束の降下が従うわけではない。

## 主結果

### 任意標数での引き戻し（Theorem 1.1）

有理写像 $r:X\dashrightarrow Q$ に対し、グラフの閉包の正規化からの射影を $p:Z\to X$、$f:Z\to Q$ とすると、

$$
r^\natural=p\_\ast f^\ast :\operatorname{NF}(Q)\longrightarrow\operatorname{NF}(X)
$$

は充満忠実な完全テンソル関手で、像は部分対象と商に関して閉じる。従って $x\in U$ で $\pi\_1^S(X,x)\to\pi\_1^S(Q,q(x))$ は忠実平坦となる。正標数では Frobenius 引き戻しと可換である。

### 標数零での同値（Theorem 1.2）

標数零では $r^\natural$ は圏同値であり、S 基本群スキームの射は同型となる。$U$ 上で同型となる滑らかな射影的解消を用いれば、逆関手は $f\_\ast p^\ast $ で与えられる。

### 主束のモジュライ空間（Theorem 1.3）

種数二以上の滑らかな連結複素射影曲線 $C$ と位相型 $\delta$ を固定する。$A=G/[G,G]$ への構造群の変更は
$$
\pi\_1^S(M\_G^\delta(C),[E])\simeq
\pi\_1^S(J\_A^{\bar\delta}(C),\varphi([E]))
$$
を誘導する。右辺は $A$ 束のモジュライ空間の群であり、$G$ が半単純ならば空間は一点となる。このとき主束のモジュライ空間上の数値的平坦束はすべて自明である。

## 証明の見取り図

固有射に沿う部分対象の降下と双有理射に沿う束の降下を使い、グラフのモデルによらない引き戻しを構成する。標数零では、klt 型の複素射影多様体の間の全射が位相的基本群の同型を誘導すれば S 基本群スキームの同型も誘導するという比較定理を用いる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.41353)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.41353v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.1–1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.41353v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
