---
layout: paper
title: Singular sets and collapsing subvarieties in the Chern-Ricci flow
title_ja: Chern–Ricci流の特異集合と潰れる部分多様体
authors: Kefeng Liu, Yang Shen, Liangdi Zhang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We construct finite-time Chern-Ricci flows showing that collapsing complex subvarieties need not detect curvature singularities. On every smooth Fano manifold of complex dimension at least two, the singular set can be nonanalytic while every positive-dimensional subvariety has positive limiting volume. On a fixed projective threefold, we construct a family of flows with prescribed collapsing rational fibers, the same singular set, and the same volume form at each time. We determine which initial metrics in this family are Gauduchon and which fibers collapse under their flows.
topic: differential-geometry
tags:
- fano-varieties
- curvature
arxiv_id: 2612.11047v1
arxiv_url: https://arxiv.org/abs/2612.11047
arxiv_submitted: '2026-12-07'
arxiv_updated: '2026-12-07'
summary: Fano多様体上に、有限時間で特異になりながら、どの正次元部分多様体の体積も正にとどまるHermite計量の流れを構成する。また特異集合と各時刻の体積形式を固定したまま、潰れる有理曲線を変えられる。
abstract_en: ''
summary_en: For a Hermitian initial metric, a curvature singularity need not be accompanied by the collapse of any analytic subvariety. The authors construct flows on smooth Fano manifolds that separate these phenomena. A second construction keeps the volume form fixed in a parameter family while changing which rational fibers collapse.
abstract_ja: 曲率が発散する場所の検出に複素部分多様体の体積だけを用いると、非Kählerな初期計量では失敗する。固定した射影三次元多様体の例では、Gauduchon条件が潰れるファイバーの選択を制限する。
abstract_source_url: https://arxiv.org/abs/2612.11047
license_name: Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
license_url: http://creativecommons.org/licenses/by-nc-nd/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.11047v1](https://arxiv.org/abs/2612.11047)
- **著者:** Kefeng Liu, Yang Shen, Liangdi Zhang
- **初回投稿日:** 2026-12-07
- **最終更新日:** 2026-12-07
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)

## 要約

Chern–Ricci流 $\partial\_t\omega=-\operatorname{Ric}^{\mathrm{Ch}}(\omega)$ について、曲率特異集合 $\Sigma$ と正次元解析部分多様体の体積が消える場所 $\Sigma'$ を比較する。

Fano多様体で反標準類に属するKähler初期形式から出発すると、非正規化流は有限時間で全体積を失う。非定数関数を掛けたHermite初期形式では挙動が異なる。

著者らは正の極限体積を保ったまま特異性を生じさせ、さらに別の構成で同じ特異集合の内部にある潰れの自由度を調べる。

## 主結果

### どこにも体積崩壊がない特異流（Theorem A）

滑らかなFano多様体 $X$、$\dim\_\mathbb C X\ge2$ に適当な空でない真のコンパクト集合 $E$ がある。$\theta\in2\pi c\_1(X)$ をKähler形式、$f\ge0$ を零点集合が $E$ の滑らかな関数とする。十分小さい $\varepsilon>0$ について初期計量 $(f+\varepsilon)\theta$ の流れは $T\_\varepsilon=\varepsilon$ で特異となり、$\Sigma'\_\varepsilon=\varnothing$、$E\subseteq\Sigma\_\varepsilon\subsetneq X$ である。$\Sigma\_\varepsilon$ は解析的集合でなく、$\varepsilon\downarrow0$ で $E$ にHausdorff収束する。

### 同一の体積形式と異なる崩壊ファイバー（Theorem B）

二つの楕円曲線の積 $A$ を底とする $M=\mathbb P^1\times A$ 上で、$y\_A:A\to S^1$、閉集合 $K\subsetneq S^1$、$B\_K=y\_A^{-1}(K)$ を用いる。十分大きい構成パラメータのもと、滑らかな実関数 $\gamma$ を変えても特異時刻は1、$\Sigma=\mathbb P^1\times B\_K$、各時刻の体積形式は共通である。一方で崩壊するのは $p\in B\_K\cap\gamma^{-1}(0)$ 上のファイバーである。初期計量がGauduchonとなるのは $\gamma=c\circ y\_A$ と書ける場合に限る。

## 証明の見取り図

第一の構成ではFano類の代表に掛ける関数の零点集合を選ぶ。第二の構成では体積形式を保つパラメータを計量の交差項に入れ、ファイバーに制限した体積の極限を比較する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.11047)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.11047v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems A, B
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.11047v1
- **確認したライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)
- **source\_scope:** Abstract and Introduction
