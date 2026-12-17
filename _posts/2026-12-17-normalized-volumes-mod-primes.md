---
layout: paper
title: Normalized volumes and reduction modulo primes
title_ja: 正規化体積と素数を法とする還元
authors: Tran Nam Trung, Hoang Le Truong
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.AC
arxiv_abstract: Let $x\in(X,\Delta)$ be a complex klt singularity with real boundary. We prove the conjecture of Li, Liu and Xu that the Frobenius volumes of its reductions tend to its normalized volume as the residue characteristic tends to infinity. On a fixed dense open subset of the base, the convergence is uniform and each Frobenius volume is at most the normalized volume. The same statements hold over the finite residue fields. For each prescribed error, ideals of uniformly bounded colength suffice to approximate the Frobenius volumes. We deduce a lower bound for the $F$-signature. For a log Fano pair of dimension $n$ with rational boundary and stability threshold $\delta$, we prove the sharp bound $\liminf_{p\to\infty}\alpha_F\ge\min\{1,\delta\}/(n+1)$ and give sharp bounds for the volume ratio of its cone. At the vertex of the cone over a smooth cubic fourfold, $e(I)\rm{fpt}(I)^5\ge 729$ for every $\frak m$-primary ideal $I$ of order at most $b_0$, provided the characteristic is
  sufficiently large in terms of $b_0$ alone.
topic: algebraic-geometry
tags:
- singularities
- positive-characteristic
- k-stability
- fano-varieties
arxiv_id: 2612.24832v1
arxiv_url: https://arxiv.org/abs/2612.24832
arxiv_submitted: '2026-12-15'
arxiv_updated: '2026-12-15'
summary: 複素klt特異点の正規化体積が正標数への還元から復元できることを示す。イデアル全体にわたる下限を一様に近似し、対数的Fano対の安定性閾値と正標数の不変量を結び付ける。
abstract_en: Let $x\in(X,\Delta)$ be a complex klt singularity with real boundary. We prove the conjecture of Li, Liu and Xu that the Frobenius volumes of its reductions tend to its normalized volume as the residue characteristic tends to infinity. On a fixed dense open subset of the base, the convergence is uniform and each Frobenius volume is at most the normalized volume. The same statements hold over the finite residue fields. For each prescribed error, ideals of uniformly bounded colength suffice to approximate the Frobenius volumes. We deduce a lower bound for the $F$-signature. For a log Fano pair of dimension $n$ with rational boundary and stability threshold $\delta$, we prove the sharp bound $\liminf_{p\to\infty}\alpha_F\ge\min\{1,\delta\}/(n+1)$ and give sharp bounds for the volume ratio of its cone. At the vertex of the cone over a smooth cubic fourfold, $e(I)\rm{fpt}(I)^5\ge 729$ for every $\frak m$-primary ideal $I$ of order at most $b_0$, provided the characteristic is sufficiently
  large in terms of $b_0$ alone.
