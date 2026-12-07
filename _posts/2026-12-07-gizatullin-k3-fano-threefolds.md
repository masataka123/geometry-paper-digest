---
layout: paper
title: Gizatullin's problem for K3 surfaces in Fano threefolds
title_ja: Fano三次元多様体内のK3曲面の自己同型はいつ延長するか
authors: Michela Artebani, Alice Garbagnati, Daniela Paiva
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: 'We formulate and study a version of Gizatullin''s problem for anticanonical K3 surfaces in Fano threefolds: given a smooth K3 surface $S \in |-K_Y|$, we ask which automorphisms of $S$ are induced by birational self-maps of the ambient threefold $Y$. We first describe three geometric settings in which involutions of anticanonical K3 surfaces arise from birational involutions of weak Fano threefolds, namely hyperelliptic anticanonical models, conic bundles, and del Pezzo fibrations of degree one or two. We then study blow-ups of Fano threefolds along curves contained in anticanonical K3 sections and use the volume-preserving Sarkisov program to obtain numerical restrictions on curves that can initiate such birational transformations. As a consequence, when $Y$ has Picard number one and $S$ has Picard number two, we prove that non-regular birational self-maps of $Y$ inducing automorphisms of $S$ can occur for only finitely many Picard lattices of $S$. Finally, we give a complete
  analysis for Aut-general K3 surfaces of Picard number two embedded in $\mathbb{P}^4$ as complete intersections of a quadric and a cubic. Viewing these surfaces as anticanonical sections of three different Fano threefolds, we determine, in terms of the discriminant of their Picard lattice, when their automorphism groups are induced by birational transformations of each ambient threefold.'
topic: algebraic-geometry
tags:
- fano-varieties
- birational-geometry
- calabi-yau-geometry
arxiv_id: 2612.06104v1
arxiv_url: https://arxiv.org/abs/2612.06104
arxiv_submitted: '2026-12-03'
arxiv_updated: '2026-12-03'
summary: 反標準K3曲面の自己同型が周囲のFano三次元多様体の双有理変換から生じる条件を調べる。Picard数二の曲面では格子の判別式が延長を制約し、次数六では周囲の三次元多様体ごとの答えが得られる。
abstract_en: ''
summary_en: An automorphism of an anticanonical K3 section may extend birationally even when it does not extend regularly. The authors construct such extensions from involutions on weak Fano models. They also determine when lattice restrictions rule them out, with an explicit classification in degree six.
abstract_ja: 同じK3曲面の同じ自己同型でも、どのFano三次元多様体に埋め込んだかによって延長の可否は変わる。曲面上の曲線を中心とするブローアップが延長の構成を与え、逆にリンクの最初の中心に対する数値条件が非存在を示す。
abstract_source_url: https://arxiv.org/abs/2612.06104
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.06104v1](https://arxiv.org/abs/2612.06104)
- **著者:** Michela Artebani, Alice Garbagnati, Daniela Paiva
- **初回投稿日:** 2026-12-03
- **最終更新日:** 2026-12-03
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

Gizatullin の問題は、曲面の対称性のうち周囲の空間の変換で説明できるものを問う。ここでは滑らかな反標準因子として埋め込まれた K3 曲面を固定する。

曲面を保つ双有理変換は、周囲の空間で正則な自己同型より多くなりうる。著者らは、二重被覆やファイブレーションに由来する対合によってこの差を具体化する。

反対方向には判別式を使う。曲面上で可能な曲線の数値型が制限されるため、双有理変換を許す Picard 格子は有限個の型に限られる。

## 背景と問題設定

反標準曲面 $S$ 上の曲線 $C$ をブローアップしても、$S$ の狭義変換は $S$ と同型である。三次元の反標準因子の正値性を、曲面上の因子の交点数で調べられることが構成の出発点となる。

## 主結果

### 三つの対合（Theorem 1.1）

滑らかな弱 Fano 三次元多様体上で、反標準写像が次数二、反標準因子が相対豊富な $\mathbb P^2$ 上の円錐曲線束、または一般ファイバーが次数一か二の $\mathbb P^1$ 上の del Pezzo ファイブレーションのいずれかなら、$S$ に対合を誘導する双有理対合が存在する。

### 曲線のブローアップ（Theorem 1.2）

$\operatorname{Pic}(Y)=\mathbb ZH$、$-K\_Y=sH$、$H^3=h$ とし、$C\subset S$ を滑らかな曲線とする。$sH|\_S-C$ が豊富で基点自由かつ超楕円的なら、ブローアップは超楕円的弱 Fano 三次元多様体となり、曲面上の被覆対合が延長する。この因子の平方が二となる条件は $g(C)=(4+2s(H\cdot C)-s^3h)/2$ である。

### 判別式による障害（Theorem 1.3）

$\rho(S)=2$、$r=\operatorname{disc}\operatorname{Pic}(S)$ とすると、
$$
r<-(s^2h-1)^2-2sh\quad\Longrightarrow\quad\operatorname{Bir}(Y,S)=\operatorname{Aut}(Y,S).
$$
この範囲では双有理に延長できる自己同型は正則にも延長できる。

### 次数六の分類（Theorem 1.4）

次数六、Picard 数二の Aut-general な $S$ では、正則な周囲の自己同型の制限像は自明である。双有理な制限が全射となる範囲は、三次超曲面なら $-37\le r<0$ で $r\ne-33$、二次超曲面なら $-76\le r<0$ で $r\notin\lbrace -60,-72,-73\rbrace $、二次と三次の完全交差三次元多様体なら $-16\le r<0$ である。それ以外の範囲では制限像は自明となる。

## 証明の見取り図

体積を保つ Sarkisov リンクの分解を使う。非正則な変換を開始する曲線の次数と種数には厳密な上界があり、これを曲面上の格子に戻して候補を絞る。存在する側では曲面上の線形系の被覆対合や、種数一ファイブレーションのファイバーを保つ対合を構成する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.06104)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.06104v1) — Introduction の主定理とその証明方針。
- **Introduction中で言及された主要結果:** 三つの対合（Theorem 1.1）、曲線のブローアップ（Theorem 1.2）、判別式による障害（Theorem 1.3）、次数六の分類（Theorem 1.4）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.06104v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
