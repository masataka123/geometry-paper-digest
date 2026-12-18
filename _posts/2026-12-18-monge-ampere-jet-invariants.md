---
layout: paper
title: Monge-Ampere invariants and the classification of plurisubharmonic singularities
title_ja: Monge–Ampère質量による多重劣調和特異点の分類
authors: Pham Hoang Hiep
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: We associate to each plurisubharmonic germ a countable system of radial and jet Monge-Ampere masses. Two germs in the Lelong closure of analytic singularities have the same invariants if and only if their Lelong orbit pseudodistance is zero. We obtain a complete system of invariants of complex space germs, including nonreduced germs, in terms of equalities between Monge-Ampere masses. We construct families of germs having the same multiplier ideals as the logarithm of the Euclidean norm. For any germ in the Lelong closure of analytic singularities and any positive constant, the residual mass of its maximum with the corresponding positive multiple of a member of such a family is constant on that family. No countable family of universally measurable real-valued invariants separates their equivalence classes modulo zero Lelong orbit pseudodistance.
topic: several-complex-variables
tags:
- pluripotential-theory
- singularities
- multiplier-ideals-extension
- complex-analytic-spaces
arxiv_id: 2612.27092v1
arxiv_url: https://arxiv.org/abs/2612.27092
arxiv_submitted: '2026-12-16'
arxiv_updated: '2026-12-16'
summary: 多重劣調和関数の芽の特異性を、動径方向と有限ジェットを使った可算個の質量で測る。解析的特異点のLelong閉包ではこのデータが座標変換を許した擬距離零の類を決定する。
abstract_en: ''
summary_en: Radial truncation records how much Monge–Ampère mass remains at the origin. Hiep supplements this information with tests drawn from finite jets of ideals. These tests distinguish orbit classes in the Lelong closure of analytic singularities, whereas a larger class exhibits a measurable classification obstruction.
abstract_ja: 動径的な切断だけでは区別できない特異点を、イデアルを使うジェット質量が識別する。一方、乗数イデアルを固定したより広いクラスでは、可算個の普遍可測な実数値不変量による分類には限界がある。
abstract_source_url: https://arxiv.org/abs/2612.27092
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.27092v1](https://arxiv.org/abs/2612.27092)
- **著者:** Pham Hoang Hiep
- **初回投稿日:** 2026-12-16
- **最終更新日:** 2026-12-16
- **主分類・副分類:** math.CV（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

原点で特異性をもつ多重劣調和関数を比較するとき、座標の取り方によらない数値でどこまで区別できるだろうか。Lelong数や残余質量だけでは同じ値を取る異なる特異性がある。

著者は球対称な重みで切った質量と、有限ジェットから作る重みで切った質量を合わせる。解析的特異点をLelong擬距離で閉じた範囲では、この可算個の数値が完全な判定を与える。

一方、すべての正の倍率で乗数イデアルが一致するという条件を課しても、同様の可測な分類が不可能になる族がある。

## 背景と問題設定

$\mathbb C^n$ の原点で $g=\log|z|$ とする。二つの芽 $u,v$ に対し、$u+h\leq v$ かつ $v+h\leq u$ を満たす非正の多重劣調和関数の芽 $h$ を考える。このとき

$$
\delta(u,v)=\inf\_h\nu(h,0),\qquad
\rho(u,v)=\inf\_{F\in\operatorname{Bih}(\mathbb C^n,0)}\delta(u,v\circ F)
$$

と定める。後者は座標変換を許すので、特定の座標で比較した場合より小さくなり得る。

## 主結果

### 質量の一致と擬距離（Theorem A）

解析的特異点の $\delta$ に関する閉包 $B\_n$ では

$$
\mathcal L(u)=\mathcal L(v)\quad\Longleftrightarrow\quad\rho(u,v)=0
$$

が成り立つ。$\mathcal L$ は正の有理数 $a$ に対する動径質量 $e\_n(\max(u,ag))$ と、有理数倍した芽のジェット質量からなる。ここで $e\_n$ は原点での残余Monge–Ampère質量である。

一方、$n\geq2$、$c>1$、$1<M\leq c^{n-1}$ とする。$v\geq cg-O(1)$、$e\_n(v)=M$ で全倍率の乗数イデアルが $g$ と等しい芽の中には、可算個の普遍可測な実数値不変量では $\rho=0$ の類を分離できない族がある。

### 四次ジェットが検出する差（Theorem B）

複素次元2で $2g-O(1)\leq u\_s\leq g$、$\nu(u\_s,0)=1$、$e\_2(u\_s)=5/3$ となる族を構成する。動径質量はすべて一定で、三次以下のジェットによる質量も一致する。それでも四次ジェットの質量 $e\_{(5,1,j)}(4u\_s)$ を動かすとパラメータ列 $s$ を復元できる。第4項だけが異なる二つの芽の距離は $\rho=\delta=15/136$ である。

### 複素空間の芽への応用（Corollaries 1.4, 1.5）

被約な芽では最小埋め込みの次元と定義イデアルから得る質量データが完全不変量となる。非被約の場合、極小生成系 $f\_1,\ldots,f\_k$ が $k\geq2$ 個なら補助変数を導入し、$f\_I=\sum\_i y\_i f\_i$ と $K\_I=(y\_1 f\_I,\ldots,y\_k f\_I)$ に対するデータを使う。

## 証明の見取り図

極大イデアルを $\mathfrak m$ とし、$\mathfrak m/\mathfrak m^\ell$ の部分空間から $\mathfrak m^\ell$ を含むイデアルを作る。Grassmann多様体の可算開基ごとに部分空間と座標変換を動かして質量の上限を取る。座標不変性を保ちながら、イデアルの整閉包を座標変換を除いて捉える仕組みである。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.27092)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.27092v1) — §1, pp. 1–8
- **Introduction中で言及された主要結果:** Theorems A, B、Corollaries 1.4, 1.5
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.27092v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
