---
layout: paper
title: Calabi flow with bounded $L^p$ scalar curvature
title_ja: スカラー曲率の積分評価によるCalabi流の延長と収束
authors: Haozhao Li, Linwei Zhang, Kai Zheng
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: In this paper, we show that the Calabi flow can be extended as long as the $L^p$ scalar curvature is uniformly bounded for some $p>n$, and on a compact extremal Kähler manifold the Calabi flow with uniformly bounded $L^p(p>n)$ scalar curvature exists for all time and converges exponentially fast to an extremal Kähler metric.
topic: differential-geometry
tags:
- csck-extremal-kahler-metrics
- curvature
arxiv_id: 2312.05816v3
arxiv_url: https://arxiv.org/abs/2312.05816
arxiv_submitted: '2023-12-10'
arxiv_updated: '2026-11-27'
summary: コンパクトKähler多様体上のCalabi流で、複素次元より大きい指数についてスカラー曲率の積分ノルムが一様有界なら、有限時刻を越えて流れを延長できる。極値計量の存在などを仮定すると修正流の指数収束も従う。
abstract_en: ''
summary_en: Li, Zhang and Zheng control the evolving Kähler metric through an integral estimate on scalar curvature. Their threshold uses the complex dimension. They also identify hypotheses under which the modified flow approaches an extremal representative at an exponential rate.
abstract_ja: 点ごとのスカラー曲率上界を、動く計量で測った積分上界に緩める。著者らはスカラー曲率型の楕円方程式から計量の両側評価を得て、有限時間特異点の排除と長時間挙動の解析に用いる。
abstract_source_url: https://arxiv.org/abs/2312.05816
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2312.05816v3](https://arxiv.org/abs/2312.05816)
- **著者:** Haozhao Li, Linwei Zhang, Kai Zheng
- **初回投稿日:** 2023-12-10
- **最終更新日:** 2026-11-27
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

Calabi流はKähler類を保ちながらスカラー曲率の偏りに応じて計量を変形する。有限時間で解が滑らかに延長できなくなるなら、どの量にその兆候が現れるかが問題となる。

本論文が監視するのは曲率テンソル全体ではなく、スカラー曲率の積分ノルムである。指数が複素次元より大きければ、スカラー曲率の大きな領域があっても、そのノルムの一様評価から流れを延長できる。

極値計量を許す類などでは、対称性をそろえた初期値からの修正流が極値計量に近づく速さも分かる。臨界指数ちょうどの場合の延長までは述べていない。

## 背景と問題設定

ポテンシャル $\varphi$ による計量を $\omega\_\varphi=\omega\_g+i\partial\bar\partial\varphi$ と書く。Calabi流は $\partial\_t\varphi=R(\omega\_\varphi)-\bar R$ で与えられる。従来の延長判定にはスカラー曲率そのものの一様上界を使うものがあった。

## 主結果

### 楕円型方程式の計量評価（Theorem 1.1）

複素次元 $n\ge2$ のコンパクトKähler多様体上で $\omega\_\varphi^n=e^F\omega\_g^n$、$\sup\varphi=0$、$\Delta\_\varphi F=-f+\operatorname{tr}\_\varphi\eta$ を満たす滑らかな解をとる。$p>n$ とし、エントロピー $\int F\omega\_\varphi^n$ の上界、$\eta$ のノルム、動く計量に関する $f$ の $L^p$ ノルムを制御すると、
$$
C^{-1}\omega\_g\le\omega\_\varphi\le C\omega\_g
$$
を得る。さらに $F$ の $W^{2,p}$ ノルム、$\varphi$ の $C^{2,\beta}$ ノルムもある $\beta>0$ について有界になる。

### 有限時間での延長（Theorem 1.2）

$T<\infty$ に対し、ある $p>n$ で
$$
\sup\_{0\le t<T}\Vert R(\omega\_{\varphi(t)})\Vert\_{L^p(\omega\_{\varphi(t)})}<\infty
$$
ならば、Calabi流は $T$ を越えて延長する。

### 修正流の指数収束（Theorem 1.3）

類が極値計量をもつか論文所定のproperness条件を満たし、初期ポテンシャルが極値ベクトル場から定まる対称性をもつとする。最大存在区間で同じ曲率評価が成り立つと、修正Calabi流は全時間存在し極値計量に指数収束する。

## 証明の見取り図

体積密度で定数を制御できるSobolev不等式を使い、まず $\lvert\nabla F\rvert^2$ の積分評価を改善する。これを $\omega\_\varphi$ の背景計量に対するトレースの上界へ変換する段階で $p>n$ が効く。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2312.05816)
- **Introduction:** [PDF](https://arxiv.org/pdf/2312.05816v3) — 第1節、pp. 2–4
- **Introduction中で言及された主要結果:** Theorems 1.1–1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2312.05816v3
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
