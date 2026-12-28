---
layout: paper
title: A sharp second main theorem for entire curves on surfaces
title_ja: 曲面上の整曲線に対する鋭い第二主要定理
authors: Bin Guo, Lei Hou, Song-Yan Xie
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: Let $X$ be a smooth complex projective surface, $D$ a reduced simple normal crossings divisor and $A$ an ample line bundle. We prove that for every $\varepsilon>0$ there is a proper algebraic subset $Z_\varepsilon\supset D$ such that $$ T_{K_X+D}(f,r)\le \overline{N}_D(f,r)+\varepsilon T_A(f,r) $$ for every nonconstant entire curve $f:\mathbb{C}\to X$ with image not contained in $Z_\varepsilon$, outside a set of radii of finite Lebesgue measure. For a Zariski dense curve the error is $o(T_A(f,r))$. Each point of $f^{-1}D$ counts once, even over a crossing. The coefficient one is sharp. No positivity assumption on $K_X+D$ is needed. For a Zariski dense curve, failure of the inequality forces a differential equation. We rescale by area and use a Poisson sample to account for intersections lost at points of concentration. On dense limits, positive excess would force transverse expansion incompatible with the behavior of nearby leaves. On algebraic limits, the equation controls
  contact between branches. To choose the exceptional set before the map, we prove that all but finitely many integral curves $C\not\subset D$ of geometric genus at most one satisfy $$ (K_X+D)\cdot C\le 2g(\widetilde{C})-2+\#\nu_C^{-1}D+\varepsilon A\cdot C, $$ where $\nu_C:\widetilde{C}\to X$ is the normalization followed by inclusion. A sequence of exceptions of unbounded degree would satisfy a common differential equation after passage to a subsequence. Exact averaging on the normalizations preserves both degree and reduced counting. This lets us use the dense case on the limiting maps.
topic: several-complex-variables
tags:
- hyperbolicity
arxiv_id: 2612.40979v1
arxiv_url: https://arxiv.org/abs/2612.40979
arxiv_submitted: '2026-12-24'
arxiv_updated: '2026-12-24'
summary: 複素射影曲面上の整曲線が単純正規交叉因子と出会う点を、重複度を捨てて数える。著者らは Zariski 稠密な整曲線に対して係数 1 の第二主要定理を述べ、さらに代数曲線に像が含まれる場合の例外集合を制御する。
abstract_en: ''
summary_en: An entire curve may have high contact with a boundary divisor at very few points. The authors bound the growth associated with the log canonical class using just those distinct points on the source. They also study how to choose a single algebraic exceptional set when a small multiple of an ample characteristic is allowed as error.
abstract_ja: 対数標準因子の特性関数を、逆像の各点を一度だけ数える計数関数で上から評価する。誤差に任意の小さな正の係数を許せば、整曲線によらず曲面上に共通の例外集合を取れる。種数が高々 1 の代数曲線については、正規化上の交点数を使う不等式が対応する。
abstract_source_url: https://arxiv.org/abs/2612.40979
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.40979v1](https://arxiv.org/abs/2612.40979)
- **著者:** Bin Guo, Lei Hou, Song-Yan Xie
- **初回投稿日:** 2026-12-24
- **最終更新日:** 2026-12-24
- **主分類・副分類:** math.CV（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかな複素射影曲面 $X$ 上で、整曲線 $f:\mathbb C\to X$ が被約単純正規交叉因子 $D$ に出会う頻度を調べる。接触の次数が高くても、二成分の交点を通っても、逆像の一点は一回と数える。

著者らは、像が Zariski 稠密ならば、この数え方で対数標準因子 $K\_X+D$ に対する成長を係数 1 で評価できると述べる。$D$ は空でもよく、$K\_X+D$ の正値性も仮定しない。

像が代数曲線に含まれる場合も、誤差の大きさを指定すると、除くべき曲線を有限個に絞れる。この議論で、種数が高々 1 の曲線族に対する交点不等式が重要になる。

## 背景と問題設定

$A$ を豊富な因子とする。特性関数 $T\_A(f,r)$ は、半径 $t$ の円板上で測った面積を $dt/t$ で積分した量である。計数関数 $\overline N\_D(f,r)$ では、同様の積分の前に $f^{-1}(D)$ の相異なる点を数える。重複度を切り捨てたときに失われる情報をどう補うかが問題となる。

## 主結果

### 稠密な整曲線（Theorem 1.1）

像が Zariski 稠密ならば

$$
T\_{K\_X+D}(f,r)\le \overline N\_D(f,r)+o(T\_A(f,r))
$$

が成り立つ。半径については Lebesgue 測度が有限の例外集合を許す。

### 共通の例外集合（Theorem 1.2）

任意の $\varepsilon>0$ に対し、$D$ を含む真の Zariski 閉集合 $Z\_\varepsilon\subsetneq X$ が存在する。像がその中に含まれないすべての非定数整曲線について

$$
T\_{K\_X+D}(f,r)\le \overline N\_D(f,r)+\varepsilon T\_A(f,r)
$$

を得る。半径の例外集合は $f$ と $\varepsilon$ に依存してよい。

### 代数曲線の交点不等式（Theorem 1.3）

任意の $\theta>0$ に対し、$D$ に含まれず幾何種数 $g\_C\le 1$ の既約被約代数曲線 $C$ は、有限個を除いて

$$
(K\_X+D)\cdot C\le 2g\_C-2+\operatorname{card}(\nu\_C^{-1}(D))+\theta A\cdot C
$$

を満たす。ここで $\nu\_C$ は正規化から $X$ への写像であり、同じ交点に至る異なる枝は区別する。

### 射影平面（Corollary 1.4）

次数 $d\ge 4$ の平面単純正規交叉曲線に対して、共通の例外集合の外で $(d-3-\varepsilon)T\_f\le\overline N\_D$ を得る。係数 $d-3$ は平面の標準因子が $-3$ 次であることに由来する。

## 証明の見取り図

不等式に反する場合に整曲線が満たす微分方程式を導く。面積の集中が起こる部分では尺度を変えて有限面積の極限を取り、標点の取りこぼしを Riemann–Hurwitz の公式と結び付ける。代数曲線の場合には、次数が発散する反例の列に共通の微分方程式を求め、正規化上で平均を取る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.40979)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.40979v1) — §1, pp. 1–19
- **Introduction中で言及された主要結果:** Theorems 1.1–1.3, Corollary 1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.40979v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