summary_en: ''
abstract_ja: 実境界を許すklt対について、固定した稠密開集合上でFrobenius体積が正規化体積に一様に収束することを示す。有限剰余体上でも比較が成り立つ。応用としてF符号数の上下界、対数的Fano対のF純閾値に由来する不変量の下界、円錐の体積比の鋭い評価を与える。
abstract_source_url: https://arxiv.org/abs/2612.24832
license_name: Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)
license_url: http://creativecommons.org/licenses/by-sa/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.24832v1](https://arxiv.org/abs/2612.24832)
- **著者:** Tran Nam Trung, Hoang Le Truong
- **初回投稿日:** 2026-12-15
- **最終更新日:** 2026-12-15
- **主分類・副分類:** math.AG（主分類）; math.AC
- **ライセンス:** [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](http://creativecommons.org/licenses/by-sa/4.0/)

## 要約

特異点の正規化体積は、イデアルの重複度と対数的標準閾値から定義できる。正標数で後者をF純閾値に置き換えるとFrobenius体積が得られる。

特定のイデアルで二つの閾値を比較できても、下限を与えるイデアルは標数ごとに変わりうる。著者らは、所定の誤差で下限を近似するのに必要なイデアルの余長を標数によらず抑える。

これによりLi・Liu・Xuの予想を実境界の場合まで示す。対数的Fano対の円錐では、体積の比較がK半安定性の数値判定につながる。

## 主結果

### Frobenius体積の一様収束（Theorem A）

複素数体上の $d$ 次元klt対 $(X,\Delta)$ の閉点 $x$ で、$\Delta$ は有効な実境界とする。極大イデアルを根基にもつイデアルについて

$$
V\_0=\widehat{\operatorname{vol}}(x,X,\Delta)=
\inf\_{\sqrt{\mathfrak a}=\mathfrak m\_x}e(\mathfrak a)\operatorname{lct}\_{X,\Delta}(\mathfrak a)^d
$$

とおく。有限生成整数環上のモデルの固定した稠密開集合で、閉点 $s$ への還元 $(R\_s,B\_s)$ は強F正則となり、

$$
\operatorname{Fvol}(R\_s,B\_s)=
\inf\_{\sqrt I=\mathfrak m\_s}e(I)\operatorname{fpt}\_{R\_s,B\_s}(I)^d
\leq V\_0,\qquad
\lim\_{p\_s\to\infty}\operatorname{Fvol}(R\_s,B\_s)=V\_0
$$

が成り立つ。剰余標数 $p\_s$ の下限は誤差のみに応じて選べ、開集合を誤差ごとに縮める必要はない。

### F符号数の評価（Corollary B）

必要なら開集合を縮めると、F符号数 $\mathrm s(R\_s,B\_s)$ は

$$
\frac{V\_0}{d!\thinspace d^d}\leq\liminf\_{p\_s\to\infty}\mathrm s(R\_s,B\_s)
\leq\limsup\_{p\_s\to\infty}\mathrm s(R\_s,B\_s)\leq\frac{V\_0}{d!}
$$

を満たす。極限自体の存在は別の問題である。

### 安定性閾値による下界（Theorem C）

有理境界をもつ複素 $n$ 次元klt対数的Fano対 $(Y,\Delta)$ で $n\geq1$ とする。ここからは $x=\min\lbrace 1,\delta(Y,\Delta)\rbrace $ と書く。幾何学的閉ファイバーについて $\liminf\_{p\_s\to\infty}\alpha\_F(Y\_s,\Delta\_s)\geq x/(n+1)$ であり、各有理数 $0<x\leq1$ に対して鋭い。

### 円錐の体積比（Theorem D）

$L=-r(K\_Y+\Delta)$ が非常に豊富なCartier因子で切断環が次数1で生成されるとする。アフィン円錐の頂点 $o\in(C,B)$ について $d=n+1$、$\Theta=r\widehat{\operatorname{vol}}(o,C,B)/(-K\_Y-\Delta)^n$ とおけば、

$$
(d-(d-1)x)x^{d-1}\leq\Theta\leq x\left(\frac{d-x}{d-1}\right)^{d-1}
$$

となる。両端は有理数 $x$ ごとに射影空間上の対で実現する。$\Theta=1$ はK半安定性と同値である。

### 滑らかな三次四次元多様体の円錐（Theorem E）

標数 $p\geq3$ の代数閉体上の滑らかな三次超曲面 $Y\subset\mathbb P^5$ の円錐の頂点で、局所環 $R\_F$ は強F正則で $\operatorname{Fvol}(R\_F)\leq729$ となる。任意の $\varepsilon>0$ に対し、十分大きな標数では一様に $\operatorname{Fvol}(R\_F)>729-\varepsilon$、$\alpha\_F(Y)>1/5-\varepsilon$ となる。

さらに位数 $b\leq b\_0$ の極大イデアルを根基にもつ準素イデアル $I$ について、$b\_0$ だけで決まる下限より標数が大きければ $e(I)\operatorname{fpt}(I)^5\geq729$ であり、等号は $I=\mathfrak m^b$ と同値である。

## 証明の見取り図

上界には最小化付値のイデアルを一斉に特殊化する。下界には $\mathfrak m\_s^D\subseteq I\subseteq\mathfrak m\_s$ に制限した下限とFrobenius体積の差を $CD^{-1/(d+1)}$ 以下に抑える。固定した $D$ ではイデアルを行列でパラメータ化できるため、下界を破る族が稠密なら標数零の一つのイデアルに矛盾を帰着できる。最後に実境界を有理境界で上から近似する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.24832)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.24832v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems A, C–E, Corollary B
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.24832v1
- **確認したライセンス:** [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](http://creativecommons.org/licenses/by-sa/4.0/)
- **source\_scope:** Abstract and Introduction
